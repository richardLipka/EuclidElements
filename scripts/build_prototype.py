import json
import os

os.makedirs("prototype", exist_ok=True)

with open("data/book1_prop1_10_aligned.json", "r", encoding="utf-8") as f:
    dataset = json.load(f)

data_json = json.dumps(dataset, ensure_ascii=False)

HTML_TEMPLATE = r"""<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Eukleidovy Základy — Kniha I (I–X) | GRC · LAT · EN · CS · CS-MOD</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Gentium+Plus:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    :root {
      --parchment-bg: #F4EFE2;
      --parchment-surface: #FAF6EC;
      --parchment-card: #FDFBF4;
      --parchment-border: #D9CEB6;
      --parchment-border-soft: #E8DFCC;
      --ink: #1B1A17;
      --ink-muted: #5A554A;
      --blue: #1B4F8C;
      --blue-bright: #2563B0;
      --blue-soft: rgba(27, 79, 140, 0.11);
      --blue-wash: rgba(27, 79, 140, 0.22);
      --blue-ring: rgba(27, 79, 140, 0.35);
      --warn: #9E3A1E;
      --warn-bg: #FDF2EE;
      --warn-border: #E0A896;
      --construction: #7B828A;
      --font-grc: 'Gentium Plus', 'EB Garamond', Georgia, serif;
      --font-serif: 'EB Garamond', Georgia, serif;
      --font-ui: 'Inter', system-ui, -apple-system, sans-serif;
    }

    * { box-sizing: border-box; }

    html, body {
      margin: 0;
      padding: 0;
      background-color: var(--parchment-bg);
      color: var(--ink);
      font-family: var(--font-serif);
      line-height: 1.55;
      min-height: 100vh;
    }

    body::before {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      opacity: 0.04;
      background-image:
        repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(90, 72, 42, 0.35) 3px),
        repeating-linear-gradient(90deg, transparent, transparent 5px, rgba(90, 72, 42, 0.22) 6px);
    }

    .app-shell {
      position: relative;
      z-index: 1;
      max-width: 1460px;
      margin: 0 auto;
      padding: 16px 24px 40px;
    }

    header.topbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px 18px;
      padding: 12px 18px;
      background: var(--parchment-surface);
      border: 1px solid var(--parchment-border);
      border-radius: 6px;
      margin-bottom: 16px;
      box-shadow: 0 1px 3px rgba(27, 26, 23, 0.05);
    }

    .brand {
      display: flex;
      align-items: baseline;
      gap: 10px;
    }

    .brand h1 {
      margin: 0;
      font-family: var(--font-serif);
      font-size: 1.42rem;
      font-weight: 600;
      color: var(--ink);
    }

    .brand .greek-sub {
      font-family: var(--font-grc);
      font-size: 1.12rem;
      color: var(--blue);
    }

    .controls-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      font-family: var(--font-ui);
      font-size: 0.78rem;
    }

    .control-group {
      display: inline-flex;
      align-items: center;
      background: var(--parchment-card);
      border: 1px solid var(--parchment-border);
      border-radius: 5px;
      overflow: hidden;
    }

    .control-group button {
      border: none;
      background: transparent;
      color: var(--ink-muted);
      padding: 5px 9px;
      font-family: var(--font-ui);
      font-size: 0.76rem;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.15s, color 0.15s;
      border-right: 1px solid var(--parchment-border-soft);
    }
    .control-group button:last-child { border-right: none; }
    .control-group button:hover { background: var(--blue-soft); color: var(--blue); }
    .control-group button.active {
      background: var(--blue);
      color: #FDFBF4;
    }

    nav.prop-nav {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 16px;
    }

    nav.prop-nav button {
      font-family: var(--font-serif);
      font-size: 0.96rem;
      font-weight: 600;
      padding: 5px 13px;
      border: 1px solid var(--parchment-border);
      background: var(--parchment-surface);
      color: var(--ink);
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.15s;
    }
    nav.prop-nav button:hover { border-color: var(--blue); color: var(--blue); }
    nav.prop-nav button.active {
      background: var(--blue);
      border-color: var(--blue);
      color: #FDFBF4;
    }

    main.workspace {
      display: grid;
      grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
      gap: 20px;
      align-items: start;
    }

    @media (max-width: 980px) {
      main.workspace { grid-template-columns: 1fr; }
      .canvas-column { position: static !important; }
    }

    .text-column {
      background: var(--parchment-surface);
      border: 1px solid var(--parchment-border);
      border-radius: 6px;
      padding: 20px 22px;
      box-shadow: 0 2px 6px rgba(27, 26, 23, 0.04);
    }

    .prop-header {
      border-bottom: 1px solid var(--parchment-border);
      padding-bottom: 12px;
      margin-bottom: 16px;
    }

    .prop-badge {
      display: inline-block;
      font-family: var(--font-ui);
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      padding: 2px 7px;
      border-radius: 3px;
      background: var(--blue-soft);
      color: var(--blue);
      font-weight: 600;
      margin-bottom: 6px;
    }

    .prop-title { margin: 0; font-size: 1.42rem; font-weight: 600; color: var(--ink); }
    .prop-subtitle { margin: 2px 0 0; font-size: 1rem; font-style: italic; color: var(--ink-muted); }

    .segment-card {
      padding: 12px 14px;
      margin-bottom: 10px;
      border-radius: 5px;
      border: 1px solid transparent;
      border-left: 3px solid var(--parchment-border);
      background: var(--parchment-card);
      cursor: pointer;
      transition: border-color 0.15s, background 0.15s;
    }
    .segment-card:hover {
      border-color: var(--parchment-border);
      border-left-color: var(--blue-bright);
    }
    .segment-card.active-step {
      border-color: var(--blue-ring);
      border-left: 3px solid var(--blue);
      background: #F5F8FD;
    }

    .segment-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: var(--font-ui);
      font-size: 0.69rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--ink-muted);
      margin-bottom: 6px;
    }
    .segment-meta .step-pill { color: var(--blue); font-weight: 600; }

    .lang-line {
      margin: 4px 0;
      display: grid;
      grid-template-columns: 56px 1fr;
      gap: 8px;
      align-items: baseline;
    }
    .lang-tag {
      font-family: var(--font-ui);
      font-size: 0.64rem;
      font-weight: 600;
      color: var(--blue);
      opacity: 0.82;
      user-select: none;
    }
    .lang-grc { font-family: var(--font-grc); font-size: 1.08rem; color: var(--ink); }
    .lang-grc-lat { font-family: var(--font-serif); font-size: 0.96rem; font-style: italic; color: var(--ink-muted); }
    .lang-en { font-family: var(--font-serif); font-size: 1.01rem; color: #2B2924; }
    .lang-cs { font-family: var(--font-serif); font-size: 1.03rem; color: var(--ink); }
    .lang-cs-mod { font-family: var(--font-serif); font-size: 1.03rem; color: #163A66; }

    .geom-token {
      border-bottom: 1.5px dotted rgba(27, 79, 140, 0.55);
      border-radius: 2px;
      padding: 0 2px;
      transition: background 0.12s, color 0.12s;
      cursor: pointer;
    }
    .geom-token:hover,
    .geom-token.is-highlighted {
      background: var(--blue-wash);
      color: var(--blue);
      border-bottom: 1.5px solid var(--blue);
    }

    /* Clickable cross-book & in-book proposition reference links */
    .prop-ref-link {
      color: var(--blue);
      font-family: var(--font-ui);
      font-size: 0.86em;
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 2px;
      padding: 0 3px;
      border-radius: 3px;
      transition: background 0.12s, color 0.12s;
      cursor: pointer;
    }
    .prop-ref-link:hover {
      background: var(--blue-wash);
      color: #0F3563;
    }

    /* Floating hover preview popup for referenced theorems (final-state SVG!) */
    .prop-preview-popup {
      position: fixed;
      z-index: 9999;
      display: none;
      width: 284px;
      background: var(--parchment-card);
      border: 1.5px solid var(--blue);
      border-radius: 7px;
      box-shadow: 0 10px 28px rgba(27, 26, 23, 0.22);
      padding: 9px 10px 8px;
      pointer-events: none;
      font-family: var(--font-ui);
    }
    .prop-preview-popup.visible { display: block; }
    .prop-preview-head {
      display: flex;
      align-items: baseline;
      gap: 6px;
      margin-bottom: 6px;
      line-height: 1.25;
    }
    .prop-preview-id {
      font-size: 0.74rem;
      font-weight: 700;
      color: #FDFBF4;
      background: var(--blue);
      padding: 1px 6px;
      border-radius: 3px;
      flex-shrink: 0;
    }
    .prop-preview-title {
      font-size: 0.76rem;
      font-weight: 600;
      color: var(--ink);
    }
    .prop-preview-svg {
      width: 100%;
      aspect-ratio: 560 / 440;
      border: 1px solid var(--parchment-border);
      border-radius: 4px;
      overflow: hidden;
      background: #FDFBF4;
    }
    .prop-preview-svg svg { width: 100%; height: 100%; display: block; }
    .prop-preview-foot {
      margin-top: 5px;
      font-size: 0.69rem;
      color: var(--ink-muted);
      text-align: right;
    }
    .book-link {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 9px;
      margin-left: 8px;
      border-radius: 4px;
      border: 1px solid var(--blue);
      background: var(--blue-soft);
      color: var(--blue);
      font-family: var(--font-ui);
      font-size: 0.76rem;
      font-weight: 600;
      text-decoration: none;
      transition: background 0.14s, color 0.14s;
    }
    .book-link:hover {
      background: var(--blue);
      color: #FDFBF4;
    }
    .g-dyn-seg {
      stroke: var(--blue-bright);
      stroke-width: 4.2;
      stroke-linecap: round;
      pointer-events: none;
    }

    /* Inline footnote superscripts */
    .fn-ref {
      display: inline-block;
      font-family: var(--font-ui);
      font-size: 0.68rem;
      font-weight: 600;
      color: var(--blue);
      vertical-align: super;
      margin-left: 3px;
      padding: 0 3px;
      border-radius: 3px;
      text-decoration: none;
      cursor: pointer;
    }
    .fn-ref:hover { background: var(--blue-soft); }

    /* Footnotes section at bottom of text column */
    .footnotes-section {
      margin-top: 20px;
      padding-top: 14px;
      border-top: 1px solid var(--parchment-border);
    }
    .footnotes-section h3 {
      margin: 0 0 10px;
      font-family: var(--font-ui);
      font-size: 0.78rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--blue);
    }
    .footnotes-list {
      margin: 0;
      padding-left: 20px;
      font-size: 0.93rem;
      color: var(--ink);
    }
    .footnotes-list li {
      margin-bottom: 6px;
      padding: 3px 6px;
      border-radius: 3px;
      transition: background 0.2s;
    }
    .footnotes-list li.fn-flash {
      background: var(--blue-soft);
    }
    .fn-source {
      font-family: var(--font-ui);
      font-size: 0.68rem;
      font-weight: 600;
      color: var(--blue);
      background: var(--blue-soft);
      padding: 1px 5px;
      border-radius: 3px;
      margin-right: 6px;
    }

    details.meta-box {
      margin-top: 14px;
      border: 1px solid var(--parchment-border);
      border-radius: 5px;
      background: var(--parchment-card);
      padding: 9px 13px;
    }
    details.meta-box summary {
      font-family: var(--font-ui);
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--ink);
      cursor: pointer;
      user-select: none;
    }
    details.meta-box ul {
      margin: 8px 0 2px 18px;
      padding: 0;
      font-size: 0.92rem;
    }
    details.meta-box li { margin-bottom: 4px; }

    /* Right column: SVG Canvas */
    .canvas-column {
      position: sticky;
      top: 16px;
      background: var(--parchment-surface);
      border: 1px solid var(--parchment-border);
      border-radius: 6px;
      padding: 16px;
      box-shadow: 0 2px 6px rgba(27, 26, 23, 0.05);
    }

    .canvas-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      font-family: var(--font-ui);
      font-size: 0.76rem;
      color: var(--ink-muted);
    }

    .warning-banner {
      display: none;
      margin-bottom: 10px;
      padding: 9px 12px;
      border-radius: 4px;
      background: var(--warn-bg);
      border: 1px solid var(--warn-border);
      border-left: 3.5px solid var(--warn);
      color: var(--warn);
      font-family: var(--font-ui);
      font-size: 0.78rem;
      line-height: 1.45;
    }
    .warning-banner.visible { display: block; }

    .canvas-frame {
      position: relative;
      background: var(--parchment-card);
      border: 1px solid var(--parchment-border);
      border-radius: 4px;
      overflow: hidden;
    }
    .canvas-frame.is-broken {
      border-color: var(--warn);
      box-shadow: 0 0 0 2px rgba(158, 58, 30, 0.15);
    }

    svg#geom-svg {
      display: block;
      width: 100%;
      height: auto;
      aspect-ratio: 560 / 440;
      user-select: none;
      touch-action: none;
    }

    .canvas-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-top: 12px;
      font-family: var(--font-ui);
      font-size: 0.78rem;
    }

    .step-controls { display: inline-flex; align-items: center; gap: 6px; }

    .btn {
      font-family: var(--font-ui);
      font-size: 0.76rem;
      font-weight: 500;
      padding: 6px 10px;
      border-radius: 4px;
      border: 1px solid var(--parchment-border);
      background: var(--parchment-card);
      color: var(--ink);
      cursor: pointer;
      transition: all 0.15s;
    }
    .btn:hover:not(:disabled) { border-color: var(--blue); color: var(--blue); background: var(--blue-soft); }
    .btn:disabled { opacity: 0.4; cursor: default; }
    .btn.primary { background: var(--blue); border-color: var(--blue); color: #FDFBF4; }
    .btn.primary:hover { background: var(--blue-bright); color: #fff; }

    .inspector-bar {
      margin-top: 10px;
      padding: 9px 12px;
      border-radius: 4px;
      background: var(--parchment-card);
      border: 1px solid var(--parchment-border-soft);
      font-family: var(--font-ui);
      font-size: 0.77rem;
      color: var(--ink-muted);
      min-height: 38px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .inspector-bar strong { color: var(--blue); }

    /* SVG element styling */
    .g-poly {
      fill: rgba(27, 79, 140, 0.035);
      stroke: none;
      transition: fill 0.15s;
      cursor: pointer;
    }
    .g-poly.is-highlighted { fill: rgba(27, 79, 140, 0.22); }

    .g-circle-vis {
      fill: none;
      stroke: var(--construction);
      stroke-width: 1.35;
      transition: stroke 0.15s, stroke-width 0.15s;
    }
    .g-circle-vis.is-broken {
      stroke: var(--warn);
      stroke-dasharray: 6 4;
      stroke-width: 2;
    }
    .g-circle-vis.is-highlighted { stroke: var(--blue); stroke-width: 2.8; }
    .g-circle-hit { fill: none; stroke: transparent; stroke-width: 16; cursor: pointer; }

    .g-seg-vis {
      stroke: var(--ink);
      stroke-width: 2.1;
      stroke-linecap: round;
      transition: stroke 0.15s, stroke-width 0.15s;
    }
    .g-seg-vis.construction { stroke: var(--construction); stroke-width: 1.35; }
    .g-seg-vis.hypothetical { stroke: var(--blue); stroke-width: 1.75; stroke-dasharray: 6 4; }
    .g-seg-vis.is-broken { stroke: var(--warn); stroke-dasharray: 5 4; stroke-width: 2.2; }
    .g-seg-vis.is-highlighted { stroke: var(--blue); stroke-width: 3.8; }
    .g-seg-hit { stroke: transparent; stroke-width: 16; cursor: pointer; }

    /* Explicit angle-arm highlight overlay (guarantees both rays of an angle light up!) */
    .g-angle-arm {
      stroke: var(--blue-bright);
      stroke-width: 3.6;
      stroke-linecap: round;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.12s;
    }
    .g-angle-arm.is-highlighted { opacity: 0.92; }

    .g-angle-sector {
      fill: rgba(27, 79, 140, 0.10);
      stroke: var(--blue);
      stroke-width: 1.35;
      transition: fill 0.15s, stroke-width 0.15s;
      cursor: pointer;
    }
    .g-angle-sector:hover,
    .g-angle-sector.is-highlighted {
      fill: rgba(27, 79, 140, 0.32);
      stroke: var(--blue);
      stroke-width: 2.5;
    }
    .g-angle-arc {
      fill: none;
      stroke: var(--blue);
      stroke-width: 1.5;
      pointer-events: none;
    }
    .g-angle-arc.is-highlighted { stroke-width: 2.6; }

    .g-pt-dot {
      fill: var(--ink);
      stroke: var(--parchment-card);
      stroke-width: 1.8;
      transition: r 0.12s, fill 0.12s;
      cursor: pointer;
    }
    .g-pt-dot.draggable {
      fill: var(--blue);
      stroke: #FDFBF4;
      stroke-width: 2.2;
      cursor: grab;
    }
    .g-pt-dot.draggable:active { cursor: grabbing; }
    .g-pt-dot.is-highlighted {
      fill: var(--blue-bright);
      stroke: var(--blue-ring);
      stroke-width: 4.5;
    }

    .g-pt-label {
      font-family: var(--font-grc);
      font-size: 16px;
      font-weight: 700;
      fill: var(--ink);
      pointer-events: none;
    }
    .g-pt-label.is-highlighted { fill: var(--blue); font-size: 18px; }

    /* Step-by-step atomic proof GUI: claim banner, timeline dots, and newly-added pulse */
    .step-claim-banner {
      display: none;
      margin-bottom: 10px;
      padding: 8px 12px;
      border-radius: 5px;
      background: linear-gradient(90deg, rgba(27, 79, 140, 0.08), rgba(176, 125, 43, 0.09));
      border: 1px solid rgba(27, 79, 140, 0.25);
      border-left: 3.5px solid var(--blue);
      font-family: var(--font-ui);
      font-size: 0.80rem;
      line-height: 1.4;
      color: var(--ink);
    }
    .step-claim-banner.visible { display: flex; flex-direction: column; gap: 2px; }
    .step-claim-title {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--blue);
    }
    .step-claim-text { font-weight: 600; color: var(--ink); }
    .seg-claim-badge {
      display: inline-block;
      margin: 4px 0 6px;
      padding: 3px 9px;
      border-radius: 4px;
      background: rgba(176, 125, 43, 0.13);
      border-left: 3px solid #9A6B1E;
      font-family: var(--font-ui);
      font-size: 0.76rem;
      font-weight: 600;
      color: #6B4910;
    }

    .step-timeline {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-top: 8px;
      align-items: center;
      font-family: var(--font-ui);
    }
    .step-dot {
      min-width: 24px;
      height: 24px;
      padding: 0 6px;
      border-radius: 12px;
      border: 1px solid var(--parchment-border);
      background: var(--parchment-card);
      color: var(--ink-muted);
      font-size: 0.72rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.14s;
    }
    .step-dot:hover { border-color: var(--blue); color: var(--blue); }
    .step-dot.visited { background: rgba(27, 79, 140, 0.10); border-color: rgba(27, 79, 140, 0.35); color: var(--blue); }
    .step-dot.active { background: var(--blue); border-color: var(--blue); color: #FDFBF4; transform: scale(1.08); }

    @keyframes stepPulse {
      0% { opacity: 0.25; }
      50% { opacity: 1; }
      100% { opacity: 0.95; }
    }
    .g-seg-vis.is-newly-added {
      stroke: #B06A12;
      stroke-width: 3.4;
      animation: stepPulse 0.55s ease-out;
    }
    .g-circle-vis.is-newly-added {
      stroke: #B06A12;
      stroke-width: 2.6;
      stroke-dasharray: none;
      animation: stepPulse 0.55s ease-out;
    }
    .g-poly.is-newly-added {
      stroke: #B06A12;
      stroke-width: 2.4;
      animation: stepPulse 0.55s ease-out;
    }
    .g-angle-sector.is-newly-added {
      fill: rgba(176, 106, 18, 0.26);
      stroke: #B06A12;
      stroke-width: 2.2;
      animation: stepPulse 0.55s ease-out;
    }
    .g-pt-dot.is-newly-added {
      fill: #B06A12;
      stroke: rgba(176, 106, 18, 0.32);
      stroke-width: 4;
      animation: stepPulse 0.55s ease-out;
    }
  </style>
</head>
<body>
  <div class="app-shell">
    <header class="topbar">
      <div class="brand">
        <h1>Eukleidovy Základy · Kniha I</h1>
        <span class="greek-sub">Στοιχεῖα αʹ (I–X)</span>
      </div>
      <div class="controls-row">
        <div class="control-group" title="Zobrazené jazykové vrstvy (5 voleb)">
          <button id="toggle-grc" class="active">GRC</button>
          <button id="toggle-grc_lat">GRC-LAT</button>
          <button id="toggle-en" class="active">EN</button>
          <button id="toggle-cs" class="active">CS-1907</button>
          <button id="toggle-cs_mod" class="active">CS-MOD</button>
        </div>
        <div class="control-group" title="Popisky bodů v obrázku">
          <button id="labels-lat" class="active">ABC</button>
          <button id="labels-grc">ΑΒΓ</button>
        </div>
      </div>
    </header>

    <nav class="prop-nav" id="prop-nav"></nav>

    <main class="workspace">
      <section class="text-column" id="text-column"></section>

      <aside class="canvas-column">
        <div class="canvas-header">
          <span id="canvas-title">Geometrická demonstrace</span>
          <span>Modré body lze táhnout myší</span>
        </div>

        <div class="warning-banner" id="warning-banner"></div>
        <div class="step-claim-banner" id="step-claim-banner"></div>

        <div class="canvas-frame" id="canvas-frame">
          <svg id="geom-svg" viewBox="0 0 560 440" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="papyrus-grain" x="0%" y="0%" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                <feColorMatrix type="saturate" values="0" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.032" />
                </feComponentTransfer>
              </filter>
            </defs>
            <rect width="560" height="440" fill="#FDFBF4" />
            <rect width="560" height="440" filter="url(#papyrus-grain)" pointer-events="none" />
            <g id="layer-polys"></g>
            <g id="layer-circles"></g>
            <g id="layer-angles"></g>
            <g id="layer-segments"></g>
            <g id="layer-angle-arms"></g>
            <g id="layer-points"></g>
          </svg>
        </div>

        <div class="step-timeline" id="step-timeline"></div>

        <div class="canvas-controls">
          <div class="step-controls">
            <button class="btn" id="btn-prev" title="Předchozí operace">◀ Zpět</button>
            <button class="btn" id="btn-play" title="Automaticky přehrát důkaz krok za krokem">▶ Přehrát</button>
            <span id="step-indicator" style="min-width:82px;text-align:center;font-weight:600;color:var(--blue)">Krok 0 / 0</span>
            <button class="btn primary" id="btn-next" title="Další operace">Další ▶</button>
          </div>
          <div class="step-controls">
            <button class="btn" id="btn-all">Celý důkaz</button>
            <button class="btn" id="btn-reset">Reset bodů</button>
          </div>
        </div>

        <div class="inspector-bar" id="inspector-bar">
          <span>Najeďte myší na výraz v textu nebo na bod, úsečku, kružnici či <strong>úhel</strong> v obrázku.</span>
        </div>
      </aside>
    </main>
  </div>

  <div class="prop-preview-popup" id="prop-preview-popup" aria-hidden="true"></div>

  <script>
    const EUCLID_DATA = __EUCLID_DATA_JSON__;
    const PROP_PREVIEWS = __PROP_PREVIEWS_JSON__;

    const PART_LABELS = {
      enunciation: 'Znění věty (Protasis)',
      setting_out: 'Zadání (Ekthesis)',
      specification: 'Úkol / Tvrzení (Diorismos)',
      construction: 'Konstrukce (Kataskeue)',
      proof: 'Důkaz (Apodeixis)',
      conclusion: 'Závěr (Symperasma)'
    };

    const GRC_TO_LAT_DEFAULT = {
      'Α': 'A', 'Β': 'B', 'Γ': 'C', 'Δ': 'D', 'Ε': 'E',
      'Ζ': 'F', 'Η': 'G', 'Θ': 'H', 'Κ': 'K', 'Λ': 'L', 'Μ': 'M'
    };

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

    function pointInTri(p, a, b, c) {
      const d1 = cross(p, a, b), d2 = cross(p, b, c), d3 = cross(p, c, a);
      const hasNeg = (d1 < 0) || (d2 < 0) || (d3 < 0);
      const hasPos = (d1 > 0) || (d2 > 0) || (d3 > 0);
      return !(hasNeg && hasPos);
    }

    function circleIntersections(c1, r1, c2, r2) {
      const d = dist(c1, c2);
      if (d === 0 || d > r1 + r2 || d < Math.abs(r1 - r2)) return [];
      const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
      const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
      const p2 = { x: c1.x + (a * (c2.x - c1.x)) / d, y: c1.y + (a * (c2.y - c1.y)) / d };
      const rx = -(c2.y - c1.y) * (h / d), ry = (c2.x - c1.x) * (h / d);
      return [{ x: p2.x + rx, y: p2.y + ry }, { x: p2.x - rx, y: p2.y - ry }];
    }

    function equilateralThird(A, B, sign = -1) {
      return add(A, rot(sub(B, A), sign * Math.PI / 3));
    }

    // Dynamic geometric models with live negative-condition validation
    const GEOM_BUILDERS = {
      'I.1': {
        defaults: { A: { x: 205, y: 270 }, B: { x: 355, y: 270 } },
        build(f) {
          const A = f.A, B = f.B;
          const r = dist(A, B);
          const warnings = [];
          let broken = false;
          if (r < 18) {
            broken = true;
            warnings.push('Porušena podmínka I.1: body A a B splývají (|AB| ≈ 0) — kružnice degenerují v bod a rovnostranný trojúhelník neexistuje.');
          }
          const pts = r >= 1 ? circleIntersections(A, r, B, r) : [A, B];
          const C = pts.length === 2 ? (pts[0].y < pts[1].y ? pts[0] : pts[1]) : A;
          const D = { x: A.x - r, y: A.y };
          const E = { x: B.x + r, y: B.y };
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -16, dy: 20 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 20 },
              { id: 'pt:C', key: 'C', ...C, step: 4, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -16, dy: 5, subtle: true },
              { id: 'pt:E', key: 'E', ...E, step: 3, dx: 12, dy: 5, subtle: true }
            ],
            circles: [
              { id: 'circle:A,B|BCD', label: 'BCD', cx: A.x, cy: A.y, r, step: 2, broken },
              { id: 'circle:B,A|ACE', label: 'ACE', cx: B.x, cy: B.y, r, step: 3, broken }
            ],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 4 },
              { id: 'seg:BC', a: B, b: C, step: 4 }
            ],
            angles: [
              { id: 'angle:CAB', vertex: A, p1: C, p2: B, r: 28, arcs: 1, step: 8, rays: ['seg:AC', 'seg:AB'] },
              { id: 'angle:ABC', vertex: B, p1: A, p2: C, r: 28, arcs: 1, step: 8, rays: ['seg:AB', 'seg:BC'] },
              { id: 'angle:BCA', vertex: C, p1: B, p2: A, r: 28, arcs: 1, step: 8, rays: ['seg:BC', 'seg:AC'] }
            ],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 4 }]
          };
        }
      },
      'I.2': {
        defaults: { A: { x: 235, y: 175 }, B: { x: 290, y: 235 }, C: { x: 355, y: 215 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const rAB = dist(A, B), rBC = dist(B, C);
          const warnings = [];
          let broken = false;
          if (rBC < 12) {
            broken = true;
            warnings.push('Porušena podmínka I.2: daná úsečka BC má nulovou délku (B ≈ C) — kružnice CGH zaniká.');
          }
          if (rAB < 14) {
            warnings.push('Hraniční případ I.2: daný bod A splývá s B — rovnostranný trojúhelník DAB degeneruje (úsečku lze přenést přímo kružnicí ze středu A).');
          }
          const D = equilateralThird(A, B, -1);
          const dirDB = norm(sub(B, D));
          const dirDA = norm(sub(A, D));
          const G = add(B, scale(dirDB, rBC));
          const F = add(B, scale(dirDB, rBC + 50));
          const rDG = dist(D, G);
          const L = add(D, scale(dirDA, rDG));
          const E = add(D, scale(dirDA, rDG + 40));
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -18, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: -6 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: -12 },
              { id: 'pt:G', key: 'G', ...G, step: 4, dx: 12, dy: 12 },
              { id: 'pt:L', key: 'L', ...L, step: 4, dx: -18, dy: 12 },
              { id: 'pt:E', key: 'E', ...E, step: 3, dx: -14, dy: 14, subtle: true },
              { id: 'pt:F', key: 'F', ...F, step: 3, dx: 10, dy: 14, subtle: true }
            ],
            circles: [
              { id: 'circle:B,C|CGH', label: 'CGH', cx: B.x, cy: B.y, r: rBC, step: 4, broken },
              { id: 'circle:D,G|GKL', label: 'GKL', cx: D.x, cy: D.y, r: rDG, step: 4, broken }
            ],
            segments: [
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 2, cls: 'construction' },
              { id: 'seg:DA', a: D, b: A, step: 2, cls: 'construction' },
              { id: 'seg:DB', a: D, b: B, step: 2, cls: 'construction' },
              { id: 'seg:AE', a: A, b: E, step: 3, cls: 'construction' },
              { id: 'seg:BF', a: B, b: F, step: 3, cls: 'construction' },
              { id: 'seg:BG', a: B, b: G, step: 5 },
              { id: 'seg:DG', a: D, b: G, step: 5, cls: 'construction' },
              { id: 'seg:DL', a: D, b: L, step: 5, cls: 'construction' },
              { id: 'seg:AL', a: A, b: L, step: 5 }
            ],
            angles: [],
            polygons: [{ id: 'tri:DAB', pts: [D, A, B], edges: ['seg:DA', 'seg:DB', 'seg:AB'], step: 2 }]
          };
        }
      },
      'I.3': {
        defaults: { A: { x: 165, y: 255 }, B: { x: 455, y: 255 }, C1: { x: 185, y: 95 }, C2: { x: 305, y: 95 } },
        build(f) {
          const A = f.A, B = f.B, C1 = f.C1, C2 = f.C2;
          const lenAB = dist(A, B);
          const lenC = dist(C1, C2);
          const warnings = [];
          let broken = false;
          if (lenC < 10) {
            broken = true;
            warnings.push('Porušena podmínka I.3: menší úsečka C má téměř nulovou délku.');
          } else if (lenC >= lenAB - 1) {
            broken = true;
            warnings.push(`⚠ PORUŠENA NEGATIVNÍ PODMÍNKA I.3: úsečka C (${Math.round(lenC)} px) není kratší než AB (${Math.round(lenAB)} px)! Kružnice DEF neprotíná úsečku AB v jejím vnitřním bodě E — konstrukce se rozpadá.`);
          }
          const dirAB = norm(sub(B, A));
          const E = add(A, scale(dirAB, lenC));
          const D = add(A, rot(scale(dirAB, lenC), -Math.PI * 0.65));
          const F = add(A, scale(dirAB, -lenC));
          const midC = { x: (C1.x + C2.x) / 2, y: (C1.y + C2.y) / 2 };

          const points = [
            { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -16, dy: 18 },
            { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 10, dy: 18 },
            { id: 'pt:D', key: 'D', ...D, step: 2, dx: -14, dy: -10 },
            { id: 'pt:F', key: 'F', ...F, step: 2, dx: -18, dy: 6, subtle: true },
            { id: 'pt:C1', key: '', ...C1, draggable: true, step: 1, subtle: true, bindGeom: 'seg:C' },
            { id: 'pt:C2', key: '', ...C2, draggable: true, step: 1, subtle: true, bindGeom: 'seg:C' },
            { id: 'seg:C', key: 'C', x: midC.x, y: midC.y - 12, step: 1, labelOnly: true }
          ];
          if (!broken) {
            points.push({ id: 'pt:E', key: 'E', ...E, step: 2, dx: 6, dy: -12 });
          }

          return {
            broken, warnings,
            points,
            circles: [
              { id: 'circle:A,D|DEF', label: 'DEF', cx: A.x, cy: A.y, r: lenC, step: 2, broken }
            ],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:C', a: C1, b: C2, step: 1, cls: broken ? 'is-broken' : '' },
              { id: 'seg:AD', a: A, b: D, step: 2, cls: broken ? 'is-broken' : '' },
              ...(!broken ? [{ id: 'seg:AE', a: A, b: E, step: 3 }] : [])
            ],
            angles: [],
            polygons: []
          };
        }
      },
      'I.4': {
        defaults: { A: { x: 145, y: 115 }, B: { x: 75, y: 310 }, C: { x: 245, y: 295 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const shift = { x: 255, y: 12 };
          const D = add(A, shift), E = add(B, shift), F = add(C, shift);
          const warnings = [];
          const broken = triArea(A, B, C) < 1200;
          if (broken) {
            warnings.push('Porušena podmínka I.4: body A, B, C leží téměř v jedné přímce — trojúhelníky degenerují v úsečku.');
          }
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 16 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 16 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -16, dy: 16 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 30, arcs: 1, step: 1, rays: ['seg:AB', 'seg:AC'] },
              { id: 'angle:EDF', vertex: D, p1: E, p2: F, r: 30, arcs: 1, step: 1, rays: ['seg:DE', 'seg:DF'] },
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 28, arcs: 2, step: 5, rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:DEF', vertex: E, p1: F, p2: D, r: 28, arcs: 2, step: 5, rays: ['seg:EF', 'seg:DE'] },
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 26, arcs: 3, step: 5, rays: ['seg:AC', 'seg:BC'] },
              { id: 'angle:DFE', vertex: F, p1: D, p2: E, r: 26, arcs: 3, step: 5, rays: ['seg:DF', 'seg:EF'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 },
              { id: 'tri:DEF', pts: [D, E, F], edges: ['seg:DE', 'seg:DF', 'seg:EF'], step: 1 }
            ]
          };
        }
      },
      'I.5': {
        defaults: { A: { x: 280, y: 65 }, B: { x: 185, y: 215 } },
        build(f) {
          const A = f.A, B = f.B;
          const C = { x: A.x + (A.x - B.x), y: B.y };
          const warnings = [];
          const broken = triArea(A, B, C) < 1200 || Math.abs(A.x - B.x) < 18;
          if (broken) {
            warnings.push('Porušena podmínka I.5: rovnoramenný trojúhelník ABC degeneruje v přímku (základna BC ≈ 0 nebo A leží na BC).');
          }
          const dirAB = norm(sub(B, A));
          const dirAC = norm(sub(C, A));
          const leg = dist(A, B);
          const F = add(B, scale(dirAB, leg * 0.62));
          const G = add(C, scale(dirAC, leg * 0.62));
          const D = add(B, scale(dirAB, leg * 0.95));
          const E = add(C, scale(dirAC, leg * 0.95));
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -18, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 14, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -18, dy: 12 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 12, dy: 12 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: -18, dy: 6 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 14, dy: 6 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1, cls: 'construction' },
              { id: 'seg:CE', a: C, b: E, step: 1, cls: 'construction' },
              { id: 'seg:AE', a: A, b: E, step: 2, cls: 'construction' },
              { id: 'seg:FC', a: F, b: C, step: 2 },
              { id: 'seg:GB', a: G, b: B, step: 2 },
              { id: 'seg:AF', a: A, b: F, step: 3, cls: 'construction' },
              { id: 'seg:AG', a: A, b: G, step: 3, cls: 'construction' },
              { id: 'seg:BF', a: B, b: F, step: 4 },
              { id: 'seg:CG', a: C, b: G, step: 4 }
            ],
            angles: [
              { id: 'angle:FAG', vertex: A, p1: F, p2: G, r: 28, arcs: 1, step: 3, rays: ['seg:AF', 'seg:AG'] },
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 28, arcs: 1, step: 1, rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 28, arcs: 1, step: 1, rays: ['seg:AC', 'seg:BC'] },
              { id: 'angle:CBD', vertex: B, p1: D, p2: C, r: 26, arcs: 2, step: 1, aliases: ['angle:FBC'], rays: ['seg:BD', 'seg:BC'] },
              { id: 'angle:BCE', vertex: C, p1: B, p2: E, r: 26, arcs: 2, step: 1, aliases: ['angle:GCB'], rays: ['seg:BC', 'seg:CE'] },
              { id: 'angle:ABG', vertex: B, p1: G, p2: A, r: 42, arcs: 1, step: 3, rays: ['seg:GB', 'seg:AB'] },
              { id: 'angle:ACF', vertex: C, p1: A, p2: F, r: 42, arcs: 1, step: 3, rays: ['seg:AC', 'seg:FC'] },
              { id: 'angle:CBG', vertex: B, p1: G, p2: C, r: 20, arcs: 2, step: 4, rays: ['seg:GB', 'seg:BC'] },
              { id: 'angle:BCF', vertex: C, p1: B, p2: F, r: 20, arcs: 2, step: 4, rays: ['seg:BC', 'seg:FC'] },
              { id: 'angle:AFC', vertex: F, p1: C, p2: A, r: 26, arcs: 3, step: 3, aliases: ['angle:BFC'], rays: ['seg:FC', 'seg:AF'] },
              { id: 'angle:AGB', vertex: G, p1: A, p2: B, r: 26, arcs: 3, step: 3, aliases: ['angle:CGB'], rays: ['seg:AG', 'seg:GB'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 },
              { id: 'tri:AFC', pts: [A, F, C], edges: ['seg:AF', 'seg:FC', 'seg:AC'], step: 3 },
              { id: 'tri:AGB', pts: [A, G, B], edges: ['seg:AG', 'seg:GB', 'seg:AB'], step: 3 },
              { id: 'tri:BFC', pts: [B, F, C], edges: ['seg:BF', 'seg:FC', 'seg:BC'], step: 4 },
              { id: 'tri:CGB', pts: [C, G, B], edges: ['seg:CG', 'seg:GB', 'seg:BC'], step: 4 }
            ]
          };
        }
      },
      'I.6': {
        defaults: { A: { x: 280, y: 75 }, B: { x: 150, y: 345 }, C: { x: 410, y: 345 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const warnings = [];
          const diff = Math.abs(dist(A, B) - dist(A, C));
          const broken = triArea(A, B, C) < 1200;
          if (broken) {
            warnings.push('Trojúhelník ABC degeneruje v přímku.');
          } else if (diff > 18) {
            warnings.push('⚠ Pozor (I.6): posunutím vrcholu A jste porušili předpoklad věty ∠ABC = ∠ACB (trojúhelník přestal být rovnoramenný). Přerušované DB, DC zobrazují hypotetický předpoklad pro důkaz sporem.');
          }
          const D = { x: A.x + (B.x - A.x) * 0.42, y: A.y + (B.y - A.y) * 0.42 };
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -18, dy: -4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:DB', a: D, b: B, step: 2, cls: 'hypothetical' },
              { id: 'seg:DC', a: D, b: C, step: 2, cls: 'hypothetical' }
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 34, arcs: 1, step: 1, aliases: ['angle:DBC'], rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 34, arcs: 1, step: 1, rays: ['seg:AC', 'seg:BC'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 },
              { id: 'tri:DBC', pts: [D, B, C], edges: ['seg:DB', 'seg:DC', 'seg:BC'], step: 3 }
            ]
          };
        }
      },
      'I.7': {
        defaults: { A: { x: 115, y: 335 }, B: { x: 445, y: 335 }, C: { x: 225, y: 115 }, D: { x: 375, y: 145 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C, D = f.D;
          const warnings = [];
          let broken = false;
          const sC = cross(A, B, C), sD = cross(A, B, D);
          if (sC * sD <= 0) {
            broken = true;
            warnings.push('⚠ PORUŠENA PODMÍNKA I.7: body C a D leží na OPAČNÝCH stranách přímky AB! Na opačné straně existuje zrcadlový obraz C a tvrzení neplatí.');
          } else if (dist(C, D) < 16) {
            broken = true;
            warnings.push('Porušena podmínka I.7: body C a D splývají (důkaz vyžaduje dva různé body).');
          } else if (pointInTri(D, A, B, C) || pointInTri(C, A, B, D)) {
            warnings.push('⚠ Skrytý případ I.7: jeden z vrcholů leží UVNITŘ druhého trojúhelníku — Eukleidův původní text tento případ vynechává (vyžaduje prodloužení ramen a druhou část věty I.5).');
          }
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: -12, dy: -12 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 12, dy: -10 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:CB', a: C, b: B, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 1, cls: broken ? 'is-broken' : 'hypothetical' },
              { id: 'seg:DB', a: D, b: B, step: 1, cls: broken ? 'is-broken' : 'hypothetical' },
              { id: 'seg:CD', a: C, b: D, step: 1, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:ACD', vertex: C, p1: A, p2: D, r: 30, arcs: 1, step: 2, rays: ['seg:AC', 'seg:CD'] },
              { id: 'angle:ADC', vertex: D, p1: C, p2: A, r: 30, arcs: 1, step: 2, rays: ['seg:CD', 'seg:AD'] },
              { id: 'angle:DCB', vertex: C, p1: B, p2: D, r: 24, arcs: 2, step: 2, rays: ['seg:CB', 'seg:CD'] },
              { id: 'angle:CDB', vertex: D, p1: C, p2: B, r: 42, arcs: 2, step: 2, rays: ['seg:CD', 'seg:DB'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:CB'], step: 1 },
              { id: 'tri:ABD', pts: [A, B, D], edges: ['seg:AB', 'seg:AD', 'seg:DB'], step: 1 }
            ]
          };
        }
      },
      'I.8': {
        defaults: { A: { x: 140, y: 120 }, B: { x: 75, y: 315 }, C: { x: 235, y: 315 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const shift = { x: 250, y: 0 };
          const D = add(A, shift), E = add(B, shift), F = add(C, shift);
          const G = { x: D.x + 56, y: D.y + 38 };
          const warnings = [];
          const broken = triArea(A, B, C) < 1200;
          if (broken) {
            warnings.push('Porušena podmínka I.8: body A, B, C jsou kolineární — trojúhelníky degenerují.');
          }
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 10, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -8, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -16, dy: 18 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 3, dx: 12, dy: -8 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:EG', a: E, b: G, step: 3, cls: 'hypothetical' },
              { id: 'seg:GF', a: G, b: F, step: 3, cls: 'hypothetical' }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 30, arcs: 1, step: 1, rays: ['seg:AB', 'seg:AC'] },
              { id: 'angle:EDF', vertex: D, p1: E, p2: F, r: 30, arcs: 1, step: 1, rays: ['seg:DE', 'seg:DF'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 },
              { id: 'tri:DEF', pts: [D, E, F], edges: ['seg:DE', 'seg:DF', 'seg:EF'], step: 1 },
              { id: 'tri:GEF', pts: [G, E, F], edges: ['seg:EG', 'seg:GF', 'seg:EF'], step: 3 }
            ]
          };
        }
      },
      'I.9': {
        defaults: { A: { x: 280, y: 65 }, B: { x: 115, y: 310 }, C: { x: 445, y: 310 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const v1 = norm(sub(B, A)), v2 = norm(sub(C, A));
          const dot = Math.max(-1, Math.min(1, v1.x * v2.x + v1.y * v2.y));
          const angDeg = Math.acos(dot) * 180 / Math.PI;
          const warnings = [];
          let broken = false;
          if (angDeg < 8) {
            broken = true;
            warnings.push('⚠ PORUŠENA PODMÍNKA I.9: ramena AB a AC téměř splývají (∠BAC ≈ 0°) — body D a E splynou a trojúhelník DEF zanikne.');
          } else if (Math.abs(angDeg - 60) < 4) {
            warnings.push('Poznámka k orientaci (∠BAC ≈ 60°): kdyby byl △DEF sestrojen na straně k vrcholu A, bod F by splynul s A! Proto musí F ležet na opačné straně DE než A.');
          }
          const dLen = Math.min(dist(A, B), dist(A, C)) * 0.52;
          const D = add(A, scale(v1, dLen));
          const E = add(A, scale(v2, dLen));
          const f1 = equilateralThird(D, E, 1);
          const f2 = equilateralThird(D, E, -1);
          const F = dist(f1, A) > dist(f2, A) ? f1 : f2;
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 16 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 16 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -18, dy: 0 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 14, dy: 0 },
              { id: 'pt:F', key: 'F', ...F, step: 3, dx: 0, dy: 20 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:AE', a: A, b: E, step: 2 },
              { id: 'seg:DE', a: D, b: E, step: 3, cls: 'construction' },
              { id: 'seg:DF', a: D, b: F, step: 3 },
              { id: 'seg:EF', a: E, b: F, step: 3 },
              { id: 'seg:AF', a: A, b: F, step: 3 }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 44, arcs: 1, step: 1, rays: ['seg:AB', 'seg:AC'] },
              { id: 'angle:DAF', vertex: A, p1: D, p2: F, r: 28, arcs: 2, step: 4, rays: ['seg:AD', 'seg:AF'] },
              { id: 'angle:EAF', vertex: A, p1: F, p2: E, r: 28, arcs: 2, step: 4, rays: ['seg:AF', 'seg:AE'] }
            ],
            polygons: [
              { id: 'tri:DEF', pts: [D, E, F], edges: ['seg:DE', 'seg:DF', 'seg:EF'], step: 3 },
              { id: 'tri:DAF', pts: [D, A, F], edges: ['seg:AD', 'seg:AF', 'seg:DF'], step: 4 },
              { id: 'tri:EAF', pts: [E, A, F], edges: ['seg:AE', 'seg:AF', 'seg:EF'], step: 4 }
            ]
          };
        }
      },
      'I.10': {
        defaults: { A: { x: 135, y: 315 }, B: { x: 425, y: 315 } },
        build(f) {
          const A = f.A, B = f.B;
          const warnings = [];
          const broken = dist(A, B) < 18;
          if (broken) {
            warnings.push('Porušena podmínka I.10: body A a B splývají (|AB| ≈ 0) — nelze sestrojit rovnostranný trojúhelník ABC.');
          }
          const C = equilateralThird(A, B, -1);
          const D = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: 22 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 2 },
              { id: 'seg:BC', a: B, b: C, step: 2 },
              { id: 'seg:CD', a: C, b: D, step: 2 },
              { id: 'seg:AD', a: A, b: D, step: 3 },
              { id: 'seg:BD', a: B, b: D, step: 3 }
            ],
            angles: [
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 46, arcs: 1, step: 2, rays: ['seg:AC', 'seg:BC'] },
              { id: 'angle:ACD', vertex: C, p1: A, p2: D, r: 30, arcs: 2, step: 3, rays: ['seg:AC', 'seg:CD'] },
              { id: 'angle:BCD', vertex: C, p1: D, p2: B, r: 30, arcs: 2, step: 3, rays: ['seg:CD', 'seg:BC'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 2 },
              { id: 'tri:ACD', pts: [A, C, D], edges: ['seg:AC', 'seg:CD', 'seg:AD'], step: 3 },
              { id: 'tri:BCD', pts: [B, C, D], edges: ['seg:BC', 'seg:CD', 'seg:BD'], step: 3 }
            ]
          };
        }
      }
    };

    const state = {
      propIdx: 0,
      step: 99,
      langs: { grc: true, grc_lat: false, en: true, cs: true, cs_mod: true },
      labelScript: 'lat',
      freePoints: {},
      hoveredGeom: null,
      lockedGeom: null,
      dragging: null,
      currentScene: null
    };

    const getCurrentProp = () => EUCLID_DATA.propositions[state.propIdx];
    const maxStep = (prop) => Math.max(...prop.segments.map(s => s.step));

    function getFreePoints(propId) {
      if (!state.freePoints[propId]) {
        state.freePoints[propId] = JSON.parse(JSON.stringify(GEOM_BUILDERS[propId].defaults));
      }
      return state.freePoints[propId];
    }

    function latToGrc(lat, prop) {
      const inv = {};
      for (const [g, l] of Object.entries(prop.letter_map || GRC_TO_LAT_DEFAULT)) inv[l] = g;
      return lat.split('').map(ch => inv[ch] || ch).join('');
    }

    function displayPointLabel(key, prop) {
      if (!key) return '';
      return state.labelScript === 'grc' ? latToGrc(key, prop) : key;
    }

    function anglePaths(v, p1, p2, r, arcs = 1) {
      let a1 = Math.atan2(p1.y - v.y, p1.x - v.x);
      let a2 = Math.atan2(p2.y - v.y, p2.x - v.x);
      let diff = a2 - a1;
      while (diff <= -Math.PI) diff += 2 * Math.PI;
      while (diff > Math.PI) diff -= 2 * Math.PI;
      if (diff < 0) { const tmp = a1; a1 = a2; a2 = tmp; diff = -diff; }
      const x1 = v.x + r * Math.cos(a1), y1 = v.y + r * Math.sin(a1);
      const x2 = v.x + r * Math.cos(a2), y2 = v.y + r * Math.sin(a2);
      const large = diff > Math.PI ? 1 : 0;
      const sector = `M ${v.x} ${v.y} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
      const arcList = [];
      for (let i = 0; i < arcs; i++) {
        const ri = r - i * 4.5;
        const ax1 = v.x + ri * Math.cos(a1), ay1 = v.y + ri * Math.sin(a1);
        const ax2 = v.x + ri * Math.cos(a2), ay2 = v.y + ri * Math.sin(a2);
        arcList.push(`M ${ax1} ${ay1} A ${ri} ${ri} 0 ${large} 1 ${ax2} ${ay2}`);
      }
      return { sector, arcList };
    }

    // Build all 6 permutations for circle 3-letter names
    function circlePerms(name) {
      const a = name[0], b = name[1], c = name[2];
      return [a+b+c, a+c+b, b+a+c, b+c+a, c+a+b, c+b+a];
    }

    // Context-aware geometric token annotator for all 5 language layers
    // Indexes live entities directly from the active SVG scene (including 2-letter squares/rectangles & 4-letter polygons!)
    function annotateText(text, lang, prop) {
      const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const map = prop.letter_map || GRC_TO_LAT_DEFAULT;
      const toLatFromGrc = (s) => s.split('').map(c => map[c] || c).join('');
      const toLatFromTranslit = (s) => {
        const res = [];
        for (let i = 0; i < s.length; i++) {
          if (s.slice(i, i+2) === 'TH') { res.push('H'); i++; }
          else if (s[i] === 'Ē') res.push('G');
          else if (s[i] === 'Z') res.push('F');
          else if (s[i] === 'G') res.push('C');
          else res.push(s[i]);
        }
        return res.join('');
      };

      const scene = state.currentScene;
      // SVG-first canonical entity tables: live SVG IDs ALWAYS take priority over JSON entities!
      const ptSet = new Set();
      const segList = [];
      const polyList = [];
      const angMap = {}; // normalized 3-letter key -> canonical 'angle:XYZ'
      const circMap = {};

      if (scene) {
        (scene.points || []).forEach(p => {
          const k = p.label || p.key;
          if (k && k.length === 1) ptSet.add(k);
          const idKey = (p.id || '').replace('pt:', '');
          if (idKey && idKey.length === 1) ptSet.add(idKey);
        });
        (scene.segments || []).forEach(s => {
          const nm = s.id.replace('seg:', '');
          if (!segList.includes(nm)) segList.push(nm);
        });
        (scene.polygons || []).forEach(p => {
          const nm = p.id.replace('tri:', '');
          if (!polyList.includes(nm)) polyList.push(nm);
        });
        (scene.angles || []).forEach(a => {
          const canon = a.id;
          const raw = canon.replace('angle:', '');
          angMap[raw] = canon;
          angMap[raw.split('').reverse().join('')] = canon;
          (a.aliases || []).forEach(al => {
            const ar = al.replace(/^angle:/, '');
            angMap[ar] = canon;
            angMap[ar.split('').reverse().join('')] = canon;
          });
        });
        (scene.circles || []).forEach(c => {
          const name = c.label || c.id.split('|')[1] || c.id.replace('circle:', '');
          if (name && name.length === 3) circlePerms(name).forEach(p => circMap[p] = c.id);
        });
      } else {
        (prop.entities.points || []).forEach(p => ptSet.add(p));
        (prop.entities.segments || []).forEach(s => segList.push(s));
        (prop.entities.polygons || []).forEach(p => polyList.push(p.replace('tri:', '')));
        (prop.entities.angles || []).forEach(a => {
          const raw = a.replace('angle:', '');
          angMap[raw] = a;
          angMap[raw.split('').reverse().join('')] = a;
        });
      }
      // Fallback circles from prop.entities only if not already in circMap
      (prop.entities.circles || []).forEach(c => {
        const name = c.split('|')[1] || c.replace('circle:', '');
        if (name && name.length === 3) circlePerms(name).forEach(p => { if (!circMap[p]) circMap[p] = c; });
      });

      const segSet = new Set(segList.flatMap(s => [s, s.split('').reverse().join('')]));

      function findPoly(lat) {
        const sorted = lat.split('').sort().join('');
        const match = polyList.find(t => t.length === lat.length && t.split('').sort().join('') === sorted);
        return match ? 'tri:' + match : null;
      }

      function findSeg(lat) {
        const rev = lat.split('').reverse().join('');
        if (segSet.has(lat)) {
          const canon = segList.find(s => s === lat || s === rev);
          return canon ? 'seg:' + canon : null;
        }
        if (lat.length === 1 && segList.includes(lat)) return 'seg:' + lat;
        return null;
      }

      function findDynSeg(lat) {
        // Dynamic segment between any two existing SVG points (rendered live by applyHighlights!)
        if (lat.length === 2 && lat[0] !== lat[1] && ptSet.has(lat[0]) && ptSet.has(lat[1])) {
          return 'seg:' + lat;
        }
        return null;
      }

      function detectContext(beforeStr, afterStr) {
        const b = beforeStr.slice(-48).toLowerCase();
        const a = afterStr.slice(0, 28).toLowerCase();
        const art = '(?:(?:τ[ὸοῦῷὰῶνῆῆς]|τῇ|τὴν|ὁ|ἡ|οἱ|αἱ|to|tou|tōi|tēi|tēn|tēs|ta|tōn|ho|hē|hoi|hai|the|na|nad|a|and|καὶ|kai)\\s+)*';
        const listTail = '(?:(?:[a-mα-ω]{1,4}|th[a-m]?)\\s*(?:,|a|and|καὶ|kai)\\s*)?';
        if (new RegExp(`(?:△|triangles?|trojúhelník[^\\s,.;:]*|τρίγων[^\\s,.;:]*|τριγών[^\\s,.;:]*|trigōn[^\\s,.;:]*)\\s+${art}${listTail}$`).test(b) || /(?:△|triangles?|trojúhelník[^\s,.;:]*|τρίγων[^\s,.;:]*|τριγών[^\s,.;:]*|trigōn[^\s,.;:]*)\s*$/.test(b) || /^\s*(?:τρίγων|τριγών|trigōn)/.test(a)) return 'poly';
        if (new RegExp(`(?:squares?|čtverec|čtverc[^\\s,.;:]*|obdélník[^\\s,.;:]*|parallelograms?|rovnoběžník[^\\s,.;:]*|doplněk|doplňk[^\\s,.;:]*|lichoběžník[^\\s,.;:]*|trapezium|mnohoúhelník[^\\s,.;:]*|útvar[^\\s,.;:]*|τετράγων[^\\s,.;:]*|τετραγών[^\\s,.;:]*|παραλληλόγραμμ[^\\s,.;:]*|παραλληλογράμμ[^\\s,.;:]*|παραπλήρωμ[^\\s,.;:]*|tetragōn[^\\s,.;:]*|parallēlogram[^\\s,.;:]*)\\s+${art}${listTail}$`).test(b) || /^\s*(?:τετράγων|τετραγών|παραλληλόγραμμ|παραλληλογράμμ|tetragōn|parallēlogram)/.test(a)) return 'poly';
        if (new RegExp(`(?:∠|\\bangles?|\\búhel|\\búhl[^\\s,.;:]*|ὑπὸ|\\bhypo)\\s+${art}${listTail}$`).test(b) || /(?:∠|\bangles?|\búhel|\búhl[^\s,.;:]*|ὑπὸ|\bhypo)\s*$/.test(b) || /^\s*(?:γωνί|gōni)/.test(a)) return 'angle';
        if (new RegExp(`(?:circles?|kruh[^\\s,.;:]*|kružnic[^\\s,.;:]*|κύκλ[^\\s,.;:]*|kykl[^\\s,.;:]*)\\s+${art}${listTail}$`).test(b) || /^\s*(?:κύκλ|kykl)/.test(a)) return 'circle';
        if (new RegExp(`(?:points?|bod[^\\s,.;:]*|střed[^\\s,.;:]*|vrchol[^\\s,.;:]*|pat[^\\s,.;:]*|σημεῖ[^\\s,.;:]*|σημεί[^\\s,.;:]*|sēmei[^\\s,.;:]*)\\s+${art}${listTail}$`).test(b) || /^\s*(?:σημεῖ|σημεί|sēmei)/.test(a)) return 'pt';
        if (/(?:lines?|sides?|bases?|přímk[^\s,.;:]*|polopřímk[^\s,.;:]*|úsečk[^\s,.;:]*|stran[^\s,.;:]*|základn[^\s,.;:]*|spojnic[^\s,.;:]*|ramen[^\s,.;:]*|poloměr[^\s,.;:]*|úhlopříčk[^\s,.;:]*|přepon[^\s,.;:]*|odvěsn[^\s,.;:]*|εὐθεῖ|εὐθεί|πλευρ|βάσι)/.test(b)) return 'seg';
        return null;
      }

      function resolveRef(rawLetters, ctxHint) {
        const lat = lang === 'grc' ? toLatFromGrc(rawLetters)
                  : lang === 'grc_lat' ? toLatFromTranslit(rawLetters)
                  : rawLetters;

        if (ctxHint === 'angle' && angMap[lat]) return angMap[lat];
        if (ctxHint === 'poly') {
          const pm = findPoly(lat);
          if (pm) return pm;
        }
        if (ctxHint === 'circle' && circMap[lat]) return circMap[lat];
        if (ctxHint === 'pt' && lat.length === 1 && ptSet.has(lat)) return 'pt:' + lat;
        if (ctxHint === 'seg') {
          const sm = findSeg(lat) || findDynSeg(lat);
          if (sm) return sm;
        }

        // Fallbacks when no explicit keyword precedes/follows
        if (lat.length === 4) {
          const pm = findPoly(lat);
          if (pm) return pm;
        }
        if (lat.length === 3) {
          if (circMap[lat]) return circMap[lat];
          if (angMap[lat]) return angMap[lat];
          const pm = findPoly(lat);
          if (pm) return pm;
        }
        if (lat.length === 2) {
          // Prefer exact SVG segment first; then exact SVG polygon (squares/rectangles like HF, AG, CK, FH, HD, BD!); then dynamic segment!
          const sm = findSeg(lat);
          if (sm) return sm;
          const pm = findPoly(lat);
          if (pm) return pm;
          const dm = findDynSeg(lat);
          if (dm) return dm;
        }
        if (lat.length === 1) {
          if (segList.includes(lat)) return 'seg:' + lat;
          if (ptSet.has(lat)) return 'pt:' + lat;
        }
        return null;
      }

      // Protect proposition references like "I.46", "I. 47", "I. XLIII.", "II.5" BEFORE geometric token matching!
      const refPlaceholders = [];
      let work = escaped;
      if (lang !== 'grc' && lang !== 'grc_lat') {
        work = work.replace(/\b(II|I)\.\s*(\d{1,2}|[IVXL]{1,6})\.?/g, (m) => {
          const idx = refPlaceholders.length;
          refPlaceholders.push(m);
          return `@@REF${idx}@@`;
        });
      }

      if (lang === 'grc') {
        work = work.replace(/[ΑΒΓΔΕΖΗΘΚΛΜ]{1,4}/g, (m, offset, full) => {
          const ctx = detectContext(full.slice(0, offset), full.slice(offset + m.length));
          const ref = resolveRef(m, ctx);
          return ref ? `<span class="geom-token" data-geom="${ref}">${m}</span>` : m;
        });
      } else if (lang === 'grc_lat') {
        work = work.replace(/\b(?:TH|[ABGDEZĒKLM]){1,4}\b/g, (m, offset, full) => {
          const ctx = detectContext(full.slice(0, offset), full.slice(offset + m.length));
          const ref = resolveRef(m, ctx);
          return ref ? `<span class="geom-token" data-geom="${ref}">${m}</span>` : m;
        });
      } else {
        // EN, CS, CS_MOD (supports 1-4 letter polygons & 2-letter squares/rectangles!)
        work = work.replace(/([∠△]?)(\b[A-M]{1,4}\b)/g, (m, sym, letters, offset, full) => {
          if (/^(?:I|II|III|IV|VI|VII|VIII|IX|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX)$/.test(letters)) return m;
          const before = full.slice(0, offset);
          const after = full.slice(offset + m.length);
          const ctx = sym === '∠' ? 'angle' : (sym === '△' ? 'poly' : detectContext(before, after));
          if (letters === 'A' && !sym && ctx !== 'pt' && ctx !== 'seg') return m;
          const ref = resolveRef(letters, ctx);
          return ref ? `<span class="geom-token" data-geom="${ref}">${sym}${letters}</span>` : m;
        });
      }

      // Restore protected proposition references and turn them into REAL clickable links!
      if (refPlaceholders.length) {
        work = work.replace(/@@REF(\d+)@@/g, (_, i) => linkifyPropRefs(refPlaceholders[Number(i)]));
      }
      return work;
    }

    function romanToInt(rom) {
      const vals = { I: 1, V: 5, X: 10, L: 50 };
      let total = 0, prev = 0;
      for (let i = rom.length - 1; i >= 0; i--) {
        const v = vals[rom[i]] || 0;
        total += v < prev ? -v : v;
        prev = v;
      }
      return total;
    }

    const BOOK_FILES = { I: 'book1_showcase.html', II: 'book2_showcase.html' };
    const BOOK_MAX_PROP = { I: 48, II: 14 };

    function linkifyPropRefs(htmlStr) {
      if (!htmlStr) return '';
      const curBook = (EUCLID_DATA.propositions[0]?.id || 'I.1').split('.')[0];
      return htmlStr.replace(/\b(II|I)\.\s*(\d{1,2}|[IVXL]{1,6})\.?/g, (match, bk, numRaw) => {
        const num = /^\d+$/.test(numRaw) ? parseInt(numRaw, 10) : romanToInt(numRaw.toUpperCase());
        const maxP = BOOK_MAX_PROP[bk] || 0;
        if (!num || num < 1 || num > maxP) return match;
        const targetId = `${bk}.${num}`;
        if (bk === curBook) {
          const existsHere = EUCLID_DATA.propositions.some(p => p.id === targetId);
          if (existsHere) {
            return `<a class="prop-ref-link" href="#${targetId}" data-prop-jump="${targetId}" title="Přejít na větu ${targetId}">${match}</a>`;
          }
        }
        const targetFile = BOOK_FILES[bk];
        if (!targetFile) return match;
        return `<a class="prop-ref-link external-book" href="${targetFile}#${targetId}" title="Otevřít Knihu ${bk} — větu ${targetId}">${match}</a>`;
      });
    }

    function jumpToPropById(targetId) {
      const idx = EUCLID_DATA.propositions.findIndex(p => p.id === targetId);
      if (idx < 0) return false;
      const prop = EUCLID_DATA.propositions[idx];
      if (typeof SECTIONS !== 'undefined') {
        const sec = SECTIONS.find(s => prop.number >= s.min && prop.number <= s.max && s.id !== 'all') || SECTIONS[0];
        if (sec && state.activeSection !== undefined && state.activeSection !== 'all') state.activeSection = sec.id;
      }
      state.propIdx = idx;
      state.step = maxStep(prop);
      state.hoveredGeom = null;
      state.lockedGeom = null;
      if ('hoveredAreaGroup' in state) state.hoveredAreaGroup = null;
      if (window.location.hash !== '#' + targetId) {
        history.replaceState(null, '', '#' + targetId);
      }
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return true;
    }

    function describeGeomId(id, prop) {
      if (!id) return null;
      const [kind, rest] = id.split(':');
      const raw = rest.split('|')[1] || rest;
      const grc = latToGrc(raw, prop);
      let label = kind;
      if (kind === 'pt') label = 'Bod';
      else if (kind === 'seg') label = 'Úsečka / přímka';
      else if (kind === 'circle') label = 'Kružnice';
      else if (kind === 'angle') label = 'Úhel (objekt + ramena)';
      else if (kind === 'tri') label = raw.length === 3 ? 'Trojúhelník' : 'Čtverec / čtyřúhelník (plocha)';
      return `<strong>${label} ${raw}</strong> &nbsp;·&nbsp; GRC: <span style="font-family:var(--font-grc)">${grc}</span>`;
    }

    // Collect merged footnotes (static + Gemma modernization notes)
    function collectFootnotes(prop) {
      const list = [];
      (prop.footnotes || []).forEach(fn => list.push({ ...fn }));
      prop.segments.forEach((seg, idx) => {
        if (seg.cs_mod_note) {
          list.push({
            id: `mod_fn_${idx}`,
            step: seg.step,
            source: 'Modernizace (Gemma)',
            text: seg.cs_mod_note
          });
        }
      });
      return list.map((fn, i) => ({ ...fn, num: i + 1 }));
    }

    function renderNav() {
      const nav = document.getElementById('prop-nav');
      nav.innerHTML = '';
      EUCLID_DATA.propositions.forEach((p, idx) => {
        const b = document.createElement('button');
        b.textContent = p.id;
        b.title = p.title_cs;
        if (idx === state.propIdx) b.classList.add('active');
        b.onclick = () => {
          state.propIdx = idx;
          state.step = maxStep(p);
          state.hoveredGeom = null;
          state.lockedGeom = null;
          renderAll();
        };
        nav.appendChild(b);
      });
    }

    function renderText() {
      const prop = getCurrentProp();
      const col = document.getElementById('text-column');
      const kindLabel = prop.kind === 'construction' ? 'Konstrukční úloha (Q.E.F.)' : 'Důkazová věta (Q.E.D.)';
      const footnotes = collectFootnotes(prop);

      let html = `
        <div class="prop-header">
          <span class="prop-badge">${prop.id} · ${kindLabel}</span>
          <h2 class="prop-title">${prop.roman}. ${prop.title_cs}</h2>
          <p class="prop-subtitle">${prop.title_en}</p>
        </div>
      `;

      prop.segments.forEach((seg, idx) => {
        const isActive = seg.step === state.step;
        const stepFns = footnotes.filter(fn => fn.step === seg.step);
        const fnSup = stepFns.map(fn => `<a class="fn-ref" data-fn="${fn.num}" title="${fn.source}: ${fn.text.replace(/"/g, '&quot;')}">${fn.num}</a>`).join('');

        html += `<div class="segment-card ${isActive ? 'active-step' : ''}" data-step="${seg.step}" data-seg-idx="${idx}">`;
        html += `<div class="segment-meta"><span>${seg.op_label || PART_LABELS[seg.part] || seg.part}${fnSup}</span><span class="step-pill">Krok ${seg.step}</span></div>`;
        if (seg.claim) {
          html += `<div class="seg-claim-badge">Tvrzení: ${linkifyPropRefs(seg.claim)}</div>`;
        }

        if (state.langs.grc) {
          html += `<div class="lang-line"><span class="lang-tag">GRC</span><div class="lang-grc">${annotateText(seg.grc, 'grc', prop)}</div></div>`;
        }
        if (state.langs.grc_lat && seg.grc_lat) {
          html += `<div class="lang-line"><span class="lang-tag">GRC-LAT</span><div class="lang-grc-lat">${annotateText(seg.grc_lat, 'grc_lat', prop)}</div></div>`;
        }
        if (state.langs.en) {
          html += `<div class="lang-line"><span class="lang-tag">EN</span><div class="lang-en">${annotateText(seg.en, 'en', prop)}</div></div>`;
        }
        if (state.langs.cs) {
          html += `<div class="lang-line"><span class="lang-tag">CS-1907</span><div class="lang-cs">${annotateText(seg.cs, 'cs', prop)}</div></div>`;
        }
        if (state.langs.cs_mod && seg.cs_mod) {
          html += `<div class="lang-line"><span class="lang-tag">CS-MOD</span><div class="lang-cs-mod">${annotateText(seg.cs_mod, 'cs_mod', prop)}</div></div>`;
        }
        html += `</div>`;
      });

      // Footnotes section at bottom
      if (footnotes.length) {
        html += `
          <div class="footnotes-section">
            <h3>Poznámky pod čarou</h3>
            <ol class="footnotes-list">
              ${footnotes.map(fn => `<li id="fn-item-${fn.num}"><span class="fn-source">${fn.source}</span>${linkifyPropRefs(fn.text)}</li>`).join('')}
            </ol>
          </div>
        `;
      }

      // Negative conditions & nested constructions
      if (prop.negative_conditions && prop.negative_conditions.length) {
        html += `
          <details class="meta-box">
            <summary>Negativní podmínky a hraniční případy (${prop.negative_conditions.length})</summary>
            <ul>${prop.negative_conditions.map(c => `<li>${linkifyPropRefs(c)}</li>`).join('')}</ul>
          </details>
        `;
      }

      if (prop.dependencies) {
        html += `
          <details class="meta-box">
            <summary>Vnořené konstrukce, použité věty a skryté axiomy</summary>
            <ul>
              ${(prop.dependencies.explicit || []).map(d => `<li><strong>Používá:</strong> ${linkifyPropRefs(d)}</li>`).join('')}
              ${(prop.dependencies.hidden_or_axiomatic || []).map(d => `<li><strong>Skrytý předpoklad:</strong> ${linkifyPropRefs(d)}</li>`).join('')}
            </ul>
          </details>
        `;
      }

      if (prop.discrepancies && prop.discrepancies.length) {
        html += `
          <details class="meta-box">
            <summary>Podezřelé rozdíly mezi edicemi (${prop.discrepancies.length})</summary>
            <ul>${prop.discrepancies.map(d => `<li>${d}</li>`).join('')}</ul>
          </details>
        `;
      }

      col.innerHTML = html;

      col.querySelectorAll('.segment-card').forEach(card => {
        card.addEventListener('click', (e) => {
          if (e.target.closest('.geom-token, .fn-ref, .prop-ref-link')) return;
          state.step = Number(card.dataset.step);
          renderAll();
        });
      });

      col.querySelectorAll('.prop-ref-link[data-prop-jump]').forEach(lnk => {
        lnk.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          jumpToPropById(lnk.dataset.propJump);
        });
      });

      col.querySelectorAll('.fn-ref').forEach(ref => {
        ref.addEventListener('click', (e) => {
          e.stopPropagation();
          const li = document.getElementById('fn-item-' + ref.dataset.fn);
          if (li) {
            li.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            li.classList.add('fn-flash');
            setTimeout(() => li.classList.remove('fn-flash'), 1200);
          }
        });
      });

      col.querySelectorAll('.geom-token').forEach(tok => {
        tok.addEventListener('mouseenter', () => { state.hoveredGeom = tok.dataset.geom; applyHighlights(); });
        tok.addEventListener('mouseleave', () => { state.hoveredGeom = null; applyHighlights(); });
        tok.addEventListener('click', (e) => {
          e.stopPropagation();
          state.lockedGeom = state.lockedGeom === tok.dataset.geom ? null : tok.dataset.geom;
          applyHighlights();
        });
      });
    }

    function svgEl(tag, attrs = {}) {
      const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      return el;
    }

    function renderGeometry() {
      const prop = getCurrentProp();
      const scene = GEOM_BUILDERS[prop.id].build(getFreePoints(prop.id));
      state.currentScene = scene;
      const curStep = state.step;

      const maxS = maxStep(prop);
      document.getElementById('canvas-title').textContent = `${prop.id} — ${prop.title_cs}`;
      document.getElementById('step-indicator').textContent = `Krok ${curStep} / ${maxS}`;
      document.getElementById('btn-prev').disabled = curStep <= 0;
      document.getElementById('btn-next').disabled = curStep >= maxS;

      // Step claim banner & interactive step timeline dots
      const curSeg = prop.segments.find(s => s.step === curStep);
      const claimBanner = document.getElementById('step-claim-banner');
      if (curSeg && (curSeg.claim || curSeg.op_label)) {
        const titleStr = `Krok ${curStep} / ${maxS} · ${curSeg.op_label || PART_LABELS[curSeg.part] || curSeg.part}`;
        const claimStr = curSeg.claim ? `<span class="step-claim-text">${linkifyPropRefs(curSeg.claim)}</span>` : '';
        claimBanner.innerHTML = `<span class="step-claim-title">${titleStr}</span>${claimStr}`;
        claimBanner.querySelectorAll('.prop-ref-link[data-prop-jump]').forEach(lnk => {
          lnk.addEventListener('click', (e) => { e.preventDefault(); stopPlayback(); jumpToPropById(lnk.dataset.propJump); });
        });
        claimBanner.classList.add('visible');
      } else {
        claimBanner.innerHTML = '';
        claimBanner.classList.remove('visible');
      }

      const timeline = document.getElementById('step-timeline');
      timeline.innerHTML = '';
      for (let sIdx = 0; sIdx <= maxS; sIdx++) {
        const sObj = prop.segments.find(s => s.step === sIdx);
        const dot = document.createElement('button');
        dot.className = 'step-dot' + (sIdx === curStep ? ' active' : (sIdx < curStep ? ' visited' : ''));
        dot.textContent = String(sIdx);
        dot.title = sObj ? `Krok ${sIdx}: ${sObj.op_label || PART_LABELS[sObj.part] || sObj.part}` : `Krok ${sIdx}`;
        dot.onclick = () => {
          stopPlayback();
          state.step = sIdx;
          renderAll();
          scrollToActiveSegment();
        };
        timeline.appendChild(dot);
      }

      const inStep = (item) => item.step <= curStep && (item.untilStep === undefined || curStep <= item.untilStep);
      const isNew = (item) => curStep > 0 && item.step === curStep;

      // Live negative condition banner
      const banner = document.getElementById('warning-banner');
      const frame = document.getElementById('canvas-frame');
      if (scene.warnings && scene.warnings.length) {
        banner.innerHTML = scene.warnings.join('<br>');
        banner.classList.add('visible');
      } else {
        banner.innerHTML = '';
        banner.classList.remove('visible');
      }
      frame.classList.toggle('is-broken', !!scene.broken);

      const lPolys = document.getElementById('layer-polys');
      const lCircles = document.getElementById('layer-circles');
      const lAngles = document.getElementById('layer-angles');
      const lSegs = document.getElementById('layer-segments');
      const lArms = document.getElementById('layer-angle-arms');
      const lPts = document.getElementById('layer-points');
      [lPolys, lCircles, lAngles, lSegs, lArms, lPts].forEach(l => l.innerHTML = '');

      function attachInteract(el, geomId, aliases = []) {
        el.dataset.geom = geomId;
        if (aliases.length) el.dataset.aliases = aliases.join(',');
        el.addEventListener('mouseenter', () => { state.hoveredGeom = geomId; applyHighlights(); });
        el.addEventListener('mouseleave', () => { state.hoveredGeom = null; applyHighlights(); });
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          state.lockedGeom = state.lockedGeom === geomId ? null : geomId;
          applyHighlights();
        });
      }

      // 1. Polygons
      scene.polygons.filter(p => p.step <= curStep).forEach(poly => {
        const el = svgEl('polygon', {
          class: 'g-poly',
          points: poly.pts.map(pt => `${pt.x},${pt.y}`).join(' ')
        });
        attachInteract(el, poly.id);
        lPolys.appendChild(el);
      });

      // 2. Circles
      scene.circles.filter(inStep).forEach(c => {
        const vis = svgEl('circle', { class: `g-circle-vis ${c.broken ? 'is-broken' : ''} ${isNew(c) ? 'is-newly-added' : ''}`, cx: c.cx, cy: c.cy, r: c.r });
        vis.dataset.geom = c.id;
        const hit = svgEl('circle', { class: 'g-circle-hit', cx: c.cx, cy: c.cy, r: c.r });
        attachInteract(hit, c.id);
        lCircles.appendChild(vis);
        lCircles.appendChild(hit);
      });

      // 3. Angles (first-class interactive objects + explicit highlighted arm overlays!)
      scene.angles.filter(inStep).forEach(ang => {
        const { sector, arcList } = anglePaths(ang.vertex, ang.p1, ang.p2, ang.r, ang.arcs || 1);
        const secEl = svgEl('path', { class: `g-angle-sector ${isNew(ang) ? 'is-newly-added' : ''}`, d: sector });
        attachInteract(secEl, ang.id, ang.aliases || []);
        lAngles.appendChild(secEl);
        arcList.forEach(d => {
          const arcEl = svgEl('path', { class: 'g-angle-arc', d });
          arcEl.dataset.geom = ang.id;
          if (ang.aliases) arcEl.dataset.aliases = ang.aliases.join(',');
          lAngles.appendChild(arcEl);
        });
        // Add dedicated blue ray highlight overlays along BOTH forming arms (vertex -> p1 and vertex -> p2)
        [ang.p1, ang.p2].forEach(endPt => {
          const arm = svgEl('line', {
            class: 'g-angle-arm',
            x1: ang.vertex.x, y1: ang.vertex.y, x2: endPt.x, y2: endPt.y
          });
          arm.dataset.angleOwner = ang.id;
          if (ang.aliases) arm.dataset.aliases = ang.aliases.join(',');
          lArms.appendChild(arm);
        });
      });

      // 4. Segments
      scene.segments.filter(inStep).forEach(s => {
        const vis = svgEl('line', {
          class: `g-seg-vis ${s.cls || ''} ${isNew(s) ? 'is-newly-added' : ''}`,
          x1: s.a.x, y1: s.a.y, x2: s.b.x, y2: s.b.y
        });
        vis.dataset.geom = s.id;
        const hit = svgEl('line', {
          class: 'g-seg-hit',
          x1: s.a.x, y1: s.a.y, x2: s.b.x, y2: s.b.y
        });
        attachInteract(hit, s.id);
        lSegs.appendChild(vis);
        lSegs.appendChild(hit);
      });

      // 5. Points & labels
      scene.points.filter(inStep).forEach(p => {
        const bindId = p.bindGeom || p.id;
        if (!p.labelOnly) {
          const dot = svgEl('circle', {
            class: `g-pt-dot ${p.draggable ? 'draggable' : ''} ${isNew(p) ? 'is-newly-added' : ''}`,
            cx: p.x, cy: p.y,
            r: p.draggable ? 6 : (p.subtle ? 3.5 : 4.5)
          });
          attachInteract(dot, bindId);
          if (p.draggable) {
            dot.addEventListener('pointerdown', (e) => {
              e.stopPropagation();
              state.dragging = { propId: prop.id, key: p.id.replace('pt:', '') };
              dot.setPointerCapture(e.pointerId);
            });
          }
          lPts.appendChild(dot);
        }

        const lblText = displayPointLabel(p.key, prop);
        if (lblText) {
          const lbl = svgEl('text', {
            class: 'g-pt-label',
            x: p.x + (p.dx || 0),
            y: p.y + (p.dy || 0),
            'text-anchor': 'middle'
          });
          lbl.textContent = lblText;
          lbl.dataset.geom = bindId;
          lPts.appendChild(lbl);
        }
      });

      applyHighlights();
    }

    function applyHighlights() {
      const prop = getCurrentProp();
      const scene = state.currentScene;
      const active = state.hoveredGeom || state.lockedGeom;

      const textSet = new Set();
      const svgSet = new Set();

      if (active) {
        textSet.add(active);
        svgSet.add(active);

        // Expand angle aliases (normalized with 'angle:' prefix) + forming rays!
        if (scene) {
          scene.angles.forEach(ang => {
            const normAliases = (ang.aliases || []).map(al => al.startsWith('angle:') ? al : 'angle:' + al);
            const allIds = [ang.id, ...normAliases];
            if (allIds.includes(active)) {
              allIds.forEach(id => { textSet.add(id); svgSet.add(id); });
              // Highlight both forming segments/rays!
              (ang.rays || []).forEach(r => svgSet.add(r));
            }
          });
          // Expand triangle edges when hovering a triangle
          scene.polygons.forEach(poly => {
            if (poly.id === active) {
              (poly.edges || []).forEach(e => svgSet.add(e));
            }
          });
        }
      }

      // Auto-spotlight current step's focus objects when user is not hovering/locking something else!
      if (!active && scene) {
        const curSeg = prop.segments.find(s => s.step === state.step);
        if (curSeg && curSeg.focus && curSeg.focus.length) {
          curSeg.focus.forEach(fid => {
            svgSet.add(fid);
            textSet.add(fid);
            scene.angles.forEach(ang => {
              const normAliases = (ang.aliases || []).map(al => al.startsWith('angle:') ? al : 'angle:' + al);
              const allIds = [ang.id, ...normAliases];
              if (allIds.includes(fid)) {
                allIds.forEach(id => { textSet.add(id); svgSet.add(id); });
                (ang.rays || []).forEach(r => svgSet.add(r));
              }
            });
          });
        }
      }

      // Dynamic segment highlight overlay: if an active seg:XY has no static SVG line, draw a live glowing line between pt:X and pt:Y!
      document.querySelectorAll('#geom-svg .g-dyn-seg').forEach(n => n.remove());
      if (scene) {
        const staticSegIds = new Set((scene.segments || []).map(s => s.id));
        const ptByKey = {};
        (scene.points || []).forEach(p => {
          const k = p.label || p.key;
          if (k) ptByKey[k] = p;
          const idK = (p.id || '').replace('pt:', '');
          if (idK) ptByKey[idK] = p;
        });
        const lAngles = document.getElementById('layer-angles');
        svgSet.forEach(gid => {
          if (gid.startsWith('seg:') && !staticSegIds.has(gid)) {
            const raw = gid.replace('seg:', '');
            if (raw.length === 2 && ptByKey[raw[0]] && ptByKey[raw[1]] && lAngles) {
              const p1 = ptByKey[raw[0]], p2 = ptByKey[raw[1]];
              lAngles.appendChild(svgEl('line', {
                class: 'g-dyn-seg',
                x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y
              }));
              svgSet.add('pt:' + raw[0]);
              svgSet.add('pt:' + raw[1]);
            }
          }
        });
      }

      document.querySelectorAll('.geom-token').forEach(tok => {
        tok.classList.toggle('is-highlighted', textSet.has(tok.dataset.geom));
      });

      document.querySelectorAll('#geom-svg [data-geom]').forEach(el => {
        const hit = svgSet.has(el.dataset.geom) ||
          (el.dataset.aliases && el.dataset.aliases.split(',').some(a => svgSet.has(a) || svgSet.has('angle:' + a)));
        el.classList.toggle('is-highlighted', !!hit);
      });

      // Explicitly activate the two blue arm overlays for any highlighted angle
      document.querySelectorAll('#geom-svg .g-angle-arm').forEach(arm => {
        const hit = svgSet.has(arm.dataset.angleOwner) ||
          (arm.dataset.aliases && arm.dataset.aliases.split(',').some(a => svgSet.has(a) || svgSet.has('angle:' + a)));
        arm.classList.toggle('is-highlighted', !!hit);
      });

      const bar = document.getElementById('inspector-bar');
      if (active) {
        bar.innerHTML = `<span>${describeGeomId(active, prop)}</span><span style="font-size:0.72rem;opacity:0.75">${state.lockedGeom ? 'Uzamčeno (klikem uvolníte)' : 'Náhled'}</span>`;
      } else {
        bar.innerHTML = `<span>Najeďte myší na výraz v textu nebo na bod, úsečku, kružnici či <strong>úhel</strong> v obrázku.</span>`;
      }
    }

    const svg = document.getElementById('geom-svg');
    svg.addEventListener('pointermove', (e) => {
      if (!state.dragging) return;
      const rect = svg.getBoundingClientRect();
      const x = Math.max(25, Math.min(535, ((e.clientX - rect.left) / rect.width) * 560));
      const y = Math.max(25, Math.min(415, ((e.clientY - rect.top) / rect.height) * 440));
      const fp = getFreePoints(state.dragging.propId);
      if (fp[state.dragging.key]) {
        fp[state.dragging.key] = { x, y };
        renderGeometry();
      }
    });
    window.addEventListener('pointerup', () => { state.dragging = null; });
    svg.addEventListener('click', () => {
      if (state.lockedGeom) { state.lockedGeom = null; applyHighlights(); }
    });

    ['grc', 'grc_lat', 'en', 'cs', 'cs_mod'].forEach(lang => {
      const btn = document.getElementById('toggle-' + lang);
      btn.onclick = () => {
        const enabledCount = Object.values(state.langs).filter(Boolean).length;
        if (state.langs[lang] && enabledCount === 1) return;
        state.langs[lang] = !state.langs[lang];
        btn.classList.toggle('active', state.langs[lang]);
        renderText();
        applyHighlights();
      };
    });

    document.getElementById('labels-lat').onclick = () => {
      state.labelScript = 'lat';
      document.getElementById('labels-lat').classList.add('active');
      document.getElementById('labels-grc').classList.remove('active');
      renderGeometry();
    };
    document.getElementById('labels-grc').onclick = () => {
      state.labelScript = 'grc';
      document.getElementById('labels-grc').classList.add('active');
      document.getElementById('labels-lat').classList.remove('active');
      renderGeometry();
    };

    let playTimer = null;
    function stopPlayback() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      const bp = document.getElementById('btn-play');
      if (bp) { bp.textContent = '▶ Přehrát'; bp.classList.remove('active'); }
    }
    function scrollToActiveSegment() {
      const card = document.querySelector(`.segment-card[data-step="${state.step}"]`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    document.getElementById('btn-play').onclick = () => {
      if (playTimer) { stopPlayback(); return; }
      const maxS = maxStep(getCurrentProp());
      if (state.step >= maxS) {
        state.step = maxS > 1 ? 1 : 0;
        renderAll();
        scrollToActiveSegment();
      }
      const bp = document.getElementById('btn-play');
      bp.textContent = '⏸ Pauza';
      bp.classList.add('active');
      playTimer = setInterval(() => {
        const m = maxStep(getCurrentProp());
        if (state.step >= m) { stopPlayback(); return; }
        state.step += 1;
        renderAll();
        scrollToActiveSegment();
      }, 2400);
    };
    document.getElementById('btn-prev').onclick = () => { stopPlayback(); state.step = Math.max(0, state.step - 1); renderAll(); scrollToActiveSegment(); };
    document.getElementById('btn-next').onclick = () => { stopPlayback(); state.step = Math.min(maxStep(getCurrentProp()), state.step + 1); renderAll(); scrollToActiveSegment(); };
    document.getElementById('btn-all').onclick = () => { stopPlayback(); state.step = maxStep(getCurrentProp()); renderAll(); };
    document.getElementById('btn-reset').onclick = () => { delete state.freePoints[getCurrentProp().id]; renderGeometry(); };

    function renderAll() { renderNav(); renderGeometry(); renderText(); applyHighlights(); }
    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace(/^#/, '');
      if (h) jumpToPropById(h);
    });
    const initHash = window.location.hash.replace(/^#/, '');
    if (!initHash || !jumpToPropById(initHash)) {
      state.step = maxStep(getCurrentProp());
      renderAll();
    }

    // Hover SVG preview popup on all .prop-ref-link links (both in-book & cross-book!)
    (function initPropPreviewPopups() {
      const popup = document.getElementById('prop-preview-popup');
      if (!popup) return;
      let activeLink = null;

      function getTargetId(link) {
        if (link.dataset.propJump) return link.dataset.propJump;
        const href = link.getAttribute('href') || '';
        const idx = href.indexOf('#');
        return idx >= 0 ? href.slice(idx + 1) : '';
      }

      function positionPopup(e) {
        const pad = 14;
        const w = 284, h = 278;
        let x = e.clientX + 16;
        let y = e.clientY + 16;
        if (x + w + pad > window.innerWidth) x = Math.max(pad, e.clientX - w - 16);
        if (y + h + pad > window.innerHeight) y = Math.max(pad, e.clientY - h - 16);
        popup.style.left = x + 'px';
        popup.style.top = y + 'px';
      }

      document.addEventListener('mouseover', (e) => {
        const link = e.target.closest('.prop-ref-link');
        if (!link) return;
        const tid = getTargetId(link);
        const item = PROP_PREVIEWS[tid];
        if (!item) return;
        activeLink = link;
        const isExt = link.classList.contains('external-book');
        popup.innerHTML =
          `<div class="prop-preview-head">` +
            `<span class="prop-preview-id">${item.id}</span>` +
            `<span class="prop-preview-title">${item.title_cs}</span>` +
          `</div>` +
          `<div class="prop-preview-svg">${item.svg}</div>` +
          `<div class="prop-preview-foot">${isExt ? 'Kliknutím otevřete v jiné knize →' : 'Kliknutím přejdete na větu →'}</div>`;
        positionPopup(e);
        popup.classList.add('visible');
      });

      document.addEventListener('mousemove', (e) => {
        if (activeLink && popup.classList.contains('visible')) positionPopup(e);
      });

      document.addEventListener('mouseout', (e) => {
        if (!activeLink) return;
        const related = e.relatedTarget;
        if (!related || !activeLink.contains(related)) {
          activeLink = null;
          popup.classList.remove('visible');
        }
      });
    })();
  </script>
</body>
</html>
"""

html = HTML_TEMPLATE.replace("__EUCLID_DATA_JSON__", data_json)
if os.path.exists("data/svg_previews.json"):
    with open("data/svg_previews.json", "r", encoding="utf-8") as pf:
        html = html.replace("__PROP_PREVIEWS_JSON__", pf.read())
else:
    html = html.replace("__PROP_PREVIEWS_JSON__", "{}")
with open("prototype/index.html", "w", encoding="utf-8") as f:
    f.write(html)

print(f"Generated prototype/index.html ({len(html)} bytes)")
