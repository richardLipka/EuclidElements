# `euclid-geom`

Lightweight, zero-dependency Euclidean interactive SVG geometry library extracted from the **Euclid's Elements** multilingual project.

## Features
- **2D Euclidean primitives:** `dist`, `sub`, `add`, `scale`, `norm`, `rot`, `cross`, `triArea`, `circleIntersections`, `equilateralThird`, `footOfPerp`.
- **Declarative Construction DSL (`buildSceneFromDSL`):** Author interactive draggable geometric constructions in JSON (`free`, `midpoint`, `lerp`, `perp`, `parallel`, `equilateral`, `foot`, `square`, `circle`, `segment`, `polygon`, `angle`) with atomic `step`, `untilStep`, `areaGroup`, and `areaStep`.
- **Angle sector & multi-arc paths (`anglePaths`)** for treating angles as first-class interactive SVG objects.
- **Self-contained SVG & 2× PNG export (`downloadSvg`, `downloadPng`).**

## Quick Usage
```html
<script src="packages/euclid-geom/src/geom_engine.js"></script>
<script>
  const scene = EuclidGeom.buildSceneFromDSL({
    ops: [
      { op: 'free', key: 'A', x: 180, y: 280, step: 0, draggable: true },
      { op: 'free', key: 'B', x: 360, y: 280, step: 0, draggable: true },
      { op: 'equilateral', key: 'C', a: 'A', b: 'B', sign: -1, step: 1 },
      { op: 'polygon', id: 'tri:ABC', pts: ['A', 'B', 'C'], step: 1, areaGroup: 'A' }
    ]
  });
</script>
```

## License
MIT © Richard Lipka (KIV, FAV ZČU)
