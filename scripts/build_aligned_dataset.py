import json

# Verified trilingual aligned dataset for Euclid's Elements, Book I, Propositions I-X
# Sources:
# - GRC: J. L. Heiberg (PerseusDL/canonical-greekLit, perseus-grc2, CC BY-SA 4.0)
# - EN:  T. L. Heath (PerseusDL/canonical-greekLit, perseus-eng2, CC BY-SA 4.0)
# - CS:  František Servít (1907, PD), OCR via Tesseract 5.4 (ces) + OpenEuroLLM-Czech-FIX + trilingual verification

TERMINOLOGY_MAP = [
    {
        "id": "term_finite_straight_line",
        "grc": "εὐθεῖα πεπερασμένη",
        "en": "finite straight line",
        "cs_servit": "přímka omezená",
        "cs_modern": "úsečka",
        "geom_type": "segment",
        "note": "Eukleidés i Servít používají „přímka (omezená)“ tam, kde moderní geometrie rozlišuje úsečku a přímku."
    },
    {
        "id": "term_straight_line",
        "grc": "εὐθεῖα (γραμμή)",
        "en": "straight line",
        "cs_servit": "přímka / spojnice",
        "cs_modern": "úsečka / přímka",
        "geom_type": "segment",
        "note": "Servít někdy překládá „ἐπεζεύχθωσαν εὐθεῖαι“ jako „buďte vedeny spojnice“ (I.1, I.2)."
    },
    {
        "id": "term_point",
        "grc": "σημεῖον",
        "en": "point",
        "cs_servit": "bod",
        "cs_modern": "bod",
        "geom_type": "point",
        "note": "V řečtině doslova „znamení, značka“."
    },
    {
        "id": "term_centre_distance",
        "grc": "κέντρῳ μὲν τῷ Α διαστήματι δὲ τῷ ΑΒ",
        "en": "with centre A and distance AB",
        "cs_servit": "ze středu A poloměrem AB",
        "cs_modern": "se středem A a poloměrem AB",
        "geom_type": "circle",
        "note": "Řecké διάστημα (vzdálenost/rozpětí kružítka) Heath překládá věrně „distance“, Servít modernizuje na „poloměrem“."
    },
    {
        "id": "term_circle",
        "grc": "κύκλος",
        "en": "circle",
        "cs_servit": "kruh",
        "cs_modern": "kružnice / kruh",
        "geom_type": "circle",
        "note": "V Eukleidovi (Def. 15) označuje κύκλος rovinný útvar; moderní čeština rozlišuje kruh (plocha) a kružnici (obvod)."
    },
    {
        "id": "term_equilateral_triangle",
        "grc": "τρίγωνον ἰσόπλευρον",
        "en": "equilateral triangle",
        "cs_servit": "trojúhelník rovnostranný",
        "cs_modern": "rovnostranný trojúhelník",
        "geom_type": "polygon",
        "note": "Pozor: v definici 20 Servít píše „stejnostranný“, ve větách I.1, I.2, I.9, I.10 už „rovnostranný“."
    },
    {
        "id": "term_isosceles_triangle",
        "grc": "τρίγωνον ἰσοσκελές",
        "en": "isosceles triangle",
        "cs_servit": "trojúhelník rovnoramenný",
        "cs_modern": "rovnoramenný trojúhelník",
        "geom_type": "polygon",
        "note": "Řecky doslova „stejnonohý“ (ἴσος + σκέλος)."
    },
    {
        "id": "term_angle_contained",
        "grc": "γωνία ἡ ὑπὸ ΒΑΓ",
        "en": "the angle BAC (contained by BA, AC)",
        "cs_servit": "úhel BAC / ∠BAC",
        "cs_modern": "úhel BAC (∠BAC)",
        "geom_type": "angle",
        "note": "V řečtině předložka ὑπό („pod“) vyjadřuje úhel „sevřený“ dvěma přímkami; Servít od I.4 zavádí symbol ∠."
    },
    {
        "id": "term_rectilineal_angle",
        "grc": "γωνία εὐθύγραμμος",
        "en": "rectilineal angle",
        "cs_servit": "úhel přímkový",
        "cs_modern": "úhel (svíraný dvěma polopřímkami)",
        "geom_type": "angle",
        "note": "Eukleidés připouští i úhly křivočaré (Def. 8–9), proto v I.9 výslovně specifikuje „přímkový“."
    },
    {
        "id": "term_respectively",
        "grc": "ἑκατέρα ἑκατέρᾳ",
        "en": "respectively",
        "cs_servit": "střídavě / jednotlivě",
        "cs_modern": "po řadě / příslušně",
        "geom_type": "logic",
        "note": "VÝRAZNÝ FALEŠNÝ PŘÍTEL PRO MODERNÍHO ČTENÁŘE: Servítovo „střídavě rovny“ neznamená střídavé úhly u rovnoběžek, ale „jedna každá s jednou každou“ (respectively)."
    },
    {
        "id": "term_subtend",
        "grc": "ὑποτείνουσιν",
        "en": "subtend",
        "cs_servit": "proti nimž leží",
        "cs_modern": "leží proti (úhlu/straně)",
        "geom_type": "relation",
        "note": "Řecky doslova „jsou napjaty pod“ (odtud hypotenuse = přepona)."
    },
    {
        "id": "term_coincide",
        "grc": "ἐφαρμόζειν",
        "en": "be applied to / coincide with",
        "cs_servit": "přikládati / krýti se s",
        "cs_modern": "přiložit / splývat (shodovat se)",
        "geom_type": "transform",
        "note": "Klasická eukleidovská metoda superpozice (pohybové přikládání v I.4 a I.8)."
    },
    {
        "id": "term_equal_triangles",
        "grc": "τὸ τρίγωνον τῷ τριγώνῳ ἴσον",
        "en": "the triangle is equal to the triangle",
        "cs_servit": "trojúhelník s trojúhelníkem jest stejný / △ABC = △DEF",
        "cs_modern": "trojúhelníky jsou shodné (≅) / mají stejný obsah",
        "geom_type": "relation",
        "note": "Eukleidés nerozlišuje zvláštním slovem shodnost (≅) a rovnost obsahů (=); obojí je ἴσον."
    },
    {
        "id": "term_bisect",
        "grc": "δίχα τεμεῖν",
        "en": "to bisect",
        "cs_servit": "rozpůliti",
        "cs_modern": "rozpůlit (sestrojit osu úhlu / střed úsečky)",
        "geom_type": "construction",
        "note": "Doslova „rozříznout vedví“."
    },
    {
        "id": "term_extremities",
        "grc": "πέρατα",
        "en": "extremities",
        "cs_servit": "paty / hranice",
        "cs_modern": "krajní body",
        "geom_type": "point",
        "note": "V I.7 Servít překládá πέρατα jako „paty“ (v Def. 3 jako „hranice“)."
    },
    {
        "id": "term_qef_qed",
        "grc": "ὅπερ ἔδει ποιῆσαι / ὅπερ ἔδει δεῖξαι",
        "en": "Q.E.F. (being what it was required to do) / Q.E.D. (prove)",
        "cs_servit": "což právě bylo vykonati / (u vět zkráceno na — —)",
        "cs_modern": "což bylo sestrojiti (Q.E.F.) / což bylo dokázati (Q.E.D.)",
        "geom_type": "logic",
        "note": "Perseus/Heath má chybně u I.1–I.3 označení „QED.“ ačkoli text říká „what it was required to do“ (má být Q.E.F.)."
    }
]

