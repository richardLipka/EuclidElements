# Euclid's Elements · Eukleidovy Základy (Multilingual Interactive Edition)

An interactive, multilingual web edition of **Euclid's *Elements*** combining five aligned textual layers (**Ancient Greek**, **Latin transliteration**, **English**, **historical 1907 Czech**, and **modernized Czech**) with live draggable SVG geometry, equal-area visual proofs, atomic step-by-step proof playback, a theorem dependency graph (DAG), and a standalone reusable geometry library (`packages/euclid-geom`).

## Highlights
- **Books included:**
  - **Book 0 — Introduction, Definitions, Postulates & Common Notions** (23 Book I Definitions, 5 Postulates, 5 Common Notions, 2 Book II Definitions, with visual SVG previews).
  - **Book I (`I.1–I.48`)** — 48 interactive draggable constructions & proofs, including 11-step atomic Pythagoras (`I.47`).
  - **Book II (`II.1–II.14`)** — 14 interactive geometric-algebra proofs (squares, rectangles, gnomons, Golden Ratio `II.11`, Law of Cosines `II.12–13`, Quadrature `II.14`).
- **CZ / EN Bilingual UI** with fixed header, book combo box, 1-row chapter carousel, independent text scrolling, fixed SVG canvas, and **SVG & 2× PNG download**.
- **Interactive Dependency Graph (DAG):** click any node to inspect its incoming (`depends on`) and outgoing (`used by`) links, view its final SVG diagram, and jump directly to that page.
- **Standalone Geometry Library:** [`packages/euclid-geom`](packages/euclid-geom/) (MIT license, zero dependencies) — reusable Euclidean 2D primitives, declarative construction DSL (`buildSceneFromDSL`), angle-arc paths, and SVG/PNG export.

## Quick Start (100% Offline)
Open [`web/index.html`](web/index.html) directly in any modern browser (`file:///` supported, no server required).

To rebuild the DAG, SVG previews, and web bundles after editing data or adding a new book:
```bash
python scripts/run_book_pipeline.py --rebuild-web
node scripts/test_web_app.mjs
```
See [`docs/PIPELINE.md`](docs/PIPELINE.md) for the complete step-by-step workflow for Books III–XIII.

## Sources & Methodology
- **Ancient Greek (`GRC`):** J. L. Heiberg, *Euclidis Elementa* — Perseus Digital Library (`perseus-grc2.xml`, CC BY-SA 4.0).
- **English (`EN`):** T. L. Heath, *The Thirteen Books of Euclid's Elements* — Perseus Digital Library (`perseus-eng2.xml`, CC BY-SA 4.0).
- **Historical Czech (`CS-1907`):** František Servít, *Eukleidovy Základy* (1907, Public Domain).
- **OCR & Text Post-Processing:** OCR is performed by **Tesseract 5.4.0** (`ces.traineddata`) on 300 DPI split pages via `PyMuPDF`. A local Czech LLM (**Ollama · `jirictrnacty/OpenEuroLLM-Czech-FIX`**, Gemma-based) does **not** perform OCR — it cleans and repairs the already-extracted text paragraph by paragraph (≤ 480 chars) anchored against the English geometric alphabet.

## Author & Licenses
- **Author:** [Richard Lipka](https://www.kiv.zcu.cz/cs/lide/lipka/) — [KIV](https://www.kiv.zcu.cz) / [FAV](https://fav.zcu.cz), University of West Bohemia (ZČU).
- **Code & `packages/euclid-geom`:** [MIT License](LICENSE).
- **PerseusDL Texts (GRC/EN) & Derivative Alignments:** [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- **Servít (1907) Czech Translation:** Public Domain.
