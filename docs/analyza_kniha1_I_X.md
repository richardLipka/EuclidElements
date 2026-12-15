# Analýza Eukleidových Základů — Kniha I, věty I–X (2. iterace)

Tento dokument shrnuje kompletní 5vrstvou analýzu prvních deseti vět Knihy I (*úlohy na trojúhelníky, přenášení úseček, věty o shodnosti a půlení úhlu/úsečky*), včetně negativních podmínek konstrukcí, vnořených závislostí a skrytých axiomů, poznámek pod čarou, zkušeností z lokálního OCR i modernizace modelem Gemma a přehledu připravených automatizačních a kontrolních skriptů.

## 5 jazykových vrstev v datech ([book1_prop1_10_aligned.json](../data/book1_prop1_10_aligned.json))
1. **`GRC`** — Starořečtina (J. L. Heiberg, Perseus `perseus-grc2.xml`, polytonický UTF-8 Unicode, CC BY-SA 4.0).
2. **`GRC-LAT`** — Vědecká transliterace řečtiny do latinky (deterministicky generováno přes [greek_translit.py](../scripts/greek_translit.py), zachovává přídechy `h-`, délky `ē, ō`, dvojhlásky a nazální gammu).
3. **`EN`** — Anglický překlad (Sir Thomas L. Heath, Perseus `perseus-eng2.xml`, CC BY-SA 4.0).
4. **`CS-1907`** — Historický český překlad (František Servít 1907, Public Domain — Tesseract 5.4 `ces` + lokální `jirictrnacty/OpenEuroLLM-Czech-FIX` + trilingvální verifikace).
5. **`CS-MOD`** — Modernizovaná současná čeština (generováno po krocích lokálním modelem `jirictrnacty/OpenEuroLLM-Czech-FIX` s kontextem *zadání + předchozí krok + předchozí modernizace + aktuální krok*, včetně poznámek pod čarou z modernizace a následné validace).

---

## 1. Negativní podmínky a rozpad důkazů (I.1–I.10)

Následující tabulka shrnuje negativní / hraniční podmínky, při jejichž porušení se konstrukce nebo důkaz rozpadá. Všechny jsou nyní **živě hlídané v interaktivním prototypu** [prototype/index.html](../prototype/index.html) (při porušení při tažení bodů se zobrazí výstražný pruh a poškozené prvky se přepnou do výstražného přerušovaného stylu):

| Věta | Negativní / hraniční podmínka | Co se stane při porušení |
| :--- | :--- | :--- |
| **I.1** | `|AB| > 0` (`A ≠ B`) | Obě kružnice degenerují v bod, průsečík `C` a rovnostranný trojúhelník neexistují. |
| **I.2** | `|BC| > 0` (`B ≠ C`) a `A ≠ B` | Při `B = C` zanikne kružnice `CGH`; při `A = B` zanikne pomocný trojúhelník `DAB` (konstrukce degeneruje na prostou kružnici z `A`). |
| **I.3** | **KRITICKÉ: `0 < |C| < |AB|`** | **Pokud `|C| ≥ |AB|`, kružnice `DEF` neprotne úsečku `AB` v žádném vnitřním bodě `E` — konstrukce odříznutí se rozpadne!** |
| **I.4** | `A, B, C` nesmějí být kolineární | Trojúhelníky `ABC` a `DEF` degenerují v úsečku (nulová plocha). |
| **I.5** | `A, B, C` nekolineární, `|AB| = |AC|`, bod `F` ostře za `B` (`|AF| > |AB|`) | Pokud `F` neleží za `B`, body `F, G` nejsou pod základnou a odečítání úhlů `∠ABG − ∠CBG` ztrácí geometrický smysl. |
| **I.6** | **Důkaz sporem:** předpoklad vyžaduje `∠ABC = ∠ACB` (`|AB| = |AC|`) | Posunutím `A` mimo osu `BC` se poruší předpoklad věty. Bod `D` na `AB` je hypotetický (přerušovaný) prvek sporu. |
| **I.7** | **1.** `C` a `D` musejí ležet na **téže straně** `AB` a `C ≠ D`. **2.** Eukleidův text řeší jen `D` **vně** `△ABC`. | Na opačné straně `AB` existuje zrcadlový obraz `C` (tvrzení neplatí!). Při `D` uvnitř `△ABC` se mění případ důkazu (vyžaduje druhou část I.5 — doplnil až Proklos). |
| **I.8** | `A, B, C` nekolineární; hypotetický bod `G ≠ D` na téže straně `EF` | Při kolinearitě trojúhelník zaniká; spor přes I.7 vyžaduje polohu `G` na téže straně `EF`. |
| **I.9** | **1.** `∠BAC > 0°` (ramena nesplývají). **2. Skrytá orientace:** `△DEF` musí ležet na straně `DE` **opačné k `A`**. | Při `∠BAC = 0°` splynou `D = E`. Pokud by `△DEF` ležel směrem k `A` a `∠BAC = 60°`, bod `F` splyne s `A` a osa úhlu `AF` není určena! |
| **I.10** | `|AB| > 0` (`A ≠ B`) | Při `A = B` nelze sestrojit `△ABC` ani střed `D`. |

