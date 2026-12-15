# Produkční postup převodu Eukleidových Základů (Knihy I–XIII)

Tento dokument popisuje finální, opakovatelný postup pro zpracování každé další knihy Eukleidových *Základů* do jednotné vícejazyčné webové aplikace (`web/index.html`, CZ/EN rozhraní, 5 textových vrstev, interaktivní SVG geometrie, graf závislostí DAG).

---

## Přehled architektury

```
sources/ (Perseus GRC + EN XML, Servít 1907 PDF)
   │
   ├─► 1. scripts/extract_perseus.py       → data/book{N}_grc_eng.json (Def., Post., C.N., věty + auto-split sloučených vět)
   ├─► 2. scripts/ocr_servit.py            → ocr_work/raw_ocr_book{N}_pX_Y.json (Tesseract 5.4 ces, 300 DPI)
   ├─► 3. scripts/split_servit_book{N}.py  → ocr_work/servit_raw_book{N}.json (rozdělení na věty I–M)
   ├─► 4. scripts/process_book.py          → data/book{N}_aligned.json
   │        • refine_ocr_with_gemma.py (Gemma nedělá OCR — čistí již připravený text z Tesseractu po odstavcích ≤ 480 zn.)
   │        • 4-částné zarovnání (enunciation, setting_out, proof, conclusion)
   │        • automatický atomický rozklad dlouhých důkazů (> 700 zn. EN)
   │        • celé tvrzení jako název věty (`title_cs`, `title_en` bez ořezu)
   │        • extrakce entit A–U (body, úsečky, 2–4písmenné plochy, úhly, kružnice)
   ├─► 5. Kurátorský Gold průchod          → moderní čeština (`cs_mod`), poznámky pod čarou, `foundations`, `claim` & `focus`
   ├─► 6. scripts/validate_corpus.py       → audit 0 chyb (5 vrstev, OCR artefakty, GRC↔LAT písmena, matematika, granularita)
   ├─► 7. Geometrie (web/geom_dsl.js nebo scripts/geom_builders_book{N}.js)
   ├─► 8. scripts/build_dependency_graph.py → data/dependency_graph.json (DAG v CZ & EN včetně Def./Post./C.N.)
   ├─► 9. scripts/export_svg_previews.mjs   → data/svg_previews.json (finální SVG náhledy do hover popupů)
   └─► 10. scripts/build_web_app.py        → web/books_bundle.js + web/builders_bundle.js → web/index.html
```

---

## Krok za krokem pro novou knihu (např. Kniha III)

### 1. Extrakce řečtiny a angličtiny z Perseu (včetně definic a postulátů)
```powershell
python scripts/extract_perseus.py --book 3 --out data/book3_grc_eng.json
```
Skript automaticky vyextrahuje definice (`def`), postuláty (`post`), obecné pojmy (`comm_not`) i všechny věty a **automaticky opraví známou chybu v `perseus-grc2.xml`**, kdy jsou dvě po sobě jdoucí věty sloučeny v jednom `<div>` (např. `I.30` v `I.29`, `II.7` v `II.6`).

### 2. OCR Servítova vydání (1907)
Zjistěte rozsah 2-up stran PDF pro danou knihu a spusťte Tesseract (`ces`):
```powershell
python scripts/ocr_servit.py --start 21 --end 38 --out ocr_work/raw_ocr_book3_p21_38.json
```
Poté rozdělte text na jednotlivé věty `I.–XXXVII.` do `ocr_work/servit_raw_book3.json` (podle vzoru `scripts/split_servit_book2.py`, s očištěním čísel stran a patičkových poznámek).

### 3. Oprava OCR po odstavcích, zarovnání a automatický atomický rozklad
```powershell
python scripts/process_book.py --book 3 --perseus data/book3_grc_eng.json --servit-raw ocr_work/servit_raw_book3.json --out data/book3_aligned.json --skip-gemma-mod
```
- `refine_ocr_with_gemma.py` zpracovává OCR po malých odstavcích (≤ 480 znaků) s tvrdou pojistkou proti zkrácení (`0.75–1.55×`), takže nikdy neztratí střední ani závěrečné odstavce.
- Důkazy delší než 700 znaků EN jsou automaticky rozděleny na atomické kroky s `op_label` a počátečním `focus`.
- Název věty (`title_cs`, `title_en`) obsahuje **celé znění věty** (bez zkracování).

### 4. Kurátorská modernizace (`cs_mod`), základy (`foundations`) a poznámky pod čarou
Doplňte pro danou knihu:
- `foundations` (`definitions`, `postulates`, `common_notions`) ve všech 5 vrstvách,
- přesnou moderní češtinu (`cs_mod`), poznámky pod čarou (`footnotes`), `negative_conditions`, `dependencies`,
- u atomicky rozložených důkazů přesné `claim` (tvrzení kroku) a `focus` (ID prvků SVG pro spotlight).

### 5. Automatická validace korpusu
```powershell
python scripts/validate_corpus.py data/book3_aligned.json data/validation_report_book3.json
```
Cíl před sestavením: **`Errors: 0`**. Skript ověřuje:
- kompletnost 5 vrstev u všech vět i `foundations`,
- absenci OCR artefaktů a oříznutí,
- shodu řeckých a latinských písmen bodů (`GRC ↔ CS_MOD`),
- matematickou správnost (obsah vs. shodnost, rovnostranný vs. rovnoramenný, záměny `∠` vs. `△`),
- granularitu dlouhých důkazů (> 700 znaků).

### 6. Interaktivní geometrie (Deklarativní DSL nebo JS builder)
Nové konstrukce lze zapisovat buď deklarativně v JSONu pomocí `web/geom_dsl.js` (`free`, `midpoint`, `perp`, `parallel`, `circle`, `square`, `polygon`, `angle`, `step`, `untilStep`, `areaGroup`, `areaStep`), nebo jako modul `scripts/geom_builders_book{N}.js`.

### 7. Finální sestavení jednotné aplikace a grafu závislostí
```powershell
python scripts/run_book_pipeline.py --rebuild-web
```
Jedním příkazem přegeneruje:
1. `data/dependency_graph.json` (kompletní meziknihový DAG v CZ i EN),
2. `data/svg_previews.json` (finální SVG náhledy všech vět pro hover popupy),
3. `web/books_bundle.js` + `web/builders_bundle.js` pro `web/index.html` (100 % offline přes `file:///`).
