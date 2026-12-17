/**
 * euclid-geom — Standalone, zero-dependency Euclidean interactive SVG geometry library.
 * License: MIT
 *
 * Provides:
 *   - 2D Euclidean primitives (dist, sub, add, scale, norm, rot, cross, triArea, circleIntersections, equilateralThird, footOfPerp)
 *   - Declarative Construction DSL (`buildSceneFromDSL`) with atomic `step`, `untilStep`, `areaGroup`, and `areaStep`
 *   - Angle sector & multi-arc SVG path generator (`anglePaths`)
 *   - Standalone styled SVG serializer & downloader (`exportStyledSvg`, `downloadSvg`)
 *   - High-DPI (2x) PNG exporter (`downloadPng`)
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.EuclidGeom = factory();
    root.EUCLID_DSL = root.EuclidGeom; // Backward-compatible alias
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
  const sub = (p, q) => ({ x: p.x - q.x, y: p.y - q.y });
  const add = (p, q) => ({ x: p.x + q.x, y: p.y + q.y });
  const scale = (v, s) => ({ x: v.x * s, y: v.y * s });
  const norm = (v) => { const l = Math.hypot(v.x, v.y) || 1; return { x: v.x / l, y: v.y / l }; };
  const rot = (v, rad) => ({
    x: v.x * Math.cos(rad) - v.y * Math.sin(rad),
    y: v.x * Math.sin(rad) + v.y * Math.cos(rad)
  });
  const cross = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  const triArea = (a, b, c) => Math.abs(cross(a, b, c)) / 2;

  function circleIntersections(c1, r1, c2, r2) {
    const d = dist(c1, c2);
    if (d > r1 + r2 || d < Math.abs(r1 - r2) || d === 0) return [];
    const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
    const xm = c1.x + (a * (c2.x - c1.x)) / d;
    const ym = c1.y + (a * (c2.y - c1.y)) / d;
    const rx = -(c2.y - c1.y) * (h / d);
    const ry = (c2.x - c1.x) * (h / d);
    return [{ x: xm + rx, y: ym + ry }, { x: xm - rx, y: ym - ry }];
  }

  function equilateralThird(a, b, sign = -1) {
    return add(a, rot(sub(b, a), (sign * Math.PI) / 3));
  }

  function footOfPerp(p, a, b) {
    const ab = sub(b, a);
    const l2 = ab.x * ab.x + ab.y * ab.y || 1;
    const t = ((p.x - a.x) * ab.x + (p.y - a.y) * ab.y) / l2;
    return { x: a.x + t * ab.x, y: a.y + t * ab.y };
  }

  function rightAnglePaths(vertex, p1, p2, size = 14) {
    const u1 = norm(sub(p1, vertex));
    const u2 = norm(sub(p2, vertex));
    const q1 = add(vertex, scale(u1, size));
    const q2 = add(vertex, scale(u2, size));
    const qc = add(q1, scale(u2, size));
    const sector = `M ${vertex.x.toFixed(1)} ${vertex.y.toFixed(1)} L ${q1.x.toFixed(1)} ${q1.y.toFixed(1)} L ${qc.x.toFixed(1)} ${qc.y.toFixed(1)} L ${q2.x.toFixed(1)} ${q2.y.toFixed(1)} Z`;
    const corner = `M ${q1.x.toFixed(1)} ${q1.y.toFixed(1)} L ${qc.x.toFixed(1)} ${qc.y.toFixed(1)} L ${q2.x.toFixed(1)} ${q2.y.toFixed(1)}`;
    const dot = add(vertex, scale(add(u1, u2), size * 0.5));
    return { sector, corner, dot };
  }

  function parallelMarkPath(a, b, count = 1, refDir = null) {
    let u = norm(sub(b, a));
    if (refDir && (u.x * refDir.x + u.y * refDir.y) < 0) u = { x: -u.x, y: -u.y };
    const n = { x: -u.y, y: u.x };
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const sz = 5.5, gap = 5.5;
    const parts = [];
    for (let i = 0; i < count; i++) {
      const off = (i - (count - 1) / 2) * gap;
      const tip = add(mid, scale(u, off + sz * 0.55));
      const base = add(mid, scale(u, off - sz * 0.55));
      const w1 = add(base, scale(n, sz * 0.72));
      const w2 = add(base, scale(n, -sz * 0.72));
      parts.push(`M ${w1.x.toFixed(1)} ${w1.y.toFixed(1)} L ${tip.x.toFixed(1)} ${tip.y.toFixed(1)} L ${w2.x.toFixed(1)} ${w2.y.toFixed(1)}`);
    }
    return parts.join(' ');
  }

  function detectRightAngles(visibleSegments, visiblePoints, existingAngles) {
    const segs = (visibleSegments || []).filter(s => s && s.a && s.b && !(s.id && s.id.startsWith('seg:_')) && dist(s.a, s.b) >= 20);
    if (segs.length < 2) return [];
    // Skip purely 1D horizontal bar diagrams (Books V, VII, VIII)
    const hasNonHoriz = segs.some(s => Math.abs(s.a.y - s.b.y) > 2);
    if (!hasNonHoriz) return [];

    const ptLabelAt = (p) => {
      for (const pt of (visiblePoints || [])) {
        if (dist(pt, p) < 4) return pt.label || pt.key || (pt.id || '').replace('pt:', '');
      }
      return '';
    };

    const sameDir = (u1, u2) => (u1.x * u2.x + u1.y * u2.y) > 0.96;
    const isCovered = (V, u1, u2, list) => list.some(ang => {
      if (dist(ang.vertex, V) > 4) return false;
      const a1 = norm(sub(ang.p1, ang.vertex)), a2 = norm(sub(ang.p2, ang.vertex));
      return (sameDir(a1, u1) && sameDir(a2, u2)) || (sameDir(a1, u2) && sameDir(a2, u1));
    });

    const out = [];
    const seen = [...(existingAngles || [])];

    // Collect rays leaving each vertex point (from endpoints or T-junctions)
    const vertices = [];
    const addVert = (p) => { if (!vertices.some(v => dist(v, p) < 3)) vertices.push({ x: p.x, y: p.y }); };
    (visiblePoints || []).forEach(p => { if (!p.labelOnly) addVert(p); });
    segs.forEach(s => { addVert(s.a); addVert(s.b); });

    for (const V of vertices) {
      const rays = [];
      for (const s of segs) {
        if (dist(s.a, V) < 3 && dist(s.b, V) >= 18) {
          rays.push({ dir: norm(sub(s.b, V)), pt: s.b, segId: s.id });
        } else if (dist(s.b, V) < 3 && dist(s.a, V) >= 18) {
          rays.push({ dir: norm(sub(s.a, V)), pt: s.a, segId: s.id });
        } else {
          // Check if V lies strictly inside segment s (e.g. foot of perpendicular!)
          const len = dist(s.a, s.b);
          const d1 = dist(V, s.a), d2 = dist(V, s.b);
          if (d1 >= 14 && d2 >= 14 && Math.abs((d1 + d2) - len) < 1.8) {
            rays.push({ dir: norm(sub(s.a, V)), pt: s.a, segId: s.id });
            rays.push({ dir: norm(sub(s.b, V)), pt: s.b, segId: s.id });
          }
        }
      }
      // Deduplicate collinear rays in same direction
      const uniq = [];
      for (const r of rays) {
        if (!uniq.some(u => sameDir(u.dir, r.dir))) uniq.push(r);
      }
      for (let i = 0; i < uniq.length; i++) {
        for (let j = i + 1; j < uniq.length; j++) {
          const dot = uniq[i].dir.x * uniq[j].dir.x + uniq[i].dir.y * uniq[j].dir.y;
          if (Math.abs(dot) < 0.022) {
            if (isCovered(V, uniq[i].dir, uniq[j].dir, seen)) continue;
            // Limit to 1 auto right-angle marker per T-junction so we don't clutter both sides of a perpendicular
            if (out.some(a => dist(a.vertex, V) < 4)) continue;
            const nV = ptLabelAt(V), n1 = ptLabelAt(uniq[i].pt), n2 = ptLabelAt(uniq[j].pt);
            const id = (nV && n1 && n2 && n1.length === 1 && nV.length === 1 && n2.length === 1)
              ? `angle:${n1}${nV}${n2}`
              : `angle:_rt${out.length}`;
            const aliases = (nV && n1 && n2 && n1.length === 1 && nV.length === 1 && n2.length === 1)
              ? [`angle:${n2}${nV}${n1}`] : [];
            const angObj = {
              id, aliases, vertex: V, p1: uniq[i].pt, p2: uniq[j].pt,
              r: 14, right: true, auto: true, step: 0,
              rays: [uniq[i].segId, uniq[j].segId].filter(Boolean)
            };
            out.push(angObj);
            seen.push(angObj);
          }
        }
      }
    }
    return out;
  }

  function detectParallelGroups(visibleSegments) {
    const segs = (visibleSegments || []).filter(s => s && s.a && s.b && !(s.id && s.id.startsWith('seg:_')) && dist(s.a, s.b) >= 34);
    if (segs.length < 2) return [];
    // Compute normalized undirected direction for each segment
    const items = segs.map(s => {
      let u = norm(sub(s.b, s.a));
      if (u.x < -1e-6 || (Math.abs(u.x) <= 1e-6 && u.y < 0)) u = { x: -u.x, y: -u.y };
      const len = dist(s.a, s.b);
      // Signed perpendicular offset of carrier line from origin
      const offset = -u.y * s.a.x + u.x * s.a.y;
      return { seg: s, u, len, offset };
    });
    // Skip purely 1D parallel-bar diagrams (Books V, VII, VIII) where all segments share one direction
    const firstU = items[0].u;
    const hasSecondDir = items.some(it => Math.abs(firstU.x * it.u.y - firstU.y * it.u.x) > 0.05);
    if (!hasSecondDir) return [];

    // Cluster by direction
    const dirClusters = [];
    for (const it of items) {
      let cl = dirClusters.find(c => Math.abs(c.u.x * it.u.y - c.u.y * it.u.x) < 0.018);
      if (!cl) { cl = { u: it.u, members: [] }; dirClusters.push(cl); }
      cl.members.push(it);
    }

    const groups = [];
    for (const cl of dirClusters) {
      // Group collinear segments (within 14px perpendicular offset) and keep longest per distinct line
      const lines = [];
      for (const m of cl.members) {
        const existing = lines.find(l => Math.abs(l.offset - m.offset) < 14);
        if (!existing) lines.push(m);
        else if (m.len > existing.len) {
          existing.seg = m.seg; existing.len = m.len; existing.offset = m.offset;
        }
      }
      if (lines.length >= 2) {
        groups.push({ dir: cl.u, segments: lines.map(l => l.seg) });
      }
    }
    // Sort by group size descending, limit to top 3 distinct parallel families
    groups.sort((a, b) => b.segments.length - a.segments.length);
    return groups.slice(0, 3).map((g, i) => ({ groupIdx: i + 1, ...g }));
  }

  function anglePaths(vertex, p1, p2, r = 24, arcs = 1) {
    const a1 = Math.atan2(p1.y - vertex.y, p1.x - vertex.x);
    const a2 = Math.atan2(p2.y - vertex.y, p2.x - vertex.x);
    let diff = a2 - a1;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;
    const sweep = diff >= 0 ? 1 : 0;
    const endA = a1 + diff;
    const ptAt = (rad, a) => ({ x: vertex.x + rad * Math.cos(a), y: vertex.y + rad * Math.sin(a) });
    const s1 = ptAt(r, a1), s2 = ptAt(r, endA);
    const sector = `M ${vertex.x} ${vertex.y} L ${s1.x} ${s1.y} A ${r} ${r} 0 0 ${sweep} ${s2.x} ${s2.y} Z`;
    const arcList = [];
    for (let i = 0; i < arcs; i++) {
      const rr = r - i * 4.5;
      if (rr < 6) break;
      const q1 = ptAt(rr, a1), q2 = ptAt(rr, endA);
      arcList.push(`M ${q1.x} ${q1.y} A ${rr} ${rr} 0 0 ${sweep} ${q2.x} ${q2.y}`);
    }
    return { sector, arcList };
  }

  function buildSceneFromDSL(spec, freePts) {
    const pts = {};
    const points = [], circles = [], segments = [], angles = [], polygons = [];
    const addPt = (key, coord, op) => {
      pts[key] = coord;
      points.push({
        id: 'pt:' + key, key, x: coord.x, y: coord.y,
        draggable: !!op.draggable, step: op.step ?? 0, untilStep: op.untilStep,
        dx: op.dx ?? 0, dy: op.dy ?? -12
      });
    };

    for (const op of (spec.ops || [])) {
      const s = op.step ?? 0;
      if (op.op === 'free') {
        const cur = (freePts && freePts[op.key]) || { x: op.x, y: op.y };
        addPt(op.key, { x: cur.x, y: cur.y }, op);
      } else if (op.op === 'midpoint') {
        const A = pts[op.a], B = pts[op.b];
        addPt(op.key, { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }, op);
      } else if (op.op === 'lerp') {
        const A = pts[op.a], B = pts[op.b], t = op.t ?? 0.5;
        addPt(op.key, { x: A.x + (B.x - A.x) * t, y: A.y + (B.y - A.y) * t }, op);
      } else if (op.op === 'perp') {
        const At = pts[op.at], d = norm(sub(pts[op.dirB], pts[op.dirA]));
        const n = { x: -d.y * (op.sign ?? 1), y: d.x * (op.sign ?? 1) };
        addPt(op.key, add(At, scale(n, op.len ?? dist(pts[op.dirA], pts[op.dirB]))), op);
      } else if (op.op === 'parallel') {
        const At = pts[op.at], d = norm(sub(pts[op.dirB], pts[op.dirA]));
        addPt(op.key, add(At, scale(d, op.len ?? dist(pts[op.dirA], pts[op.dirB]))), op);
      } else if (op.op === 'equilateral') {
        addPt(op.key, equilateralThird(pts[op.a], pts[op.b], op.sign ?? -1), op);
      } else if (op.op === 'foot') {
        addPt(op.key, footOfPerp(pts[op.from], pts[op.a], pts[op.b]), op);
      } else if (op.op === 'square') {
        const A = pts[op.a], B = pts[op.b], v = sub(B, A);
        const n = { x: -v.y * (op.sign ?? 1), y: v.x * (op.sign ?? 1) };
        const [k1, k2] = op.keys;
        const P1 = add(A, n), P2 = add(B, n);
        addPt(k1, P1, { ...op, dx: -12, dy: 16 });
        addPt(k2, P2, { ...op, dx: 12, dy: 16 });
        segments.push(
          { id: `seg:${op.a}${k1}`, a: A, b: P1, step: s },
          { id: `seg:${op.b}${k2}`, a: B, b: P2, step: s },
          { id: `seg:${k1}${k2}`, a: P1, b: P2, step: s }
        );
        if (op.id) {
          polygons.push({ id: op.id, pts: [A, B, P2, P1], step: s, untilStep: op.untilStep, areaGroup: op.areaGroup, areaStep: op.areaStep });
        }
      } else if (op.op === 'circle') {
        const C = pts[op.center], r = op.r ?? dist(C, pts[op.through]);
        circles.push({ id: op.id, cx: C.x, cy: C.y, r, step: s, untilStep: op.untilStep });
      } else if (op.op === 'segment') {
        segments.push({ id: op.id, a: pts[op.a], b: pts[op.b], step: s, untilStep: op.untilStep, cls: op.cls });
      } else if (op.op === 'polygon') {
        polygons.push({ id: op.id, pts: op.pts.map(k => pts[k]), step: s, untilStep: op.untilStep, areaGroup: op.areaGroup, areaStep: op.areaStep });
      } else if (op.op === 'angle') {
        angles.push({ id: op.id, vertex: pts[op.vertex], p1: pts[op.p1], p2: pts[op.p2], r: op.r ?? 22, arcs: op.arcs ?? 1, rays: op.rays || [], aliases: op.aliases || [], step: s, untilStep: op.untilStep });
      }
    }

    return { broken: false, warnings: [], metrics: spec.metrics || '', areaLegend: spec.areaLegend || [], points, circles, segments, angles, polygons };
  }

  // Standalone SVG CSS block embedded when exporting SVG/PNG so downloads are 100% self-contained
  const EXPORT_CSS = `
    .g-poly { fill: rgba(27,79,140,0.04); stroke: none; }
    .g-poly.area-A { fill: rgba(27,79,140,0.20); stroke: rgba(27,79,140,0.55); stroke-width: 1.1; }
    .g-poly.area-B { fill: rgba(30,118,128,0.20); stroke: rgba(30,118,128,0.55); stroke-width: 1.1; }
    .g-poly.area-C { fill: rgba(176,125,43,0.20); stroke: rgba(154,107,30,0.55); stroke-width: 1.1; }
    .g-poly.area-D { fill: rgba(158,68,42,0.16); stroke: rgba(158,68,42,0.55); stroke-width: 1.2; stroke-dasharray: 4 3; }
    .g-poly.is-highlighted { stroke: #1B4F8C; stroke-width: 2.3; }
    .g-circle-vis { fill: none; stroke: #8E826E; stroke-width: 1.35; stroke-dasharray: 4 3; }
    .g-circle-vis.is-highlighted { stroke: #1B4F8C; stroke-width: 2.6; stroke-dasharray: none; }
    .g-circle-hit, .g-seg-hit { fill: none; stroke: none; }
    .g-seg-vis { stroke: #1B1A17; stroke-width: 2.1; stroke-linecap: round; }
    .g-seg-vis.construction { stroke: #8E826E; stroke-width: 1.35; }
    .g-seg-vis.hypothetical { stroke: #1B4F8C; stroke-width: 1.75; stroke-dasharray: 6 4; }
    .g-seg-vis.is-broken { stroke: #8B261D; stroke-dasharray: 5 4; stroke-width: 2.2; }
    .g-seg-vis.is-highlighted { stroke: #1B4F8C; stroke-width: 3.6; }
    .g-dyn-seg { stroke: #2568B8; stroke-width: 4; stroke-linecap: round; }
    .g-angle-arm { stroke: #2568B8; stroke-width: 3.4; stroke-linecap: round; opacity: 0; }
    .g-angle-arm.is-highlighted { opacity: 0.92; }
    .g-angle-sector { fill: rgba(27,79,140,0.12); stroke: #1B4F8C; stroke-width: 1.35; }
    .g-angle-arc { fill: none; stroke: #1B4F8C; stroke-width: 1.5; }
    .g-pt-dot { fill: #1B1A17; stroke: #FDFBF4; stroke-width: 1.8; }
    .g-pt-dot.draggable { fill: #1B4F8C; stroke: #FDFBF4; stroke-width: 2.2; }
    .g-pt-label { font-family: Georgia, serif; font-size: 16px; font-weight: 600; fill: #1B1A17; }
    .is-newly-added { stroke: #B06A12; }
  `;

  function exportStyledSvg(svgElement) {
    const clone = svgElement.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    // Remove feTurbulence filter for crisp vector export compatibility
    clone.querySelectorAll('filter, rect[filter]').forEach(n => n.remove());
    const styleEl = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    styleEl.textContent = EXPORT_CSS;
    clone.insertBefore(styleEl, clone.firstChild);
    return new XMLSerializer().serializeToString(clone);
  }

  function downloadSvg(svgElement, filename = 'euclid-diagram.svg') {
    const xml = exportStyledSvg(svgElement);
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadPng(svgElement, filename = 'euclid-diagram.png', scaleFactor = 2) {
    const xml = exportStyledSvg(svgElement);
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const vb = svgElement.viewBox.baseVal;
      const w = (vb && vb.width ? vb.width : 560) * scaleFactor;
      const h = (vb && vb.height ? vb.height : 440) * scaleFactor;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FDFBF4';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) return;
        const pUrl = URL.createObjectURL(pngBlob);
        const a = document.createElement('a');
        a.href = pUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(pUrl), 1000);
      }, 'image/png');
    };
    img.src = url;
  }

  // =========================================================================
  // 5. Extensible Shape Registry (open for Books V–XIII: ratios, solids, ...)
  // =========================================================================
  const SHAPE_REGISTRY = new Map();

  function registerShape(kind, spec) {
    SHAPE_REGISTRY.set(kind, { kind, ...spec });
  }

  registerShape('angle', {
    labelCs: 'Úhel (objekt + ramena)',
    labelEn: 'Angle (object + arms)',
    re: /(?:∠|\bangles?|\búhel|\búhl[^\s,.;:()]*|γωνί[^\s,.;:()]*|gōni[^\s,.;:()]*|ὑπὸ|\bhypo\b)/gi
  });
  registerShape('arc', {
    labelCs: 'Oblouk',
    labelEn: 'Arc',
    re: /(?:\bcircumferences?|\barcs?|\boblouk[^\s,.;:()]*|\bobl\.|περιφέρ[^\s,.;:()]*|peripher[^\s,.;:()]*)/gi
  });
  registerShape('circle', {
    labelCs: 'Kružnice',
    labelEn: 'Circle',
    re: /(?:\bcircles?|\bsemicircles?|\bsegments?|\bsectors?|\bkruh[^\s,.;:()]*|\bkružnic[^\s,.;:()]*|\bpůlkružnic[^\s,.;:()]*|\bpolokruž[^\s,.;:()]*|\búseč[^\s,.;:()]*|\bvýseč[^\s,.;:()]*|κύκλ[^\s,.;:()]*|kykl[^\s,.;:()]*|ἡμικύκλ[^\s,.;:()]*|τμῆμ[^\s,.;:()]*|τμήμ[^\s,.;:()]*|tmēm[^\s,.;:()]*|τομ[εέ][^\s,.;:()]*)/gi
  });
  registerShape('poly', {
    labelCs: 'Mnohoúhelník / plocha',
    labelEn: 'Polygon / area',
    re: /(?:△|\btriangles?|\bsquares?|\bquadrilaterals?|\bpentagons?|\bhexagons?|\bpolygons?|\bparallelograms?|\brectangles?|\btrapezium|\bgnomons?|\bfigures?|\btrojúhelník[^\s,.;:()]*|\bčtverec|\bčtverc[^\s,.;:]*|\bčtyřúhelník[^\s,.;:]*|\bpětiúhelník[^\s,.;:]*|\bšestiúhelník[^\s,.;:]*|\bpatnáctiúhelník[^\s,.;:]*|\bobdélník[^\s,.;:]*|\bpravoúhelník[^\s,.;:]*|\brovnoběžník[^\s,.;:]*|\bgnóm[^\s,.;:]*|\bsoudélník[^\s,.;:]*|\bdoplněk|\bdoplňk[^\s,.;:]*|\blichoběžník[^\s,.;:]*|\bmnohoúhelník[^\s,.;:]*|\bútvar[^\s,.;:]*|\bobrazec|\bobrazc[^\s,.;:]*|τρίγων[^\s,.;:()]*|τριγών[^\s,.;:()]*|trigōn[^\s,.;:()]*|τετράγων[^\s,.;:()]*|τετραγών[^\s,.;:()]*|tetragōn[^\s,.;:()]*|τετράπλευρ[^\s,.;:()]*|tetrapleur[^\s,.;:()]*|πεντάγων[^\s,.;:()]*|πενταγών[^\s,.;:()]*|pentagōn[^\s,.;:()]*|ἑξάγων[^\s,.;:()]*|ἑξαγών[^\s,.;:()]*|hexagōn[^\s,.;:()]*|πολύγων[^\s,.;:()]*|παραλληλόγραμμ[^\s,.;:()]*|παραλληλογράμμ[^\s,.;:()]*|parallēlogram[^\s,.;:()]*|γνώμ[^\s,.;:()]*|γνωμ[^\s,.;:()]*|gnōm[^\s,.;:()]*|παραπλήρωμ[^\s,.;:()]*)/gi
  });
  registerShape('pt', {
    labelCs: 'Bod',
    labelEn: 'Point',
    re: /(?:\bpoints?|\bcentres?|\bcenters?|\bvertices|\bvertex|\bbod[^\s,.;:()]*|\bstřed[^\s,.;:()]*|\bvrchol[^\s,.;:()]*|\bpat[aěuy][^\s,.;:()]*|σημεῖ[^\s,.;:()]*|σημεί[^\s,.;:()]*|sēmei[^\s,.;:()]*|κέντρ[^\s,.;:()]*|kentr[^\s,.;:()]*)/gi
  });
  registerShape('seg', {
    labelCs: 'Úsečka / přímka / číslo',
    labelEn: 'Line / segment / number',
    re: /(?:\blines?|\bsides?|\bbases?|\bchords?|\btangents?|\bsecants?|\bdiameters?|\bradi(?:us|i)|\bperpendiculars?|\bmagnitudes?|\bmultiples?|\bequimultiples?|\bparts?|\bremainders?|\bnumbers?|\bunits?|\bproducts?|\bmeasures?|\bprimes?|\bpřímk[^\s,.;:()]*|\bpolopřímk[^\s,.;:()]*|\búsečk[^\s,.;:()]*|\btětiv[^\s,.;:()]*|\btečn[^\s,.;:()]*|\bsečn[^\s,.;:()]*|\bprůměr[^\s,.;:()]*|\bkolmic[^\s,.;:()]*|\bstran[^\s,.;:()]*|\bzákladn[^\s,.;:()]*|\bspojnic[^\s,.;:()]*|\bramen[^\s,.;:()]*|\bpoloměr[^\s,.;:()]*|\búhlopříčk[^\s,.;:()]*|\bpřepon[^\s,.;:()]*|\bodvěsn[^\s,.;:()]*|\bveličin[^\s,.;:()]*|\bnásobk[^\s,.;:()]*|\bnásobek|\bčást[^\s,.;:()]*|\bdíl[^\s,.;:()]*|\bzbyt[^\s,.;:()]*|\bčísl[^\s,.;:()]*|\bčísel[^\s,.;:()]*|\bjednotk[^\s,.;:()]*|\bsoučin[^\s,.;:()]*|\bdělitel[^\s,.;:()]*|\bprvočísl[^\s,.;:()]*|\bkmenn[^\s,.;:()]*|\bmír[^\s,.;:()]*|\bměr[^\s,.;:()]*|εὐθεῖ[^\s,.;:()]*|εὐθεί[^\s,.;:()]*|διάμετρ[^\s,.;:()]*|diametr[^\s,.;:()]*|πλευρ[^\s,.;:()]*|βάσι[^\s,.;:()]*|μέγεθ[^\s,.;:()]*|μεγέθ[^\s,.;:()]*|πολλαπλάσι[^\s,.;:()]*|μέρος|μερ[ῶω][^\s,.;:()]*|λοιπ[^\s,.;:()]*|ἀριθμ[^\s,.;:()]*|arithm[^\s,.;:()]*|μονά[δς][^\s,.;:()]*|mona[ds][^\s,.;:()]*)/gi
  });
  // Book V: General magnitudes, multiples & ratios (Eudoxus' Theory of Proportions)
  registerShape('magnitude', {
    labelCs: 'Veličina / násobek',
    labelEn: 'Magnitude / multiple',
    re: /(?:\bmagnitudes?|\bmultiples?|\bequimultiples?|\bparts?|\bremainders?|\bveličin[^\s,.;:()]*|\bnásobk[^\s,.;:()]*|\bnásobek|\bdíl[^\s,.;:()]*|\bzbyt[^\s,.;:()]*|μέγεθ[^\s,.;:()]*|μεγέθ[^\s,.;:()]*|πολλαπλάσι[^\s,.;:()]*|ἰσάκις|μέρος|λοιπ[^\s,.;:()]*)/gi
  });
  registerShape('ratio', {
    labelCs: 'Poměr / úměra',
    labelEn: 'Ratio / proportion',
    re: /(?:\bratios?|\bproportions?|\bproportionals?|\bantecedents?|\bconsequents?|\bpoměr[^\s,.;:()]*|\búměr[^\s,.;:()]*|λόγο[^\s,.;:()]*|λόγω[^\s,.;:()]*|ἀνάλογ[^\s,.;:()]*)/gi
  });
  // Ready for Books XI–XIII solids
  registerShape('solid', {
    labelCs: 'Těleso',
    labelEn: 'Solid',
    re: /(?:\bprisms?|\bpyramids?|\bcylinders?|\bcones?|\bspheres?|\bcubes?|\bhranol[^\s,.;:()]*|\bjehlan[^\s,.;:()]*|\bválc[^\s,.;:()]*|\bkužel[^\s,.;:()]*|\bkoul[^\s,.;:()]*|\bkrychl[^\s,.;:()]*|πρίσμ[^\s,.;:()]*|πυραμίδ[^\s,.;:()]*|κύλινδρ[^\s,.;:()]*|κῶν[^\s,.;:()]*|σφαῖρ[^\s,.;:()]*|κύβ[^\s,.;:()]*)/gi
  });

  function getShapeRules() {
    return Array.from(SHAPE_REGISTRY.values());
  }

  function describeShape(kind, raw, uiLang = 'cs') {
    const en = uiLang === 'en';
    if (kind === 'tri') {
      if (['NOP', 'KLM', 'STU'].includes(raw)) return en ? 'Gnomon (area)' : 'Gnómon / soudélník (plocha)';
      if (raw === 'P15') return en ? '15-gon' : 'Patnáctiúhelník';
      if (raw.length === 3) return en ? 'Triangle' : 'Trojúhelník';
      if (raw.length === 4) return en ? 'Quadrilateral / square' : 'Čtyřúhelník / čtverec';
      if (raw.length === 5) return en ? 'Pentagon' : 'Pětiúhelník';
      if (raw.length === 6) return en ? 'Hexagon' : 'Šestiúhelník';
      if (raw.length > 6) return en ? `${raw.length}-gon` : `${raw.length}-úhelník`;
    }
    const entry = SHAPE_REGISTRY.get(kind);
    return entry ? (en ? entry.labelEn : entry.labelCs) : kind;
  }

  // =========================================================================
  // 6. Euclidean Ruler & Compass Tool Hierarchy (Axiomatic -> Composite)
  // =========================================================================
  const EUCLID_TOOLS = {};
  function registerTool(id, spec) {
    EUCLID_TOOLS[id] = { id, ...spec };
  }

  // Tier 0: Axiomatic Postulates (Straightedge & Compass)
  registerTool('ruler', {
    tier: 0, ref: 'I.Post.1',
    nameCs: 'Pravítko', nameEn: 'Straightedge',
    descCs: 'Spojení bodů / prodloužení přímky (Post. 1–2)',
    descEn: 'Join points / extend line (Post. 1–2)',
    builtFrom: [],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="3" y1="17" x2="17" y2="3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="4" cy="16" r="1.8" fill="currentColor"/><circle cx="16" cy="4" r="1.8" fill="currentColor"/></svg>'
  });
  registerTool('compass', {
    tier: 0, ref: 'I.Post.3',
    nameCs: 'Kružítko', nameEn: 'Compass',
    descCs: 'Kružnice ze středu a poloměru (Post. 3)',
    descEn: 'Circle from centre & radius (Post. 3)',
    builtFrom: [],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="10" cy="10" r="1.6" fill="currentColor"/><line x1="10" y1="10" x2="16" y2="6" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2,1.5"/></svg>'
  });

  // Tier 1: Composite tools built in Book I from Straightedge & Compass
  registerTool('equilateral', {
    tier: 1, ref: 'I.1',
    nameCs: 'Rovnostranný △', nameEn: 'Equilateral △',
    descCs: 'Dvě kružnice a pravítko', descEn: 'Two circles & straightedge',
    builtFrom: ['compass', 'ruler'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="10,3 3,16 17,16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'
  });
  registerTool('transferSeg', {
    tier: 1, ref: 'I.3',
    nameCs: 'Přenesení délky', nameEn: 'Transfer length',
    descCs: 'Odříznutí úsečky dané délky (I.2–I.3)', descEn: 'Cut off equal segment (I.2–I.3)',
    builtFrom: ['compass', 'ruler'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="3" y1="13" x2="17" y2="13" stroke="currentColor" stroke-width="1.8"/><path d="M5,7 L12,7" stroke="currentColor" stroke-width="1.6"/><circle cx="5" cy="13" r="1.6" fill="currentColor"/><circle cx="12" cy="13" r="1.6" fill="currentColor"/></svg>'
  });
  registerTool('bisectAngle', {
    tier: 1, ref: 'I.9',
    nameCs: 'Osa úhlu', nameEn: 'Angle bisector',
    descCs: 'Rozpůlení daného úhlu', descEn: 'Bisect a given angle',
    builtFrom: ['compass', 'equilateral', 'ruler'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M16,4 L4,16 L17,16" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="4" y1="16" x2="16" y2="10" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2.5,1.5"/></svg>'
  });
  registerTool('bisectSeg', {
    tier: 1, ref: 'I.10',
    nameCs: 'Střed úsečky', nameEn: 'Midpoint',
    descCs: 'Rozpůlení dané úsečky', descEn: 'Bisect a given segment',
    builtFrom: ['equilateral', 'bisectAngle'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" stroke-width="1.8"/><line x1="10" y1="4" x2="10" y2="16" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2,1.5"/><circle cx="10" cy="10" r="2" fill="currentColor"/></svg>'
  });
  registerTool('perpAt', {
    tier: 1, ref: 'I.11',
    nameCs: 'Kolmice v bodě', nameEn: 'Perpendicular at pt',
    descCs: 'Vztyčení kolmice na přímku', descEn: 'Erect perpendicular on line',
    builtFrom: ['compass', 'equilateral', 'ruler'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="3" y1="15" x2="17" y2="15" stroke="currentColor" stroke-width="1.7"/><line x1="10" y1="15" x2="10" y2="3" stroke="currentColor" stroke-width="1.7"/><polyline points="10,11 14,11 14,15" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'
  });
  registerTool('perpDrop', {
    tier: 1, ref: 'I.12',
    nameCs: 'Kolmice z bodu', nameEn: 'Drop perpendicular',
    descCs: 'Spuštění kolmice na přímku', descEn: 'Drop perpendicular to line',
    builtFrom: ['compass', 'bisectSeg', 'ruler'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="3" y1="15" x2="17" y2="15" stroke="currentColor" stroke-width="1.7"/><line x1="10" y1="4" x2="10" y2="15" stroke="currentColor" stroke-width="1.7"/><circle cx="10" cy="4" r="1.8" fill="currentColor"/><polyline points="10,11 14,11 14,15" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'
  });
  registerTool('copyAngle', {
    tier: 1, ref: 'I.23',
    nameCs: 'Přenesení úhlu', nameEn: 'Copy angle',
    descCs: 'Sestrojení shodného úhlu', descEn: 'Construct equal angle',
    builtFrom: ['compass', 'ruler'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M15,5 L4,15 L17,15" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9,10.5 A6,6 0 0 1 11,15" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
  });
  registerTool('parallel', {
    tier: 1, ref: 'I.31',
    nameCs: 'Rovnoběžka', nameEn: 'Parallel line',
    descCs: 'Přímka rovnoběžná daným bodem', descEn: 'Parallel through a point',
    builtFrom: ['copyAngle', 'ruler'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="3" y1="7" x2="17" y2="7" stroke="currentColor" stroke-width="1.7"/><line x1="3" y1="13" x2="17" y2="13" stroke="currentColor" stroke-width="1.7"/></svg>'
  });
  registerTool('squareOn', {
    tier: 1, ref: 'I.46',
    nameCs: 'Čtverec nad úsečkou', nameEn: 'Square on segment',
    descCs: 'Sestrojení čtverce nad stranou', descEn: 'Describe square on line',
    builtFrom: ['perpAt', 'transferSeg', 'parallel'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><rect x="4" y="4" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
  });

  // Tier 2: Higher geometric tools built in Books II–IV
  registerTool('goldenCut', {
    tier: 2, ref: 'II.11',
    nameCs: 'Zlatý řez', nameEn: 'Golden cut',
    descCs: 'Rozdělení úsečky (AB·BC = AC²)', descEn: 'Extreme & mean ratio',
    builtFrom: ['squareOn', 'bisectSeg', 'compass'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="10" x2="18" y2="10" stroke="currentColor" stroke-width="1.8"/><circle cx="11.9" cy="10" r="2.2" fill="currentColor"/></svg>'
  });
  registerTool('findCenter', {
    tier: 2, ref: 'III.1',
    nameCs: 'Střed kružnice', nameEn: 'Circle centre',
    descCs: 'Nalezení středu dané kružnice', descEn: 'Find centre of circle',
    builtFrom: ['bisectSeg', 'perpAt'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="10" r="2.1" fill="currentColor"/></svg>'
  });
  registerTool('tangentAt', {
    tier: 2, ref: 'III.16',
    nameCs: 'Tečna v bodě', nameEn: 'Tangent at point',
    descCs: 'Kolmice na poloměr v bodě dotyku', descEn: 'Perpendicular to radius',
    builtFrom: ['findCenter', 'perpAt'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="9" cy="12" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="2" y1="6.5" x2="18" y2="6.5" stroke="currentColor" stroke-width="1.7"/></svg>'
  });
  registerTool('tangentFrom', {
    tier: 2, ref: 'III.17',
    nameCs: 'Tečna z bodu', nameEn: 'Tangent from pt',
    descCs: 'Tečna z vnějšího bodu ke kružnici', descEn: 'Tangent from external pt',
    builtFrom: ['findCenter', 'compass', 'perpAt'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="7" cy="11" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="18" y1="7" x2="5" y2="6.3" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="7" r="1.7" fill="currentColor"/></svg>'
  });
  registerTool('bisectArc', {
    tier: 2, ref: 'III.30',
    nameCs: 'Půlení oblouku', nameEn: 'Bisect arc',
    descCs: 'Osa tětivy půlí kruhový oblouk', descEn: 'Bisect circumference',
    builtFrom: ['bisectSeg', 'perpAt'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M3,14 A8,8 0 0 1 17,14" fill="none" stroke="currentColor" stroke-width="1.7"/><line x1="10" y1="4" x2="10" y2="16" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2,1.5"/></svg>'
  });
  registerTool('fitChord', {
    tier: 2, ref: 'IV.1',
    nameCs: 'Zapuštění tětivy', nameEn: 'Fit chord',
    descCs: 'Vložení tětivy dané délky do kruhu', descEn: 'Fit segment into circle',
    builtFrom: ['ruler', 'transferSeg', 'compass'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="4" y1="7" x2="15" y2="14" stroke="currentColor" stroke-width="1.8"/></svg>'
  });
  registerTool('circumcircle', {
    tier: 2, ref: 'IV.5',
    nameCs: 'Opsaná kružnice', nameEn: 'Circumcircle',
    descCs: 'Kružnice opsaná trojúhelníku', descEn: 'Circumscribe circle',
    builtFrom: ['bisectSeg', 'perpAt', 'compass'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="1.4"/><polygon points="10,3.2 4.2,13.5 15.8,13.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'
  });
  registerTool('goldenTri', {
    tier: 2, ref: 'IV.10',
    nameCs: 'Zlatý trojúhelník', nameEn: 'Golden triangle',
    descCs: 'Trojúhelník 36°–72°–72°', descEn: 'Isosceles 36°–72°–72° △',
    builtFrom: ['goldenCut', 'fitChord', 'circumcircle'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="10,2.5 5.5,16.5 14.5,16.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
  });
  registerTool('pentagon', {
    tier: 2, ref: 'IV.11',
    nameCs: 'Pravidelný 5-úhelník', nameEn: 'Regular pentagon',
    descCs: 'Vepsání pravidelného pětiúhelníku', descEn: 'Inscribe regular pentagon',
    builtFrom: ['goldenTri', 'bisectAngle'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="10,3 17,8 14.5,16 5.5,16 3,8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
  });

  // Tier 3: Core Deductive Proof Tools (Congruence, Parallels, Area & Circle Theorems)
  registerTool('congrSAS', {
    tier: 3, ref: 'I.4',
    nameCs: 'Shodnost SUS', nameEn: 'Congruence SAS',
    descCs: 'Dvě strany a sevřený úhel (I.4)', descEn: 'Side-Angle-Side congruence (I.4)',
    builtFrom: ['ruler'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="3,15 9,5 12,15" fill="none" stroke="currentColor" stroke-width="1.4"/><polygon points="10,15 15,5 18,15" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
  });
  registerTool('congrSSS', {
    tier: 3, ref: 'I.8',
    nameCs: 'Shodnost SSS', nameEn: 'Congruence SSS',
    descCs: 'Všechny tři strany shodné (I.8)', descEn: 'Side-Side-Side congruence (I.8)',
    builtFrom: ['ruler', 'compass'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="3,15 9,5 12,15" fill="none" stroke="currentColor" stroke-width="1.4"/><polygon points="10,15 15,5 18,15" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
  });
  registerTool('congrASA', {
    tier: 3, ref: 'I.26',
    nameCs: 'Shodnost USU', nameEn: 'Congruence ASA/AAS',
    descCs: 'Dva úhly a strana (I.26)', descEn: 'Two angles and a side (I.26)',
    builtFrom: ['ruler'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="3,15 9,5 12,15" fill="none" stroke="currentColor" stroke-width="1.4"/><polygon points="10,15 15,5 18,15" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
  });
  registerTool('parallelAngles', {
    tier: 3, ref: 'I.29',
    nameCs: 'Úhly u rovnoběžek', nameEn: 'Parallel angles',
    descCs: 'Střídavé a souhlasné úhly (I.29)', descEn: 'Alternate & corresponding angles (I.29)',
    builtFrom: ['parallel'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="6" x2="18" y2="6" stroke="currentColor" stroke-width="1.5"/><line x1="2" y1="14" x2="18" y2="14" stroke="currentColor" stroke-width="1.5"/><line x1="5" y1="18" x2="15" y2="2" stroke="currentColor" stroke-width="1.5"/></svg>'
  });
  registerTool('angleSum', {
    tier: 3, ref: 'I.32',
    nameCs: 'Součet úhlů △ = 2R', nameEn: 'Triangle angle sum',
    descCs: 'Vnější úhel a součet 180° (I.32)', descEn: 'Exterior angle & 180° sum (I.32)',
    builtFrom: ['parallelAngles'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="3,15 10,4 17,15" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
  });
  registerTool('complements', {
    tier: 3, ref: 'I.43',
    nameCs: 'Doplňky rovnoběžníku', nameEn: 'Complements (I.43)',
    descCs: 'Rovnost ploch kolem úhlopříčky (I.43)', descEn: 'Equal complements about diagonal',
    builtFrom: ['parallel'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><rect x="3" y="4" width="14" height="12" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="3" y1="16" x2="17" y2="4" stroke="currentColor" stroke-width="1.3"/></svg>'
  });
  registerTool('pythagoras', {
    tier: 3, ref: 'I.47',
    nameCs: 'Pythagorova věta', nameEn: 'Pythagoras (I.47)',
    descCs: 'a² + b² = c² v pravoúhlém △', descEn: 'Squares on sides of right △',
    builtFrom: ['squareOn', 'parallel'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="4,16 4,5 16,16" fill="none" stroke="currentColor" stroke-width="1.6"/><polyline points="4,12 8,12 8,16" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'
  });
  registerTool('thales', {
    tier: 3, ref: 'III.31',
    nameCs: 'Thaletova věta', nameEn: "Thales' theorem",
    descCs: 'Obvodový úhel v půlkruhu = 90° (III.31)', descEn: 'Angle in semicircle is right',
    builtFrom: ['angleSum'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M2,15 A8,8 0 0 1 18,15 Z" fill="none" stroke="currentColor" stroke-width="1.4"/><polyline points="2,15 10,7 18,15" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
  });
  registerTool('altSegment', {
    tier: 3, ref: 'III.32',
    nameCs: 'Úsekový úhel', nameEn: 'Alternate segment',
    descCs: 'Úhel tečny a tětivy = obvodový (III.32)', descEn: 'Tangent-chord = inscribed angle',
    builtFrom: ['tangentAt', 'thales'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="2" y1="16" x2="18" y2="16" stroke="currentColor" stroke-width="1.5"/><line x1="10" y1="16" x2="15" y2="6" stroke="currentColor" stroke-width="1.5"/></svg>'
  });

  // Tier 2/3: Book V Theory of Proportions Tools (Eudoxus)
  registerTool('equimultiple', {
    tier: 2, ref: 'Def.V.5',
    nameCs: 'Stejné násobky', nameEn: 'Equimultiples',
    descCs: 'Vytvoření násobků m·A, m·B, n·C, n·D (Def. V.5)', descEn: 'Take equimultiples m·A, m·B, n·C, n·D',
    builtFrom: ['transferSeg'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="6" x2="10" y2="6" stroke="currentColor" stroke-width="1.8"/><line x1="2" y1="13" x2="18" y2="13" stroke="currentColor" stroke-width="1.8"/><line x1="10" y1="10.5" x2="10" y2="15.5" stroke="currentColor" stroke-width="1.3"/></svg>'
  });
  registerTool('ratioDef5', {
    tier: 3, ref: 'Def.V.5',
    nameCs: 'Eudoxovo kritérium', nameEn: "Eudoxus' criterion",
    descCs: 'Stejný poměr: m·A ⋚ n·B ⇔ m·C ⋚ n·D (Def. V.5)', descEn: 'Same ratio: m·A ⋚ n·B ⇔ m·C ⋚ n·D',
    builtFrom: ['equimultiple'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="5" cy="7" r="1.5" fill="currentColor"/><circle cx="5" cy="13" r="1.5" fill="currentColor"/><line x1="8" y1="8.5" x2="12" y2="8.5" stroke="currentColor" stroke-width="1.6"/><line x1="8" y1="11.5" x2="12" y2="11.5" stroke="currentColor" stroke-width="1.6"/><circle cx="15" cy="7" r="1.5" fill="currentColor"/><circle cx="15" cy="13" r="1.5" fill="currentColor"/></svg>'
  });
  registerTool('ratioDef7', {
    tier: 3, ref: 'Def.V.7',
    nameCs: 'Větší poměr', nameEn: 'Greater ratio',
    descCs: 'A:B > C:D ⇔ ∃m,n: m·A > n·B ∧ m·C ≤ n·D (Def. V.7)', descEn: 'Greater ratio witness (Def. V.7)',
    builtFrom: ['equimultiple'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polyline points="5,5 15,10 5,15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  });
  registerTool('ratioTrans', {
    tier: 3, ref: 'V.11',
    nameCs: 'Tranzitivita poměrů', nameEn: 'Ratio transitivity',
    descCs: 'Poměry rovné témuž jsou si rovny (V.11)', descEn: 'Ratios same with the same are same (V.11)',
    builtFrom: ['ratioDef5'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="3" y1="7" x2="17" y2="7" stroke="currentColor" stroke-width="1.6"/><line x1="3" y1="13" x2="17" y2="13" stroke="currentColor" stroke-width="1.6"/></svg>'
  });
  registerTool('alternando', {
    tier: 3, ref: 'V.16',
    nameCs: 'Střídavá úměra', nameEn: 'Alternando',
    descCs: 'A:B = C:D ⇒ A:C = B:D (V.16)', descEn: 'A:B = C:D ⇒ A:C = B:D (V.16)',
    builtFrom: ['ratioDef5'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M4,6 L16,14 M16,6 L4,14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  });
  registerTool('separando', {
    tier: 3, ref: 'V.17',
    nameCs: 'Rozdílová úměra', nameEn: 'Separando',
    descCs: '(A+B):B = (C+D):D ⇒ A:B = C:D (V.17)', descEn: '(A+B):B = (C+D):D ⇒ A:B = C:D (V.17)',
    builtFrom: ['ratioDef5'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" stroke-width="1.8"/><line x1="11" y1="5" x2="11" y2="15" stroke="currentColor" stroke-width="1.6"/></svg>'
  });
  registerTool('componendo', {
    tier: 3, ref: 'V.18',
    nameCs: 'Součtová úměra', nameEn: 'Componendo',
    descCs: 'A:B = C:D ⇒ (A+B):B = (C+D):D (V.18)', descEn: 'A:B = C:D ⇒ (A+B):B = (C+D):D (V.18)',
    builtFrom: ['separando'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" stroke-width="1.8"/><line x1="10" y1="5" x2="10" y2="15" stroke="currentColor" stroke-width="1.8"/></svg>'
  });
  registerTool('exAequali', {
    tier: 3, ref: 'V.22',
    nameCs: 'Poměr krajních členů', nameEn: 'Ex aequali',
    descCs: 'A:B = D:E, B:C = E:F ⇒ A:C = D:F (V.22–23)', descEn: 'Chain ratios ex aequali (V.22–23)',
    builtFrom: ['ratioDef5'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M3,14 Q10,3 17,14" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="3" cy="14" r="1.8" fill="currentColor"/><circle cx="17" cy="14" r="1.8" fill="currentColor"/></svg>'
  });
  registerTool('thalesParallel', {
    tier: 3, ref: 'VI.2',
    nameCs: 'Thaletova věta (rovnoběžka)', nameEn: 'Parallel proportionality',
    descCs: 'Rovnoběžka se stranou dělí strany trojúhelníku v témže poměru (VI.2)', descEn: 'Line parallel to a triangle side cuts the sides proportionally (VI.2)',
    builtFrom: ['parallel', 'ratioDef5'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="10,3 3,17 17,17" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="6.5" y1="10" x2="13.5" y2="10" stroke="currentColor" stroke-width="1.8"/></svg>'
  });
  registerTool('simAA', {
    tier: 3, ref: 'VI.4',
    nameCs: 'Podobnost uu', nameEn: 'AA similarity',
    descCs: 'Rovnoúhlé trojúhelníky mají úměrné strany (VI.4)', descEn: 'Equiangular triangles have proportional sides (VI.4)',
    builtFrom: ['parallelAngles', 'thalesParallel'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="2,16 7,6 12,16" fill="none" stroke="currentColor" stroke-width="1.5"/><polygon points="11,16 14.5,9 18,16" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
  });
  registerTool('simSSS', {
    tier: 3, ref: 'VI.5',
    nameCs: 'Podobnost sss', nameEn: 'SSS similarity',
    descCs: 'Úměrné strany ⇒ rovnoúhlé podobné trojúhelníky (VI.5)', descEn: 'Proportional sides imply equiangular triangles (VI.5)',
    builtFrom: ['copyAngle', 'simAA', 'congrSSS'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="2,16 8,4 14,16" fill="none" stroke="currentColor" stroke-width="1.5"/><polygon points="11,16 14.5,9 18,16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 1.5"/></svg>'
  });
  registerTool('simSAS', {
    tier: 3, ref: 'VI.6',
    nameCs: 'Podobnost sus', nameEn: 'SAS similarity',
    descCs: 'Shodný úhel a úměrné přilehlé strany ⇒ podobnost (VI.6)', descEn: 'Equal angle with proportional enclosing sides ⇒ similarity (VI.6)',
    builtFrom: ['copyAngle', 'simAA', 'congrSAS'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M3,16 L8,5 L14,16" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5,14 A4,4 0 0,1 10,14" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'
  });
  registerTool('euclidAlt', {
    tier: 3, ref: 'VI.8',
    nameCs: 'Eukleidovy věty o výšce', nameEn: 'Right-triangle altitude',
    descCs: 'Výška na přeponu dělí pravoúhlý trojúhelník na dva podobné (VI.8)', descEn: 'Altitude to hypotenuse creates two similar right triangles (VI.8)',
    builtFrom: ['perpDrop', 'simAA'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="3,16 17,16 8,5" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="8" y1="5" x2="8" y2="16" stroke="currentColor" stroke-width="1.7"/></svg>'
  });
  registerTool('cutPart', {
    tier: 3, ref: 'VI.9',
    nameCs: 'Dělení úsečky na díly', nameEn: 'Divide segment',
    descCs: 'Odříznutí předepsaného dílu či dělení v daném poměru (VI.9–10)', descEn: 'Cut off prescribed part or divide similarly (VI.9–10)',
    builtFrom: ['parallel', 'thalesParallel'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="15" x2="18" y2="15" stroke="currentColor" stroke-width="1.8"/><line x1="7" y1="12" x2="7" y2="18" stroke="currentColor" stroke-width="1.5"/><line x1="12" y1="12" x2="12" y2="18" stroke="currentColor" stroke-width="1.5"/></svg>'
  });
  registerTool('fourthProp', {
    tier: 3, ref: 'VI.12',
    nameCs: 'Třetí / čtvrtá úměrná', nameEn: 'Third / fourth proportional',
    descCs: 'Konstrukce x pro a:b = c:x pomocí rovnoběžky (VI.11–12)', descEn: 'Construct x with a:b = c:x via parallel line (VI.11–12)',
    builtFrom: ['parallel', 'thalesParallel'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M3,16 L17,16 M3,16 L15,4" stroke="currentColor" stroke-width="1.5"/><line x1="9" y1="10" x2="10" y2="16" stroke="currentColor" stroke-width="1.5"/><line x1="14" y1="5" x2="16" y2="16" stroke="currentColor" stroke-width="1.7"/></svg>'
  });
  registerTool('meanProp', {
    tier: 3, ref: 'VI.13',
    nameCs: 'Střední úměrná (√ab)', nameEn: 'Mean proportional (√ab)',
    descCs: 'Kolmice k průměru v půlkružnici dává geometrický průměr (VI.13)', descEn: 'Perpendicular to diameter in semicircle gives √(ab) (VI.13)',
    builtFrom: ['compass', 'perpAt', 'thales', 'euclidAlt'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M2,15 A8,8 0 0,1 18,15 Z" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="12" y1="15" x2="12" y2="7.3" stroke="currentColor" stroke-width="1.8"/></svg>'
  });
  registerTool('simPoly', {
    tier: 3, ref: 'VI.18',
    nameCs: 'Podobný mnohoúhelník', nameEn: 'Similar polygon',
    descCs: 'Sestrojení podobného a stejně položeného obrazce na úsečce (VI.18, VI.25)', descEn: 'Construct similar and similarly situated polygon on a segment (VI.18, VI.25)',
    builtFrom: ['copyAngle', 'simAA'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="2,16 4,7 10,4 12,16" fill="none" stroke="currentColor" stroke-width="1.4"/><polygon points="11,16 12.5,10 16.5,8 18,16" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
  });
  registerTool('simArea', {
    tier: 3, ref: 'VI.19',
    nameCs: 'Poměr obsahů (k²)', nameEn: 'Duplicate ratio of areas',
    descCs: 'Podobné útvary mají obsahy v poměru čtverců stran (VI.19–22)', descEn: 'Similar figures are in the duplicate ratio (k²) of sides (VI.19–22)',
    builtFrom: ['simAA', 'fourthProp'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><rect x="2" y="10" width="6" height="6" fill="currentColor" opacity="0.3" stroke="currentColor" stroke-width="1.3"/><rect x="10" y="6" width="8" height="10" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="1.5"/></svg>'
  });
  registerTool('applyDeficit', {
    tier: 3, ref: 'VI.28',
    nameCs: 'Přiložení s defektem / přebytkem', nameEn: 'Elliptic / hyperbolic application',
    descCs: 'Geometrické řešení kvadratické rovnice přiložením plochy (VI.27–29)', descEn: 'Geometric quadratic solver by application of areas (VI.27–29)',
    builtFrom: ['simPoly', 'complements', 'meanProp'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><rect x="2" y="5" width="16" height="10" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="12" y="5" width="6" height="10" fill="currentColor" opacity="0.25" stroke="currentColor" stroke-width="1.2"/></svg>'
  });
  registerTool('genPythagoras', {
    tier: 3, ref: 'VI.31',
    nameCs: 'Zobecněný Pythagoras', nameEn: 'Generalized Pythagoras',
    descCs: 'Libovolný podobný útvar na přeponě = součet útvarů na odvěsnách (VI.31)', descEn: 'Any similar figure on hypotenuse equals sum on legs (VI.31)',
    builtFrom: ['euclidAlt', 'simArea'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="6,14 15,14 6,6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6,14 A4.5,4.5 0 0,0 15,14" fill="currentColor" opacity="0.25" stroke="currentColor" stroke-width="1.2"/></svg>'
  });
  registerTool('euclidAlg', {
    tier: 3, ref: 'VII.2',
    nameCs: 'Eukleidův algoritmus (NSD)', nameEn: 'Euclidean Algorithm (GCD)',
    descCs: 'Střídavé odčítání menšího od většího pro nalezení NSD(a, b) (VII.1–3)', descEn: 'Repeated subtraction (anthyphairesis) to find GCD(a, b) (VII.1–3)',
    builtFrom: ['divides'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="6" x2="18" y2="6" stroke="currentColor" stroke-width="2"/><line x1="2" y1="11" x2="12" y2="11" stroke="currentColor" stroke-width="2"/><line x1="2" y1="16" x2="6" y2="16" stroke="currentColor" stroke-width="2.2"/></svg>'
  });
  registerTool('divides', {
    tier: 2, ref: 'Def.VII.3',
    nameCs: 'Dělitelnost / díl (d ∣ n)', nameEn: 'Divisibility / part (d ∣ n)',
    descCs: 'Číslo d měří (dělí beze zbytku) číslo n, n = k·d (Def. VII.3–5)', descEn: 'Number d measures n exactly, n = k·d (Def. VII.3–5)',
    builtFrom: [],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="10" x2="18" y2="10" stroke="currentColor" stroke-width="1.8"/><line x1="6" y1="6" x2="6" y2="14" stroke="currentColor" stroke-width="1.5"/><line x1="10" y1="6" x2="10" y2="14" stroke="currentColor" stroke-width="1.5"/><line x1="14" y1="6" x2="14" y2="14" stroke="currentColor" stroke-width="1.5"/></svg>'
  });
  registerTool('ratioN', {
    tier: 3, ref: 'Def.VII.20',
    nameCs: 'Úměrnost čísel', nameEn: 'Number proportion',
    descCs: 'Diskrétní úměrnost přirozených čísel A:B = C:D (Def. VII.20, VII.11–19)', descEn: 'Discrete proportionality of integers A:B = C:D (Def. VII.20, VII.11–19)',
    builtFrom: ['divides'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="6" cy="7" r="1.6" fill="currentColor"/><circle cx="6" cy="13" r="1.6" fill="currentColor"/><circle cx="14" cy="7" r="1.6" fill="currentColor"/><circle cx="14" cy="13" r="1.6" fill="currentColor"/></svg>'
  });
  registerTool('alternandoN', {
    tier: 3, ref: 'VII.13',
    nameCs: 'Střídavá úměra čísel', nameEn: 'Integer alternando',
    descCs: 'A:B = C:D ⇒ A:C = B:D pro přirozená čísla (VII.9–13)', descEn: 'A:B = C:D ⇒ A:C = B:D for integers (VII.9–13)',
    builtFrom: ['divides', 'ratioN'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M4,6 L16,14 M16,6 L4,14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  });
  registerTool('multN', {
    tier: 3, ref: 'VII.16',
    nameCs: 'Násobení & komutativita', nameEn: 'Multiplication & commutativity',
    descCs: 'Součin přirozených čísel A·B = B·A a křížové pravidlo (VII.15–19)', descEn: 'Integer product A·B = B·A and cross-multiplication (VII.15–19)',
    builtFrom: ['divides'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><rect x="3" y="4" width="14" height="12" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="7.7" y1="4" x2="7.7" y2="16" stroke="currentColor" stroke-width="1"/><line x1="12.3" y1="4" x2="12.3" y2="16" stroke="currentColor" stroke-width="1"/><line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" stroke-width="1"/></svg>'
  });
  registerTool('leastRatio', {
    tier: 3, ref: 'VII.20',
    nameCs: 'Nejmenší zástupci poměru', nameEn: 'Least numbers in ratio',
    descCs: 'Základní tvar poměru dělí všechny rovné poměry (VII.20–22, VII.33)', descEn: 'Lowest-terms ratio divides all equal integer ratios (VII.20–22, VII.33)',
    builtFrom: ['ratioN', 'euclidAlg'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="3" y1="14" x2="9" y2="14" stroke="currentColor" stroke-width="2.2"/><line x1="3" y1="7" x2="17" y2="7" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2"/></svg>'
  });
  registerTool('coprime', {
    tier: 3, ref: 'Def.VII.12',
    nameCs: 'Nesoudělnost (NSD = 1)', nameEn: 'Coprimality (GCD = 1)',
    descCs: 'Čísla s jediným společným dělitelem 1 (Def. VII.12, VII.21–28)', descEn: 'Numbers whose only common measure is the unit (Def. VII.12, VII.21–28)',
    builtFrom: ['euclidAlg'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="7" cy="10" r="4.5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="13" cy="10" r="4.5" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="10" y="12.5" text-anchor="middle" font-size="7" font-weight="700" fill="currentColor">1</text></svg>'
  });
  registerTool('primeDef', {
    tier: 2, ref: 'Def.VII.11',
    nameCs: 'Prvočíslo (kmenné číslo)', nameEn: 'Prime number',
    descCs: 'Číslo dělitelné jen jednotkou a sebou samým (Def. VII.11, VII.29–32)', descEn: 'Number measured by an unit alone (Def. VII.11, VII.29–32)',
    builtFrom: ['divides'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="10,2 17,7 14.5,16 5.5,16 3,7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
  });
  registerTool('euclidLemma', {
    tier: 3, ref: 'VII.30',
    nameCs: 'Eukleidovo lemma', nameEn: "Euclid's Lemma",
    descCs: 'Prvočíslo dělící součin A·B dělí A nebo B (VII.30)', descEn: 'Prime dividing A·B divides A or B (VII.30)',
    builtFrom: ['primeDef', 'leastRatio', 'multN'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M10,3 L10,9 M10,9 L4,16 M10,9 L16,16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
  });
  registerTool('lcmAlg', {
    tier: 3, ref: 'VII.34',
    nameCs: 'Nejmenší společný násobek (NSN)', nameEn: 'Least Common Multiple (LCM)',
    descCs: 'Konstrukce NSN(a, b) = a·b / NSD(a, b) a NSN(a, b, c) (VII.34–39)', descEn: 'Construct LCM(a, b) and LCM(a, b, c) (VII.34–39)',
    builtFrom: ['leastRatio', 'multN'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="6" x2="8" y2="6" stroke="currentColor" stroke-width="1.8"/><line x1="2" y1="11" x2="11" y2="11" stroke="currentColor" stroke-width="1.8"/><line x1="2" y1="16" x2="18" y2="16" stroke="currentColor" stroke-width="2.2"/></svg>'
  });
  registerTool('geomProg', {
    tier: 3, ref: 'VIII.2',
    nameCs: 'Geometrická posloupnost', nameEn: 'Continued proportion',
    descCs: 'Nejmenší spojitě úměrná řada aⁿ⁻¹, aⁿ⁻²b, …, bⁿ⁻¹ (VIII.1–10)', descEn: 'Least numbers in continued proportion aⁿ⁻¹, …, bⁿ⁻¹ (VIII.1–10)',
    builtFrom: ['leastRatio', 'multN'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><rect x="2" y="13" width="3" height="4" fill="currentColor"/><rect x="6.5" y="10" width="3" height="7" fill="currentColor"/><rect x="11" y="6.5" width="3" height="10.5" fill="currentColor"/><rect x="15.5" y="2.5" width="3" height="14.5" fill="currentColor"/></svg>'
  });
  registerTool('squareCube', {
    tier: 3, ref: 'VIII.11',
    nameCs: 'Čtverce a krychle (a², a³)', nameEn: 'Squares & cubes (a², a³)',
    descCs: 'Střední úměrné a dělitelnost čtvercových a krychlových čísel (VIII.11–17, 22–25)', descEn: 'Mean proportionals & divisibility of squares and cubes (VIII.11–17, 22–25)',
    builtFrom: ['geomProg', 'multN'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><rect x="3" y="7" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3,7 L7,3 L15,3 L15,11 L11,15 M11,7 L15,3" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'
  });
  registerTool('simNum', {
    tier: 3, ref: 'VIII.18',
    nameCs: 'Podobná rovinná / tělesová čísla', nameEn: 'Similar plane / solid numbers',
    descCs: 'Podobná čísla s 1 či 2 středními úměrnými a poměrem čtverců/krychlí (VIII.18–27)', descEn: 'Similar plane/solid numbers with 1 or 2 mean proportionals (VIII.18–27)',
    builtFrom: ['squareCube', 'ratioN'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><rect x="2" y="10" width="6" height="6" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="10" y="6" width="8" height="10" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
  });
  registerTool('uniqueFactor', {
    tier: 3, ref: 'IX.14',
    nameCs: 'Jednoznačnost prvočíselného rozkladu', nameEn: 'Unique prime factorization',
    descCs: 'Základní věta aritmetiky: nejmenší násobek prvočísel nemá žádného jiného prvočíselného dělitele (IX.13–14)', descEn: 'Fundamental theorem of arithmetic: least multiple of primes has no other prime divisor (IX.13–14)',
    builtFrom: ['primeDef', 'euclidLemma'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="4" r="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="5" cy="15" r="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="15" cy="15" r="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="9" y1="6" x2="6" y2="13" stroke="currentColor" stroke-width="1.4"/><line x1="11" y1="6" x2="14" y2="13" stroke="currentColor" stroke-width="1.4"/></svg>'
  });
  registerTool('infPrimes', {
    tier: 3, ref: 'IX.20',
    nameCs: 'Nekonečnost prvočísel', nameEn: 'Infinitude of primes',
    descCs: 'Eukleidova konstrukce nového prvočísla z nsn(p₁,…,pₖ) + 1 (IX.20)', descEn: 'Euclid construction of a new prime from lcm(p₁,…,pₖ) + 1 (IX.20)',
    builtFrom: ['primeDef', 'lcmAlg'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M5,10 C5,7 8,7 10,10 C12,13 15,13 15,10 C15,7 12,7 10,10 C8,13 5,13 5,10 Z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
  });
  registerTool('parityArith', {
    tier: 2, ref: 'IX.21',
    nameCs: 'Aritmetika parity (sudá / lichá)', nameEn: 'Parity arithmetic (even / odd)',
    descCs: 'Součet, rozdíl, součin a klasifikace sudých, lichých, sudosudých a sudolichých čísel (IX.21–34)', descEn: 'Sum, difference, product and classification of even, odd, even-times even/odd numbers (IX.21–34)',
    builtFrom: ['divides'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><rect x="2" y="5" width="7" height="10" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="11" y="5" width="7" height="10" fill="currentColor" opacity="0.25" stroke="currentColor" stroke-width="1.5"/></svg>'
  });
  registerTool('geomSeries', {
    tier: 3, ref: 'IX.35',
    nameCs: 'Součet geometrické řady', nameEn: 'Geometric series sum',
    descCs: 'Úměra (a₂ − a₁) : a₁ = (aₙ − a₁) : (a₁ + … + aₙ₋₁) pro součet geometrické posloupnosti (IX.35)', descEn: 'Proportion (a₂ − a₁) : a₁ = (aₙ − a₁) : (a₁ + … + aₙ₋₁) for geometric series sum (IX.35)',
    builtFrom: ['geomProg', 'separando'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="16" x2="18" y2="16" stroke="currentColor" stroke-width="1.4"/><rect x="3" y="13" width="3" height="3" fill="currentColor"/><rect x="8" y="10" width="3" height="6" fill="currentColor"/><rect x="13" y="4" width="4" height="12" fill="currentColor"/></svg>'
  });
  registerTool('perfectNum', {
    tier: 3, ref: 'IX.36',
    nameCs: 'Dokonalé číslo 2ⁿ⁻¹(2ⁿ − 1)', nameEn: 'Perfect number 2ⁿ⁻¹(2ⁿ − 1)',
    descCs: 'Eukleidova věta: pro Mersennovo prvočíslo 2ⁿ − 1 je 2ⁿ⁻¹(2ⁿ − 1) rovno součtu svých vlastních dělitelů (IX.36)', descEn: 'Euclid theorem: when 2ⁿ − 1 is prime, 2ⁿ⁻¹(2ⁿ − 1) equals the sum of its proper divisors (IX.36)',
    builtFrom: ['geomSeries', 'uniqueFactor', 'primeDef'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="10,2 12.4,7.5 18,8 13.8,12 15,17.5 10,14.5 5,17.5 6.2,12 2,8 7.6,7.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
  });
  registerTool('exhaustion', {
    tier: 3, ref: 'X.1',
    nameCs: 'Princip vyčerpání (půlení)', nameEn: 'Method of exhaustion (halving)',
    descCs: 'Opakovaným odečítáním více než poloviny klesne veličina pod libovolnou menší veličinu (X.1)', descEn: 'Repeatedly subtracting more than half reduces any magnitude below any smaller given magnitude (X.1)',
    builtFrom: ['bisectSeg', 'ratioDef5'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="6" x2="18" y2="6" stroke="currentColor" stroke-width="1.8"/><line x1="2" y1="11" x2="10" y2="11" stroke="currentColor" stroke-width="1.6"/><line x1="2" y1="16" x2="6" y2="16" stroke="currentColor" stroke-width="1.4"/></svg>'
  });
  registerTool('antanairesis', {
    tier: 3, ref: 'X.2',
    nameCs: 'Antanairesis & největší společná míra', nameEn: 'Anthyphairesis & greatest common measure',
    descCs: 'Střídavé odčítání pro veličiny: nekonečné ⇔ nesouměřitelné (X.2), konečné ⇒ NSM (X.3–4)', descEn: 'Alternating subtraction of magnitudes: infinite ⇔ incommensurable (X.2), finite ⇒ GCM (X.3–4)',
    builtFrom: ['euclidAlg', 'exhaustion'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="6" x2="18" y2="6" stroke="currentColor" stroke-width="1.6"/><line x1="2" y1="11" x2="13" y2="11" stroke="currentColor" stroke-width="1.6"/><line x1="13" y1="11" x2="18" y2="11" stroke="currentColor" stroke-dasharray="2 2" stroke-width="1.4"/><line x1="2" y1="16" x2="7" y2="16" stroke="currentColor" stroke-width="1.6"/></svg>'
  });
  registerTool('commensurable', {
    tier: 3, ref: 'X.9',
    nameCs: 'Souměřitelnost (v délce a ve čtverci)', nameEn: 'Commensurability (in length & in square)',
    descCs: 'Souměřitelnost veličin podle poměru čísel a čtvercových čísel (Def.X.1–4, X.5–16)', descEn: 'Commensurability of magnitudes via ratios of numbers and square numbers (Def.X.1–4, X.5–16)',
    builtFrom: ['ratioN', 'squareCube'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><rect x="2" y="10" width="6" height="6" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="10" y="6" width="8" height="10" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="2" y1="4" x2="18" y2="4" stroke="currentColor" stroke-width="1.3"/></svg>'
  });
  registerTool('applyRectIrr', {
    tier: 3, ref: 'X.17',
    nameCs: 'Přikládání obdélníků (diskriminant)', nameEn: 'Application of rectangles (discriminant)',
    descCs: 'Přiložení obdélníku rovného čtvrtině čtverce s čtvercovým nedostatkem a kritérium souměřitelnosti částí (X.17–20)', descEn: 'Applying a rectangle equal to a quarter square deficient by a square and commensurability criterion (X.17–20)',
    builtFrom: ['applyDeficit', 'commensurable'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><rect x="2" y="5" width="11" height="10" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="13" y="9" width="5" height="6" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="1.3"/></svg>'
  });
  registerTool('medial', {
    tier: 3, ref: 'X.21',
    nameCs: 'Střední (mediální) úsečka a plocha', nameEn: 'Medial straight line & area',
    descCs: 'Iracionální úsečka, jejíž čtverec je roven obdélníku ze dvou jen ve čtverci souměřitelných racionálních úseček (X.21–35)', descEn: 'Irrational line whose square equals the rectangle of two rational lines commensurable in square only (X.21–35)',
    builtFrom: ['meanProp', 'commensurable'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M2,11 L5,11 L8,16 L12,4 L18,4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
  });
  registerTool('binomial', {
    tier: 3, ref: 'X.36',
    nameCs: 'Dvojčlenná (binomická) iracionála', nameEn: 'Binomial (additive) irrational',
    descCs: 'Součet dvou jen ve čtverci souměřitelných úseček (6 druhů dvojčlenek a součtových iracionál, X.36–72)', descEn: 'Sum of two lines commensurable in square only (6 orders of binomials & additive irrationals, X.36–72)',
    builtFrom: ['medial', 'applyRectIrr'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="10" x2="11" y2="10" stroke="currentColor" stroke-width="2"/><line x1="11" y1="10" x2="18" y2="10" stroke="currentColor" stroke-width="2" stroke-dasharray="3 2"/><line x1="11" y1="6" x2="11" y2="14" stroke="currentColor" stroke-width="1.3"/></svg>'
  });
  registerTool('apotome', {
    tier: 3, ref: 'X.73',
    nameCs: 'Úsečnicová (apotomová) iracionála', nameEn: 'Apotome (subtractive) irrational',
    descCs: 'Rozdíl dvou jen ve čtverci souměřitelných úseček (6 druhů úsečnic a nekonečnost iracionál, X.73–115)', descEn: 'Difference of two lines commensurable in square only (6 orders of apotomes & infinitude of irrationals, X.73–115)',
    builtFrom: ['medial', 'binomial'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="10" x2="12" y2="10" stroke="currentColor" stroke-width="2"/><line x1="12" y1="10" x2="18" y2="10" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 2"/><line x1="12" y1="6" x2="12" y2="14" stroke="currentColor" stroke-width="1.3"/></svg>'
  });
  registerTool('planePerp', {
    tier: 3, ref: 'XI.4',
    nameCs: 'Kolmost přímky a roviny v prostoru', nameEn: 'Line & plane perpendicularity in 3D',
    descCs: 'Kolmice na rovinu, spuštění/vztyčení kolmice a kolmé roviny (XI.1–13, XI.18–19)', descEn: 'Perpendicular from/to a plane and mutually perpendicular planes (XI.1–13, XI.18–19)',
    builtFrom: ['perpAt', 'perpDrop'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="2,15 6,11 18,11 14,15" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="10" y1="13" x2="10" y2="3" stroke="currentColor" stroke-width="1.8"/><polyline points="10,10 13,10 13,13" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'
  });
  registerTool('planeParallel', {
    tier: 3, ref: 'XI.14',
    nameCs: 'Rovnoběžnost přímek a rovin v prostoru', nameEn: 'Parallel lines & planes in 3D',
    descCs: 'Rovnoběžné roviny, jejich průsečnice a poměr úseků na příčkách (XI.6–10, XI.14–17)', descEn: 'Parallel planes, parallel intersections, and proportional transversal segments (XI.6–10, XI.14–17)',
    builtFrom: ['parallel', 'planePerp'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="2,9 6,5 18,5 14,9" fill="none" stroke="currentColor" stroke-width="1.4"/><polygon points="2,16 6,12 18,12 14,16" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
  });
  registerTool('solidAngle', {
    tier: 3, ref: 'XI.21',
    nameCs: 'Prostorový (mnohostěnný) úhel', nameEn: 'Solid (polyhedral) angle',
    descCs: 'Trojúhelníková nerovnost stěnových úhlů (< 360°) a konstrukce trojhranu (XI.20–23)', descEn: 'Sum of face angles of a convex solid angle < 4 right angles & trihedral construction (XI.20–23)',
    builtFrom: ['angleSum', 'planePerp'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="10" y1="3" x2="3" y2="16" stroke="currentColor" stroke-width="1.6"/><line x1="10" y1="3" x2="17" y2="16" stroke="currentColor" stroke-width="1.6"/><line x1="10" y1="3" x2="10" y2="17" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 2"/><polygon points="3,16 10,17 17,16" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'
  });
  registerTool('parallelepiped', {
    tier: 3, ref: 'XI.24',
    nameCs: 'Rovnoběžnostěn (objem a podobnost)', nameEn: 'Parallelepiped (volume & similarity)',
    descCs: 'Protilehlé stěny, rovnost objemů na stejné základně a výšce, trojnásobný poměr objemů (XI.24–37)', descEn: 'Opposite faces, equal volumes on equal bases & heights, triplicate ratio of similar solids (XI.24–37)',
    builtFrom: ['planeParallel', 'simArea'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><rect x="3" y="7" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.5"/><polygon points="3,7 7,3 17,3 13,7" fill="none" stroke="currentColor" stroke-width="1.4"/><polygon points="13,7 17,3 17,13 13,17" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
  });
  registerTool('prismVol', {
    tier: 3, ref: 'XI.39',
    nameCs: 'Trojboký hranol (polovina rovnoběžnostěnu)', nameEn: 'Triangular prism (half parallelepiped)',
    descCs: 'Dělení rovnoběžnostěnu na dva rovnoobjemové trojboké hranoly a srovnání hranolů (XI.28, XI.38–39)', descEn: 'Bisection of parallelepiped into two equal triangular prisms & prism volume comparison (XI.28, XI.38–39)',
    builtFrom: ['parallelepiped'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="3,16 13,16 8,8" fill="none" stroke="currentColor" stroke-width="1.5"/><polyline points="8,8 12,4 17,12 13,16" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
  });
  registerTool('circleExhaust', {
    tier: 3, ref: 'XII.2',
    nameCs: 'Vyčerpání kruhu vepsanými mnohoúhelníky', nameEn: 'Exhaustion of circle by inscribed polygons',
    descCs: 'Obsahy kruhů jsou v poměru čtverců průměrů S₁ : S₂ = d₁² : d₂² (XII.1–2)', descEn: 'Circles are to one another as the squares on their diameters S₁ : S₂ = d₁² : d₂² (XII.1–2)',
    builtFrom: ['exhaustion', 'simArea'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.5"/><polygon points="10,2.5 16.5,6.2 16.5,13.8 10,17.5 3.5,13.8 3.5,6.2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'
  });
  registerTool('pyramidVol', {
    tier: 3, ref: 'XII.7',
    nameCs: 'Objem jehlanu (⅓ hranolu)', nameEn: 'Pyramid volume (⅓ of prism)',
    descCs: 'Rozklad trojbokého hranolu na 3 rovnoobjemové jehlany (V = ⅓ S·h) a podobnost jehlanů (XII.3–9)', descEn: 'Decomposition of triangular prism into 3 equal pyramids (V = ⅓ S·h) & similar pyramids (XII.3–9)',
    builtFrom: ['prismVol', 'exhaustion'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="10,2.5 3,16 11,17.5" fill="none" stroke="currentColor" stroke-width="1.4"/><polygon points="10,2.5 11,17.5 17.5,14.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
  });
  registerTool('coneCylinder', {
    tier: 3, ref: 'XII.10',
    nameCs: 'Kužel a válec (⅓ objemu, kubický poměr)', nameEn: 'Cone & cylinder (⅓ volume, triplicate ratio)',
    descCs: 'Kužel je třetinou válce na téže základně a výšce; podobné kužele/válce v poměru d³ (XII.10–15)', descEn: 'Cone is one third of cylinder on same base & height; similar cones/cylinders in triplicate ratio (XII.10–15)',
    builtFrom: ['pyramidVol', 'circleExhaust'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><ellipse cx="10" cy="15.5" rx="6.5" ry="2" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="10" y1="3" x2="3.5" y2="15.5" stroke="currentColor" stroke-width="1.5"/><line x1="10" y1="3" x2="16.5" y2="15.5" stroke="currentColor" stroke-width="1.5"/></svg>'
  });
  registerTool('sphereVol', {
    tier: 3, ref: 'XII.18',
    nameCs: 'Objem koule (trojnásobný poměr průměru d³)', nameEn: 'Sphere volume (triplicate ratio of diameter d³)',
    descCs: 'Vepsání mnohostěnu mezi soustředné koule a kubický zákon objemů koulí V₁ : V₂ = d₁³ : d₂³ (XII.16–18)', descEn: 'Polyhedron between concentric spheres & cubic volume law V₁ : V₂ = d₁³ : d₂³ (XII.16–18)',
    builtFrom: ['pyramidVol', 'circleExhaust'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.5"/><ellipse cx="10" cy="10" rx="7.5" ry="2.6" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="2 1.5"/></svg>'
  });
  registerTool('goldenIdent', {
    tier: 3, ref: 'XIII.1',
    nameCs: 'Identity zlatého řezu (φ)', nameEn: 'Golden ratio identities (φ)',
    descCs: 'Kvadratické identity dělení vnějším a středním poměrem a souvislost s úsečnicí (XIII.1–6)', descEn: 'Quadratic identities of extreme & mean ratio and connection to apotomes (XIII.1–6)',
    builtFrom: ['goldenCut', 'apotome'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="10" x2="18" y2="10" stroke="currentColor" stroke-width="2"/><line x1="11.9" y1="6" x2="11.9" y2="14" stroke="currentColor" stroke-width="1.6"/></svg>'
  });
  registerTool('pentHexDec', {
    tier: 3, ref: 'XIII.10',
    nameCs: 'Pětiúhelník, šestiúhelník & desetiúhelník', nameEn: 'Pentagon, hexagon & decagon',
    descCs: 'Pravidelný 5-, 6- a 10-úhelník v kruhu a Pythagorův vztah s₅² = s₆² + s₁₀² (XIII.7–12)', descEn: 'Regular 5-, 6-, 10-gon in a circle & Pythagorean relation s₅² = s₆² + s₁₀² (XIII.7–12)',
    builtFrom: ['pentagon', 'goldenIdent'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="10,2.5 17,7.6 14.3,16 5.7,16 3,7.6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
  });
  registerTool('platonicSolid', {
    tier: 3, ref: 'XIII.13',
    nameCs: 'Platónské těleso vepsané do koule', nameEn: 'Platonic solid inscribed in a sphere',
    descCs: 'Konstrukce čtyřstěnu, osmistěnu, krychle, dvacetistěnu a dvanáctistěnu v kouli (XIII.13–17)', descEn: 'Construction of tetrahedron, octahedron, cube, icosahedron & dodecahedron in a sphere (XIII.13–17)',
    builtFrom: ['pentHexDec', 'solidAngle'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="10,2.5 3.5,10 10,17.5 16.5,10" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="3.5" y1="10" x2="16.5" y2="10" stroke="currentColor" stroke-width="1.1"/></svg>'
  });
  registerTool('fiveSolids', {
    tier: 3, ref: 'XIII.18',
    nameCs: 'Srovnání 5 Platónských hran (úplná klasifikace)', nameEn: 'Comparison of 5 Platonic edges (classification)',
    descCs: 'Srovnání všech 5 hran v jediném půlkruhu a důkaz, že existuje právě 5 pravidelných mnohostěnů (XIII.18)', descEn: 'Comparison of all 5 edges in one semicircle & proof that only 5 regular polyhedra exist (XIII.18)',
    builtFrom: ['platonicSolid', 'solidAngle'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M2,15 A8,8 0 0,1 18,15 Z" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="2" y1="15" x2="12" y2="7.3" stroke="currentColor" stroke-width="1.3"/><line x1="2" y1="15" x2="15" y2="9" stroke="currentColor" stroke-width="1.3"/></svg>'
  });
  registerTool('circleExhaust', {
    tier: 3, ref: 'XII.2',
    nameCs: 'Vyčerpání kruhu vepsanými mnohoúhelníky', nameEn: 'Exhaustion of circle by inscribed polygons',
    descCs: 'Obsahy kruhů jsou v poměru čtverců průměrů S₁ : S₂ = d₁² : d₂² (XII.1–2)', descEn: 'Circles are to one another as the squares on their diameters S₁ : S₂ = d₁² : d₂² (XII.1–2)',
    builtFrom: ['exhaustion', 'simArea'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.5"/><polygon points="10,2.5 16.5,6.2 16.5,13.8 10,17.5 3.5,13.8 3.5,6.2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'
  });
  registerTool('pyramidVol', {
    tier: 3, ref: 'XII.7',
    nameCs: 'Objem jehlanu (⅓ hranolu)', nameEn: 'Pyramid volume (⅓ of prism)',
    descCs: 'Rozklad trojbokého hranolu na 3 rovnoobjemové jehlany (V = ⅓ S·h) a podobnost jehlanů (XII.3–9)', descEn: 'Decomposition of triangular prism into 3 equal pyramids (V = ⅓ S·h) & similar pyramids (XII.3–9)',
    builtFrom: ['prismVol', 'exhaustion'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="10,2.5 3,16 11,17.5" fill="none" stroke="currentColor" stroke-width="1.4"/><polygon points="10,2.5 11,17.5 17.5,14.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
  });
  registerTool('coneCylinder', {
    tier: 3, ref: 'XII.10',
    nameCs: 'Kužel a válec (⅓ objemu, kubický poměr)', nameEn: 'Cone & cylinder (⅓ volume, triplicate ratio)',
    descCs: 'Kužel je třetinou válce na téže základně a výšce; podobné kužele/válce v poměru d³ (XII.10–15)', descEn: 'Cone is one third of cylinder on same base & height; similar cones/cylinders in triplicate ratio (XII.10–15)',
    builtFrom: ['pyramidVol', 'circleExhaust'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><ellipse cx="10" cy="15.5" rx="6.5" ry="2" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="10" y1="3" x2="3.5" y2="15.5" stroke="currentColor" stroke-width="1.5"/><line x1="10" y1="3" x2="16.5" y2="15.5" stroke="currentColor" stroke-width="1.5"/></svg>'
  });
  registerTool('sphereVol', {
    tier: 3, ref: 'XII.18',
    nameCs: 'Objem koule (trojnásobný poměr průměru d³)', nameEn: 'Sphere volume (triplicate ratio of diameter d³)',
    descCs: 'Vepsání mnohostěnu mezi soustředné koule a kubický zákon objemů koulí V₁ : V₂ = d₁³ : d₂³ (XII.16–18)', descEn: 'Polyhedron between concentric spheres & cubic volume law V₁ : V₂ = d₁³ : d₂³ (XII.16–18)',
    builtFrom: ['pyramidVol', 'circleExhaust'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.5"/><ellipse cx="10" cy="10" rx="7.5" ry="2.6" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="2 1.5"/></svg>'
  });
  registerTool('goldenIdent', {
    tier: 3, ref: 'XIII.1',
    nameCs: 'Identity zlatého řezu (φ)', nameEn: 'Golden ratio identities (φ)',
    descCs: 'Kvadratické identity dělení vnějším a středním poměrem a souvislost s úsečnicí (XIII.1–6)', descEn: 'Quadratic identities of extreme & mean ratio and connection to apotomes (XIII.1–6)',
    builtFrom: ['goldenCut', 'apotome'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><line x1="2" y1="10" x2="18" y2="10" stroke="currentColor" stroke-width="2"/><line x1="11.9" y1="6" x2="11.9" y2="14" stroke="currentColor" stroke-width="1.6"/></svg>'
  });
  registerTool('pentHexDec', {
    tier: 3, ref: 'XIII.10',
    nameCs: 'Pětiúhelník, šestiúhelník & desetiúhelník', nameEn: 'Pentagon, hexagon & decagon',
    descCs: 'Pravidelný 5-, 6- a 10-úhelník v kruhu a Pythagorův vztah s₅² = s₆² + s₁₀² (XIII.7–12)', descEn: 'Regular 5-, 6-, 10-gon in a circle & Pythagorean relation s₅² = s₆² + s₁₀² (XIII.7–12)',
    builtFrom: ['pentagon', 'goldenIdent'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="10,2.5 17,7.6 14.3,16 5.7,16 3,7.6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
  });
  registerTool('platonicSolid', {
    tier: 3, ref: 'XIII.13',
    nameCs: 'Platónské těleso vepsané do koule', nameEn: 'Platonic solid inscribed in a sphere',
    descCs: 'Konstrukce čtyřstěnu, osmistěnu, krychle, dvacetistěnu a dvanáctistěnu v kouli (XIII.13–17)', descEn: 'Construction of tetrahedron, octahedron, cube, icosahedron & dodecahedron in a sphere (XIII.13–17)',
    builtFrom: ['pentHexDec', 'solidAngle'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><polygon points="10,2.5 3.5,10 10,17.5 16.5,10" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="3.5" y1="10" x2="16.5" y2="10" stroke="currentColor" stroke-width="1.1"/></svg>'
  });
  registerTool('fiveSolids', {
    tier: 3, ref: 'XIII.18',
    nameCs: 'Srovnání 5 Platónských hran (úplná klasifikace)', nameEn: 'Comparison of 5 Platonic edges (classification)',
    descCs: 'Srovnání všech 5 hran v jediném půlkruhu a důkaz, že existuje právě 5 pravidelných mnohostěnů (XIII.18)', descEn: 'Comparison of all 5 edges in one semicircle & proof that only 5 regular polyhedra exist (XIII.18)',
    builtFrom: ['platonicSolid', 'solidAngle'],
    icon: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M2,15 A8,8 0 0,1 18,15 Z" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="2" y1="15" x2="12" y2="7.3" stroke="currentColor" stroke-width="1.3"/><line x1="2" y1="15" x2="15" y2="9" stroke="currentColor" stroke-width="1.3"/></svg>'
  });

  // Reference-ID -> tool mapping for automatic step-tool inference across all propositions
  const REF_TO_TOOL = {
    'I.Post.1': 'ruler', 'I.Post.2': 'ruler', 'Post.1': 'ruler', 'Post.2': 'ruler',
    'I.Post.3': 'compass', 'Post.3': 'compass',
    'I.1': 'equilateral', 'I.2': 'transferSeg', 'I.3': 'transferSeg',
    'I.4': 'congrSAS', 'I.8': 'congrSSS',
    'I.9': 'bisectAngle', 'I.10': 'bisectSeg', 'I.11': 'perpAt', 'I.12': 'perpDrop',
    'I.23': 'copyAngle', 'I.26': 'congrASA', 'I.29': 'parallelAngles',
    'I.31': 'parallel', 'I.32': 'angleSum', 'I.43': 'complements',
    'I.46': 'squareOn', 'I.47': 'pythagoras',
    'II.11': 'goldenCut', 'III.1': 'findCenter', 'III.16': 'tangentAt',
    'III.17': 'tangentFrom', 'III.30': 'bisectArc', 'III.31': 'thales', 'III.32': 'altSegment',
    'IV.1': 'fitChord', 'IV.5': 'circumcircle', 'IV.10': 'goldenTri', 'IV.11': 'pentagon',
    'Def.V.5': 'ratioDef5', 'V.Def.5': 'ratioDef5', 'Def.V.7': 'ratioDef7', 'V.Def.7': 'ratioDef7',
    'V.1': 'equimultiple', 'V.2': 'equimultiple', 'V.3': 'equimultiple', 'V.4': 'ratioDef5',
    'V.5': 'equimultiple', 'V.6': 'equimultiple', 'V.7': 'ratioDef5', 'V.8': 'ratioDef7',
    'V.9': 'ratioDef5', 'V.10': 'ratioDef7', 'V.11': 'ratioTrans', 'V.12': 'ratioDef5',
    'V.13': 'ratioDef7', 'V.14': 'ratioDef5', 'V.15': 'equimultiple',
    'V.16': 'alternando', 'V.17': 'separando', 'V.18': 'componendo', 'V.19': 'separando',
    'V.20': 'exAequali', 'V.21': 'exAequali', 'V.22': 'exAequali', 'V.23': 'exAequali',
    'V.24': 'componendo', 'V.25': 'separando',
    'Def.VI.1': 'simPoly', 'VI.Def.1': 'simPoly', 'Def.VI.3': 'goldenCut', 'VI.Def.3': 'goldenCut',
    'VI.1': 'simArea', 'VI.2': 'thalesParallel', 'VI.3': 'thalesParallel',
    'VI.4': 'simAA', 'VI.5': 'simSSS', 'VI.6': 'simSAS', 'VI.7': 'simAA', 'VI.8': 'euclidAlt',
    'VI.9': 'cutPart', 'VI.10': 'cutPart', 'VI.11': 'fourthProp', 'VI.12': 'fourthProp', 'VI.13': 'meanProp',
    'VI.14': 'simArea', 'VI.15': 'simArea', 'VI.16': 'simArea', 'VI.17': 'meanProp',
    'VI.18': 'simPoly', 'VI.19': 'simArea', 'VI.20': 'simArea', 'VI.21': 'simPoly',
    'VI.22': 'simArea', 'VI.23': 'simArea', 'VI.24': 'simPoly', 'VI.25': 'simPoly',
    'VI.26': 'simPoly', 'VI.27': 'applyDeficit', 'VI.28': 'applyDeficit', 'VI.29': 'applyDeficit',
    'VI.30': 'goldenCut', 'VI.31': 'genPythagoras', 'VI.32': 'simSAS', 'VI.33': 'ratioDef5',
    'Def.VII.3': 'divides', 'Def.VII.11': 'primeDef', 'Def.VII.12': 'coprime', 'Def.VII.20': 'ratioN',
    'VII.1': 'euclidAlg', 'VII.2': 'euclidAlg', 'VII.3': 'euclidAlg', 'VII.4': 'divides',
    'VII.5': 'divides', 'VII.6': 'divides', 'VII.7': 'divides', 'VII.8': 'divides',
    'VII.9': 'alternandoN', 'VII.10': 'alternandoN', 'VII.11': 'ratioN', 'VII.12': 'ratioN',
    'VII.13': 'alternandoN', 'VII.14': 'ratioN', 'VII.15': 'multN', 'VII.16': 'multN',
    'VII.17': 'multN', 'VII.18': 'multN', 'VII.19': 'ratioN', 'VII.20': 'leastRatio',
    'VII.21': 'coprime', 'VII.22': 'coprime', 'VII.23': 'coprime', 'VII.24': 'coprime',
    'VII.25': 'coprime', 'VII.26': 'coprime', 'VII.27': 'coprime', 'VII.28': 'coprime',
    'VII.29': 'primeDef', 'VII.30': 'euclidLemma', 'VII.31': 'primeDef', 'VII.32': 'primeDef',
    'VII.33': 'leastRatio', 'VII.34': 'lcmAlg', 'VII.35': 'lcmAlg', 'VII.36': 'lcmAlg',
    'VII.37': 'divides', 'VII.38': 'divides', 'VII.39': 'lcmAlg',
    'VIII.1': 'geomProg', 'VIII.2': 'geomProg', 'VIII.3': 'geomProg', 'VIII.4': 'lcmAlg',
    'VIII.5': 'ratioN', 'VIII.6': 'geomProg', 'VIII.7': 'geomProg', 'VIII.8': 'geomProg',
    'VIII.9': 'geomProg', 'VIII.10': 'geomProg', 'VIII.11': 'squareCube', 'VIII.12': 'squareCube',
    'VIII.13': 'geomProg', 'VIII.14': 'squareCube', 'VIII.15': 'squareCube', 'VIII.16': 'squareCube',
    'VIII.17': 'squareCube', 'VIII.18': 'simNum', 'VIII.19': 'simNum', 'VIII.20': 'simNum',
    'VIII.21': 'simNum', 'VIII.22': 'squareCube', 'VIII.23': 'squareCube', 'VIII.24': 'squareCube',
    'VIII.25': 'squareCube', 'VIII.26': 'simNum', 'VIII.27': 'simNum',
    'IX.1': 'simNum', 'IX.2': 'simNum', 'IX.3': 'squareCube', 'IX.4': 'squareCube',
    'IX.5': 'squareCube', 'IX.6': 'squareCube', 'IX.7': 'simNum', 'IX.8': 'geomProg',
    'IX.9': 'geomProg', 'IX.10': 'geomProg', 'IX.11': 'geomProg', 'IX.12': 'primeDef',
    'IX.13': 'uniqueFactor', 'IX.14': 'uniqueFactor', 'IX.15': 'coprime', 'IX.16': 'coprime',
    'IX.17': 'coprime', 'IX.18': 'ratioN', 'IX.19': 'ratioN', 'IX.20': 'infPrimes',
    'IX.21': 'parityArith', 'IX.22': 'parityArith', 'IX.23': 'parityArith', 'IX.24': 'parityArith',
    'IX.25': 'parityArith', 'IX.26': 'parityArith', 'IX.27': 'parityArith', 'IX.28': 'parityArith',
    'IX.29': 'parityArith', 'IX.30': 'parityArith', 'IX.31': 'parityArith', 'IX.32': 'parityArith',
    'IX.33': 'parityArith', 'IX.34': 'parityArith', 'IX.35': 'geomSeries', 'IX.36': 'perfectNum',
    'Def.X.1': 'commensurable', 'Def.X.2': 'commensurable', 'Def.X.3': 'commensurable', 'Def.X.4': 'commensurable',
    'X.Def.1': 'commensurable', 'X.Def.2': 'commensurable', 'X.Def.3': 'commensurable', 'X.Def.4': 'commensurable',
    'X.1': 'exhaustion', 'X.2': 'antanairesis', 'X.3': 'antanairesis', 'X.4': 'antanairesis',
    'X.5': 'commensurable', 'X.6': 'commensurable', 'X.7': 'commensurable', 'X.8': 'commensurable',
    'X.9': 'commensurable', 'X.10': 'commensurable', 'X.11': 'commensurable', 'X.12': 'commensurable',
    'X.13': 'commensurable', 'X.14': 'commensurable', 'X.15': 'commensurable', 'X.16': 'commensurable',
    'X.17': 'applyRectIrr', 'X.18': 'applyRectIrr', 'X.19': 'applyRectIrr', 'X.20': 'applyRectIrr'
  };
  for (let _x = 21; _x <= 35; _x++) REF_TO_TOOL[`X.${_x}`] = 'medial';
  for (let _x = 36; _x <= 72; _x++) REF_TO_TOOL[`X.${_x}`] = 'binomial';
  for (let _x = 73; _x <= 115; _x++) REF_TO_TOOL[`X.${_x}`] = 'apotome';
  for (let _d = 5; _d <= 10; _d++) { REF_TO_TOOL[`Def.X.${_d}`] = 'binomial'; REF_TO_TOOL[`X.Def.${_d}`] = 'binomial'; }
  for (let _d = 11; _d <= 16; _d++) { REF_TO_TOOL[`Def.X.${_d}`] = 'apotome'; REF_TO_TOOL[`X.Def.${_d}`] = 'apotome'; }
  for (let _x = 1; _x <= 13; _x++) REF_TO_TOOL[`XI.${_x}`] = (_x >= 6 && _x <= 10) ? 'planeParallel' : 'planePerp';
  for (let _x = 14; _x <= 17; _x++) REF_TO_TOOL[`XI.${_x}`] = 'planeParallel';
  REF_TO_TOOL['XI.18'] = 'planePerp'; REF_TO_TOOL['XI.19'] = 'planePerp';
  for (let _x = 20; _x <= 23; _x++) REF_TO_TOOL[`XI.${_x}`] = 'solidAngle';
  for (let _x = 24; _x <= 37; _x++) REF_TO_TOOL[`XI.${_x}`] = (_x === 28) ? 'prismVol' : 'parallelepiped';
  REF_TO_TOOL['XI.38'] = 'prismVol'; REF_TO_TOOL['XI.39'] = 'prismVol';
  for (let _d = 1; _d <= 28; _d++) { const _t = _d <= 8 ? 'planePerp' : (_d <= 11 ? 'solidAngle' : 'parallelepiped'); REF_TO_TOOL[`Def.XI.${_d}`] = _t; REF_TO_TOOL[`XI.Def.${_d}`] = _t; }
  REF_TO_TOOL['XII.1'] = 'circleExhaust'; REF_TO_TOOL['XII.2'] = 'circleExhaust';
  for (let _x = 3; _x <= 9; _x++) REF_TO_TOOL[`XII.${_x}`] = 'pyramidVol';
  for (let _x = 10; _x <= 15; _x++) REF_TO_TOOL[`XII.${_x}`] = 'coneCylinder';
  for (let _x = 16; _x <= 18; _x++) REF_TO_TOOL[`XII.${_x}`] = 'sphereVol';
  for (let _x = 1; _x <= 6; _x++) REF_TO_TOOL[`XIII.${_x}`] = 'goldenIdent';
  for (let _x = 7; _x <= 12; _x++) REF_TO_TOOL[`XIII.${_x}`] = 'pentHexDec';
  for (let _x = 13; _x <= 17; _x++) REF_TO_TOOL[`XIII.${_x}`] = 'platonicSolid';
  REF_TO_TOOL['XIII.18'] = 'fiveSolids';
  REF_TO_TOOL['XII.1'] = 'circleExhaust'; REF_TO_TOOL['XII.2'] = 'circleExhaust';
  for (let _x = 3; _x <= 9; _x++) REF_TO_TOOL[`XII.${_x}`] = 'pyramidVol';
  for (let _x = 10; _x <= 15; _x++) REF_TO_TOOL[`XII.${_x}`] = 'coneCylinder';
  for (let _x = 16; _x <= 18; _x++) REF_TO_TOOL[`XII.${_x}`] = 'sphereVol';
  for (let _x = 1; _x <= 6; _x++) REF_TO_TOOL[`XIII.${_x}`] = 'goldenIdent';
  for (let _x = 7; _x <= 12; _x++) REF_TO_TOOL[`XIII.${_x}`] = 'pentHexDec';
  for (let _x = 13; _x <= 17; _x++) REF_TO_TOOL[`XIII.${_x}`] = 'platonicSolid';
  REF_TO_TOOL['XIII.18'] = 'fiveSolids';

  function inferStepTools(prop, scene, curStep) {
    const found = [];
    const addTool = (tid) => { if (EUCLID_TOOLS[tid] && !found.includes(tid)) found.push(tid); };

    // 1. Explicit tools recorded by Construction engine or curated on segment
    if (scene && scene.stepTools && Array.isArray(scene.stepTools[curStep])) {
      scene.stepTools[curStep].forEach(addTool);
    }
    const seg = prop && (prop.segments || []).find(s => s.step === curStep);
    if (seg && Array.isArray(seg.tools)) {
      seg.tools.forEach(addTool);
    }

    // 2. Parse cited constructive/deductive propositions in current segment (op_label, claim, en, cs_mod)
    if (seg) {
      const text = [seg.op_label || '', seg.claim || '', seg.en || '', seg.cs_mod || ''].join(' ');
      const refRe = /\b((?:XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*\d{1,3}|Def\.?\s*(?:XI|X|VII|VI|V)\.?\s*\d{1,2}|(?:XI|X|VII|VI|V)\.?\s*Def\.?\s*\d{1,2}|Post\.?\s*[123])\b/g;
      let m;
      while ((m = refRe.exec(text)) !== null) {
        const key = m[1].replace(/\s+/g, '');
        if (REF_TO_TOOL[key]) addTool(REF_TO_TOOL[key]);
      }
      // 3. Semantic cue detection (CS/EN) for steps that construct without citing a proposition number
      if (seg.part === 'construction' || seg.part === 'proof') {
        const low = text.toLowerCase();
        if (/\b(?:circle|kružnic|kruh|opišme|narýsujme kruh)\b/.test(low) && /\b(?:describe|draw|opiš|narýsuj|sestroj)\b/.test(low)) addTool('compass');
        if (/\b(?:join|produced?|spojme|veďme|prodlužme)\b/.test(low)) addTool('ruler');
        if (/\b(?:parallel|rovnoběžk|rovnoběžn)\b/.test(low) && /\b(?:draw|veďme|sestroj)\b/.test(low)) addTool('parallel');
        if (/\b(?:bisect|rozpůl)\b/.test(low)) addTool(/\b(?:angle|úhl|úhel)\b/.test(low) ? 'bisectAngle' : 'bisectSeg');
        if (/\b(?:perpendicular|at right angles|kolmic)\b/.test(low) && /\b(?:draw|vztyč|spusť|veď)\b/.test(low)) addTool(/\b(?:drop|spusť)\b/.test(low) ? 'perpDrop' : 'perpAt');
        if (/\b(?:equimultiple|násobk|stejn\w*\s+násob|multipl)\b/.test(low)) addTool('equimultiple');
        if (/\b(?:same ratio|stejný poměr|úměrn|eudox)\b/.test(low)) addTool('ratioDef5');
        if (/\b(?:greater ratio|větší poměr)\b/.test(low)) addTool('ratioDef7');
        if (/\b(?:similar|podobn)\b/.test(low)) addTool('simAA');
        if (/\b(?:mean proportional|střední úměrn)\b/.test(low)) addTool('meanProp');
        if (/\b(?:fourth proportional|third proportional|čtvrt\w*\s+úměrn|třet\w*\s+úměrn)\b/.test(low)) addTool('fourthProp');
        if (/\b(?:extreme and mean|zlatý řez|vnějším a středním)\b/.test(low)) addTool('goldenCut');
      }
    }

    // 4. Infer primitive Straightedge / Compass from geometry elements newly introduced at curStep
    if (scene && curStep > 0) {
      const hasNewCircle = (scene.circles || []).some(c => c.step === curStep);
      const hasNewSeg = (scene.segments || []).some(s => s.step === curStep && !s.id.startsWith('seg:_'));
      if (hasNewCircle) addTool('compass');
      if (hasNewSeg && !found.includes('ruler')) addTool('ruler');
    }

    return found.map(id => EUCLID_TOOLS[id]);
  }

  // =========================================================================
  // 7. Constructive Ruler-and-Compass Builder (auto-derives control points!)
  // =========================================================================
  function createConstruction(freePts = {}) {
    const pts = {};
    const points = [];
    const circles = [];
    const segments = [];
    const angles = [];
    const polygons = [];
    const stepTools = {};
    const recordTool = (step, tid) => {
      if (!stepTools[step]) stepTools[step] = [];
      if (!stepTools[step].includes(tid)) stepTools[step].push(tid);
    };

    const api = {
      pts,
      freePoint(name, defPos, opts = {}) {
        const p = freePts[name] ? { x: freePts[name].x, y: freePts[name].y } : { x: defPos.x, y: defPos.y };
        pts[name] = p;
        points.push({ id: `pt:${name}`, key: name, ...p, draggable: true, step: opts.step || 1, dx: opts.dx || 0, dy: opts.dy || -12, ...opts });
        return p;
      },
      givenCircle(centerName, radName, defCenter, defRad, opts = {}) {
        const O = api.freePoint(centerName, defCenter, { step: 1, dx: -12, dy: 14 });
        const R = api.freePoint(radName, defRad, { step: 1, dx: 12, dy: -8 });
        const r = Math.max(30, dist(O, R));
        const label = opts.label || `${centerName}${radName}`;
        circles.push({ id: `circle:${centerName},${radName}|${label}`, label, cx: O.x, cy: O.y, r, step: 1 });
        recordTool(1, 'compass');
        return { O, R, r };
      },
      ruler(aName, bName, step = 2, opts = {}) {
        const a = pts[aName], b = pts[bName];
        segments.push({ id: opts.id || `seg:${aName}${bName}`, a, b, step, cls: opts.cls });
        recordTool(step, 'ruler');
        return { a, b };
      },
      compass(cName, throughName, step = 2, opts = {}) {
        const c = pts[cName], t = pts[throughName];
        const r = opts.r !== undefined ? opts.r : dist(c, t);
        const label = opts.label || `${cName}${throughName}`;
        circles.push({ id: opts.id || `circle:${cName},${throughName}|${label}`, label, cx: c.x, cy: c.y, r, step, cls: opts.cls });
        recordTool(step, 'compass');
        return { cx: c.x, cy: c.y, r };
      },
      bisectSeg(aName, bName, outName, step = 2, opts = {}) {
        const a = pts[aName], b = pts[bName];
        const m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        pts[outName] = m;
        points.push({ id: `pt:${outName}`, key: outName, ...m, step, dx: opts.dx || 8, dy: opts.dy || -10 });
        recordTool(step, 'bisectSeg');
        return m;
      },
      perpAt(aName, bName, atName, outName, len = 100, step = 2, opts = {}) {
        const a = pts[aName], b = pts[bName], at = pts[atName];
        const u = norm(sub(b, a));
        const perp = { x: -u.y, y: u.x };
        const p = add(at, scale(perp, len));
        pts[outName] = p;
        points.push({ id: `pt:${outName}`, key: outName, ...p, step, dx: opts.dx || 0, dy: opts.dy || -12 });
        segments.push({ id: `seg:${atName}${outName}`, a: at, b: p, step, cls: opts.cls });
        recordTool(step, 'perpAt');
        return p;
      },
      perpDrop(fromName, aName, bName, outName, step = 2, opts = {}) {
        const f = footOfPerp(pts[fromName], pts[aName], pts[bName]);
        pts[outName] = f;
        points.push({ id: `pt:${outName}`, key: outName, ...f, step, dx: opts.dx || 0, dy: opts.dy || 14 });
        segments.push({ id: `seg:${fromName}${outName}`, a: pts[fromName], b: f, step, cls: opts.cls });
        recordTool(step, 'perpDrop');
        return f;
      },
      bisectAngle(p1Name, vName, p2Name, outName, len = 100, step = 2, opts = {}) {
        const v = pts[vName];
        const u1 = norm(sub(pts[p1Name], v)), u2 = norm(sub(pts[p2Name], v));
        const dir = norm(add(u1, u2));
        const p = add(v, scale(dir, len));
        pts[outName] = p;
        points.push({ id: `pt:${outName}`, key: outName, ...p, step, dx: opts.dx || 8, dy: opts.dy || -8 });
        segments.push({ id: `seg:${vName}${outName}`, a: v, b: p, step, cls: opts.cls || 'construction' });
        recordTool(step, 'bisectAngle');
        return p;
      },
      parallel(throughName, refA, refB, outName, len = 120, step = 2, opts = {}) {
        const t = pts[throughName];
        const dir = norm(sub(pts[refB], pts[refA]));
        const p = add(t, scale(dir, len));
        pts[outName] = p;
        points.push({ id: `pt:${outName}`, key: outName, ...p, step, dx: opts.dx || 8, dy: opts.dy || -8 });
        segments.push({ id: `seg:${throughName}${outName}`, a: t, b: p, step, cls: opts.cls });
        recordTool(step, 'parallel');
        return p;
      },
      addAngle(id, vName, p1Name, p2Name, step = 2, opts = {}) {
        angles.push({ id, vertex: pts[vName], p1: pts[p1Name], p2: pts[p2Name], r: opts.r || 20, right: !!opts.right, arcs: opts.arcs || 1, step });
      },
      addPolygon(id, names, step = 2, opts = {}) {
        polygons.push({ id, pts: names.map(n => pts[n]), step, ...opts });
      },
      toScene(extra = {}) {
        return { broken: false, warnings: [], points, circles, segments, angles, polygons, stepTools, ...extra };
      }
    };
    return api;
  }

  // =========================================================================
  // 8. Parametric Given-Shape Constructors (minimal degrees-of-freedom controls)
  // =========================================================================
  const SHAPE_CONTROL_SPEC = {
    pt:            { controls: 1, dof: 2, descCs: '1 řídící bod (x, y)', descEn: '1 control point (x, y)' },
    seg:           { controls: 2, dof: 4, descCs: '2 koncové body (A, B)', descEn: '2 endpoints (A, B)' },
    angle:         { controls: 3, dof: 6, descCs: 'vrchol + 2 body na ramenech', descEn: 'vertex + 2 arm points' },
    tri:           { controls: 3, dof: 6, descCs: '3 vrcholy (A, B, C)', descEn: '3 vertices (A, B, C)' },
    square:        { controls: 2, dof: 4, descCs: '2 body jedné strany (A, B)', descEn: '2 endpoints of one side (A, B)' },
    regPoly:       { controls: 2, dof: 4, descCs: '2 sousední vrcholy jedné strany (A, B)', descEn: '2 adjacent vertices of one side (A, B)' },
    parallelogram: { controls: 3, dof: 6, descCs: '3 vrcholy (A, B, D)', descEn: '3 vertices (A, B, D)' },
    circle:        { controls: 2, dof: 4, descCs: 'střed O + poloměrový bod r', descEn: 'centre O + radius point r' },
    arc:           { controls: 3, dof: 6, descCs: '2 konce tětivy + 1 bod oblouku', descEn: '2 chord ends + 1 arc point' }
  };

  /** Construct a square [A, B, C, D] from two control points of one side AB. */
  function squareFromEdge(A, B, sign = 1) {
    const v = sub(B, A);
    const p = { x: -v.y * sign, y: v.x * sign };
    const C = add(B, p);
    const D = add(A, p);
    const center = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
    return { A, B, C, D, center, side: dist(A, B) };
  }

  /** Construct a regular n-gon [V0, V1, ..., V_{n-1}] from one side V0->V1. */
  function regularPolygonFromEdge(V0, V1, n, sign = -1) {
    const verts = [{ x: V0.x, y: V0.y }, { x: V1.x, y: V1.y }];
    let edge = sub(V1, V0);
    const turn = sign * (2 * Math.PI / n);
    for (let i = 2; i < n; i++) {
      edge = rot(edge, turn);
      verts.push(add(verts[i - 1], edge));
    }
    const cx = verts.reduce((s, p) => s + p.x, 0) / n;
    const cy = verts.reduce((s, p) => s + p.y, 0) / n;
    const center = { x: cx, y: cy };
    const R = dist(center, verts[0]);
    const side = dist(V0, V1);
    const r = R * Math.cos(Math.PI / n);
    return { verts, center, side, R, r };
  }

  /** Circumcenter & radius of 3 non-collinear points A, B, C. */
  function circumcenter(A, B, C) {
    const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
    if (Math.abs(d) < 1e-3) return null;
    const ux = ((A.x * A.x + A.y * A.y) * (B.y - C.y) + (B.x * B.x + B.y * B.y) * (C.y - A.y) + (C.x * C.x + C.y * C.y) * (A.y - B.y)) / d;
    const uy = ((A.x * A.x + A.y * A.y) * (C.x - B.x) + (B.x * B.x + B.y * B.y) * (A.x - C.x) + (C.x * C.x + C.y * C.y) * (B.x - A.x)) / d;
    const O = { x: ux, y: uy };
    return { center: O, r: dist(O, A) };
  }

  /** Default 3D orbit camera for stereometry (Books XI–XIII). */
  const DEFAULT_CAM3D = { yaw: -0.48, pitch: 0.34 };

  /** Project a 3D point {x, y, z} (right-handed, y-up) onto 2D SVG canvas with gentle perspective. */
  function project3D(pt3, cam, cx = 280, cy = 225, fov = 720) {
    const yaw = cam && Number.isFinite(cam.yaw) ? cam.yaw : DEFAULT_CAM3D.yaw;
    const pitch = cam && Number.isFinite(cam.pitch) ? cam.pitch : DEFAULT_CAM3D.pitch;
    const cyaw = Math.cos(yaw), syaw = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = pt3.x * cyaw + pt3.z * syaw;
    const z1 = -pt3.x * syaw + pt3.z * cyaw;
    const y2 = pt3.y * cp - z1 * sp;
    const z2 = pt3.y * sp + z1 * cp;
    const persp = fov / Math.max(180, fov - z2);
    return { x: cx + x1 * persp, y: cy - y2 * persp, z: z2 };
  }

  /** Depth-sort projected polygons back-to-front (painter's algorithm). */
  function sortFaces3D(polys) {
    return polys.slice().sort((a, b) => {
      const za = a.pts.reduce((s, p) => s + (p.z || 0), 0) / (a.pts.length || 1);
      const zb = b.pts.reduce((s, p) => s + (p.z || 0), 0) / (b.pts.length || 1);
      return za - zb;
    });
  }

  /** Generate 3D circular ring points in 'xz', 'xy', or 'yz' plane. */
  function ring3D(center, r, plane = 'xz', steps = 28) {
    const pts = [];
    for (let i = 0; i < steps; i++) {
      const a = (i * 2 * Math.PI) / steps;
      const c = r * Math.cos(a), s = r * Math.sin(a);
      if (plane === 'xy') pts.push({ x: center.x + c, y: center.y + s, z: center.z });
      else if (plane === 'yz') pts.push({ x: center.x, y: center.y + c, z: center.z + s });
      else pts.push({ x: center.x + c, y: center.y, z: center.z + s });
    }
    return pts;
  }

  /** Exact 3D vertices, edges, and faces of the 5 Platonic solids inscribed in a sphere of radius R. */
  function platonic3D(kind, R = 135) {
    const normR = (v) => {
      const m = Math.hypot(v[0], v[1], v[2]) || 1;
      return { x: (v[0] / m) * R, y: (v[1] / m) * R, z: (v[2] / m) * R };
    };
    const edgesFromFaces = (faces) => {
      const seen = new Set(), out = [];
      faces.forEach(fc => {
        for (let i = 0; i < fc.length; i++) {
          const a = fc[i], b = fc[(i + 1) % fc.length];
          const k = a < b ? `${a}-${b}` : `${b}-${a}`;
          if (!seen.has(k)) { seen.add(k); out.push([a, b]); }
        }
      });
      return out;
    };
    if (kind === 'tetra') {
      const verts = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(normR);
      const faces = [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 3, 2]];
      return { verts, faces, edges: edgesFromFaces(faces) };
    }
    if (kind === 'octa') {
      const verts = [[0, 1, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, -1, 0]].map(normR);
      const faces = [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1], [5, 2, 1], [5, 3, 2], [5, 4, 3], [5, 1, 4]];
      return { verts, faces, edges: edgesFromFaces(faces) };
    }
    if (kind === 'cube') {
      const verts = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(normR);
      const faces = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];
      return { verts, faces, edges: edgesFromFaces(faces) };
    }
    const phi = (1 + Math.sqrt(5)) / 2;
    if (kind === 'icosa') {
      const raw = [
        [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
        [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
        [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
      ];
      const verts = raw.map(normR);
      const faces = [
        [0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],
        [1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
        [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],
        [4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]
      ];
      return { verts, faces, edges: edgesFromFaces(faces) };
    }
    // dodecahedron (20 vertices, 12 pentagonal faces)
    const inv = 1 / phi;
    const raw = [
      [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],
      [-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],
      [0,-inv,-phi],[0,inv,-phi],[0,-inv,phi],[0,inv,phi],
      [-inv,-phi,0],[inv,-phi,0],[inv,phi,0],[-inv,phi,0],
      [-phi,0,-inv],[-phi,0,inv],[phi,0,-inv],[phi,0,inv]
    ];
    const verts = raw.map(normR);
    const faces = [
      [0,8,9,3,16],[1,18,2,9,8],[4,17,7,11,10],[5,10,11,6,19],
      [0,12,13,1,8],[4,10,5,13,12],[3,9,2,14,15],[7,15,14,6,11],
      [0,16,17,4,12],[3,15,7,17,16],[1,13,5,19,18],[2,18,19,6,14]
    ];
    return { verts, faces, edges: edgesFromFaces(faces) };
  }

  /** Build an explicit integer number line (axis, arrowhead, ticks, numeric labels) for Books VII–IX. */
  function numberLine(opts = {}) {
    const x0 = opts.x0 !== undefined ? opts.x0 : 58;
    const y = opts.y !== undefined ? opts.y : 250;
    const maxVal = Math.max(2, Math.round(opts.maxVal || 16));
    const width = opts.width || 442;
    const unitPx = opts.unitPx || (width / maxVal);
    const step = opts.step !== undefined ? opts.step : 0;
    const pref = opts.prefix || 'nl';
    const xOf = (v) => x0 + v * unitPx;
    const xEnd = x0 + maxVal * unitPx + 14;
    const segments = [
      { id: `seg:_${pref}_axis`, a: { x: x0 - 6, y }, b: { x: xEnd, y }, step, cls: 'construction' },
      { id: `seg:_${pref}_ah1`, a: { x: xEnd, y }, b: { x: xEnd - 7, y: y - 4 }, step, cls: 'construction' },
      { id: `seg:_${pref}_ah2`, a: { x: xEnd, y }, b: { x: xEnd - 7, y: y + 4 }, step, cls: 'construction' }
    ];
    const labels = [];
    const labelEvery = opts.labelEvery || (maxVal <= 18 ? 1 : (maxVal <= 36 ? 2 : (maxVal <= 75 ? 5 : (maxVal <= 150 ? 10 : Math.ceil(maxVal / 12)))));
    const tickEvery = maxVal <= 40 ? 1 : (maxVal <= 100 ? 2 : Math.max(1, Math.round(labelEvery / 2)));
    for (let v = 0; v <= maxVal; v += tickEvery) {
      const xv = xOf(v);
      const isMajor = (v % labelEvery === 0) || v === 0 || v === maxVal;
      const th = isMajor ? 6 : 3.5;
      segments.push({ id: `seg:_${pref}_t${v}`, a: { x: xv, y: y - th }, b: { x: xv, y: y + th }, step, cls: 'construction' });
      if (isMajor) {
        labels.push({ x: xv, y: y + (opts.labelDy !== undefined ? opts.labelDy : 18), text: String(v), size: 11, color: '#5A5041', step });
      }
    }
    if (opts.title) {
      labels.push({ x: x0 - 10, y: y + 4, text: opts.title, size: 11, anchor: 'end', color: '#1B4F8C', weight: 700, step });
    }
    return { segments, labels, xOf, unitPx, y, x0, maxVal };
  }

  /** Build curved jump arcs along a number line to visualize measuring, Euclid's algorithm, LCM, and multiples. */
  function jumpArcs(opts = {}) {
    const xOf = opts.xOf || ((v) => (opts.x0 || 58) + v * (opts.unitPx || 24));
    const y = opts.y !== undefined ? opts.y : 250;
    const startVal = opts.startVal || 0;
    const jumpLen = opts.jumpLen || 1;
    const count = Math.max(0, Math.min(24, opts.count || 0));
    const dir = opts.dir || 'up';
    const color = opts.color || '#1B4F8C';
    const dash = opts.dash || '';
    const step = opts.step !== undefined ? opts.step : 1;
    const arcs = [];
    for (let i = 0; i < count; i++) {
      const v1 = startVal + i * jumpLen;
      const v2 = v1 + jumpLen;
      const x1 = xOf(v1), x2 = xOf(v2);
      const span = Math.abs(x2 - x1);
      const h = opts.h !== undefined ? opts.h : Math.max(16, Math.min(54, span * 0.42));
      const lbl = typeof opts.labelFn === 'function' ? opts.labelFn(i, v1, v2) : (opts.label || '');
      arcs.push({
        x1, x2, y, h, dir, color, dash, label: lbl,
        step: opts.stepStride ? step + i * opts.stepStride : step,
        arrow: opts.arrow !== false
      });
    }
    return arcs;
  }

  /** Build a compact 2D dot/cell grid (m x n) for plane, square, and similar numbers (Book IX). */
  function dotGrid(opts = {}) {
    const x0 = opts.x0 || 80, y0 = opts.y0 || 65;
    const cols = Math.max(1, Math.min(12, Math.round(opts.cols || 3)));
    const rows = Math.max(1, Math.min(8, Math.round(opts.rows || 2)));
    const cell = opts.cell || 16;
    const color = opts.color || '#1B4F8C';
    const step = opts.step !== undefined ? opts.step : 1;
    const dots = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        dots.push({ x: x0 + c * cell + cell / 2, y: y0 + r * cell + cell / 2, r: Math.max(2.6, cell * 0.24), color, step });
      }
    }
    const labels = opts.caption ? [{ x: x0 + (cols * cell) / 2, y: y0 + rows * cell + 14, text: opts.caption, size: 11, color: '#3E362B', weight: 600, step }] : [];
    return { dots, labels, w: cols * cell, h: rows * cell };
  }

  /**
   * Deterministic 2D SVG label collision-avoidance solver for both live rendering & preview export.
   * Ensures numeric axis ticks, jump-arc labels, and geometric point names never overlap.
   * Each item: { kind: 'tick'|'label'|'arc'|'point', x, y, ax?, ay?, text, size, anchor, dir?, priority? }
   * Returns items with resolved { x, y, hidden? } positions guaranteed collision-free inside [8..552, 10..432].
   */
  function layoutLabels(items, opts = {}) {
    const W = opts.width || 560, H = opts.height || 440;
    const pad = opts.pad !== undefined ? opts.pad : 2.2;
    const marginX = 8, marginY = 10;

    const bbox = (x, y, text, fs, anchor) => {
      const len = String(text || '').length;
      const w = Math.max(fs * 0.72, len * fs * 0.62);
      const h = fs * 0.98;
      let x1, x2;
      if (anchor === 'middle') { x1 = x - w / 2; x2 = x + w / 2; }
      else if (anchor === 'end') { x1 = x - w; x2 = x; }
      else { x1 = x; x2 = x + w; }
      const y1 = y - h * 0.80, y2 = y + h * 0.18;
      return { x1, y1, x2, y2 };
    };
    const hits = (a, b) => !(a.x2 + pad <= b.x1 || b.x2 + pad <= a.x1 || a.y2 + pad <= b.y1 || b.y2 + pad <= a.y1);
    const inBounds = (b) => b.x1 >= marginX && b.x2 <= W - marginX && b.y1 >= marginY && b.y2 <= H - marginY;

    // Sort by priority (0=fixed caption/tick, 1=point, 2=arc) while keeping stable original index
    const indexed = items.map((it, idx) => ({
      ...it,
      _idx: idx,
      _pri: it.priority !== undefined ? it.priority : (it.kind === 'tick' ? 0 : (it.kind === 'label' ? 0 : (it.kind === 'point' ? 1 : 2)))
    }));
    const order = indexed.slice().sort((a, b) => a._pri - b._pri || a._idx - b._idx);

    const placed = [];
    const results = new Array(items.length);

    // Precomputed radial angles (16 compass directions starting from preferred direction)
    const ANGLES = [];
    for (let i = 0; i < 16; i++) ANGLES.push((i * Math.PI) / 8);

    for (const it of order) {
      const txt = String(it.text || '').trim();
      if (!txt) { results[it._idx] = { ...it, hidden: true }; continue; }
      const fs = it.size || 14;
      const anchor = it.anchor || 'middle';
      const tryPlace = (cx, cy) => {
        const b = bbox(cx, cy, txt, fs, anchor);
        if (!inBounds(b)) return null;
        for (let k = 0; k < placed.length; k++) {
          if (hits(b, placed[k])) return null;
        }
        return b;
      };

      // 1. Try exact original position first
      let box = tryPlace(it.x, it.y);
      let fx = it.x, fy = it.y, hidden = false;

      if (!box) {
        if (it.kind === 'tick') {
          // For dense axis tick numbers, try slight vertical stagger; if still colliding, thin it cleanly
          for (const dy of [12, -26, 22]) {
            const b = tryPlace(it.x, it.y + dy);
            if (b) { box = b; fy = it.y + dy; break; }
          }
          if (!box) hidden = true;
        } else if (it.kind === 'arc') {
          // Push arc label outward along its arc direction (up/down), then slight horizontal nudge
          const sgn = it.dir === 'down' ? 1 : -1;
          outerArc:
          for (const dyMag of [8, 16, 24, 34, 44, -12, -24]) {
            for (const dx of [0, -10, 10, -20, 20]) {
              const cx = it.x + dx, cy = it.y + sgn * dyMag;
              const b = tryPlace(cx, cy);
              if (b) { box = b; fx = cx; fy = cy; break outerArc; }
            }
          }
          if (!box) hidden = true;
        } else {
          // Point names & diagram labels: radial spiral search around anchor (ax, ay)
          const ax = it.ax !== undefined ? it.ax : it.x;
          const ay = it.ay !== undefined ? it.ay : it.y;
          const baseAng = Math.atan2(it.y - ay, it.x - ax);
          const radii = [16, 24, 34, 46, 60, 76, 94, 114, 136];
          outerPt:
          for (const r of radii) {
            for (let ai = 0; ai < ANGLES.length; ai++) {
              // Alternate +angle and -angle from preferred direction
              const delta = (ai % 2 === 0 ? 1 : -1) * Math.ceil(ai / 2) * (Math.PI / 8);
              const ang = baseAng + delta;
              const cx = ax + r * Math.cos(ang);
              const cy = ay + r * Math.sin(ang) + fs * 0.3;
              const b = tryPlace(cx, cy);
              if (b) { box = b; fx = cx; fy = cy; break outerPt; }
            }
          }
          // Last-resort wide grid sweep near (ax, ay) so point labels are NEVER dropped
          if (!box) {
            outerGrid:
            for (let ring = 1; ring <= 14; ring++) {
              const step = ring * 18;
              for (const [gx, gy] of [[0,-step],[step,0],[0,step],[-step,0],[step,-step],[-step,-step],[step,step],[-step,step]]) {
                const b = tryPlace(ax + gx, ay + gy);
                if (b) { box = b; fx = ax + gx; fy = ay + gy; break outerGrid; }
              }
            }
          }
        }
      }

      if (box) placed.push(box);
      results[it._idx] = { ...it, x: fx, y: fy, hidden };
    }
    return results;
  }

  return {
    dist, sub, add, scale, norm, rot, cross, triArea,
    circleIntersections, equilateralThird, footOfPerp,
    anglePaths, rightAnglePaths, parallelMarkPath, detectRightAngles, detectParallelGroups, buildSceneFromDSL,
    SHAPE_REGISTRY, registerShape, getShapeRules, describeShape,
    SHAPE_CONTROL_SPEC, squareFromEdge, regularPolygonFromEdge, circumcenter,
    DEFAULT_CAM3D, project3D, sortFaces3D, ring3D, platonic3D,
    numberLine, jumpArcs, dotGrid, layoutLabels,
    EUCLID_TOOLS, registerTool, inferStepTools, createConstruction,
    exportStyledSvg, downloadSvg, downloadPng
  };
});