PROPOSITIONS = [
    {
        "id": "I.1",
        "number": 1,
        "roman": "I",
        "kind": "construction",
        "title_en": "Equilateral triangle on a given finite straight line",
        "title_cs": "Rovnostranný trojúhelník na dané úsečce",
        "letter_map": {"Α": "A", "Β": "B", "Γ": "C", "Δ": "D", "Ε": "E"},
        "entities": {
            "points": ["A", "B", "C", "D", "E"],
            "segments": ["AB", "AC", "BC"],
            "circles": ["circle:A,B|BCD", "circle:B,A|ACE"],
            "angles": ["angle:CAB", "angle:ABC", "angle:BCA"],
            "polygons": ["tri:ABC"]
        },
        "segments": [
            {
                "part": "enunciation",
                "step": 0,
                "geom_refs": ["seg:AB", "tri:ABC"],
                "grc": "ἐπὶ τῆς δοθείσης εὐθείας πεπερασμένης τρίγωνον ἰσόπλευρον συστήσασθαι.",
                "en": "On a given finite straight line to construct an equilateral triangle.",
                "cs": "Na dané přímce omezené postav trojúhelník rovnostranný."
            },
            {
                "part": "setting_out",
                "step": 1,
                "geom_refs": ["seg:AB", "pt:A", "pt:B"],
                "grc": "ἔστω ἡ δοθεῖσα εὐθεῖα πεπερασμένη ἡ ΑΒ.",
                "en": "Let AB be the given finite straight line.",
                "cs": "Danou přímkou omezenou buď AB."
            },
            {
                "part": "specification",
                "step": 1,
                "geom_refs": ["seg:AB", "tri:ABC"],
                "grc": "δεῖ δὴ ἐπὶ τῆς ΑΒ εὐθείας τρίγωνον ἰσόπλευρον συστήσασθαι.",
                "en": "Thus it is required to construct an equilateral triangle on the straight line AB.",
                "cs": "Má se tedy na přímce AB postaviti trojúhelník rovnostranný."
            },
            {
                "part": "construction",
                "step": 2,
                "geom_refs": ["pt:A", "seg:AB", "circle:A,B|BCD"],
                "grc": "κέντρῳ μὲν τῷ Α διαστήματι δὲ τῷ ΑΒ κύκλος γεγράφθω ὁ ΒΓΔ,",
                "en": "With centre A and distance AB let the circle BCD be described; [Post. 3]",
                "cs": "Ze středu A poloměrem AB buď narýsován kruh BCD,"
            },
            {
                "part": "construction",
                "step": 3,
                "geom_refs": ["pt:B", "seg:AB", "circle:B,A|ACE"],
                "grc": "καὶ πάλιν κέντρῳ μὲν τῷ Β διαστήματι δὲ τῷ ΒΑ κύκλος γεγράφθω ὁ ΑΓΕ,",
                "en": "again, with centre B and distance BA let the circle ACE be described; [Post. 3]",
                "cs": "a opět ze středu B poloměrem BA buď narýsován kruh ACE,"
            },
            {
                "part": "construction",
                "step": 4,
                "geom_refs": ["pt:C", "pt:A", "pt:B", "seg:AC", "seg:BC"],
                "grc": "καὶ ἀπὸ τοῦ Γ σημείου, καθʼ ὃ τέμνουσιν ἀλλήλους οἱ κύκλοι, ἐπὶ τὰ Α, Β σημεῖα ἐπεζεύχθωσαν εὐθεῖαι αἱ ΓΑ, ΓΒ.",
                "en": "and from the point C, in which the circles cut one another, to the points A, B let the straight lines CA, CB be joined. [Post. 1]",
                "cs": "a od bodu C, v němž kruhy se protínají, k bodům A, B buďte vedeny spojnice AC, CB."
            },
            {
                "part": "proof",
                "step": 5,
                "geom_refs": ["pt:A", "circle:A,B|BCD", "seg:AC", "seg:AB"],
                "grc": "καὶ ἐπεὶ τὸ Α σημεῖον κέντρον ἐστὶ τοῦ ΓΔΒ κύκλου, ἴση ἐστὶν ἡ ΑΓ τῇ ΑΒ·",
                "en": "Now, since the point A is the centre of the circle CDB, AC is equal to AB. [Def. 15]",
                "cs": "A ježto bod A je středem kruhu CDB, AC je stejné s AB;"
            },
            {
                "part": "proof",
                "step": 6,
                "geom_refs": ["pt:B", "circle:B,A|ACE", "seg:BC", "seg:AB"],
                "grc": "πάλιν, ἐπεὶ τὸ Β σημεῖον κέντρον ἐστὶ τοῦ ΓΑΕ κύκλου, ἴση ἐστὶν ἡ ΒΓ τῇ ΒΑ.",
                "en": "Again, since the point B is the centre of the circle CAE, BC is equal to BA. [Def. 15]",
                "cs": "ježto dále bod B je středem kruhu CAE, jest BC stejné s BA."
            },
            {
                "part": "proof",
                "step": 7,
                "geom_refs": ["seg:AC", "seg:BC", "seg:AB", "tri:ABC"],
                "grc": "ἐδείχθη δὲ καὶ ἡ ΓΑ τῇ ΑΒ ἴση· ἑκατέρα ἄρα τῶν ΓΑ, ΓΒ τῇ ΑΒ ἐστὶν ἴση. τὰ δὲ τῷ αὐτῷ ἴσα καὶ ἀλλήλοις ἐστὶν ἴσα· καὶ ἡ ΓΑ ἄρα τῇ ΓΒ ἐστὶν ἴση· αἱ τρεῖς ἄρα αἱ ΓΑ, ΑΒ, ΒΓ ἴσαι ἀλλήλαις εἰσίν.",
                "en": "But CA was also proved equal to AB; therefore each of the straight lines CA, CB is equal to AB. And things which are equal to the same thing are also equal to one another; [C.N. 1] therefore CA is also equal to CB. Therefore the three straight lines CA, AB, BC are equal to one another.",
                "cs": "Bylo pak dokázáno, že i CA je stejné s AB; tedy jedna i druhá z CA, CB je stejná s AB. Veličiny však témuž rovné i navzájem rovny jsou; tedy též CA jest rovna CB; ty tři tedy, CA, AB, BC jsou si rovny."
            },
            {
                "part": "conclusion",
                "step": 8,
                "geom_refs": ["tri:ABC", "seg:AB"],
                "grc": "ἰσόπλευρον ἄρα ἐστὶ τὸ ΑΒΓ τρίγωνον, καὶ συνέσταται ἐπὶ τῆς δοθείσης εὐθείας πεπερασμένης τῆς ΑΒ. Ἐπὶ τῆς δοθείσης ἄρα εὐθείας πεπερασμένης τρίγωνον ἰσόπλευρον συνέσταται· ὅπερ ἔδει ποιῆσαι.",
                "en": "Therefore the triangle ABC is equilateral; and it has been constructed on the given finite straight line AB. (Being) what it was required to do.",
                "cs": "Je tedy trojúhelník ABC rovnostranný a postaven jest na dané přímce omezené AB; což právě bylo vykonati."
            }
        ],
        "discrepancies": [
            "Označení kružnic se v originále i v překladech mění mezi konstrukcí a důkazem: BCD → CDB a ACE → CAE (v řečtině ΒΓΔ → ΓΔΒ, ΑΓΕ → ΓΑΕ).",
            "Řecké „ΓΑ“ (CA) v konstrukci Servít obrací na „AC“, zatímco Heath nechává „CA“.",
            "Perseus XML má u Heathova závěru chybnou značku „QED.“ ačkoli jde o konstrukci („ὅπερ ἔδει ποιῆσαι“ = Q.E.F.).",
            "Servít u této jediné věty nepoužívá znaky (=, △, ∠) a vysvětluje to poznámkou pod čarou; od věty II je zavádí.",
            "Lokální Gemma (OpenEuroLLM-Czech-FIX) při čištění OCR zanechala chybu „ze středu S poloměrem AS“ (správně B, BA) a změnila „témuž rovné“ na „též rovné“."
        ]
    },
    {
        "id": "I.2",
        "number": 2,
        "roman": "II",
        "kind": "construction",
        "title_en": "Place at a given point a straight line equal to a given straight line",
        "title_cs": "Přenesení úsečky do daného bodu",
        "letter_map": {"Α": "A", "Β": "B", "Γ": "C", "Δ": "D", "Ε": "E", "Ζ": "F", "Η": "G", "Θ": "H", "Κ": "K", "Λ": "L"},
        "entities": {
            "points": ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"],
            "segments": ["BC", "AB", "DA", "DB", "AE", "BF", "BG", "DG", "DL", "AL"],
            "circles": ["circle:B,C|CGH", "circle:D,G|GKL"],
            "angles": [],
            "polygons": ["tri:DAB"]
        },
        "segments": [
            {
                "part": "enunciation",
                "step": 0,
                "geom_refs": ["pt:A", "seg:BC", "seg:AL"],
                "grc": "πρὸς τῷ δοθέντι σημείῳ τῇ δοθείσῃ εὐθείᾳ ἴσην εὐθεῖαν θέσθαι.",
                "en": "To place at a given point (as an extremity) a straight line equal to a given straight line.",
                "cs": "Z daného bodu zřiď přímku rovnou přímce dané."
            },
            {
                "part": "setting_out",
                "step": 1,
                "geom_refs": ["pt:A", "seg:BC"],
                "grc": "ἔστω τὸ μὲν δοθὲν σημεῖον τὸ Α, ἡ δὲ δοθεῖσα εὐθεῖα ἡ ΒΓ· δεῖ δὴ πρὸς τῷ Α σημείῳ τῇ δοθείσῃ εὐθείᾳ τῇ ΒΓ ἴσην εὐθεῖαν θέσθαι.",
                "en": "Let A be the given point, and BC the given straight line. Thus it is required to place at the point A (as an extremity) a straight line equal to the given straight line BC.",
                "cs": "Daným bodem buď A, danou přímkou BC; má se tedy z bodu A zříditi přímka dané přímce BC rovná."
            },
            {
                "part": "construction",
                "step": 2,
                "geom_refs": ["seg:AB", "tri:DAB"],
                "grc": "ἐπεζεύχθω γὰρ ἀπὸ τοῦ Α σημείου ἐπὶ τὸ Β σημεῖον εὐθεῖα ἡ ΑΒ, καὶ συνεστάτω ἐπʼ αὐτῆς τρίγωνον ἰσόπλευρον τὸ ΔΑΒ,",
                "en": "From the point A to the point B let the straight line AB be joined; [Post. 1] and on it let the equilateral triangle DAB be constructed. [I. 1]",
                "cs": "Nuže veďme z bodu A do bodu B spojnici AB a sestavme na ní trojúhelník rovnostranný DAB (I. 1.)"
            },
            {
                "part": "construction",
                "step": 3,
                "geom_refs": ["seg:DA", "seg:DB", "seg:AE", "seg:BF"],
                "grc": "καὶ ἐκβεβλήσθωσαν ἐπʼ εὐθείας ταῖς ΔΑ, ΔΒ εὐθεῖαι αἱ ΑΕ, ΒΖ,",
                "en": "Let the straight lines AE, BF be produced in a straight line with DA, DB; [Post. 2]",
                "cs": "a prodlužme rovně přímky DA, DB v přímky AE, BF"
            },
            {
                "part": "construction",
                "step": 4,
                "geom_refs": ["pt:B", "seg:BC", "circle:B,C|CGH", "pt:D", "seg:DG", "circle:D,G|GKL"],
                "grc": "καὶ κέντρῳ μὲν τῷ Β διαστήματι δὲ τῷ ΒΓ κύκλος γεγράφθω ὁ ΓΗΘ, καὶ πάλιν κέντρῳ τῷ Δ καὶ διαστήματι τῷ ΔΗ κύκλος γεγράφθω ὁ ΗΚΛ.",
                "en": "with centre B and distance BC let the circle CGH be described; [Post. 3] and again, with centre D and distance DG let the circle GKL be described. [Post. 3]",
                "cs": "a ze středu B poloměrem BC narýsujme kruh CGH a též ze středu D poloměrem DG narýsujme kruh GKL."
            },
            {
                "part": "proof",
                "step": 5,
                "geom_refs": ["seg:BC", "seg:BG", "seg:DL", "seg:DG", "seg:DA", "seg:DB", "seg:AL"],
                "grc": "ἐπεὶ οὖν τὸ Β σημεῖον κέντρον ἐστὶ τοῦ ΓΗΘ κύκλου, ἴση ἐστὶν ἡ ΒΓ τῇ ΒΗ. πάλιν, ἐπεὶ τὸ Δ σημεῖον κέντρον ἐστὶ τοῦ ΚΛΗ κύκλου, ἴση ἐστὶν ἡ ΔΛ τῇ ΔΗ, ὧν ἡ ΔΑ τῇ ΔΒ ἴση ἐστίν. λοιπὴ ἄρα ἡ ΑΛ λοιπῇ τῇ ΒΗ ἐστὶν ἴση. ἐδείχθη δὲ καὶ ἡ ΒΓ τῇ ΒΗ ἴση· ἑκατέρα ἄρα τῶν ΑΛ, ΒΓ τῇ ΒΗ ἐστὶν ἴση. τὰ δὲ τῷ αὐτῷ ἴσα καὶ ἀλλήλοις ἐστὶν ἴσα· καὶ ἡ ΑΛ ἄρα τῇ ΒΓ ἐστὶν ἴση.",
                "en": "Then, since the point B is the centre of the circle CGH, BC is equal to BG. Again, since the point D is the centre of the circle GKL, DL is equal to DG. And in these DA is equal to DB; therefore the remainder AL is equal to the remainder BG. [C.N. 3] But BC was also proved equal to BG; therefore each of the straight lines AL, BC is equal to BG. And things which are equal to the same thing are also equal to one another; [C.N. 1] therefore AL is also equal to BC.",
                "cs": "Ježto tedy bod B je středem kruhu CGH, BC = BG. Ježto dále bod D je středem kruhu GKL, DL = DG, z čehož DA = DB. Zbytek tedy AL = BG. Bylo pak dokázáno, že též BC = BG. Veličiny však témuž rovné i navzájem rovny jsou; tedy AL = BC."
            },
            {
                "part": "conclusion",
                "step": 6,
                "geom_refs": ["pt:A", "seg:AL", "seg:BC"],
                "grc": "πρὸς ἄρα τῷ δοθέντι σημείῳ τῷ Α τῇ δοθείσῃ εὐθείᾳ τῇ ΒΓ ἴση εὐθεῖα κεῖται ἡ ΑΛ· ὅπερ ἔδει ποιῆσαι.",
                "en": "Therefore at the given point A the straight line AL is placed equal to the given straight line BC. (Being) what it was required to do.",
                "cs": "Tedy z daného bodu A vedena jest přímka AL rovná dané přímce BC, což bylo vykonati."
            }
        ],
        "discrepancies": [
            "POSUN PÍSMEN ŘEČTINA → LATINKA: Ζ→F, Η→G, Θ→H (K a L zůstávají). V řečtině je kružnice ΗΚΛ / ΚΛΗ, v EN i CS sjednoceno na GKL.",
            "Servít zkracuje krok „ἑκατέρα ἄρα τῶν ΑΛ, ΒΓ τῇ ΒΗ ἐστὶν ἴση“ (therefore each of AL, BC is equal to BG) a přechází přímo k Zásadě 1.",
            "Heath doplňuje v závorce upřesnění „(as an extremity)“, které v řečtině ani u Servíta není."
        ]
    },
    {
        "id": "I.3",
        "number": 3,
        "roman": "III",
        "kind": "construction",
        "title_en": "Cut off from the greater of two unequal straight lines a straight line equal to the less",
        "title_cs": "Odejmutí menší úsečky od větší",
        "letter_map": {"Α": "A", "Β": "B", "Γ": "C", "Δ": "D", "Ε": "E", "Ζ": "F"},
        "entities": {
            "points": ["A", "B", "D", "E", "F"],
            "segments": ["AB", "C", "AD", "AE"],
            "circles": ["circle:A,D|DEF"],
            "angles": [],
            "polygons": []
        },
        "segments": [
            {
                "part": "enunciation",
                "step": 0,
                "geom_refs": ["seg:AB", "seg:C", "seg:AE"],
                "grc": "δύο δοθεισῶν εὐθειῶν ἀνίσων ἀπὸ τῆς μείζονος τῇ ἐλάσσονι ἴσην εὐθεῖαν ἀφελεῖν.",
                "en": "Given two unequal straight lines, to cut off from the greater a straight line equal to the less.",
                "cs": "Dány-li dvě přímky nestejné, odejmi od větší přímku rovnou přímce menší."
            },
            {
                "part": "setting_out",
                "step": 1,
                "geom_refs": ["seg:AB", "seg:C"],
                "grc": "ἔστωσαν αἱ δοθεῖσαι δύο εὐθεῖαι ἄνισοι αἱ ΑΒ, Γ, ὧν μείζων ἔστω ἡ ΑΒ· δεῖ δὴ ἀπὸ τῆς μείζονος τῆς ΑΒ τῇ ἐλάσσονι τῇ Γ ἴσην εὐθεῖαν ἀφελεῖν.",
                "en": "Let AB, C be the two given unequal straight lines, and let AB be the greater of them. Thus it is required to cut off from AB the greater a straight line equal to C the less.",
                "cs": "Buďtež dvěma danými přímkami nestejnými AB, C, z nichž větší buď AB; má se tedy od větší AB odníti přímka rovná přímce menší C."
            },
            {
                "part": "construction",
                "step": 2,
                "geom_refs": ["pt:A", "seg:AD", "seg:C", "circle:A,D|DEF", "pt:E"],
                "grc": "κείσθω πρὸς τῷ Α σημείῳ τῇ Γ εὐθείᾳ ἴση ἡ ΑΔ· καὶ κέντρῳ μὲν τῷ Α διαστήματι δὲ τῷ ΑΔ κύκλος γεγράφθω ὁ ΔΕΖ.",
                "en": "At the point A let AD be placed equal to the straight line C; [I. 2] and with centre A and distance AD let the circle DEF be described. [Post. 3]",
                "cs": "Při bodě A ležiž AD stejná s přímkou C; ze středu A poloměrem AD narýsujme kruh DEF."
            },
            {
                "part": "proof",
                "step": 3,
                "geom_refs": ["pt:A", "circle:A,D|DEF", "seg:AE", "seg:AD", "seg:C"],
                "grc": "καὶ ἐπεὶ τὸ Α σημεῖον κέντρον ἐστὶ τοῦ ΔΕΖ κύκλου, ἴση ἐστὶν ἡ ΑΕ τῇ ΑΔ· ἀλλὰ καὶ ἡ Γ τῇ ΑΔ ἐστιν ἴση. ἑκατέρα ἄρα τῶν ΑΕ, Γ τῇ ΑΔ ἐστιν ἴση· ὥστε καὶ ἡ ΑΕ τῇ Γ ἐστιν ἴση.",
                "en": "Now, since the point A is the centre of the circle DEF, AE is equal to AD. [Def. 15] But C is also equal to AD. Therefore each of the straight lines AE, C is equal to AD; so that AE is also equal to C. [C.N. 1]",
                "cs": "A ježto bod A je středem kruhu DEF, AE = AD. Tedy každá z přímek AE a C rovná se AD, a tak i AE = C."
            },
            {
                "part": "conclusion",
                "step": 4,
                "geom_refs": ["seg:AB", "seg:C", "seg:AE"],
                "grc": "δύο ἄρα δοθεισῶν εὐθειῶν ἀνίσων τῶν ΑΒ, Γ ἀπὸ τῆς μείζονος τῆς ΑΒ τῇ ἐλάσσονι τῇ Γ ἴση ἀφῄρηται ἡ ΑΕ· ὅπερ ἔδει ποιῆσαι.",
                "en": "Therefore, given the two straight lines AB, C, from AB the greater AE has been cut off equal to C the less. (Being) what it was required to do.",
                "cs": "Ze dvou tedy daných přímek nestejných AB a C jest od větší odňata AE, rovná přímce menší C; což právě bylo vykonati."
            }
        ],
        "discrepancies": [
            "Úsečka označená JEDINÝM písmenem (Γ / C) vedle úsečky označené dvěma písmeny (ΑΒ / AB) – datový model geometrie s tím musí počítat!",
            "V Perseus XML je drobný překlep v EN („the-two“ s pomlčkou) a opět „QED.“ místo „Q.E.F.“.",
            "Servít v důkazu vynechává mezivětu „ἀλλὰ καὶ ἡ Γ τῇ ΑΔ ἐστιν ἴση“ (But C is also equal to AD) a spojuje ji přímo do „Tedy každá z přímek AE a C rovná se AD“.",
            "Tesseract i lokální Gemma zde chybovaly v písmenech (OCR: II. místo III., AK/AZ místo AE; Gemma: halucinace AC místo C)."
        ]
    },
    {
        "id": "I.4",
        "number": 4,
        "roman": "IV",
        "kind": "theorem",
        "title_en": "Side-Angle-Side (SAS) triangle congruence",
        "title_cs": "Věta o shodnosti trojúhelníků (sus)",
        "letter_map": {"Α": "A", "Β": "B", "Γ": "C", "Δ": "D", "Ε": "E", "Ζ": "F"},
        "entities": {
            "points": ["A", "B", "C", "D", "E", "F"],
            "segments": ["AB", "AC", "BC", "DE", "DF", "EF"],
            "circles": [],
            "angles": ["angle:BAC", "angle:EDF", "angle:ABC", "angle:DEF", "angle:ACB", "angle:DFE"],
            "polygons": ["tri:ABC", "tri:DEF"]
        },
        "segments": [
            {
                "part": "enunciation",
                "step": 0,
                "geom_refs": ["tri:ABC", "tri:DEF", "angle:BAC", "angle:EDF"],
                "grc": "ἐὰν δύο τρίγωνα τὰς δύο πλευρὰς ταῖς δυσὶ πλευραῖς ἴσας ἔχῃ ἑκατέραν ἑκατέρᾳ καὶ τὴν γωνίαν τῇ γωνίᾳ ἴσην ἔχῃ τὴν ὑπὸ τῶν ἴσων εὐθειῶν περιεχομένην, καὶ τὴν βάσιν τῇ βάσει ἴσην ἕξει, καὶ τὸ τρίγωνον τῷ τριγώνῳ ἴσον ἔσται, καὶ αἱ λοιπαὶ γωνίαι ταῖς λοιπαῖς γωνίαις ἴσαι ἔσονται ἑκατέρα ἑκατέρᾳ, ὑφʼ ἃς αἱ ἴσαι πλευραὶ ὑποτείνουσιν.",
                "en": "If two triangles have the two sides equal to two sides respectively, and have the angles contained by the equal straight lines equal, they will also have the base equal to the base, the triangle will be equal to the triangle, and the remaining angles will be equal to the remaining angles respectively, namely those which the equal sides subtend.",
                "cs": "Když mají dva trojúhelníky dvě strany (střídavě) s dvěma stranami stejné a úhly stejnými stranami sevřené mají stejné, budou i základnu základně míti rovnou a trojúhelník s trojúhelníkem bude stejný i ostatní úhly s ostatními úhly, proti nimž leží stejné strany, (střídavě) budou stejné."
            },
            {
                "part": "setting_out",
                "step": 1,
                "geom_refs": ["tri:ABC", "tri:DEF", "seg:AB", "seg:DE", "seg:AC", "seg:DF", "angle:BAC", "angle:EDF"],
                "grc": "ἔστω δύο τρίγωνα τὰ ΑΒΓ, ΔΕΖ τὰς δύο πλευρὰς τὰς ΑΒ, ΑΓ ταῖς δυσὶ πλευραῖς ταῖς ΔΕ, ΔΖ ἴσας ἔχοντα ἑκατέραν ἑκατέρᾳ τὴν μὲν ΑΒ τῇ ΔΕ τὴν δὲ ΑΓ τῇ ΔΖ καὶ γωνίαν τὴν ὑπὸ ΒΑΓ γωνίᾳ τῇ ὑπὸ ΕΔΖ ἴσην.",
                "en": "Let ABC, DEF be two triangles having the two sides AB, AC equal to the two sides DE, DF respectively, namely AB to DE and AC to DF, and the angle BAC equal to the angle EDF.",
                "cs": "Buďte dva trojúhelníky ABC, DEF mající dvě strany AB, AC se dvěma stranami DE, DF jednotlivě stejné, a to AB s DE, AC pak s DF a ∠BAC s ∠EDF stejný;"
            },
            {
                "part": "specification",
                "step": 1,
                "geom_refs": ["seg:BC", "seg:EF", "tri:ABC", "tri:DEF", "angle:ABC", "angle:DEF", "angle:ACB", "angle:DFE"],
                "grc": "λέγω, ὅτι καὶ βάσις ἡ ΒΓ βάσει τῇ ΕΖ ἴση ἐστίν, καὶ τὸ ΑΒΓ τρίγωνον τῷ ΔΕΖ τριγώνῳ ἴσον ἔσται, καὶ αἱ λοιπαὶ γωνίαι ταῖς λοιπαῖς γωνίαις ἴσαι ἔσονται ἑκατέρα ἑκατέρᾳ, ὑφʼ ἃς αἱ ἴσαι πλευραὶ ὑποτείνουσιν, ἡ μὲν ὑπὸ ΑΒΓ τῇ ὑπὸ ΔΕΖ, ἡ δὲ ὑπὸ ΑΓΒ τῇ ὑπὸ ΔΖΕ.",
                "en": "I say that the base BC is also equal to the base EF, the triangle ABC will be equal to the triangle DEF, and the remaining angles will be equal to the remaining angles respectively, namely those which the equal sides subtend, that is, the angle ABC to the angle DEF, and the angle ACB to the angle DFE.",
                "cs": "pravím, že i základna BC rovná se základně EF, i trojúhelník ABC s trojúhelníkem DEF bude stejný i ostatní úhly budou střídavě stejné s ostatními úhly, proti nimž leží stejné strany, úhel pak ABC s DEF a úhel ACB s DFE."
            },
            {
                "part": "proof",
                "step": 2,
                "geom_refs": ["tri:ABC", "tri:DEF", "pt:A", "pt:D", "seg:AB", "seg:DE", "pt:B", "pt:E"],
                "grc": "Ἐφαρμοζομένου γὰρ τοῦ ΑΒΓ τριγώνου ἐπὶ τὸ ΔΕΖ τρίγωνον καὶ τιθεμένου τοῦ μὲν Α σημείου ἐπὶ τὸ Δ σημεῖον τῆς δὲ ΑΒ εὐθείας ἐπὶ τὴν ΔΕ, ἐφαρμόσει καὶ τὸ Β σημεῖον ἐπὶ τὸ Ε διὰ τὸ ἴσην εἶναι τὴν ΑΒ τῇ ΔΕ·",
                "en": "For, if the triangle ABC be applied to the triangle DEF, and if the point A be placed on the point D and the straight line AB on DE, then the point B will also coincide with E, because AB is equal to DE.",
                "cs": "Neboť přikládáme-li △ABC na △DEF a klademe-li bod A na bod D a přímku AB na DE, také bod B bude krýti E, ježto AB = DE:"
            },
            {
                "part": "proof",
                "step": 3,
                "geom_refs": ["seg:AC", "seg:DF", "angle:BAC", "angle:EDF", "pt:C", "pt:F"],
                "grc": "ἐφαρμοσάσης δὴ τῆς ΑΒ ἐπὶ τὴν ΔΕ ἐφαρμόσει καὶ ἡ ΑΓ εὐθεῖα ἐπὶ τὴν ΔΖ διὰ τὸ ἴσην εἶναι τὴν ὑπὸ ΒΑΓ γωνίαν τῇ ὑπὸ ΕΔΖ· ὥστε καὶ τὸ Γ σημεῖον ἐπὶ τὸ Ζ σημεῖον ἐφαρμόσει διὰ τὸ ἴσην πάλιν εἶναι τὴν ΑΓ τῇ ΔΖ.",
                "en": "Again, AB coinciding with DE, the straight line AC will also coincide with DF, because the angle BAC is equal to the angle EDF; hence the point C will also coincide with the point F, because AC is again equal to DF.",
                "cs": "a když AB bude krýti DE, též přímka AC bude krýti DF, ježto ∠BAC = ∠EDF; a tak i bod C bude krýti bod F, protože opět AC = DF."
            },
            {
                "part": "proof",
                "step": 4,
                "geom_refs": ["pt:B", "pt:E", "pt:C", "pt:F", "seg:BC", "seg:EF"],
                "grc": "ἀλλὰ μὴν καὶ τὸ Β ἐπὶ τὸ Ε ἐφηρμόκει· ὥστε βάσις ἡ ΒΓ ἐπὶ βάσιν τὴν ΕΖ ἐφαρμόσει. εἰ γὰρ τοῦ μὲν Β ἐπὶ τὸ Ε ἐφαρμόσαντος τοῦ δὲ Γ ἐπὶ τὸ Ζ ἡ ΒΓ βάσις ἐπὶ τὴν ΕΖ οὐκ ἐφαρμόσει, δύο εὐθεῖαι χωρίον περιέξουσιν· ὅπερ ἐστὶν ἀδύνατον. ἐφαρμόσει ἄρα ἡ ΒΓ βάσις ἐπὶ τὴν ΕΖ καὶ ἴση αὐτῇ ἔσται·",
                "en": "But B also coincided with E; hence the base BC will coincide with the base EF. [For if, when B coincides with E and C with F, the base BC does not coincide with the base EF, two straight lines will enclose a space: which is impossible. Therefore the base BC will coincide with EF] and will be equal to it. [C.N. 4]",
                "cs": "Avšak zajisté B krylo E; a tak základna BC krýti bude EF. Neboť bude-li se krýti B s E a C s F, nikoli však základna BC s EF, dvě přímky budou místo omezovati, což právě nemožno. Bude se tedy základna BC krýti s EF a bude jí rovna;"
            },
            {
                "part": "proof",
                "step": 5,
                "geom_refs": ["tri:ABC", "tri:DEF", "angle:ABC", "angle:DEF", "angle:ACB", "angle:DFE"],
                "grc": "ὥστε καὶ ὅλον τὸ ΑΒΓ τρίγωνον ἐπὶ ὅλον τὸ ΔΕΖ τρίγωνον ἐφαρμόσει καὶ ἴσον αὐτῷ ἔσται, καὶ αἱ λοιπαὶ γωνίαι ἐπὶ τὰς λοιπὰς γωνίας ἐφαρμόσουσι καὶ ἴσαι αὐταῖς ἔσονται, ἡ μὲν ὑπὸ ΑΒΓ τῇ ὑπὸ ΔΕΖ ἡ δὲ ὑπὸ ΑΓΒ τῇ ὑπὸ ΔΖΕ.",
                "en": "Thus the whole triangle ABC will coincide with the whole triangle DEF, and will be equal to it. And the remaining angles will also coincide with the remaining angles and will be equal to them, the angle ABC to the angle DEF, and the angle ACB to the angle DFE.",
                "cs": "a tak i celý trojúhelník ABC bude se krýti s celým △DEF a bude mu roven, i ostatní úhly budou se krýti s úhly ostatními a budou jim rovny, ∠ABC = ∠DEF, ∠ACB = ∠DFE."
            },
            {
                "part": "conclusion",
                "step": 6,
                "geom_refs": ["tri:ABC", "tri:DEF"],
                "grc": "ἐὰν ἄρα δύο τρίγωνα τὰς δύο πλευρὰς ταῖς δύο πλευραῖς ἴσας ἔχῃ ἑκατέραν ἑκατέρᾳ καὶ τὴν γωνίαν τῇ γωνίᾳ ἴσην ἔχῃ τὴν ὑπὸ τῶν ἴσων εὐθειῶν περιεχομένην, καὶ τὴν βάσιν τῇ βάσει ἴσην ἕξει, καὶ τὸ τρίγωνον τῷ τριγώνῳ ἴσον ἔσται, καὶ αἱ λοιπαὶ γωνίαι ταῖς λοιπαῖς γωνίαις ἴσαι ἔσονται ἑκατέρα ἑκατέρᾳ, ὑφʼ ἃς αἱ ἴσαι πλευραὶ ὑποτείνουσιν· ὅπερ ἔδει δεῖξαι.",
                "en": "Therefore etc. Q.E.D. (Being) what it was required to prove.",
                "cs": "Když tedy mají dva trojúhelníky — —. [Pozn. Servíta: Eukl. opakuje do slova jako v záhlaví.]"
            }
        ],
        "discrepancies": [
            "INTERPOLACE V DŮKAZU: Heath dává větu o „dvou přímkách uzavírajících prostor“ do hranatých závorek [...] jako pravděpodobnou pozdní interpolaci (Heiberg i Servít ji mají bez závorek; Servít odkazuje na „Zásadu 9“, kterou Heath nepovažuje za pravou).",
            "ZKRÁCENÝ ZÁVĚR (Symperasma): Řečtina opakuje celou větu doslova; Heath zkracuje na „Therefore etc.“, Servít na „Když tedy mají dva trojúhelníky — —.“.",
            "Písmeno Ζ → F (ΔΕΖ → DEF).",
            "Terminologie: „střídavě stejné“ u Servíta = „respectively“ (nikoli střídavé úhly!)."
        ]
    },
    {
        "id": "I.5",
        "number": 5,
        "roman": "V",
        "kind": "theorem",
        "title_en": "Pons Asinorum: base angles of an isosceles triangle are equal",
        "title_cs": "Oslí můstek: úhly při základně rovnoramenného trojúhelníku",
        "letter_map": {"Α": "A", "Β": "B", "Γ": "C", "Δ": "D", "Ε": "E", "Ζ": "F", "Η": "G"},
        "entities": {
            "points": ["A", "B", "C", "D", "E", "F", "G"],
            "segments": ["AB", "AC", "BC", "BD", "CE", "AF", "AG", "BF", "CG", "FC", "GB"],
            "circles": [],
            "angles": [
                "angle:ABC", "angle:ACB",
                "angle:CBD", "angle:BCE",
                "angle:FAG",
                "angle:ACF", "angle:ABG",
                "angle:AFC", "angle:AGB",
                "angle:BFC", "angle:CGB",
                "angle:FBC", "angle:GCB",
                "angle:BCF", "angle:CBG"
            ],
            "polygons": ["tri:ABC", "tri:AFC", "tri:AGB", "tri:BFC", "tri:CGB"]
        },
        "segments": [
            {
                "part": "enunciation",
                "step": 0,
                "geom_refs": ["tri:ABC", "angle:ABC", "angle:ACB", "angle:CBD", "angle:BCE"],
                "grc": "τῶν ἰσοσκελῶν τριγώνων αἱ πρὸς τῇ βάσει γωνίαι ἴσαι ἀλλήλαις εἰσίν, καὶ προσεκβληθεισῶν τῶν ἴσων εὐθειῶν αἱ ὑπὸ τὴν βάσιν γωνίαι ἴσαι ἀλλήλαις ἔσονται.",
                "en": "In isosceles triangles the angles at the base are equal to one another, and, if the equal straight lines be produced further, the angles under the base will be equal to one another.",
                "cs": "V trojúhelnících rovnoramenných úhly při základně jsou si rovny, a prodlouží-li se stejné přímky (ramena), úhly pod základnou budou si rovny."
            },
            {
                "part": "setting_out",
                "step": 1,
                "geom_refs": ["tri:ABC", "seg:AB", "seg:AC", "seg:BD", "seg:CE", "angle:ABC", "angle:ACB", "angle:CBD", "angle:BCE"],
                "grc": "ἔστω τρίγωνον ἰσοσκελὲς τὸ ΑΒΓ ἴσην ἔχον τὴν ΑΒ πλευρὰν τῇ ΑΓ πλευρᾷ, καὶ προσεκβεβλήσθωσαν ἐπʼ εὐθείας ταῖς ΑΒ, ΑΓ εὐθεῖαι αἱ ΒΔ, ΓΕ· λέγω, ὅτι ἡ μὲν ὑπὸ ΑΒΓ γωνία τῇ ὑπὸ ΑΓΒ ἴση ἐστίν, ἡ δὲ ὑπὸ ΓΒΔ τῇ ὑπὸ ΒΓΕ.",
                "en": "Let ABC be an isosceles triangle having the side AB equal to the side AC; and let the straight lines BD, CE be produced further in a straight line with AB, AC. [Post. 2] I say that the angle ABC is equal to the angle ACB, and the angle CBD to the angle BCE.",
                "cs": "Trojúhelníkem rovnoramenným buď ABC, rameno AB buď = AC, a prodlouženy buďte přímky AB, AC o přímky BD, CE; pravím, že ∠ABC = ∠ACB a ∠CBD = ∠BCE."
            },
            {
                "part": "construction",
                "step": 2,
                "geom_refs": ["pt:F", "pt:G", "seg:AF", "seg:AG", "seg:FC", "seg:GB"],
                "grc": "εἰλήφθω γὰρ ἐπὶ τῆς ΒΔ τυχὸν σημεῖον τὸ Ζ, καὶ ἀφῃρήσθω ἀπὸ τῆς μείζονος τῆς ΑΕ τῇ ἐλάσσονι τῇ ΑΖ ἴση ἡ ΑΗ, καὶ ἐπεζεύχθωσαν αἱ ΖΓ, ΗΒ εὐθεῖαι.",
                "en": "Let a point F be taken at random on BD; from AE the greater let AG be cut off equal to AF the less; [I. 3] and let the straight lines FC, GB be joined. [Post. 1]",
                "cs": "Nuže vezměme na BD kterýkoli bod F a od delšího AE odřízněme AG rovné menšímu AF a veďme přímky FC, GB."
            },
            {
                "part": "proof",
                "step": 3,
                "geom_refs": ["tri:AFC", "tri:AGB", "angle:FAG", "seg:FC", "seg:GB", "angle:ACF", "angle:ABG", "angle:AFC", "angle:AGB"],
                "grc": "ἐπεὶ οὖν ἴση ἐστὶν ἡ μὲν ΑΖ τῇ ΑΗ ἡ δὲ ΑΒ τῇ ΑΓ, δύο δὴ αἱ ΖΑ, ΑΓ δυσὶ ταῖς ΗΑ, ΑΒ ἴσαι εἰσὶν ἑκατέρα ἑκατέρᾳ· καὶ γωνίαν κοινὴν περιέχουσι τὴν ὑπὸ ΖΑΗ· βάσις ἄρα ἡ ΖΓ βάσει τῇ ΗΒ ἴση ἐστίν, καὶ τὸ ΑΖΓ τρίγωνον τῷ ΑΗΒ τριγώνῳ ἴσον ἔσται, καὶ αἱ λοιπαὶ γωνίαι ταῖς λοιπαῖς γωνίαις ἴσαι ἔσονται ἑκατέρα ἑκατέρᾳ, ὑφʼ ἃς αἱ ἴσαι πλευραὶ ὑποτείνουσιν, ἡ μὲν ὑπὸ ΑΓΖ τῇ ὑπὸ ΑΒΗ, ἡ δὲ ὑπὸ ΑΖΓ τῇ ὑπὸ ΑΗΒ.",
                "en": "Then, since AF is equal to AG and AB to AC, the two sides FA, AC are equal to the two sides GA, AB, respectively; and they contain a common angle, the angle FAG. Therefore the base FC is equal to the base GB, and the triangle AFC is equal to the triangle AGB, and the remaining angles will be equal to the remaining angles respectively, namely those which the equal sides subtend, that is, the angle ACF to the angle ABG, and the angle AFC to the angle AGB. [I. 4]",
                "cs": "Ježto tedy AF = AG, jakož i AB = AC, obě ovšem strany FA, AC střídavě stejné jsou s oběma GA, AB; také společný úhel svírají, totiž ∠FAG; základna tedy FC = BG a bude △AFC = △AGB i ostatní úhly ostatním úhlům, proti nimž leží stejné strany, střídavě budou rovny, ∠ACF = ∠ABG, ∠AFC = ∠AGB."
            },
            {
                "part": "proof",
                "step": 4,
                "geom_refs": ["seg:BF", "seg:CG", "tri:BFC", "tri:CGB", "angle:BFC", "angle:CGB", "angle:FBC", "angle:GCB", "angle:BCF", "angle:CBG"],
                "grc": "καὶ ἐπεὶ ὅλη ἡ ΑΖ ὅλῃ τῇ ΑΗ ἐστιν ἴση, ὧν ἡ ΑΒ τῇ ΑΓ ἐστιν ἴση, λοιπὴ ἄρα ἡ ΒΖ λοιπῇ τῇ ΓΗ ἐστιν ἴση. ἐδείχθη δὲ καὶ ἡ ΖΓ τῇ ΗΒ ἴση· δύο δὴ αἱ ΒΖ, ΖΓ δυσὶ ταῖς ΓΗ, ΗΒ ἴσαι εἰσὶν ἑκατέρα ἑκατέρᾳ· καὶ γωνία ἡ ὑπὸ ΒΖΓ γωνίᾳ τῇ ὑπὸ ΓΗΒ ἴση, καὶ βάσις αὐτῶν κοινὴ ἡ ΒΓ· καὶ τὸ ΒΖΓ ἄρα τρίγωνον τῷ ΓΗΒ τριγώνῳ ἴσον ἔσται, καὶ αἱ λοιπαὶ γωνίαι ταῖς λοιπαῖς γωνίαις ἴσαι ἔσονται ἑκατέρα ἑκατέρᾳ, ὑφʼ ἃς αἱ ἴσαι πλευραὶ ὑποτείνουσιν· ἴση ἄρα ἐστὶν ἡ μὲν ὑπὸ ΖΒΓ τῇ ὑπὸ ΗΓΒ ἡ δὲ ὑπὸ ΒΓΖ τῇ ὑπὸ ΓΒΗ.",
                "en": "And, since the whole AF is equal to the whole AG, and in these AB is equal to AC, the remainder BF is equal to the remainder CG. But FC was also proved equal to GB; therefore the two sides BF, FC are equal to the two sides CG, GB respectively; and the angle BFC is equal to the angle CGB, while the base BC is common to them; therefore the triangle BFC is also equal to the triangle CGB, and the remaining angles will be equal to the remaining angles respectively, namely those which the equal sides subtend; therefore the angle FBC is equal to the angle GCB, and the angle BCF to the angle CBG.",
                "cs": "A ježto celé AF rovno celému AG, z čehož AB = AC, zbytek tedy BF = CG. Dokázáno však, že též FC = GB, patrně obě, BF i FC, oběma, CG i GB, střídavě se rovnají; rovněž ∠BFC = ∠CGB, a základna jejich BC je společná; také tedy bude △BFC = △CGB, i ostatní úhly úhlům ostatním, proti nimž leží stejné strany, střídavě budou rovny; tedy ∠FBC = ∠GCB a ∠BCF = ∠CBG."
            },
            {
                "part": "proof",
                "step": 5,
                "geom_refs": ["angle:ABG", "angle:ACF", "angle:CBG", "angle:BCF", "angle:ABC", "angle:ACB", "angle:FBC", "angle:GCB"],
                "grc": "ἐπεὶ οὖν ὅλη ἡ ὑπὸ ΑΒΗ γωνία ὅλῃ τῇ ὑπὸ ΑΓΖ γωνίᾳ ἐδείχθη ἴση, ὧν ἡ ὑπὸ ΓΒΗ τῇ ὑπὸ ΒΓΖ ἴση, λοιπὴ ἄρα ἡ ὑπὸ ΑΒΓ λοιπῇ τῇ ὑπὸ ΑΓΒ ἐστιν ἴση· καί εἰσι πρὸς τῇ βάσει τοῦ ΑΒΓ τριγώνου. ἐδείχθη δὲ καὶ ἡ ὑπὸ ΖΒΓ τῇ ὑπὸ ΗΓΒ ἴση· καί εἰσιν ὑπὸ τὴν βάσιν.",
                "en": "Accordingly, since the whole angle ABG was proved equal to the angle ACF, and in these the angle CBG is equal to the angle BCF, the remaining angle ABC is equal to the remaining angle ACB; and they are at the base of the triangle ABC. But the angle FBC was also proved equal to the angle GCB; and they are under the base.",
                "cs": "Ježto tedy celý ∠ABG úhlu ACF ukázal se rovným, z nichž ∠CBG = ∠BCF, zbývající tedy ∠ABC rovná se zbývajícímu ∠ACB, a jsou při základně trojúhelníku ABC. Dokázáno pak bylo, že i ∠FBC = ∠GCB, a jsou pod základnou."
            },
            {
                "part": "conclusion",
                "step": 6,
                "geom_refs": ["tri:ABC", "angle:ABC", "angle:ACB", "angle:FBC", "angle:GCB"],
                "grc": "τῶν ἄρα ἰσοσκελῶν τριγώνων αἱ πρὸς τῇ βάσει γωνίαι ἴσαι ἀλλήλαις εἰσίν, καὶ προσεκβληθεισῶν τῶν ἴσων εὐθειῶν αἱ ὑπὸ τὴν βάσιν γωνίαι ἴσαι ἀλλήλαις ἔσονται· ὅπερ ἔδει δεῖξαι.",
                "en": "Therefore etc. Q.E.D.",
                "cs": "Tedy v trojúhelnících rovnoramenných — —."
            }
        ],
        "discrepancies": [
            "KLÍČOVÉ PRO ÚHLY JAKO OBJEKTY: Úhly pod základnou jsou v zadání pojmenovány CBD a BCE (ΓΒΔ, ΒΓΕ), ale v důkazu FBC a GCB (ΖΒΓ, ΗΓΒ) – jde o TÝŽ geometrický úhel, protože F leží na polopřímce BD a G na CE! Vizualizace musí rozpoznat aliasy úhlů (angle:CBD ≡ angle:FBC).",
            "Složený úhel a odečítání úhlů: celý ∠ABG se rozkládá na ∠ABC + ∠CBG – ideální důvod, proč musí být úhel plnohodnotným interaktivním objektem.",
            "Posun písmen: Ζ→F, Η→G. Vyskytuje se také dvojí pořadí téže úsečky (FC vs GB / BG).",
            "Lokální Gemma v I.5 omylem přepsala „AE“ na „BE“ a „∠FBC“ na „△FBC“."
        ]
    },
    {
        "id": "I.6",
        "number": 6,
        "roman": "VI",
        "kind": "theorem",
        "title_en": "Converse of I.5: equal angles imply equal opposite sides",
        "title_cs": "Obrácená věta k rovnoramennému trojúhelníku (důkaz sporem)",
        "letter_map": {"Α": "A", "Β": "B", "Γ": "C", "Δ": "D"},
        "entities": {
            "points": ["A", "B", "C", "D"],
            "segments": ["AB", "AC", "BC", "DB", "DC"],
            "circles": [],
            "angles": ["angle:ABC", "angle:ACB", "angle:DBC"],
            "polygons": ["tri:ABC", "tri:DBC"]
        },
        "segments": [
            {
                "part": "enunciation",
                "step": 0,
                "geom_refs": ["tri:ABC", "angle:ABC", "angle:ACB", "seg:AB", "seg:AC"],
                "grc": "ἐὰν τριγώνου αἱ δύο γωνίαι ἴσαι ἀλλήλαις ὦσιν, καὶ αἱ ὑπὸ τὰς ἴσας γωνίαις ὑποτείνουσαι πλευραὶ ἴσαι ἀλλήλαις ἔσονται.",
                "en": "If in a triangle two angles be equal to one another, the sides which subtend the equal angles will also be equal to one another.",
                "cs": "Když jsou si v trojúhelníku dva úhly rovny, též strany proti stejným úhlům ležící budou si rovny."
            },
            {
                "part": "setting_out",
                "step": 1,
                "geom_refs": ["tri:ABC", "angle:ABC", "angle:ACB", "seg:AB", "seg:AC"],
                "grc": "ἔστω τρίγωνον τὸ ΑΒΓ ἴσην ἔχον τὴν ὑπὸ ΑΒΓ γωνίαν τῇ ὑπὸ ΑΓΒ γωνίᾳ· λέγω, ὅτι καὶ πλευρὰ ἡ ΑΒ πλευρᾷ τῇ ΑΓ ἐστιν ἴση.",
                "en": "Let ABC be a triangle having the angle ABC equal to the angle ACB; I say that the side AB is also equal to the side AC.",
                "cs": "Trojúhelníkem, majícím ∠ABC = ∠ACB, budiž ABC; pravím, že i strana AB = AC."
            },
            {
                "part": "construction",
                "step": 2,
                "geom_refs": ["seg:AB", "seg:AC", "pt:D", "seg:DB", "seg:DC"],
                "grc": "εἰ γὰρ ἄνισός ἐστιν ἡ ΑΒ τῇ ΑΓ, ἡ ἑτέρα αὐτῶν μείζων ἐστίν. ἔστω μείζων ἡ ΑΒ, καὶ ἀφῃρήσθω ἀπὸ τῆς μείζονος τῆς ΑΒ τῇ ἐλάττονι τῇ ΑΓ ἴση ἡ ΔΒ, καὶ ἐπεζεύχθω ἡ ΔΓ.",
                "en": "For, if AB is unequal to AC, one of them is greater. Let AB be greater; and from AB the greater let DB be cut off equal to AC the less; let DC be joined.",
                "cs": "Neboť jestli AB ≠ AC, jedna z nich jest větší. Buď větší AB, a budiž od větší AB odříznuta DB, rovná straně menší AC, a vedena buď DC."
            },
            {
                "part": "proof",
                "step": 3,
                "geom_refs": ["seg:DB", "seg:AC", "seg:BC", "angle:DBC", "angle:ACB", "tri:DBC", "tri:ABC"],
                "grc": "ἐπεὶ οὖν ἴση ἐστὶν ἡ ΔΒ τῇ ΑΓ κοινὴ δὲ ἡ ΒΓ, δύο δὴ αἱ ΔΒ, ΒΓ δύο ταῖς ΑΓ, ΓΒ ἴσαι εἰσὶν ἑκατέρα ἑκατέρᾳ, καὶ γωνία ἡ ὑπὸ ΔΒΓ γωνίᾳ τῇ ὑπὸ ΑΓΒ ἐστιν ἴση· βάσις ἄρα ἡ ΔΓ βάσει τῇ ΑΒ ἴση ἐστίν, καὶ τὸ ΔΒΓ τρίγωνον τῷ ΑΓΒ τριγώνῳ ἴσον ἔσται, τὸ ἔλασσον τῷ μείζονι· ὅπερ ἄτοπον· οὐκ ἄρα ἄνισός ἐστιν ἡ ΑΒ τῇ ΑΓ· ἴση ἄρα.",
                "en": "Then, since DB is equal to AC, and BC is common, the two sides DB, BC are equal to the two sides AC, CB respectively; and the angle DBC is equal to the angle ACB; therefore the base DC is equal to the base AB, and the triangle DBC will be equal to the triangle ACB, the less to the greater: which is absurd. Therefore AB is not unequal to AC; it is therefore equal to it.",
                "cs": "Ježto tedy DB = AC a společnou jest BC, tož DB a BC s AC a CB jednotlivě stejné jsou, a ∠DBC = ∠ACB; tedy základna DC = AB, a △DBC = △ACB, menší většímu, což nesmyslné; není tedy strana AB s AC nestejná; tedy stejná."
            },
            {
                "part": "conclusion",
                "step": 4,
                "geom_refs": ["tri:ABC", "seg:AB", "seg:AC"],
                "grc": "ἐὰν ἄρα τριγώνου αἱ δύο γωνίαι ἴσαι ἀλλήλαις ὦσιν, καὶ αἱ ὑπὸ τὰς ἴσας γωνίας ὑποτείνουσαι πλευραὶ ἴσαι ἀλλήλαις ἔσονται· ὅπερ ἔδει δεῖξαι.",
                "en": "Therefore etc. Q.E.D.",
                "cs": "Když jsou si tedy v trojúhelníku — —."
            }
        ],
        "discrepancies": [
            "DŮKAZ SPOREM (reductio ad absurdum): Diagram zobrazuje „nemožný“ hypotetický stav (bod D leží na AB tak, že DB = AC, přestože ve skutečnosti AB = AC). Vizualizace by měla mít speciální vizuální režim pro hypotetické/sporné prvky (přerušovaná čára).",
            "V řeckém znění (perseus-grc2.xml) je morfologický překlep „ὑπὸ τὰς ἴσας γωνίαις“ (dativ místo akuzativu „γωνίας“, který je správně v závěru).",
            "Alias úhlu: ∠DBC je týž úhel jako ∠ABC (bod D leží na straně AB)."
        ]
    },
    {
        "id": "I.7",
        "number": 7,
        "roman": "VII",
        "kind": "theorem",
        "title_en": "Uniqueness of triangle with given side lengths on the same side of a base",
        "title_cs": "Jednoznačnost polohy třetího vrcholu na téže straně základny",
        "letter_map": {"Α": "A", "Β": "B", "Γ": "C", "Δ": "D"},
        "entities": {
            "points": ["A", "B", "C", "D"],
            "segments": ["AB", "AC", "CB", "AD", "DB", "CD"],
            "circles": [],
            "angles": ["angle:ACD", "angle:ADC", "angle:DCB", "angle:CDB"],
            "polygons": ["tri:ABC", "tri:ABD"]
        },
        "segments": [
            {
                "part": "enunciation",
                "step": 0,
                "geom_refs": ["seg:AB", "seg:AC", "seg:CB", "seg:AD", "seg:DB"],
                "grc": "ἐπὶ τῆς αὐτῆς εὐθείας δύο ταῖς αὐταῖς εὐθείαις ἄλλαι δύο εὐθεῖαι ἴσαι ἑκατέρα ἑκατέρᾳ οὐ συσταθήσονται πρὸς ἄλλῳ καὶ ἄλλῳ σημείῳ ἐπὶ τὰ αὐτὰ μέρη τὰ αὐτὰ πέρατα ἔχουσαι ταῖς ἐξ ἀρχῆς εὐθείαις.",
                "en": "Given two straight lines constructed on a straight line (from its extremities) and meeting in a point, there cannot be constructed on the same straight line (from its extremities), and on the same side of it, two other straight lines meeting in another point and equal to the former two respectively, namely each to that which has the same extremity with it.",
                "cs": "Na téže přímce z bodu jiného a jiného nezřídíš dvou přímek jiných týmž dvěma přímkám střídavě rovných, majících tytéž paty na téže straně jako přímky prvotní."
            },
            {
                "part": "setting_out",
                "step": 1,
                "geom_refs": ["seg:AB", "pt:C", "pt:D", "seg:AC", "seg:CB", "seg:AD", "seg:DB", "seg:CD"],
                "grc": "εἰ γὰρ δυνατόν, ἐπὶ τῆς αὐτῆς εὐθείας τῆς ΑΒ δύο ταῖς αὐταῖς εὐθείαις ταῖς ΑΓ, ΓΒ ἄλλαι δύο εὐθεῖαι αἱ ΑΔ, ΔΒ ἴσαι ἑκατέρα ἑκατέρᾳ συνεστάτωσαν πρὸς ἄλλῳ καὶ ἄλλῳ σημείῳ τῷ τε Γ καὶ Δ ἐπὶ τὰ αὐτὰ μέρη τὰ αὐτὰ πέρατα ἔχουσαι, ὥστε ἴσην εἶναι τὴν μὲν ΓΑ τῇ ΔΑ τὸ αὐτὸ πέρας ἔχουσαν αὐτῇ τὸ Α, τὴν δὲ ΓΒ τῇ ΔΒ τὸ αὐτὸ πέρας ἔχουσαν αὐτῇ τὸ Β, καὶ ἐπεζεύχθω ἡ ΓΔ.",
                "en": "For, if possible, given two straight lines AC, CB constructed on the straight line AB and meeting at the point C, let two other straight lines AD, DB be constructed on the same straight line AB, on the same side of it, meeting in another point D and equal to the former two respectively, namely each to that which has the same extremity with it, so that CA is equal to DA which has the same extremity A with it, and CB to DB which has the same extremity B with it; and let CD be joined.",
                "cs": "Neboť možno-li to, zřízeny buďte na téže přímce AB týmž dvěma přímkám AC, CB jiné jednotlivě rovné přímky AD, DB z jiného a jiného bodu C a D, na téže straně tytéž paty mající, takže by byla CA = DA majíc s ní touž patu A, a CB = DB, majíc s ní touž patu B; a budiž vedena CD."
            },
            {
                "part": "proof",
                "step": 2,
                "geom_refs": ["seg:AC", "seg:AD", "angle:ACD", "angle:ADC", "angle:DCB", "angle:CDB"],
                "grc": "ἐπεὶ οὖν ἴση ἐστὶν ἡ ΑΓ τῇ ΑΔ, ἴση ἐστὶ καὶ γωνία ἡ ὑπὸ ΑΓΔ τῇ ὑπὸ ΑΔΓ· μείζων ἄρα ἡ ὑπὸ ΑΔΓ τῆς ὑπὸ ΔΓΒ· πολλῷ ἄρα ἡ ὑπὸ ΓΔΒ μείζων ἐστὶ τῆς ὑπὸ ΔΓΒ.",
                "en": "Then, since AC is equal to AD, the angle ACD is also equal to the angle ADC; [I. 5] therefore the angle ADC is greater than the angle DCB; therefore the angle CDB is much greater than the angle DCB.",
                "cs": "Ježto tedy AC = AD, též ∠ACD = ∠ADC; větší tedy jest ∠ADC než ∠DCB, tedy ∠CDB jest mnohem větší než ∠DCB."
            },
            {
                "part": "proof",
                "step": 3,
                "geom_refs": ["seg:CB", "seg:DB", "angle:CDB", "angle:DCB"],
                "grc": "πάλιν ἐπεὶ ἴση ἐστὶν ἡ ΓΒ τῇ ΔΒ, ἴση ἐστὶ καὶ γωνία ἡ ὑπὸ ΓΔΒ γωνίᾳ τῇ ὑπὸ ΔΓΒ. ἐδείχθη δὲ αὐτῆς καὶ πολλῷ μείζων· ὅπερ ἐστὶν ἀδύνατον.",
                "en": "Again, since CB is equal to DB, the angle CDB is also equal to the angle DCB. But it was also proved much greater than it: which is impossible.",
                "cs": "Ježto zase CB = DB, také ∠CDB = ∠DCB; ukázalo se však, že nad něj dokonce mnohem jest větší; což právě jest nemožné."
            },
            {
                "part": "conclusion",
                "step": 4,
                "geom_refs": ["seg:AB"],
                "grc": "οὐκ ἄρα ἐπὶ τῆς αὐτῆς εὐθείας δύο ταῖς αὐταῖς εὐθείαις ἄλλαι δύο εὐθεῖαι ἴσαι ἑκατέρα ἑκατέρᾳ συσταθήσονται πρὸς ἄλλῳ καὶ ἄλλῳ σημείῳ ἐπὶ τὰ αὐτὰ μέρη τὰ αὐτὰ πέρατα ἔχουσαι ταῖς ἐξ ἀρχῆς εὐθείαις· ὅπερ ἔδει δεῖξαι.",
                "en": "Therefore etc. Q.E.D.",
                "cs": "Tedy na téže přímce — —."
            }
        ],
        "discrepancies": [
            "Opět DŮKAZ SPOREM + NEROVNOST ÚHLŮ (∠ACD > ∠DCB a ∠CDB > ∠ADC ⇒ ∠CDB ≫ ∠DCB). Eukleidés řeší pouze případ, kdy vrchol D leží vně △ABC; případ D uvnitř △ABC se tradičně doplňuje v komentářích (Proklos, Heath).",
            "Servít používá zvláštní výraz „paty“ pro πέρατα (extremities) a 2. osobu „nezřídíš“ (řečtina má pasivum „οὐ συσταθήσονται“).",
            "Lokální Gemma zkrátila konec věty I.7 a zaměnila symboly úhlů (∠) za trojúhelníky (△)."
        ]
    },
    {
        "id": "I.8",
        "number": 8,
        "roman": "VIII",
        "kind": "theorem",
        "title_en": "Side-Side-Side (SSS) triangle congruence",
        "title_cs": "Věta o shodnosti trojúhelníků (sss)",
        "letter_map": {"Α": "A", "Β": "B", "Γ": "C", "Δ": "D", "Ε": "E", "Ζ": "F", "Η": "G"},
        "entities": {
            "points": ["A", "B", "C", "D", "E", "F", "G"],
            "segments": ["AB", "AC", "BC", "DE", "DF", "EF", "EG", "GF"],
            "circles": [],
            "angles": ["angle:BAC", "angle:EDF"],
            "polygons": ["tri:ABC", "tri:DEF", "tri:GEF"]
        },
        "segments": [
            {
                "part": "enunciation",
                "step": 0,
                "geom_refs": ["tri:ABC", "tri:DEF", "angle:BAC", "angle:EDF"],
                "grc": "ἐὰν δύο τρίγωνα τὰς δύο πλευρὰς ταῖς δύο πλευραῖς ἴσας ἔχῃ ἑκατέραν ἑκατέρα, ἔχῃ δὲ καὶ τὴν βάσιν τῇ βάσει ἴσην, καὶ τὴν γωνίαν τῇ γωνίᾳ ἴσην ἕξει τὴν ὑπὸ τῶν ἴσων εὐθειῶν περιεχομένην.",
                "en": "If two triangles have the two sides equal to two sides respectively, and have also the base equal to the base, they will also have the angles equal which are contained by the equal straight lines.",
                "cs": "Když mají dva trojúhelníky dvě a dvě strany střídavě stejné a mají též základnu základně rovnou, budou též úhly stejnými přímkami sevřené míti stejné."
            },
            {
                "part": "setting_out",
                "step": 1,
                "geom_refs": ["tri:ABC", "tri:DEF", "seg:AB", "seg:DE", "seg:AC", "seg:DF", "seg:BC", "seg:EF", "angle:BAC", "angle:EDF"],
                "grc": "ἔστω δύο τρίγωνα τὰ ΑΒΓ, ΔΕΖ τὰς δύο πλευρὰς τὰς ΑΒ, ΑΓ ταῖς δύο πλευραῖς ταῖς ΔΕ, ΔΖ ἴσας ἔχοντα ἑκατέραν ἑκατέρᾳ, τὴν μὲν ΑΒ τῇ ΔΕ τὴν δὲ ΑΓ τῇ ΔΖ· ἐχέτω δὲ καὶ βάσιν τὴν ΒΓ βάσει τῇ ΕΖ ἴσην· λέγω, ὅτι καὶ γωνία ἡ ὑπὸ ΒΑΓ γωνίᾳ τῇ ὑπὸ ΕΔΖ ἐστιν ἴση.",
                "en": "Let ABC, DEF be two triangles having the two sides AB, AC equal to the two sides DE, DF respectively, namely AB to DE, and AC to DF; and let them have the base BC equal to the base EF; I say that the angle BAC is also equal to the angle EDF.",
                "cs": "Dvěma trojúhelníky buďtež ABC a DEF a mějte dvě strany AB, AC dvěma stranám DE, DF střídavě rovné, totiž AB = DE, AC = DF, a mějtež i základnu BC rovnu základně EF; pravím, že též ∠BAC = ∠EDF."
            },
            {
                "part": "proof",
                "step": 2,
                "geom_refs": ["tri:ABC", "tri:DEF", "pt:B", "pt:E", "seg:BC", "seg:EF", "pt:C", "pt:F"],
                "grc": "Ἐφαρμοζομένου γὰρ τοῦ ΑΒΓ τριγώνου ἐπὶ τὸ ΔΕΖ τρίγωνον καὶ τιθεμένου τοῦ μὲν Β σημείου ἐπὶ τὸ Ε σημεῖον τῆς δὲ ΒΓ εὐθείας ἐπὶ τὴν ΕΖ ἐφαρμόσει καὶ τὸ Γ σημεῖον ἐπὶ τὸ Ζ διὰ τὸ ἴσην εἶναι τὴν ΒΓ τῇ ΕΖ·",
                "en": "For, if the triangle ABC be applied to the triangle DEF, and if the point B be placed on the point E and the straight line BC on EF, the point C will also coincide with F, because BC is equal to EF.",
                "cs": "Neboť přiložíme-li △ABC na △DEF, kladuce bod B na bod E a přímku BC na EF, také bod C bude se krýti s bodem F, ježto BC = EF."
            },
            {
                "part": "proof",
                "step": 3,
                "geom_refs": ["seg:AB", "seg:AC", "seg:DE", "seg:DF", "seg:EG", "seg:GF", "pt:G"],
                "grc": "ἐφαρμοσάσης δὴ τῆς ΒΓ ἐπὶ τὴν ΕΖ ἐφαρμόσουσι καὶ αἱ ΒΑ, ΓΑ ἐπὶ τὰς ΕΔ, ΔΖ. εἰ γὰρ βάσις μὲν ἡ ΒΓ ἐπὶ βάσιν τὴν ΕΖ ἐφαρμόσει, αἱ δὲ ΒΑ, ΑΓ πλευραὶ ἐπὶ τὰς ΕΔ, ΔΖ οὐκ ἐφαρμόσουσιν ἀλλὰ παραλλάξουσιν ὡς αἱ ΕΗ, ΗΖ, συσταθήσονται ἐπὶ τῆς αὐτῆς εὐθείας δύο ταῖς αὐταῖς εὐθείαις ἄλλαι δύο εὐθεῖαι ἴσαι ἑκατέρα ἑκατέρᾳ πρὸς ἄλλῳ καὶ ἄλλῳ σημείῳ ἐπὶ τὰ αὐτὰ μέρη τὰ αὐτὰ πέρατα ἔχουσαι. οὐ συνίστανται δέ·",
                "en": "Then, BC coinciding with EF, BA, AC will also coincide with ED, DF; for, if the base BC coincides with the base EF, and the sides BA, AC do not coincide with ED, DF but fall beside them as EG, GF, then, given two straight lines constructed on a straight line (from its extremities) and meeting in a point, there will have been constructed on the same straight line (from its extremities), and on the same side of it, two other straight lines meeting in another point and equal to the former two respectively, namely each to that which has the same extremity with it. But they cannot be so constructed. [I. 7]",
                "cs": "Když pak ovšem BC pokryje EF, budou se krýti též BA, CA s ED, DF. Neboť bude-li se základna BC krýti se základnou EF, strany však BA, AC nebudou-li se krýti s ED, DF, nýbrž budou-li se uchylovati jako EG, GF, postaveny budou na téže přímce z jiného (a jiného) bodu týmž dvěma přímkám jiné dvě přímky střídavě rovné, na téže straně paty mající. Nelze jich však postaviti (I. VII.)."
            },
            {
                "part": "proof",
                "step": 4,
                "geom_refs": ["angle:BAC", "angle:EDF"],
                "grc": "οὐκ ἄρα ἐφαρμοζομένης τῆς ΒΓ βάσεως ἐπὶ τὴν ΕΖ βάσιν οὐκ ἐφαρμόσουσι καὶ αἱ ΒΑ, ΑΓ πλευραὶ ἐπὶ τὰς ΕΔ, ΔΖ. ἐφαρμόσουσιν ἄρα· ὥστε καὶ γωνία ἡ ὑπὸ ΒΑΓ ἐπὶ γωνίαν τὴν ὑπὸ ΕΔΖ ἐφαρμόσει καὶ ἴση αὐτῇ ἔσται.",
                "en": "Therefore it is not possible that, if the base BC be applied to the base EF, the sides BA, AC should not coincide with ED, DF; they will therefore coincide, so that the angle BAC will also coincide with the angle EDF, and will be equal to it.",
                "cs": "Položí-li se tedy základna BC na základnu EF, nelze, aby se nekryly též strany BA, AC s ED, DF. Budou se tedy krýti; a tak i úhel BAC bude se krýti s úhlem EDF a jemu se rovnati."
            },
            {
                "part": "conclusion",
                "step": 5,
                "geom_refs": ["tri:ABC", "tri:DEF", "angle:BAC", "angle:EDF"],
                "grc": "ἐὰν ἄρα δύο τρίγωνα τὰς δύο πλευρὰς ταῖς δύο πλευραῖς ἴσας ἔχῃ ἑκατέραν ἑκατέρᾳ καὶ τὴν βάσιν τῇ βάσει ἴσην ἔχῃ, καὶ τὴν γωνίαν τῇ γωνίᾳ ἴσην ἕξει τὴν ὑπὸ τῶν ἴσων εὐθειῶν περιεχομένην· ὅπερ ἔδει δεῖξαι.",
                "en": "If therefore etc. Q.E.D.",
                "cs": "Když mají tedy dva trojúhelníky — —."
            }
        ],
        "discrepancies": [
            "Všimněte si, že I.8 formálně dokazuje jen rovnost JEDNOHO úhlu (∠BAC = ∠EDF) — úplnou shodnost pak dostáváme kombinací s I.4.",
            "Posun písmen: Ζ→F, Η→G (řecké ΕΗ, ΗΖ → EG, GF).",
            "V řečtině i u Servíta se mění pořadí písmen téže strany v jedné větě (ΓΑ / CA → ΑΓ / AC); Heath sjednocuje na AC.",
            "Tesseract četl římskou číslici „VIII.“ jako „VII.“ a „DEF“ jako „AFF“; lokální Gemma ponechala „VII.“ i „△AFF“."
        ]
    },
    {
        "id": "I.9",
        "number": 9,
        "roman": "IX",
        "kind": "construction",
        "title_en": "Bisect a given rectilineal angle",
        "title_cs": "Rozpůlení daného úhlu",
        "letter_map": {"Α": "A", "Β": "B", "Γ": "C", "Δ": "D", "Ε": "E", "Ζ": "F"},
        "entities": {
            "points": ["A", "B", "C", "D", "E", "F"],
            "segments": ["AB", "AC", "AD", "AE", "DE", "DF", "EF", "AF"],
            "circles": [],
            "angles": ["angle:BAC", "angle:DAF", "angle:EAF"],
            "polygons": ["tri:DEF", "tri:DAF", "tri:EAF"]
        },
        "segments": [
            {
                "part": "enunciation",
                "step": 0,
                "geom_refs": ["angle:BAC"],
                "grc": "τὴν δοθεῖσαν γωνίαν εὐθύγραμμον δίχα τεμεῖν.",
                "en": "To bisect a given rectilineal angle.",
                "cs": "Daný úhel přímkový jest rozpůliti."
            },
            {
                "part": "setting_out",
                "step": 1,
                "geom_refs": ["angle:BAC", "pt:A", "seg:AB", "seg:AC"],
                "grc": "ἔστω ἡ δοθεῖσα γωνία εὐθύγραμμος ἡ ὑπὸ ΒΑΓ. δεῖ δὴ αὐτὴν δίχα τεμεῖν.",
                "en": "Let the angle BAC be the given rectilineal angle. Thus it is required to bisect it.",
                "cs": "Daným úhlem přímkovým buď BAC; má se tedy rozpůliti."
            },
            {
                "part": "construction",
                "step": 2,
                "geom_refs": ["pt:D", "pt:E", "seg:AD", "seg:AE"],
                "grc": "εἰλήφθω ἐπὶ τῆς ΑΒ τυχὸν σημεῖον τὸ Δ, καὶ ἀφῃρήσθω ἀπὸ τῆς ΑΓ τῇ ΑΔ ἴση ἡ ΑΕ,",
                "en": "Let a point D be taken at random on AB; let AE be cut off from AC equal to AD; [I. 3]",
                "cs": "Vezměmež na AB kterýkoli bod D a odřízněmež od AC část AE rovnou AD"
            },
            {
                "part": "construction",
                "step": 3,
                "geom_refs": ["seg:DE", "tri:DEF", "pt:F", "seg:AF"],
                "grc": "καὶ ἐπεζεύχθω ἡ ΔΕ, καὶ συνεστάτω ἐπὶ τῆς ΔΕ τρίγωνον ἰσόπλευρον τὸ ΔΕΖ, καὶ ἐπεζεύχθω ἡ ΑΖ· λέγω, ὅτι ἡ ὑπὸ ΒΑΓ γωνία δίχα τέτμηται ὑπὸ τῆς ΑΖ εὐθείας.",
                "en": "let DE be joined, and on DE let the equilateral triangle DEF be constructed; let AF be joined. I say that the angle BAC has been bisected by the straight line AF.",
                "cs": "a veďme DE a na DE zřiďme trojúhelník rovnostranný DEF a veďme AF; pravím, že ∠BAC přímkou AF je rozpůlen."
            },
            {
                "part": "proof",
                "step": 4,
                "geom_refs": ["seg:AD", "seg:AE", "seg:AF", "seg:DF", "seg:EF", "angle:DAF", "angle:EAF"],
                "grc": "ἐπεὶ γὰρ ἴση ἐστὶν ἡ ΑΔ τῇ ΑΕ, κοινὴ δὲ ἡ ΑΖ, δύο δὴ αἱ ΔΑ, ΑΖ δυσὶ ταῖς ΕΑ, ΑΖ ἴσαι εἰσὶν ἑκατέρα ἑκατέρᾳ. καὶ βάσις ἡ ΔΖ βάσει τῇ ΕΖ ἴση ἐστίν· γωνία ἄρα ἡ ὑπὸ ΔΑΖ γωνίᾳ τῇ ὑπὸ ΕΑΖ ἴση ἐστίν.",
                "en": "For, since AD is equal to AE, and AF is common, the two sides DA, AF are equal to the two sides EA, AF respectively. And the base DF is equal to the base EF; therefore the angle DAF is equal to the angle EAF. [I. 8]",
                "cs": "Neboť ježto AD = AE a AF společnou, tož obě přímky DA, AF oběma EA, AF střídavě rovny jsou. Též základna DF rovná se základně EF; tedy ∠DAF = ∠EAF (I. VIII.)."
            },
            {
                "part": "conclusion",
                "step": 5,
                "geom_refs": ["angle:BAC", "seg:AF", "angle:DAF", "angle:EAF"],
                "grc": "ἡ ἄρα δοθεῖσα γωνία εὐθύγραμμος ἡ ὑπὸ ΒΑΓ δίχα τέτμηται ὑπὸ τῆς ΑΖ εὐθείας· ὅπερ ἔδει ποιῆσαι.",
                "en": "Therefore the given rectilineal angle BAC has been bisected by the straight line AF. Q.E.F.",
                "cs": "Daný tedy úhel BAC přímkou AF je rozpůlen; což se právě mělo vykonati."
            }
        ],
        "discrepancies": [
            "Poznámka ke konstrukci: Trojúhelník DEF se musí sestrojit na opačné straně DE než leží vrchol A (jinak by F mohl splynout s A při ∠BAC = 60°); Eukleidés tuto orientaci v textu neuvádí, ale interaktivní vizualizace ji musí zajistit!",
            "Zde už Perseus/Heath správně používá „Q.E.F.“ (oproti „QED.“ v I.1–I.3).",
            "V Servítovi chybí „přímkový“ v závěru („Daný tedy úhel BAC“ vs. řecké „γωνία εὐθύγραμμος“).",
            "Lokální Gemma u I.9 vynechala úvodní a závěrečné odstavce (nutná kontrola úplnosti výstupu)."
        ]
    },
    {
        "id": "I.10",
        "number": 10,
        "roman": "X",
        "kind": "construction",
        "title_en": "Bisect a given finite straight line",
        "title_cs": "Rozpůlení dané úsečky",
        "letter_map": {"Α": "A", "Β": "B", "Γ": "C", "Δ": "D"},
        "entities": {
            "points": ["A", "B", "C", "D"],
            "segments": ["AB", "AC", "BC", "CD", "AD", "BD"],
            "circles": [],
            "angles": ["angle:ACB", "angle:ACD", "angle:BCD"],
            "polygons": ["tri:ABC", "tri:ACD", "tri:BCD"]
        },
        "segments": [
            {
                "part": "enunciation",
                "step": 0,
                "geom_refs": ["seg:AB"],
                "grc": "τὴν δοθεῖσαν εὐθεῖαν πεπερασμένην δίχα τεμεῖν.",
                "en": "To bisect a given finite straight line.",
                "cs": "Danou přímku omezenou jest rozpůliti."
            },
            {
                "part": "setting_out",
                "step": 1,
                "geom_refs": ["seg:AB", "pt:A", "pt:B"],
                "grc": "ἔστω ἡ δοθεῖσα εὐθεῖα πεπερασμένη ἡ ΑΒ· δεῖ δὴ τὴν ΑΒ εὐθεῖαν πεπερασμένην δίχα τεμεῖν.",
                "en": "Let AB be the given finite straight line. Thus it is required to bisect the finite straight line AB.",
                "cs": "Danou přímkou omezenou buď AB; tož má se omezená přímka AB rozpůliti."
            },
            {
                "part": "construction",
                "step": 2,
                "geom_refs": ["tri:ABC", "angle:ACB", "seg:CD", "pt:D"],
                "grc": "συνεστάτω ἐπʼ αὐτῆς τρίγωνον ἰσόπλευρον τὸ ΑΒΓ, καὶ τετμήσθω ἡ ὑπὸ ΑΓΒ γωνία δίχα τῇ ΓΔ εὐθείᾳ· λέγω, ὅτι ἡ ΑΒ εὐθεῖα δίχα τέτμηται κατὰ τὸ Δ σημεῖον.",
                "en": "Let the equilateral triangle ABC be constructed on it, [I. 1] and let the angle ACB be bisected by the straight line CD; [I. 9] I say that the straight line AB has been bisected at the point D.",
                "cs": "Sestrojen buď na ní trojúhelník rovnostranný ABC a úhel ACB přímkou CD buď rozpůlen; pravím, že přímka AB jest v bodě D rozpůlena."
            },
            {
                "part": "proof",
                "step": 3,
                "geom_refs": ["seg:AC", "seg:BC", "seg:CD", "angle:ACD", "angle:BCD", "seg:AD", "seg:BD"],
                "grc": "ἐπεὶ γὰρ ἴση ἐστὶν ἡ ΑΓ τῇ ΓΒ, κοινὴ δὲ ἡ ΓΔ, δύο δὴ αἱ ΑΓ, ΓΔ δύο ταῖς ΒΓ, ΓΔ ἴσαι εἰσὶν ἑκατέρα ἑκατέρᾳ· καὶ γωνία ἡ ὑπὸ ΑΓΔ γωνίᾳ τῇ ὑπὸ ΒΓΔ ἴση ἐστίν· βάσις ἄρα ἡ ΑΔ βάσει τῇ ΒΔ ἴση ἐστίν.",
                "en": "For, since AC is equal to CB, and CD is common, the two sides AC, CD are equal to the two sides BC, CD respectively; and the angle ACD is equal to the angle BCD; therefore the base AD is equal to the base BD. [I. 4]",
                "cs": "Neboť ježto AC = CB, společnou pak CD, obě tedy AC, CD oběma BC, CD jsou střídavě rovny; též ∠ACD = ∠BCD; tedy základna AD rovná se základně BD."
            },
            {
                "part": "conclusion",
                "step": 4,
                "geom_refs": ["seg:AB", "pt:D", "seg:AD", "seg:BD"],
                "grc": "ἡ ἄρα δοθεῖσα εὐθεῖα πεπερασμένη ἡ ΑΒ δίχα τέτμηται κατὰ τὸ Δ· ὅπερ ἔδει ποιῆσαι.",
                "en": "Therefore the given finite straight line AB has been bisected at D. Q.E.F.",
                "cs": "Daná tedy omezená přímka AB je v D rozpůlena; což právě bylo vykonati."
            }
        ],
        "discrepancies": [
            "V konstrukci Eukleidés mlčky předpokládá, že osa úhlu CD protne úsečku AB v bodě D (Paschův / Jordanův axiom – typická poznámka do vrstvy komentářů).",
            "Vizuálně zajímavá struktura: I.10 přímo skládá předchozí věty I.1 + I.9 + I.4; interaktivní kniha může dovolit „rozbalit“ vnořenou konstrukci.",
            "Tesseract četl v I.10 bod D jako „DJ“ a popisky z obrázku „A D B“ vložil do textu (lokální Gemma je mylně přetvořila na „△ ADB“)."
        ]
    }
]

output = {
    "meta": {
        "work": "Euclid's Elements — Book I, Propositions I–X",
        "languages": ["grc", "en", "cs"],
        "sources": {
            "grc": "J. L. Heiberg (PerseusDL/canonical-greekLit, perseus-grc2, CC BY-SA 4.0)",
            "en": "T. L. Heath (PerseusDL/canonical-greekLit, perseus-eng2, CC BY-SA 4.0)",
            "cs": "František Servít (1907, Public Domain) — Tesseract 5.4 + OpenEuroLLM-Czech-FIX + trilingual verification"
        }
    },
    "terminology_map": TERMINOLOGY_MAP,
    "propositions": PROPOSITIONS
}

with open("data/book1_prop1_10_aligned.json", "w", encoding="utf-8") as f:
    json.dump(output, f, ensure_ascii=False, indent=2)

print(f"Wrote data/book1_prop1_10_aligned.json with {len(PROPOSITIONS)} propositions and {len(TERMINOLOGY_MAP)} terminology entries.")
