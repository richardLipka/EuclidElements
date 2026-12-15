"""
Enriches data/book1_prop1_10_aligned.json with:
  - grc_lat (scholarly Latin transliteration of Ancient Greek via greek_translit.py)
  - negative_conditions (degenerate / invalid input states & proof breakdown rules)
  - dependencies (explicit nested Euclidean constructions/theorems + unstated axiomatic gaps)
  - structured footnotes (Servít 1907 notes, Heath textual notes, terminological explanations)
  - fixes missing segment 'AE' in I.5 entities so highlighting covers it too.
"""
import json
import sys
import os

sys.path.insert(0, os.path.abspath("scripts"))
from greek_translit import transliterate_greek

with open("data/book1_prop1_10_aligned.json", "r", encoding="utf-8") as f:
    data = json.load(f)

ENRICHMENT = {
    "I.1": {
        "negative_conditions": [
            "Body A a B nesmějí splynout (|AB| > 0); při nulové délce úsečky se obě kružnice zhroutí do jediného bodu a trojúhelník neexistuje."
        ],
        "dependencies": {
            "explicit": ["Post. 1 (spojnice dvou bodů)", "Post. 3 (kružnice ze středu a poloměru)", "Def. 15 (poloměry kruhu jsou si rovny)", "Zásada 1 (tranzitivita rovnosti)"],
            "hidden_or_axiomatic": ["Axiom spojitosti: Eukleidés nedokazuje, že se kružnice BCD a ACE skutečně protnou v bodě C (v diskrétní rovině Q² se protnout nemusejí!)."]
        },
        "footnotes": [
            {"id": "fn1", "step": 1, "source": "Terminologie", "text": "„Přímka omezená“ (εὐθεῖα πεπερασμένη) znamená v moderní geometrii úsečku."},
            {"id": "fn2", "step": 2, "source": "Terminologie", "text": "Řecké διάστημα („vzdálenost / rozpětí kružítka“) Heath překládá věrně jako „distance“, zatímco Servít modernizuje na „poloměrem“."},
            {"id": "fn3", "step": 8, "source": "Servít (1907)", "text": "Poznámka F. Servíta: „Eukl. neužívá znamének, jako jsou: =, ∥, ≅, ∠, △, AB² a pod., tak nestalo se ani v překladě tohoto úkolu; dále jich užíváno bude.“"},
            {"id": "fn4", "step": 4, "source": "Logika / Axiomy", "text": "Existence průsečíku C obou kružnic není zaručena Eukleidovými postuláty — vyžaduje axiom spojitosti (Dedekindův/kruhový)."}
        ]
    },
    "I.2": {
        "negative_conditions": [
            "Úsečka BC musí mít kladnou délku (B ≠ C), jinak kružnice CGH degeneruje v bod.",
            "Pokud A = B, není možné na AB sestrojit rovnostranný trojúhelník DAB (konstrukce se ale zjednoduší na prostý opis kružnice ze středu A)."
        ],
        "dependencies": {
            "explicit": ["I.1 (sestrojení rovnostranného trojúhelníku DAB)", "Post. 1", "Post. 2 (prodloužení přímek DA, DB)", "Post. 3", "Zásada 3 (odečítání rovných)", "Zásada 1"],
            "hidden_or_axiomatic": ["Skládací kružítko: Eukleidovo kružítko (Post. 3) „neumí přenést vzdálenost“ zvednutím z papíru — proto je vůbec nutná tato složitá konstrukce!"]
        },
        "footnotes": [
            {"id": "fn1", "step": 2, "source": "Vnořená konstrukce", "text": "Krok přímo volá větu I.1 (sestrojení rovnostranného trojúhelníku DAB na spojnici AB)."},
            {"id": "fn2", "step": 4, "source": "Posun písmen", "text": "Řecká písmena Ζ, Η, Θ se v latince posouvají na F, G, H (kružnice ΓΗΘ → CGH, ΗΚΛ → GKL)."},
            {"id": "fn3", "step": 5, "source": "Rozdíl v překladu", "text": "Servít vypouští explicitní mezivětu „ἑκατέρα ἄρα τῶν ΑΛ, ΒΓ τῇ ΒΗ ἐστὶν ἴση“ (každá z AL, BC se rovná BG) a přechází rovnou k Zásadě 1."}
        ]
    },
    "I.3": {
        "negative_conditions": [
            "KRITICKÁ PODMÍNKA: Úsečka C musí být ostře kratší než úsečka AB (0 < |C| < |AB|). Pokud |C| ≥ |AB|, kružnice DEF neprotne úsečku AB v jejím vnitřním bodě E a konstrukce se rozpadne!"
        ],
        "dependencies": {
            "explicit": ["I.2 (přenesení úsečky C do bodu A jako AD — a přes ni nepřímo i I.1!)", "Post. 3 (kružnice DEF)", "Def. 15", "Zásada 1"],
            "hidden_or_axiomatic": ["Podmínka uspořádání: protože |AD| = |C| < |AB|, bod B leží vně kružnice DEF a A uvnitř, takže kružnice musí protnout úsečku AB uvnitř v bodě E."]
        },
        "footnotes": [
            {"id": "fn1", "step": 1, "source": "Značení", "text": "Všimněte si, že menší úsečka je v originále i překladech označena jediným písmenem (Γ / C), zatímco větší dvěma krajními body (ΑΒ / AB)."},
            {"id": "fn2", "step": 2, "source": "Vnořená konstrukce", "text": "Přiložení AD = C v bodě A volá celou konstrukci I.2 (která sama volá I.1)."},
            {"id": "fn3", "step": 2, "source": "Negativní podmínka", "text": "Zkuste v obrázku roztáhnout úsečku C tak, aby byla delší než AB: kružnice DEF přestane protínat úsečku AB uvnitř a bod E se ztratí."}
        ]
    },
    "I.4": {
        "negative_conditions": [
            "Body A, B, C nesmějí ležet na jedné přímce (úhel ∠BAC nesmí být 0° ani 180°), jinak trojúhelník ABC degeneruje v úsečku."
        ],
        "dependencies": {
            "explicit": ["Zásada 4 (co se navzájem kryje, je sobě rovno)"],
            "hidden_or_axiomatic": ["Metoda superpozice (pohyb tuhého tělesa v rovině) není v Eukleidovi zavedena žádným postulátem (Hilbert později zavedl větu sus přímo jako axiom shodnosti).", "„Dvě přímky neuzavírají plochu“ — Heath označuje tuto větu za pozdní interpolaci (Zásada 9)."]
        },
        "footnotes": [
            {"id": "fn1", "step": 0, "source": "Falešný přítel", "text": "Servítovo „střídavě stejné“ (ἑκατέρα ἑκατέρᾳ / respectively) znamená „po řadě / příslušně“, nikoli střídavé úhly u rovnoběžek!"},
            {"id": "fn2", "step": 4, "source": "Textová kritika", "text": "Heath dává větu o dvou přímkách uzavírajících prostor do hranatých závorek [...] jako pravděpodobnou interpolaci. Servít ji má bez závorek s poznámkou k Zásadě 9."},
            {"id": "fn3", "step": 6, "source": "Servít (1907)", "text": "Poznámka F. Servíta: „Eukl. opakuje do slova jako v záhlaví.“ Oba překlady (Heath i Servít) závěr zkracují."}
        ]
    },
    "I.5": {
        "negative_conditions": [
            "Trojúhelník ABC musí být nedegenerovaný (A nesmí ležet na přímce BC) a rovnoramenný (|AB| = |AC|).",
            "Bod F musí ležet na polopřímce BD ostře za bodem B (|AF| > |AB|), jinak body F, G neleží pod základnou BC a odečítání úhlů se zhroutí."
        ],
        "dependencies": {
            "explicit": ["Post. 2 (prodloužení ramen AB, AC)", "I.3 (odříznutí AG = AF z AE)", "Post. 1 (spojnice FC, GB)", "I.4 (dvakrát: pro △AFC ≅ △AGB a poté △BFC ≅ △CGB)", "Zásada 3 (odečítání úseček i úhlů)"],
            "hidden_or_axiomatic": ["Uspořádání paprsků v úhlu: paprsek BC musí ležet uvnitř složeného úhlu ∠ABG, aby platilo ∠ABG − ∠CBG = ∠ABC."]
        },
        "footnotes": [
            {"id": "fn1", "step": 1, "source": "Aliasy úhlů", "text": "Úhly pod základnou jsou v zadání označeny ∠CBD a ∠BCE, ale v důkazu jako ∠FBC a ∠GCB — jde o též úhly (body F, G leží na prodloužených ramenech BD, CE)."},
            {"id": "fn2", "step": 2, "source": "Vnořená konstrukce", "text": "Odříznutí AG = AF používá větu I.3 (a tím nepřímo I.2 a I.1)."},
            {"id": "fn3", "step": 5, "source": "Úhel jako objekt", "text": "Zde Eukleidés provádí aritmetiku s úhly: od celého úhlu ∠ABG odečítá dílčí úhel ∠CBG, čímž získá ∠ABC."}
        ]
    },
    "I.6": {
        "negative_conditions": [
            "DŮKAZ SPOREM: Předpoklad věty vyžaduje ∠ABC = ∠ACB (trojúhelník je ve skutečnosti rovnoramenný). Pokud posunete vrchol A tak, že |AB| ≠ |AC|, porušíte předpoklad ∠ABC = ∠ACB.",
            "Hypotetický bod D na AB (vykreslený přerušovaně) reprezentuje nemožný předpoklad |AB| > |AC|, z něhož plyne spor „menší plocha = větší plocha“."
        ],
        "dependencies": {
            "explicit": ["I.3 (odříznutí hypotetické úsečky DB = AC)", "Post. 1 (spojnice DC)", "I.4 (věta sus pro △DBC a △ACB)", "Zásada 8 (celek je větší než část)"],
            "hidden_or_axiomatic": ["První důkaz sporem (reductio ad absurdum) v Základech; vyžaduje orientaci trojúhelníku (△DBC leží uvnitř △ABC)."]
        },
        "footnotes": [
            {"id": "fn1", "step": 0, "source": "Textová kritika", "text": "V řeckém Perseus XML je drobný morfologický překlep „ὑπὸ τὰς ἴσας γωνίαις“ (dativ místo akuzativu „γωνίας“)."},
            {"id": "fn2", "step": 2, "source": "Důkaz sporem", "text": "Přerušované úsečky DB a DC znázorňují hypotetickou konstrukci pro spor — ve skutečném rovnoramenném trojúhelníku by D splynulo s A."},
            {"id": "fn3", "step": 3, "source": "Aliasy úhlů", "text": "Úhel ∠DBC je totožný s úhlem ∠ABC, protože bod D leží na straně AB."}
        ]
    },
    "I.7": {
        "negative_conditions": [
            "Body C a D musejí ležet na TÉŽE straně přímky AB a nesmějí splynout (C ≠ D). Pokud přetáhnete D na opačnou stranu AB, tvrzení neplatí (na opačné straně existuje zrcadlový obraz C!).",
            "Eukleidův text pokrývá jen případ, kdy D leží VNĚ △ABC (přímka CD leží mimo vnitřek); pokud přetáhnete D dovnitř △ABC, je třeba použít prodloužení ramen a druhou část I.5."
        ],
        "dependencies": {
            "explicit": ["Post. 1 (spojnice CD)", "I.5 (dvakrát: pro rovnoramenné △ACD a △BCD)"],
            "hidden_or_axiomatic": ["Neúplný rozbor případů: Eukleidés vynechává případ, kdy D leží uvnitř △ABC (doplnil až Proklos a Heath v komentáři)."]
        },
        "footnotes": [
            {"id": "fn1", "step": 0, "source": "Terminologie", "text": "Servít překládá řecké πέρατα (krajní body / extremities) nezvykle jako „paty“ a používá 2. osobu „nezřídíš“."},
            {"id": "fn2", "step": 2, "source": "Řetězec nerovností úhlů", "text": "Důkaz stojí na porovnávání úhlů: ∠ACD = ∠ADC > ∠DCB, a protože ∠CDB > ∠ADC, plyne ∠CDB ≫ ∠DCB (spor s ∠CDB = ∠DCB)."}
        ]
    },
    "I.8": {
        "negative_conditions": [
            "Body A, B, C nesmějí být kolineární (degenerovaný trojúhelník).",
            "Hypotetický vrchol G (přerušovaně) nesmí splynout s D a musí ležet na téže straně základny EF jako D, aby šlo aplikovat spor podle I.7."
        ],
        "dependencies": {
            "explicit": ["I.7 (nemožnost dvou různých vrcholů D, G na téže straně EF se stejnými délkami stran)", "Zásada 4 (shodnost kryjících se úhlů)"],
            "hidden_or_axiomatic": ["Metoda superpozice (přiložení △ABC na △DEF) — stejně jako v I.4 bez explicitního axiomu tuhého pohybu.", "Formálně dokazuje jen rovnost úhlu ∠BAC = ∠EDF; úplná shodnost plyne až následnou aplikací I.4."]
        },
        "footnotes": [
            {"id": "fn1", "step": 3, "source": "Vnořená věta", "text": "Krok odkazuje přímo na předchozí větu I.7 (důkaz sporem přes vychýlený vrchol G / řecky Η)."},
            {"id": "fn2", "step": 3, "source": "Rozdíl v zápisu", "text": "Řecký originál i Servít v jedné větě střídají pořadí písmen téže strany (ΓΑ / CA a poté ΑΓ / AC); Heath sjednocuje na AC."}
        ]
    },
    "I.9": {
        "negative_conditions": [
            "Ramena AB a AC nesmějí splynout (∠BAC > 0°), jinak D = E a rovnostranný trojúhelník DEF zanikne.",
            "SKRYTÁ PODMÍNKA ORIENTACE: Trojúhelník DEF musí být sestrojen na straně úsečky DE OPAČNÉ k vrcholu A! Pokud by se sestrojil na straně k A a ∠BAC = 60°, bod F by splynul s A a osa úhlu AF by nebyla určena."
        ],
        "dependencies": {
            "explicit": ["I.3 (odříznutí AE = AD z ramene AC)", "Post. 1 (spojnice DE, AF)", "I.1 (sestrojení rovnostranného trojúhelníku DEF)", "I.8 (věta sss pro △DAF a △EAF)"],
            "hidden_or_axiomatic": ["Orientace trojúhelníku DEF vůči vrcholu A není v Eukleidově textu zmíněna, ale je nutná pro existenci přímky AF (např. při ∠BAC = 60°)."]
        },
        "footnotes": [
            {"id": "fn1", "step": 0, "source": "Terminologie", "text": "„Úhel přímkový“ (γωνία εὐθύγραμμος) — Eukleidés v Def. 8–9 připouští i křivočaré úhly (např. mezi kružnicí a přímkou), proto zde upřesňuje „přímkový“."},
            {"id": "fn2", "step": 3, "source": "Skrytá podmínka", "text": "Trojúhelník DEF musí ležet na straně DE odvrácené od A; při ∠BAC = 60° by jinak F splynulo s A."},
            {"id": "fn3", "step": 4, "source": "Vnořené věty", "text": "Konstrukce a důkaz postupně řetězí I.3 → I.1 → I.8."}
        ]
    },
    "I.10": {
        "negative_conditions": [
            "Body A a B nesmějí splynout (|AB| > 0), jinak nelze sestrojit rovnostranný trojúhelník ABC."
        ],
        "dependencies": {
            "explicit": ["I.1 (sestrojení rovnostranného trojúhelníku ABC na AB)", "I.9 (rozpůlení úhlu ∠ACB osou CD)", "I.4 (věta sus pro △ACD a △BCD)"],
            "hidden_or_axiomatic": ["Paschův axiom: Eukleidés mlčky předpokládá, že polopřímka CD (osa vrcholového úhlu) protne protější stranu AB v jejím vnitřním bodě D."]
        },
        "footnotes": [
            {"id": "fn1", "step": 2, "source": "Řetězení konstrukcí", "text": "Věta I.10 je ukázkou eukleidovské modularity: skládá v sobě I.1 (trojúhelník), I.9 (půlení úhlu — které samo volá I.3, I.1, I.8) a I.4 (shodnost sus)."},
            {"id": "fn2", "step": 2, "source": "Axiom uspořádání", "text": "Existence průsečíku D osy úhlu CD s úsečkou AB vyžaduje Paschův axiom (neplyne z Eukleidových 5 postulátů)."}
        ]
    }
}

for prop in data["propositions"]:
    pid = prop["id"]
    enr = ENRICHMENT[pid]
    prop["negative_conditions"] = enr["negative_conditions"]
    prop["dependencies"] = enr["dependencies"]
    prop["footnotes"] = enr["footnotes"]
    # Fix I.5 missing AE segment in entities
    if pid == "I.5" and "AE" not in prop["entities"]["segments"]:
        prop["entities"]["segments"].append("AE")
    for seg in prop["segments"]:
        seg["grc_lat"] = transliterate_greek(seg["grc"])

data["meta"]["languages"] = ["grc", "grc_lat", "en", "cs", "cs_mod"]

with open("data/book1_prop1_10_aligned.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("Enriched data/book1_prop1_10_aligned.json with grc_lat, negative_conditions, dependencies, and footnotes.")
