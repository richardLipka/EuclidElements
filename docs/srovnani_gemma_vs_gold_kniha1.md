# Srovnání modernizace celé Knihy I (I.1–I.48): Lokální 8B Gemma vs. Referenční (Gold) modernizace

Tento dokument přímo porovnává výstup lokálního modelu **`jirictrnacty/OpenEuroLLM-Czech-FIX`** (s optimalizovaným promptem `E_hybrid_strict`, uložený v poli `cs_mod_gemma`) s referenční modernizací provedenou větu po větě (`cs_mod` v [book1_all48_aligned.json](../data/book1_all48_aligned.json)).

## 1. Kvantitativní srovnání (validátor [validate_corpus.py](../scripts/validate_corpus.py) nad 216 segmenty)

| Metrika (`cs_mod` vrstva, I.1–I.48) | Lokální 8B Gemma (`OpenEuroLLM-Czech-FIX`) | Referenční modernizace (Gold) |
| :--- | :---: | :---: |
| **Kritické chyby (`Errors`) v `cs_mod`** | **15** *(matematické záměny + oříznutí)* | **0** |
| **Stylistická / terminologická varování** | **31** *(kalky, `[Post.]`, OCR číslice, archaismy)* | **0** |
| **Oříznuté důkazy (truncation)** | **5** *(I.26, I.29, I.45, I.47, I.48)* | **0** |
| **Závažné matematické chyby** | **8 vět** *(I.12, I.22, I.24, I.26, I.37, I.38, I.40, I.42, I.47)* | **0** |
| **Čas zpracování I.11–I.48** | ~20 min (lokální GPU, zdarma) | ~2 min (plně verifikováno) |

---

## 2. Konkrétní srovnání nejvýraznějších rozdílů (před vs. po)

| Věta | Lokální 8B Gemma (`cs_mod_gemma`) | Referenční modernizace (`cs_mod`) | Co bylo zásadní |
| :--- | :--- | :--- | :--- |
| **I.47 [0]** *(Pythagoras)* | *„V pravoúhlých trojúhelnících je čtverec na straně, **která svírá pravý úhel**, roven součtu čtverců na zbývajících dvou stranách.“* | *„V každém pravoúhlém trojúhelníku se obsah čtverce sestrojeného nad **stranou ležící proti pravému úhlu (nad přeponou)** rovná součtu obsahů čtverců sestrojených nad stranami pravý úhel svírajícími (nad odvěsnami).“* | Oprava fatální záměny přepony za odvěsnu (`subtending` ≠ *svírá*). |
| **I.26 [0]** | *„…nebo stranu, **která svírá** jeden ze stejných úhlů…“* | *„…buď stranu přilehlou k těmto úhlům (věta usu), nebo **stranu ležící proti** jednomu z nich (věta uus)…“* | Oprava stejné chyby u `subtending`. |
| **I.37 [0]** | *„Trojúhelníky, které leží na stejné základně a mezi stejnými rovnoběžkami, **jsou shodné**.“* | *„Trojúhelníky ležící na téže základně a mezi týmiž rovnoběžkami **mají stejný obsah**.“* | Oprava záměny rovnosti obsahů za shodnost. |
| **I.38 [0]** | *„Trojúhelníky, které **mají stejnou základnu** a leží mezi týmiž rovnoběžkami, jsou si rovny.“* | *„Trojúhelníky ležící na **stejně dlouhých základnách** a mezi týmiž rovnoběžkami mají stejný obsah.“* | Odlišení I.38 (*equal bases*) od I.37 (*same base*). |
| **I.22 [2]** | *„Sestrojeď kružnici DKL **s těžištěm F**… na **poločáře DE**…“* | *„Zvolme **polopřímku DE**… Se **středem F** a poloměrem FD opišme kružnici DKL…“* | Oprava `těžiště → střed`, `poločára → polopřímka`, `Sestrojeď`. |
| **I.24 [2]** | *„…v trojúhelníku **ADG** jsou strany AD a AG shodné se stranám DE a DG…“* | *„Protože AB = DE, AC = DG a ∠BAC = ∠EDG, platí podle I.4, že BC = EG.“* | Odstranění halucinovaného trojúhelníku `ADG`. |
| **I.30 [0]** | *„**Úsečky** rovnoběžné se stejnou **úsečkou** jsou také rovnoběžné mezi sebou.“* | *„**Přímky** rovnoběžné s touž **přímkou** jsou rovnoběžné i navzájem.“* | Oprava přehnané substituce *přímka → úsečka* u rovnoběžek. |
| **I.42 [2]** | *„…sestrojme v bodě E **úhel ACEF**… Tedy **čtverec FECG** je rovnoběžník.“* | *„Na úsečce EC v bodě E sestrojme **úhel ∠CEF**… Útvar **FECG je tedy rovnoběžník**.“* | Oprava OCR chyby `ACEF` a nesprávného označení rovnoběžníku za čtverec. |

---

## 3. Doporučení pro další knihy (II–XIII)
1. **Lokální 8B model (`OpenEuroLLM-Czech-FIX`)** má největší smysl pro **první hrubý průchod OCR** (čištění skenů Servíta z r. 1907), kde po ukotvení na Perseus XML ušetří většinu mechanické práce.
2. **Pro finální modernizaci matematických důkazů** však 8B model vykazuje cca **15–20 % míru jemných, ale zásadních matematických chyb** (především u abstraktnějších geometrických vztahů typu *subtend*, *equal area vs. congruent*, *equal bases vs. same base*, a při delších důkazech). Jako finální modernizační vrstva je proto výrazně spolehlivější silný jazykový model + automatická validace přes [validate_corpus.py](../scripts/validate_corpus.py).
