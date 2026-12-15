"""
Adds curated, concise Czech footnotes (`poznámky pod čarou o změnách při modernizaci`)
to all 48 propositions in data/book1_all48_aligned.json, documenting every key
terminological, syntactic, and textual change between Servít (1907), Heiberg (GRC),
Heath (EN), and the gold modern Czech (`cs_mod`).
"""
import json

with open("data/book1_all48_aligned.json", "r", encoding="utf-8") as f:
    data = json.load(f)

GOLD_FOOTNOTES = {
    "I.11": [
        {"step": 0, "source": "Modernizace", "text": "Servítovo „budiž vztyčena“ převedeno na aktivní „vztyčme“; rozlišena daná přímka AB a pomocné úsečky CD, CE, DE, FC."},
        {"step": 2, "source": "Terminologie", "text": "Servítův výraz „vedlejší (výplňkové)“ sjednocen na moderní školní pojem „vedlejší úhly“; „střídavě rovny“ nahrazeno „po řadě rovny“."}
    ],
    "I.12": [
        {"step": 0, "source": "Modernizace", "text": "Zachována „neomezená přímka“ (εὐθεῖα ἄπειρος) — v moderní geometrii jde právě o přímku, na rozdíl od úseček CG, CH, CE a EG."},
        {"step": 2, "source": "Terminologie", "text": "Servítovo „kruh EFG“ modernizováno na „kružnice EFG“ (rýsovaný obvod); „rozpolme přímku EG“ na „rozpůlme úsečku EG“."}
    ],
    "I.13": [
        {"step": 0, "source": "Modernizace", "text": "Přechodník „postavena jsouc“ převeden na vedlejší větu „stojí-li na jiné přímce“; upřesněno, že jde o součet dvou vedlejších úhlů."}
    ],
    "I.14": [
        {"step": 0, "source": "Terminologie", "text": "Servítovo „styčné úhly“ (adjacent angles) nahrazeno moderním „vedlejší úhly“; „dvě přímky na rozličných stranách“ zpřesněno na „dvě polopřímky na opačných stranách“."}
    ],
    "I.15": [
        {"step": 2, "source": "Modernizace", "text": "Servítův zápis „2R“ rozepsán jako „dva pravé úhly“; v závěru doplněn i Heathův dodatek (porisma) o čtyřech pravých úhlech kolem průsečíku."}
    ],
    "I.16": [
        {"step": 2, "source": "Modernizace", "text": "Servítovo „trojúhelník ABE jest roven trojúhelníku CFE“ upřesněno na „jsou shodné (podle I.4)“, protože v I.16 jde o shodnost trojúhelníků, nikoli jen o rovnost obsahů."}
    ],
    "I.17": [
        {"step": 0, "source": "Modernizace", "text": "Doplněno upřesnění „vnitřních úhlů“ a „menší než dva pravé úhly“ (místo archaického „menší dvou pravých“ a zkratky „2R“)."}
    ],
    "I.18": [
        {"step": 0, "source": "Terminologie", "text": "Řecké ὑποτείνει (EN subtends) převedeno jako „leží proti delší straně“; Servítovo „odřízněme“ nahrazeno „oddělme“."}
    ],
    "I.19": [
        {"step": 2, "source": "Modernizace", "text": "Archaické „stejnou zajisté není AC s AB“ a „ani zajisté“ převedeny na standardní strukturu důkazu sporem („Kdyby platilo… což odporuje předpokladu“)."}
    ],
    "I.20": [
        {"step": 0, "source": "Modernizace", "text": "Doplněn moderní název „trojúhelníková nerovnost“ a jasné rozlišení „součet délek dvou stran“ místo Servítovy závorky „(součtem)“."}
    ],
    "I.21": [
        {"step": 0, "source": "Terminologie", "text": "Servítovo „mezných bodů“ (extremities) modernizováno na „krajních bodů“ a „dvě přímky uvnitř“ na „dvě úsečky“."}
    ],
    "I.22": [
        {"step": 0, "source": "Modernizace", "text": "„Ze tří přímek“ převedeno na „ze tří úseček“ (jde o konečné délky A, B, C); v důkazu použita „polopřímka DE“ a „kružnice DKL, KLH se středy F, G“."}
    ],
    "I.23": [
        {"step": 0, "source": "Terminologie", "text": "„Úhel přímkový“ (γωνία εὐθύγραμμος) zjednodušeno na „úhel“; rozlišena daná přímka AB a ramena CD, CE daného úhlu."}
    ],
    "I.24": [
        {"step": 0, "source": "Terminologie", "text": "Servítovo „střídavě sobě rovné“ (respectively) nahrazeno „po řadě rovné“; v důkazu sjednoceny odkazy na I.23, I.4, I.5 a I.19."}
    ],
    "I.25": [
        {"step": 2, "source": "Modernizace", "text": "Archaická záporná spojení („ani zajisté“) převedena do čistého důkazu sporem s přímým odkazem na věty I.4 a I.24."}
    ],
    "I.26": [
        {"step": 0, "source": "Modernizace", "text": "Doplněno školní označení vět o shodnosti „(věta usu)“ a „(věta uus)“; důsledně přeloženo „subtending“ jako „strana ležící proti úhlu“ (nikoli svírající!)."}
    ],
    "I.27": [
        {"step": 0, "source": "Terminologie", "text": "Zde výraz „střídavé úhly“ (γωνίαι ἐναλλάξ / alternate angles) PONECHÁN — na rozdíl od I.4–I.25 jde o pravý moderní geometrický pojem! Rovnoběžky zůstávají „přímky“."}
    ],
    "I.28": [
        {"step": 0, "source": "Terminologie", "text": "Zachovány moderní názvy „souhlasné úhly“ a „přilehlé vnitřní úhly“ (Servít je uvádí v závorce); zachovány „přímky“ (neomezené rovnoběžky)."}
    ],
    "I.29": [
        {"step": 2, "source": "Textová kritika", "text": "První věta v Základech, která přímo používá slavný 5. postulát (o rovnoběžkách). V upstream Perseus XML (perseus-grc2) byla za tuto větu omylem sloučena celá věta I.30."}
    ],
    "I.30": [
        {"step": 0, "source": "Modernizace", "text": "Servítovo „vespolek jsou rovnoběžné“ převedeno na „rovnoběžné i navzájem“; zachován pojem „přímky“ (nikoli úsečky)."}
    ],
    "I.31": [
        {"step": 2, "source": "Modernizace", "text": "Doplněno znění i konstrukce podle Perseus EN/GRC (v OCR Servíta bylo znění sloučeno s důkazem); zavedena „příčka AD“ a „polopřímka EA“ prodloužená na přímku EAF."}
    ],
    "I.32": [
        {"step": 0, "source": "Modernizace", "text": "Servítův dvoudílný výrok jasně rozdělen na vnější úhel (= součet dvou protilehlých vnitřních) a součet tří vnitřních úhlů (= dva pravé úhly)."}
    ],
    "I.33": [
        {"step": 0, "source": "Modernizace", "text": "„Dvě stejné rovnoběžky“ zpřesněno na „dvě stejně dlouhé a rovnoběžné úsečky“, protože rovnoběžné přímky nemají délku."}
    ],
    "I.34": [
        {"step": 0, "source": "Terminologie", "text": "Eukleidovo „průměr“ (διάμετρος / diameter) převedeno jako u Servíta na moderní „úhlopříčka“; upřesněno „dělí na dvě shodné poloviny“."}
    ],
    "I.35": [
        {"step": 0, "source": "Klíčový posun (obsah)", "text": "Od věty I.35 znamená Eukleidovo ἴσον („stejný / equal“) ROVNOST OBSAHŮ, nikoli shodnost! Proto v modernizaci důsledně používáme „mají stejný obsah“."}
    ],
    "I.36": [
        {"step": 0, "source": "Klíčový posun (obsah)", "text": "Odlišeno „na stejně dlouhých základnách“ (dvě různé základny BC = FG) od „na téže základně“ (I.35); důsledně použito „mají stejný obsah“."}
    ],
    "I.37": [
        {"step": 0, "source": "Klíčový posun (obsah)", "text": "Trojúhelníky na téže základně mezi týmiž rovnoběžkami nejsou obecně shodné, ale „mají stejný obsah“ — modernizace to výslovně rozlišuje."}
    ],
    "I.38": [
        {"step": 0, "source": "Klíčový posun (obsah)", "text": "Důsledně odlišeno „na stejně dlouhých základnách“ (BC = EF) od společné základny v I.37; použito „mají stejný obsah“."}
    ],
    "I.39": [
        {"step": 0, "source": "Klíčový posun (obsah)", "text": "Servítovo „Stejné trojúhelníky“ zpřesněno na „Trojúhelníky se stejným obsahem“; „větší menšímu“ na „větší trojúhelník by měl stejný obsah jako menší“."}
    ],
    "I.40": [
        {"step": 0, "source": "Modernizace", "text": "Doplněna Servítova upřesňující podmínka, že stejně dlouhé základny BC a CE leží na jedné přímce BE; použito „stejný obsah“."}
    ],
    "I.41": [
        {"step": 0, "source": "Modernizace", "text": "Servítovo „dvakrát větší než trojúhelník“ zpřesněno na „obsah rovnoběžníku je dvojnásobkem obsahu trojúhelníku“."}
    ],
    "I.42": [
        {"step": 0, "source": "Modernizace", "text": "Servítovo „na daném úhlu přímkovém“ modernizováno na „s daným vnitřním úhlem“; „rovný trojúhelníku“ na „má stejný obsah jako daný trojúhelník“."}
    ],
    "I.43": [
        {"step": 0, "source": "Terminologie", "text": "Zachován klasický pojem „doplňky rovnoběžníků kolem úhlopříčky“ (παραπληρώματα / complements) s upřesněním, že mají stejný obsah."}
    ],
    "I.44": [
        {"step": 0, "source": "Terminologie", "text": "Servítovo „přistav k přímce“ (παραβαλεῖν / apply — tzv. přikládání ploch) modernizováno na „přiložme k dané úsečce rovnoběžník se stejným obsahem“."}
    ],
    "I.45": [
        {"step": 0, "source": "Terminologie", "text": "Servítovo „útvar přímkový“ (εὐθύγραμμον / rectilineal figure) modernizováno na „mnohoúhelník“; v důkazu jasně popsáno rozdělení úhlopříčkou na trojúhelníky."}
    ],
    "I.46": [
        {"step": 0, "source": "Modernizace", "text": "„Na dané přímce narýsuj čtverec“ převedeno na „Na dané úsečce sestrojme čtverec“; v důkazu rozlišeny „rovnoběžné přímky“ a „strany čtverce“."}
    ],
    "I.47": [
        {"step": 0, "source": "Pythagorova věta", "text": "K Eukleidovu přesnému opisu „strana ležící proti pravému úhlu“ a „strany pravý úhel svírající“ doplněny v závorce moderní názvy „(přepona)“ a „(odvěsny)“ a explicitní „obsah čtverce“."}
    ],
    "I.48": [
        {"step": 0, "source": "Obrácená Pythagorova věta", "text": "Doplněno explicitní „obsah čtverce nad stranou“ a algebraický zápis DA² + AC² = BA² + AC² pro větší přehlednost moderního čtenáře (používá ho i sám Servít)."}
    ]
}

for prop in data["propositions"]:
    pid = prop["id"]
    if pid in GOLD_FOOTNOTES:
        prop["footnotes"] = [
            {"id": f"fn_{pid}_{i+1}", **fn}
            for i, fn in enumerate(GOLD_FOOTNOTES[pid])
        ]

with open("data/book1_all48_aligned.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

total_fn = sum(len(p.get("footnotes", [])) for p in data["propositions"])
print(f"Added gold modernization footnotes across all 48 propositions (total {total_fn} footnotes).")
