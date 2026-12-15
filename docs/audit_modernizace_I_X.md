# Audit modernizované češtiny (`CS-MOD`) — Kniha I, věty I–X

Po přegenerování všech **64 kroků** novým promptem `E_hybrid_strict` na lokálním modelu **`jirictrnacty/OpenEuroLLM-Czech-FIX`** proběhla dvoustupňová kontrola:
1. Automatický validátor [validate_corpus.py](../scripts/validate_corpus.py).
2. Ruční/modelový audit všech 64 vět oproti řeckému (Heiberg), anglickému (Heath) a českému (Servít 1907) originálu.

## 1. Závažné matematické chyby (halucinace 8B modelu)
Tyto chyby měnily matematický význam věty a bez kontroly by čtenáře uvedly v omyl:

| Krok | Výstup lokálního modelu (`OpenEuroLLM-Czech-FIX`) | Typ chyby | Opravené znění |
| :--- | :--- | :--- | :--- |
| **I.1 [2]** | *„Mělo by tedy být sestrojeno **rovnoramenný** trojúhelník na úsečce AB.“* | **Záměna rovnostranný → rovnoramenný** (+ rod) | *„Na úsečce AB máme tedy sestrojit rovnostranný trojúhelník.“* |
| **I.2 [0]** | *„Nechť je dáno, že z bodu **E** má být přenesena úsečka rovnající se úsečce **AB**.“* | **Halucinace písmen `E, AB`** v obecném znění | *„Z daného bodu sestrojme úsečku rovnou dané úsečce.“* |
| **I.3 [2] NOTE** | *„Používáme konstrukční postupy I.2 a **III.1** (Post. 3).“* | **Chybný odkaz `III.1`** (věta III.1 hledá střed kruhu) | *„Konstrukce používá větu I.2 a 3. postulát (kružnice ze středu a poloměru).“* |
| **I.4 [5]** | *„pak dvě **polopřímky** by omezovaly plochu“* | **Nesprávný objekt** (jde o přímky/úsečky) | *„pak by dvě přímky uzavíraly plochu, což je nemožné.“* |
| **I.7 [0]** | *„dvě úsečky, které by byly **rovnoběžné** se dvěma jinými úsečkami a měly stejné **koncovky**“* | **Fatální záměna rovny → rovnoběžné** + „koncovky“ | *„Na téže úsečce nelze na téže straně ze dvou různých vrcholů sestrojit další dvě úsečky po řadě rovné dvěma původním úsečkám se stejnými krajními body.“* |
| **I.10 [1]** | *„Máme sestrojit bod **C** na úsečce AB takový, že AC = CB.“* | **Záměna bodů:** střed je `D`, `C` je vrchol `△ABC` | *„Nechť je dána úsečka AB; máme tedy úsečku AB rozpůlit.“* |
| **I.10 [2]** | *„Sestrojme na dané úsečce **ABC** rovnostranný trojúhelník a **poloměru úhlu** ACB polopřímkou CD.“* | **„poloměr úhlu“** místo **rozpůlení úhlu** + `úsečce ABC` | *„Sestrojme na úsečce AB rovnostranný trojúhelník ABC a rozpůlme úhel ∠ACB polopřímkou CD; tvrdím, že úsečka AB je v bodě D rozpůlena.“* |
| **I.10 [4]** | *„Danou **úsečku omezenou** je třeba rozpůlit.“* | Opakuje zadání místo závěru + pleonasmus | *„Daná úsečka AB je tedy v bodě D rozpůlena; což bylo třeba sestrojit.“* |

## 2. Systémové vzorce slabších míst (co hlídat v dalších kapitolách)
1. **Přehnaná korekce „strana → úsečka“ (I.4):** Pravidlo *úsečka místo přímka* vedlo k tomu, že model v I.4 přepsal i *strany trojúhelníku* a *základnu* na krkolomné *„dvě úsečky shodné se dvěma úsečkami“* a *„úsečky základny“*. → Pro budoucí kapitoly doplnit pravidlo: *„strana trojúhelníku“ zůstává „strana“, nikoli „úsečka“.*
2. **Anglické kalky a trpný rod (I.2, I.4, I.6, I.8, I.9):**
   * `Common Notion` → *„Společná poznámka“* (správně **Zásada**),
   * `bude kryt DF` / `kryt s EF` → správně zvratně **bude se krýt / splyne s**,
   * `leží nad bodem E / po úsečce EF` → správně **na bodě E / na úsečce EF**,
   * `Prohlásím` → **Tvrdím**, `zhotovíme` → **sestrojíme**, `kongruentní` → **shodný**.
3. **Zbytkové archaismy a skloňování:** `ježto` (3×), `střídavě` (I.8), `paty` (I.7, I.8), `úhel přímkový` (I.9), `zbytek BF je roven zbytků CG` (I.5), prosáklé `[C.N. 1]` / `[I. 5]` z anglické reference.

## 3. Jak byla zjištění promítnuta do kontrolních skriptů
Do [scripts/validate_corpus.py](../scripts/validate_corpus.py) byla doplněna nová automatická pravidla, která tyto chyby v budoucnu odhalí sama:
* křížová kontrola `equilateral` vs. `rovnoramenný`,
* křížová kontrola halucinovaného `rovnoběžný` bez `parallel` v EN,
* zákaz písmen bodů v obecném znění věty (`enunciation`), pokud v originále nejsou,
* detekce nesmyslných vazeb (`poloměr úhlu`, `úsečka omezená`, `Společná poznámka`, `bude kryt`, `koncovky`, prosáklé `[C.N.]`).

Všechny zjištěné chyby v I.1–I.10 byly opraveny přes [scripts/postprocess_modernization.py](../scripts/postprocess_modernization.py) a data znovu ověřena (`Errors: 0 | Warnings: 0`).