---

## 2. Vnořené konstrukce, graf závislostí a skryté axiomy (I.1–I.10)

Sledováním důkazů napříč sekcí I–X se odhaluje přísná modulární hierarchie, kdy pozdější konstrukce v sobě **skrytě volají celé předchozí konstrukce** (a zároveň se opírají o několik nevyslovených axiomů, které doplnila až moderní axiomatika):

```
Post. 1–3, Def. 15, CN 1 ──► I.1 (rovnostranný △) [skrytě: spojitost průsečíku kružnic]
                              ├──► I.2 (přenesení úsečky; „skládací kružítko“)
                              │     └──► I.3 (odříznutí menší úsečky od větší)
                              │           ├──► I.5 (Pons Asinorum) ◄── I.4 (sus) [skrytě: superpozice]
                              │           │     └──► I.7 (jednoznačnost vrcholu) [chybí případ D uvnitř]
                              │           │           └──► I.8 (sss) [skrytě: superpozice]
                              │           ├──► I.6 (obrácená k I.5, 1. důkaz sporem) ◄── I.4
                              │           └──► I.9 (půlení úhlu) ◄── I.1, I.8 [skrytě: orientace △DEF]
                              │                 └──► I.10 (půlení úsečky) ◄── I.1, I.4 [skrytě: Paschův axiom]
```

**Praktický důsledek pro interaktivní knihu:** U věty **I.10** (rozpůlení úsečky) nebo **I.9** (rozpůlení úhlu) může budoucí verze nabídnout tlačítko *„Rozbalit vnořenou konstrukci (I.1 / I.3 / I.9)“*, které přímo ukáže skryté kružnice a kroky volané v pozadí.

---

## 3. Podezřelé rozdíly mezi edicemi a výsledky modernizace (`CS-MOD`)

### Ověřené rozdíly mezi GRC, EN a CS-1907
* **Posun písmen GRC → LAT:** `Ζ → F`, `Η → G`, `Θ → H` (I.2, I.3, I.4, I.5, I.8, I.9). V obrázku lze přepínat popisky `ABC` ↔ `ΑΒΓ`.
* **Falešný přítel „střídavě“:** Servítovo *střídavě rovny* (`ἑκατέρα ἑκατέρᾳ` / *respectively*) v I.4–I.10 neznamená střídavé úhly u rovnoběžek, ale *po řadě / odpovídajícím způsobem*.
* **Aliasy úhlů:** V I.5 jsou úhly pod základnou v zadání pojmenovány `∠CBD, ∠BCE` a v důkazu `∠FBC, ∠GCB`; v I.6 je `∠DBC ≡ ∠ABC`.
* **Textová kritika:** Interpolace v I.4 (`[two straight lines will enclose a space]`), chybné `QED.` místo `Q.E.F.` v Perseus XML u I.1–I.3, morfologický překlep `γωνίαις` v I.6 (`perseus-grc2.xml`), překlep `the-two` v I.3 (`perseus-eng2.xml`), zkrácené závěry u I.4–I.8 v EN i CS, vynechané mezivěty u Servíta v I.2 a I.3.

### Vyhodnocení kontextové modernizace lokální Gemmou (`jirictrnacty/OpenEuroLLM-Czech-FIX`)
Kontextové volání po jednotlivých krocích *(zadání + předchozí krok + předchozí modernizace + aktuální krok + EN reference)* přineslo výrazně přesnější výsledky než surové OCR čištění:
* **Celkem zpracováno:** 64 kroků v 10 větách (~5,5 min na lokální GPU).
* **Automatická validace ([validate_corpus.py](../scripts/validate_corpus.py)):** zachytila **0 záměn `∠ ↔ △`**, zachytila pouze 3 lokální úlety modelu (halucinovaná písmena v zadání I.2, vynechané sloveso a surový tag `<sup>1</sup>` v zadání I.10, příliš dlouhé opakování důkazu v závěru I.10 a doslovný řetězec `<prázdné>` v poznámce). Po zapracování do [postprocess_modernization.py](../scripts/postprocess_modernization.py) prošel celý korpus s výsledkem **`Errors: 0 | Warnings: 0`**.
* **Poznámky pod čarou:** Model vygeneroval užitečné vysvětlující poznámky k archaickým pojmům (*zříditi*, *střídavě*, *omezovati prostor*, *úhel přímkový*, *shodnost vs. rovnost*), které jsou po deduplikaci sloučeny s poznámkami Servíta a edičními poznámkami do číslovaných poznámek pod čarou.

