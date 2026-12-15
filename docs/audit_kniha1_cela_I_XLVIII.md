# Audit zpracování a modernizace celé Knihy I (I.1–I.48)

Tento dokument shrnuje výsledky zpracování **všech 48 vět Knihy I Eukleidových Základů** ([book1_all48_aligned.json](../data/book1_all48_aligned.json), 216 segmentů v 5 vrstvách: `GRC`, `GRC-LAT`, `EN`, `CS-1907`, `CS-MOD`) a podrobný audit modernizované češtiny generované lokálním modelem **`jirictrnacty/OpenEuroLLM-Czech-FIX`**.

## 1. Zjištění ze zdrojových dat (Perseus XML & Servít 1907)
* **Chyba v upstream `PerseusDL/canonical-greekLit` (`perseus-grc2.xml`):** Věta **I.30** chybí jako samostatný `<div n="30">` — její odstavce (4–8) byly omylem sloučeny do `<div n="29">`. Skript [split_servit_book1.py](../scripts/split_servit_book1.py) chybu automaticky opravil (`48/48` vět v GRC i EN).
* **Servít (1907) OCR (`Tesseract 5.4 ces`):** Pokrývá PDF strany 5R–16R. Všech **38 zbývajících nadpisů (`XI.`–`XLVIII.`)** bylo čistě rozděleno po normalizaci 3 drobných OCR kazů v římských číslicích (`XX XVIII.` → `XXXVIII.`, `XL.` → `XLIII.`, `XLVIL` → `XLVII.`).

---

## 2. Závažné matematické chyby nalezené v modernizované češtině (`I.11–I.48`)

Audit všech 38 nově vygenerovaných vět odhalil **8 konkrétních matematických chyb**, které 8B lokální model zanesl i přes zpřísněný prompt `E_hybrid_strict`:

| Věta | Chybný výstup lokálního modelu (`CS-MOD`) | Skutečný matematický význam |
| :--- | :--- | :--- |
| **I.47 [0]** *(Pythagorova věta!)* | *„čtverec na straně, která **svírá** pravý úhel, roven součtu čtverců na zbývajících dvou stranách“* | **Přesný opak věty!** Má být strana ležící **proti** pravému úhlu (**přepona**; EN *subtending the right angle*). |
| **I.26 [0], [2]** | *„stranu, která **svírá** jeden ze stejných úhlů“* | Opět záměna EN *subtend* (**leží proti úhlu**) za *contain* (*svírá*). |
| **I.37 [0], [2]** & **I.40 [2], [3]** | *„Trojúhelníky na stejné základně a mezi stejnými rovnoběžkami jsou **shodné**.“* | **Chybný pojem shodnosti!** Věty I.35–I.41 dokazují **rovnost obsahů** (ploch), nikoli shodnost trojúhelníků. |
| **I.38 [0], [1], [2]** | *„Trojúhelníky, které mají **stejnou základnu**… na **stejných stranách** BC a EF“* | Zaměnil **stejně dlouhé základny** (`BC = EF`, dvě různé základny) za jedinou společnou základnu (čímž zaměnil I.38 za I.37). |
| **I.22 [2]** | *„kružnici DKL **s těžištěm F**… kružnici KLH **s těžištěm G**“* | Záměna **středu** kružnice za *těžiště* (opakující se vzorec 8B modelu). |
| **I.24 [2]** | *„v trojúhelníku **ADG** jsou strany AD a AG shodné se stranám DE a DG“* | Halucinovaný trojúhelník `ADG` (správně jde o porovnání `△ABC` a `△DEG`, z nějž plyne `BC = EG`). |
| **I.42 [2]**, **I.46 [2]** | *„**čtverec FECG** je rovnoběžník“*, *„úhel **ACEF**“* | `FECG` není čtverec (obecný rovnoběžník); `ACEF` je převzatá OCR chyba za `∠CEF`. |
| **I.12 [2]** | *„ke **kolmici CH** spuštěna kolmice… **rovnostranných** úhlů“* + poznámka *„I. 10 = věta čtrnáctá“* | Zkomolená formulace a halucinované číslo věty v poznámce. |

