# Testovací sada pro ladění promptů modernizace češtiny (`OpenEuroLLM-Czech-FIX`)

Tento adresář obsahuje benchmark pro systematické porovnávání promptů lokálního modelu **`jirictrnacty/OpenEuroLLM-Czech-FIX:latest`** při převodu historického překladu Františka Servíta (1907) do moderní české geometrické terminologie.

## Spuštění
```bash
python scripts/eval_modernize_prompts.py
```
Výsledky se ukládají do [results_I3_variants.json](results_I3_variants.json).

## Hodnoticí kritéria (0–100 bodů / krok)
1. **Úsečka vs. přímka (30 b.):** Pokud se v originále (`straight line` / `přímka`) mluví o délce, porovnání (větší/menší/nestejné), rovnosti délek, spojnici dvou bodů nebo oddělení části, musí být použito slovo **úsečka**, nikoli **přímka**.
2. **Kružnice vs. kruh (10 b.):** Rýsovaný kruh se středem a poloměrem musí být přeložen jako **kružnice**.
3. **Odstranění archaismů (20 b.):** Penalizuje výskyt výrazů z r. 1907 (*ježto, buďtež, budiž, ležiž, odníti, odňata, odejmi, jest, vykonati, střídavě, témuž*).
4. **Věrnost geometrickým písmenům (25 b.):** Všechny požadované body/úsečky/kružnice daného kroku musí zůstat zachovány, bez halucinovaných písmen mimo abecedu věty.
5. **Formát a plynulost (15 b.):** Bez zbytkových HTML/placeholder značek (`<prázdné>`, `<sup>`) a bez extrémního zkrácení či rozvleklosti.

## Testované varianty promptu
* **`A_baseline`** — původní základní prompt.
* **`B_segment_rule`** — doplněno explicitní pravidlo *úsečka vs. přímka* (heuristika délky/porovnání) a *kružnice vs. kruh*.
* **`C_segment_glossary`** — pravidlo + závazný slovníček převodů 1907 → moderní čeština.
* **`D_segment_fewshot`** — pravidlo + slovníček + 2 krátké few-shot příklady z jiné věty (I.1, bez úniku z I.3).