---

## 4. Připravené skripty pro OCR, lokální Gemmu a automatickou kontrolu

| Skript | Účel |
| :--- | :--- |
| [scripts/extract_perseus.py](../scripts/extract_perseus.py) | Extrakce GRC (`perseus-grc2.xml`) a EN (`perseus-eng2.xml`) z EpiDoc TEI XML. |
| [scripts/ocr_servit.py](../scripts/ocr_servit.py) | Rozdělení dvoustran PDF Servíta (1907) na 300 DPI PNG a dávkové české OCR přes Tesseract 5.4 (`--start`, `--end`). |
| [scripts/refine_ocr_with_gemma.py](../scripts/refine_ocr_with_gemma.py) | Čištění OCR lokálním `jirictrnacty/OpenEuroLLM-Czech-FIX` **ukotvené o Perseus EN referenci a seznam povolených písmen** + automatická kontrola zkrácení (retry). |
| [scripts/greek_translit.py](../scripts/greek_translit.py) | Deterministická vědecká transliterace polytonické starořečtiny do latinky (`grc_lat`). |
| [scripts/modernize_cs_with_gemma.py](../scripts/modernize_cs_with_gemma.py) | Kontextová modernizace Servíta krok po kroku (`zadání + předchozí krok + modernizovaný krok`) s generováním poznámek pod čarou. |
| [scripts/postprocess_modernization.py](../scripts/postprocess_modernization.py) | Čištění HTML/placeholder artefaktů a deduplikace opakujících se poznámek pod čarou. |
| [scripts/validate_corpus.py](../scripts/validate_corpus.py) | **Kontrolní validátor:** hlídá přítomnost všech 5 vrstev, délkové poměry (truncation), OCR artefakty (`4B`, `AFF`, `GXKL`…), neznámá písmena mimo abecedu věty a záměny `∠` ↔ `△`. Ukládá [data/validation_report.json](../data/validation_report.json). |
| [scripts/build_prototype.py](../scripts/build_prototype.py) | Generuje samostatný interaktivní pergamenový prototyp [prototype/index.html](../prototype/index.html). |

---

## 5. Vylepšení interaktivního prototypu ([prototype/index.html](../prototype/index.html))
1. **Opravené obousměrné zvýrazňování Text ↔ Geometrie:** kontextový parser rozpoznává klíčová slova před/za písmeny (*úhel / angle / ὑπὸ*, *trojúhelník / triangle / τρίγωνον*, *kruh / circle / κύκλος*, *bod / point / σημεῖον*) napříč všemi 5 jazykovými vrstvami (včetně `GRC-LAT`, anglického `point A`, všech 6 permutací kružnic a jednopísmenné úsečky `C` v I.3).
2. **Zvýraznění obou ramen úhlu:** najetí či kliknutí na libovolný úhel (v textu nebo na jeho výseč v SVG) rozsvítí nejen výseč a obloučky úhlu, ale **i obě přímky / úsečky (ramena), které tento úhel tvoří** (včetně podpory aliasů jako `∠CBD ≡ ∠FBC`).
3. **Živé hlídání negativních podmínek:** např. v **I.3** lze úsečku `C` volně roztáhnout přes délku `AB` — plátno okamžitě zobrazí výstrahu, kružnice `DEF` přejde do výstražného přerušovaného stylu a bod `E` zanikne; v **I.7** lze přetáhnout `D` na opačnou stranu `AB` nebo dovnitř `△ABC` a sledovat varování.
4. **5 jazykových přepínačů + poznámky pod čarou:** horní lišta nabízí `GRC`, `GRC-LAT`, `EN`, `CS-1907`, `CS-MOD` a přepínač popisků `ABC` ↔ `ΑΒΓ`; vysvětlující poznámky (včetně poznámek z modernizace) jsou zobrazeny jako klikací horní indexy vedoucí do sekce **Poznámky pod čarou**.
