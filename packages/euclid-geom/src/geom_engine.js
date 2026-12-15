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

  return {
    dist, sub, add, scale, norm, rot, cross, triArea,
    circleIntersections, equilateralThird, footOfPerp,
    anglePaths, buildSceneFromDSL,
    exportStyledSvg, downloadSvg, downloadPng
  };
});