---

## 3. Systémové problémy zjištěné při běhu na celé Knize I

1. **Oříznutí dlouhých důkazů (`num_predict=420`):** U 5 nejdelších důkazů (**I.26 [2], I.29 [2], I.45 [2], I.47 [2], I.48 [2]**) model narazil na limit 420 tokenů a skončil uprostřed věty. → V [modernize_cs_with_gemma.py](../scripts/modernize_cs_with_gemma.py) zvýšeno na `num_predict: 1200` a do [validate_corpus.py](../scripts/validate_corpus.py) přidána automatická kontrola neukončených vět.
2. **Dělení odstavců v OCR Servíta (`split_servit_cleaned`):** U 12 vět (I.11, I.14, I.16, I.22, I.25, I.26, I.27, I.29, I.31, I.34, I.40, I.45, I.47) vrátil OCR refiner text sloučený do 1–2 odstavců, takže část slotů `cs` zůstala prázdná a modernizace se opřela o anglický fallback — odtud do češtiny prosákly anglické značky (`[Post. 5]`, `[C.N. 2]`, `[Def. 23]`) a doslovné kalky (*„Říci budu…“*, *„K. E. F.“*, *„poločáře DE“*, *„záramené úsečky“*).
3. **Přehnaná korekce `přímka → úsečka` u rovnoběžek (I.28, I.30):** Věty o rovnoběžkách pracují s nekonečnými **přímkami**, nikoli jen s úsečkami (*„Úsečky rovnoběžné se stejnou úsečkou…“* v I.30).
4. **Přežívající OCR zkomoleniny římských číslic v odkazech:** `I. xx11.` (I.23), `I. xxvIr.` (I.28), `I. xxxrv.` (I.37), `I. xxxvn.` (I.41), `I. xui111.` (I.44).
5. **Rozbitý výstup formátu `MODERN:/NOTE:` v I.36 [2]:** Model vypsal opakované bloky `MODERN:` uvnitř poznámky.

---

## 4. Jak byla zjištění okamžitě promítnuta do skriptů

* **[scripts/validate_corpus.py](../scripts/validate_corpus.py):**
  * Opraveny 2 falešné poplachy (kontrola `parallel` vůči celé větě EN místo zkráceného závěru; povolení *střídavých úhlů*, pokud je v EN *alternate*).
  * Přidány automatické detektory pro **Pythagorovu chybu** (*subtending* → *svírá*), **záměnu obsahu za shodnost** v I.35–I.41, **těžiště místo středu**, **oříznuté věty (truncation)**, **OCR římské číslice** a anglické kalky (`poločára`, `záramené`, `K. E. F.`, `Říci budu`).
* **[scripts/modernize_cs_with_gemma.py](../scripts/modernize_cs_with_gemma.py):**
  * Zvýšen limit `num_predict` z `420` na `1200`.
  * Do promptu doplněny explicitní zákazy pro *subtending ≠ svírající*, *equal (obsah) ≠ shodný* v I.35–I.48 a *střed ≠ těžiště*.

### Celkový závěr z auditu Knihy I
Lokální 8B model `jirictrnacty/OpenEuroLLM-Czech-FIX` je výborný a rychlý pro **hromadné předzpracování** (~20 min na celou Knihu I na lokální GPU) a u jednoduchých kroků dává velmi čitelnou češtinu. **Nemůže ale běžet bez následné validace a lidské/silnější-modelové revize**, protože u zhruba **15–20 % vět** zanáší nenápadné, ale matematicky zásadní posuny (*přepona → odvěsna*, *obsah → shodnost*, *střed → těžiště*, *stejné základny → stejná základna*). Kombinace lokálního 8B předzpracování + našeho rozšířeného [validate_corpus.py](../scripts/validate_corpus.py) zachytí většinu těchto chyb automaticky.
