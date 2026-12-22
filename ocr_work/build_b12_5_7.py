# -*- coding: utf-8 -*-
import json
from pathlib import Path

b5 = [
  {
    "number": 10,
    "title_cs": "Každý kužel je třetinou válce, který má tutéž základnu jako on a stejnou výšku.",
    "footnotes": [
      {
        "step": 0,
        "source": "Objem kužele V = ⅓ πr²h (XII.10)",
        "text": "Slavná Eudoxova věta rozšiřující výsledek pro jehlany a hranoly (XII.7 Důsl.) na křivočará tělesa pomocí metody vyčerpání (X.1) a vepsaných čtverců, osmiúhelníků a obecných 2ⁿ-úhelníků."
      },
      {
        "step": 5,
        "source": "Proč vepsaný hranol přesahuje polovinu válce (Servítova pozn. 13–14)",
        "text": "Čtverec ABCD vepsaný do kruhu je přesně polovinou čtverce kruhu opsaného (XII.2). Protože rovnoběžnostěnné hranoly o stejné výšce jsou v poměru základen (XI.32) a válec je obsažen ve vnějším hranolu, je vnitřní hranol větší než polovina válce."
      },
      {
        "step": 11,
        "source": "Textová poznámka k úsekům válce (Servítova pozn. 15)",
        "text": "V řeckém textu stojí zkráceně „nechť jsou to AE, EB, …“, čímž Eukleidés míní válcové (resp. v druhé větvi kuželové) úseky nad kruhovými úsečemi vytínanými tětivami AE, EB, BF, FC, CG, GD, DH, HA."
      }
    ],
    "segments": [
      {
        "part": "enunciation",
        "tools": ["coneCylinder"],
        "grc": "πᾶς κῶνος κυλίνδρου τρίτον μέρος ἐστὶ τοῦ τὴν αὐτὴν βάσιν ἔχοντος αὐτῷ καὶ ὕψος ἴσον.",
        "en": "Any cone is a third part of the cylinder which has the same base with it and equal height.",
        "cs": "Každý kužel je třetina válce, majícího touž základnu a stejnou výšku.",
        "cs_mod": "Každý kužel je třetinou válce, který má tutéž základnu a stejnou výšku."
      },
      {
        "part": "setting_out",
        "tools": ["coneCylinder"],
        "grc": "ἐχέτω γὰρ κῶνος κυλίνδρῳ βάσιν τε τὴν αὐτὴν τὸν ΑΒΓΔ κύκλον καὶ ὕψος ἴσον·",
        "en": "For let a cone have the same base, namely the circle ABCD, with a cylinder and equal height;",
        "cs": "Nuže měj kužel touž základnu jako válec, totiž kruh ABCD, a stejnou výšku;",
        "cs_mod": "Nechť má kužel tutéž základnu jako válec, totiž kruh ABCD, a stejnou výšku;"
      },
      {
        "part": "specification",
        "tools": ["coneCylinder"],
        "grc": "λέγω, ὅτι ὁ κῶνος τοῦ κυλίνδρου τρίτον ἐστὶ μέρος, τουτέστιν ὅτι ὁ κύλινδρος τοῦ κώνου τριπλασίων ἐστίν.",
        "en": "I say that the cone is a third part of the cylinder, that is, that the cylinder is triple of the cone.",
        "cs": "pravím, že kužel je třetina válce, t. j. že válec je trojnásobek kužele.",
        "cs_mod": "tvrdím, že kužel je třetinou válce, tedy že válec je trojnásobkem kužele."
      },
      {
        "part": "proof",
        "tools": ["exhaustion"],
        "grc": "εἰ γὰρ μή ἐστιν ὁ κύλινδρος τοῦ κώνου τριπλασίων, ἔσται ὁ κύλινδρος τοῦ κώνου ἤτοι μείζων ἢ τριπλασίων ἢ ἐλάσσων ἢ τριπλασίων.",
        "en": "For if the cylinder is not triple of the cone, the cylinder will be either greater than triple or less than triple of the cone.",
        "cs": "Neboť není-li válec trojnásobek kužele, bude válec buď větší než trojnásobek kužele buď menší než trojnásobek.",
        "cs_mod": "Neboť není-li válec trojnásobkem kužele, bude válec buď větší než trojnásobek kužele, nebo menší než jeho trojnásobek."
      },
      {
        "part": "construction",
        "tools": ["squareOn", "circleExhaust"],
        "grc": "ἔστω πρότερον μείζων ἢ τριπλασίων, καὶ ἐγγεγράφθω εἰς τὸν ΑΒΓΔ κύκλον τετράγωνον τὸ ΑΒΓΔ· τὸ δὴ ΑΒΓΔ τετράγωνον μεῖζόν ἐστιν ἢ τὸ ἥμισυ τοῦ ΑΒΓΔ κύκλου. καὶ ἀνεστάτω ἀπὸ τοῦ ΑΒΓΔ τετραγώνου πρίσμα ἰσουψὲς τῷ κυλίνδρῳ.",
        "en": "First let it be greater than triple, and let the square ABCD be inscribed in the circle ABCD; [IV. 6] then the square ABCD is greater than the half of the circle ABCD. From the square ABCD let there be set up a prism of equal height with the cylinder.",
        "cs": "Budiž dříve větší než trojnásobek, a vpišme do kruhu ABCD čtverec ABCD; čtverec ABCD zajisté větší jest než polovina kruhu ABCD. I postavme na čtverci ABCD hranol stejné výšky jako válec.",
        "cs_mod": "Nechť je nejprve větší než trojnásobek. Vepišme do kruhu ABCD čtverec ABCD (IV.6); čtverec ABCD je větší než polovina kruhu ABCD. Nad čtvercem ABCD sestrojme hranol o stejné výšce, jakou má válec."
      },
      {
        "part": "proof",
        "tools": ["parallelepiped", "prismVol"],
        "grc": "τὸ δὴ ἀνιστάμενον πρίσμα μεῖζόν ἐστιν ἢ τὸ ἥμισυ τοῦ κυλίνδρου, ἐπειδήπερ κἂν περὶ τὸν ΑΒΓΔ κύκλον τετράγωνον περιγράψωμεν, τὸ ἐγγεγραμμένον εἰς τὸν ΑΒΓΔ κύκλον τετράγωνον ἥμισύ ἐστι τοῦ περιγεγραμμένου· καί ἐστι τὰ ἀπʼ αὐτῶν ἀνιστάμενα στερεὰ παραλληλεπίπεδα πρίσματα ἰσοϋψῆ· τὰ δὲ ὑπὸ τὸ αὐτὸ ὕψος ὄντα στερεὰ παραλληλεπίπεδα πρὸς ἄλληλά ἐστιν ὡς αἱ βάσεις·",
        "en": "Then the prism so set up is greater than the half of the cylinder, inasmuch as, if we also circumscribe a square about the circle ABCD [IV. 7], the square inscribed in the circle ABCD is half of that circumscribed about it, and the solids set up from them are parallelepipedal prisms of equal height, while parallelepipedal solids which are of the same height are to one another as their bases; [XI. 32]",
        "cs": "Postavený tedy hranol jest větší než polovina válce, poněvadž právě, když kolem kruhu ABCD opíšeme čtverec, čtverec do kruhu ABCD vepsaný jest polovinou opsaného; a na nich postavená tělesa jsou rovnoběžnostěnné hranoly stejné výšky; rovnoběžnostěny pak o stejné výšce mají se k sobě jako základny (XI. XXXII.);",
        "cs_mod": "Takto sestrojený hranol je větší než polovina válce: opíšeme-li totiž kruhu ABCD čtverec (IV.7), je vepsaný čtverec ABCD polovinou opsaného čtverce, tělesa nad nimi vztyčená jsou rovnoběžnostěnné hranoly téže výšky a rovnoběžnostěny téže výšky jsou v poměru svých základen (XI.32);"
      },
      {
        "part": "proof",
        "tools": ["prismVol", "coneCylinder"],
        "grc": "καὶ τὸ ἐπὶ τοῦ ΑΒΓΔ ἄρα τετραγώνου ἀνασταθὲν πρίσμα ἥμισύ ἐστι τοῦ ἀνασταθέντος πρίσματος ἀπὸ τοῦ περὶ τὸν ΑΒΓΔ κύκλον περιγραφέντος τετραγώνου· καί ἐστιν ὁ κύλινδρος ἐλάττων τοῦ πρίσματος τοῦ ἀνασταθέντος ἀπὸ τοῦ περὶ τὸν ΑΒΓΔ κύκλον περιγραφέντος τετραγώνου· τὸ ἄρα πρίσμα τὸ ἀνασταθὲν ἀπὸ τοῦ ΑΒΓΔ τετραγώνου ἰσοϋψὲς τῷ κυλίνδρῳ μεῖζόν ἐστι τοῦ ἡμίσεως τοῦ κυλίνδρου.",
        "en": "therefore also the prism set up on the square ABCD is half of the prism set up from the square circumscribed about the circle ABCD; [cf. XI. 28, or XII. 6 and 7, Por.] and the cylinder is less than the prism set up from the square circumscribed about the circle ABCD; therefore the prism set up from the square ABCD and of equal height with the cylinder is greater than the half of the cylinder.",
        "cs": "pročež i hranol postavený na čtverci ABCD jest polovinou hranolu na čtverci kol kruhu ABCD opsaném; a válec jest menší než hranol postavený na čtverci kol kruhu ABCD opsaném; tedy hranol postavený na čtverci ABCD, stejně vysoký jako válec, jest větší než polovina válce.",
        "cs_mod": "proto je také hranol nad čtvercem ABCD polovinou hranolu nad čtvercem opsaným kruhu ABCD; a protože válec je menší než hranol nad opsaným čtvercem, je hranol nad čtvercem ABCD o stejné výšce s válcem větší než polovina válce."
      },
      {
        "part": "construction",
        "tools": ["bisectArc", "ruler"],
        "grc": "τετμήσθωσαν αἱ ΑΒ, ΒΓ, ΓΔ, ΔΑ περιφέρειαι δίχα κατὰ τὰ Ε, Ζ, Η, Θ σημεῖα, καὶ ἐπεζεύχθωσαν αἱ ΑΕ, ΕΒ, ΒΖ, ΖΓ, ΓΗ, ΗΔ, ΔΘ, ΘΑ· καὶ ἕκαστον ἄρα τῶν ΑΕΒ, ΒΖΓ, ΓΗΔ, ΔΘΑ τριγώνων μεῖζόν ἐστιν ἢ τὸ ἥμισυ τοῦ καθʼ ἑαυτὸ τμήματος τοῦ ΑΒΓΔ κύκλου, ὡς ἔμπροσθεν ἐδείκνυμεν.",
        "en": "Let the circumferences AB, BC, CD, DA be bisected at the points E, F, G, H, and let AE, EB, BF, FC, CG, GD, DH, HA be joined; then each of the triangles AEB, BFC, CGD, DHA is greater than the half of that segment of the circle ABCD which is about it, as we proved before. [XII. 2]",
        "cs": "Rozpolmež oblouky AB, BC, CD, DA v bodech E, F, G, H a veďme spojnice AE, EB, BF, FC, CG, GD, DH, HA; tedy též každý z trojúhelníkův AEB, BFC, CGD, DHA jest větší než polovina příslušné úseče kruhu ABCD, jak jsme svrchu (XII. II.) dokazovali.",
        "cs_mod": "Rozpůlme oblouky AB, BC, CD, DA v bodech E, F, G, H a spojme úsečky AE, EB, BF, FC, CG, GD, DH, HA; pak je každý z trojúhelníků AEB, BFC, CGD, DHA větší než polovina příslušné kruhové úseče kruhu ABCD, jak jsme dokázali dříve (XII.2)."
      },
      {
        "part": "construction",
        "tools": ["prismVol", "parallel"],
        "grc": "ἀνεστάτω ἐφʼ ἑκάστου τῶν ΑΕΒ, ΒΖΓ, ΓΗΔ, ΔΘΑ τριγώνων πρίσματα ἰσουψῆ τῷ κυλίνδρῳ· καὶ ἕκαστον ἄρα τῶν ἀνασταθέντων πρισμάτων μεῖζόν ἐστιν ἢ τὸ ἥμισυ μέρος τοῦ καθʼ ἑαυτὸ τμήματος τοῦ κυλίνδρου, ἐπειδήπερ ἐὰν διὰ τῶν Ε, Ζ, Η, θ σημείων παραλλήλους ταῖς ΑΒ, ΒΓ, ΓΔ, ΔΑ ἀγάγωμεν, καὶ συμπληρώσωμεν τὰ ἐπὶ τῶν ΑΒ, ΒΓ, ΓΔ, ΔΑ παραλληλόγραμμα, καὶ ἀπʼ αὐτῶν ἀναστήσωμεν στερεὰ παραλληλεπίπεδα ἰσοϋψῆ τῷ κυλίνδρῳ,",
        "en": "On each of the triangles AEB, BFC, CGD, DHA let prisms be set up of equal height with the cylinder; then each of the prisms so set up is greater than the half part of that segment of the cylinder which is about it, inasmuch as, if we draw through the points E, F, G, H parallels to AB, BC, CD, DA, complete the parallelograms on AB, BC, CD, DA, and set up from them parallelepipedal solids of equal height with the cylinder,",
        "cs": "Postavme na △AEB, BFC, CGD, DHA hranoly stejné výšky jako válec; tedy též každý z postavených hranolů jest větší než polovina příslušného úseku válcového, ježto právě, když body E, F, G, H vedeme rovnoběžky k AB, BC, CD, DA a doplníme na AB, BC, CD, DA rovnoběžníky a na nich postavíme rovnoběžnostěny stejné s válcem výšky,",
        "cs_mod": "Nad každým z trojúhelníků AEB, BFC, CGD, DHA sestrojme hranol o stejné výšce, jakou má válec; každý z těchto hranolů je pak větší než polovina příslušného válcového úseku, neboť vedeme-li body E, F, G, H rovnoběžky s AB, BC, CD, DA, doplníme-li rovnoběžníky nad AB, BC, CD, DA a vztyčíme-li nad nimi rovnoběžnostěny o stejné výšce s válcem,"
      },
      {
        "part": "proof",
        "tools": ["parallelepiped", "prismVol"],
        "grc": "ἑκάστου τῶν ἀνασταθέντων ἡμίση ἐστὶ τὰ πρίσματα τὰ ἐπὶ τῶν ΑΕΒ, ΒΖΓ, ΓΗΔ, ΔΘΑ τριγώνων· καί ἐστι τὰ τοῦ κυλίνδρου τμήματα ἐλάττονα τῶν ἀνασταθέντων στερεῶν παραλληλεπιπέδων· ὥστε καὶ τὰ ἐπὶ τῶν ΑΕΒ, ΒΖΓ, ΓΗΔ, ΔΘΑ τριγώνων πρίσματα μείζονά ἐστιν ἢ τὸ ἥμισυ τῶν καθʼ ἑαυτὰ τοῦ κυλίνδρου τμημάτων.",
        "en": "the prisms on the triangles AEB, BFC, CGD, DHA are halves of the several solids set up; and the segments of the cylinder are less than the parallelepipedal solids set up; hence also the prisms on the triangles AEB, BFC, CGD, DHA are greater than the half of the segments of the cylinder about them.",
        "cs": "polovinou každého z nich jsou hranoly na △AEB, BFC, CGD, DHA; a úseky válcové jsou menší než postavené rovnoběžnostěny; a tak i hranoly na AEB, BFC, CGD, DHA jsou větší než poloviny příslušných úseků válcových.",
        "cs_mod": "jsou hranoly nad trojúhelníky AEB, BFC, CGD, DHA polovinami těchto rovnoběžnostěnů; a protože válcové úseky jsou menší než vztyčené rovnoběžnostěny, jsou i hranoly nad trojúhelníky AEB, BFC, CGD, DHA větší než poloviny příslušných válcových úseků."
      },
      {
        "part": "proof",
        "tools": ["exhaustion", "bisectArc"],
        "grc": "τέμνοντες δὴ τὰς ὑπολειπομένας περιφερείας δίχα καὶ ἐπιζευγνύντες εὐθείας καὶ ἀνιστάντες ἐφʼ ἑκάστου τῶν τριγώνων πρίσματα ἰσοϋψῆ τῷ κυλίνδρῳ καὶ τοῦτο ἀεὶ ποιοῦντες καταλείψομέν τινα ἀποτμήματα τοῦ κυλίνδρου, ἃ ἔσται ἐλάττονα τῆς ὑπεροχῆς, ᾗ ὑπερέχει ὁ κύλινδρος τοῦ τριπλασίου τοῦ κώνου.",
        "en": "Thus, bisecting the circumferences that are left, joining straight lines, setting up on each of the triangles prisms of equal height with the cylinder, and doing this continually, we shall leave some segments of the cylinder which will be less than the excess by which the cylinder exceeds the triple of the cone. [X. 1]",
        "cs": "Rozpolujíce tedy zbývající oblouky a vodíce spojnice a na každém z trojúhelníků stavějíce hranoly stejně vysoké, jako jest válec, a to stále činíce, ostavíme nějaké úseky válcové, jež budou menší než rozdíl válce a trojnásobného kužele.",
        "cs_mod": "Budeme-li tedy půlit zbývající oblouky, spojovat jejich tětivy a nad každým trojúhelníkem sestrojovat hranoly o stejné výšce s válcem a pokračovat tak neustále, zůstanou podle věty o vyčerpání (X.1) jisté úseky válce, jejichž součet bude menší než přebytek, o nějž válec převyšuje trojnásobek kužele."
      },
      {
        "part": "proof",
        "tools": ["prismVol", "exhaustion"],
        "grc": "λελείφθω, καὶ ἔστω τὰ ΑΕ, ΕΒ, ΒΖ, ΖΓ, ΓΗ, ΗΔ, ΔΘ, ΘΑ· λοιπὸν ἄρα τὸ πρίσμα, οὗ βάσις μὲν τὸ ΑΕΒΖ ΓΗΔΘ πολύγωνον, ὕψος δὲ τὸ αὐτὸ τῷ κυλίνδρῳ, μεῖζόν ἐστιν ἢ τριπλάσιον τοῦ κώνου.",
        "en": "Let such segments be left, and let them be AE, EB, BF, FC, CG, GD, DH, HA; therefore the remainder, the prism of which the polygon AEBFCGDH is the base and the height is the same as that of the cylinder, is greater than triple of the cone.",
        "cs": "Ostavmež, a buďte to ty, které jsou na AE, EB, BF, FC, CG, GD, DH, HA; zbývající tedy hranol, jehož základnou mnohoúhelník AEBFCGDH a výška táž jako válce, jest větší než trojnásobný kužel.",
        "cs_mod": "Nechť takové úseky zůstanou, a to nad AE, EB, BF, FC, CG, GD, DH, HA; zbývající hranol se základnou AEBFCGDH a výškou rovnou výšce válce je pak větší než trojnásobek kužele."
      },
      {
        "part": "proof",
        "tools": ["pyramidVol", "prismVol"],
        "grc": "ἀλλὰ τὸ πρίσμα, οὗ βάσις μέν ἐστι τὸ ΑΕΒΖΓΗΔΘ πολύγωνον, ὕψος δὲ τὸ αὐτὸ τῷ κυλίνδρῳ, τριπλάσιόν ἐστι τῆς πυραμίδος, ἧς βάσις μέν ἐστι τὸ ΑΕΒΖΓΗΔΘ πολύγωνον, κορυφὴ δὲ ἡ αὐτὴ τῷ κώνῳ· καὶ ἡ πυραμὶς ἄρα, ἧς βάσις μὲν ἐστι τὸ ΑΕΒΖΓΗΔΘ πολύγωνον, κορυφὴ δὲ ἡ αὐτὴ τῷ κώνῳ, μείζων ἐστὶ τοῦ κώνου τοῦ βάσιν ἔχοντος τὸν ΑΒ ΓΔ κύκλον.",
        "en": "But the prism of which the polygon AEBFCGDH is the base and the height the same as that of the cylinder is triple of the pyramid of which the polygon AEBFCGDH is the base and the vertex is the same as that of the cone; [XII. 7, Por.] therefore also the pyramid of which the polygon AEBFCGDH is the base and the vertex is the same as that of the cone is greater than the cone which has the circle ABCD as base.",
        "cs": "Avšak hranol, jehož základnou mnohoúhelník AEBFCGDH a výška táž jako válce, je třikrát větší než jehlan, jehož základnou mnohoúhelník AEBFCGDH a temeno totéž jako kužele (XII. VII. důsl.); pročež i jehlan, jehož základnou mnohoúhelník AEBFCGDH a temeno totéž jako kužele, jest větší než kužel, jemuž základnou kruh ABCD.",
        "cs_mod": "Avšak hranol o základně AEBFCGDH a výšce rovné výšce válce je trojnásobkem jehlanu o základně AEBFCGDH se stejným vrcholem, jaký má kužel (XII.7 Důsl.); proto je i jehlan o základně AEBFCGDH a vrcholu totožném s vrcholem kužele větší než kužel se základnou v kruhu ABCD."
      },
      {
        "part": "proof",
        "tools": ["coneCylinder"],
        "grc": "ἀλλὰ καὶ ἐλάττων· ἐμπεριέχεται γὰρ ὑπʼ αὐτοῦ· ὅπερ ἐστὶν ἀδύνατον. οὐκ ἄρα ἐστὶν ὁ κύλινδρος τοῦ κώνου μείζων ἢ τριπλάσιος.",
        "en": "But it is also less, for it is enclosed by it: which is impossible. Therefore the cylinder is not greater than triple of the cone.",
        "cs": "Avšak i menší, neboť je v něm obsažen; což právě jest nemožné. Tedy válec není větší než trojnásobek kužele.",
        "cs_mod": "Zároveň je však menší, neboť je v kuželu obsažen — což je nemožné. Válec tedy není větší než trojnásobek kužele."
      },
      {
        "part": "proof",
        "tools": ["coneCylinder", "exhaustion"],
        "grc": "λέγω δή, ὅτι οὐδὲ ἐλάττων ἐστὶν ἢ τριπλάσιος ὁ κύλινδρος τοῦ κώνου. εἰ γὰρ δυνατόν, ἔστω ἐλάττων ἢ τριπλάσιος ὁ κύλινδρος τοῦ κώνου· ἀνάπαλιν ἄρα ὁ κῶνος τοῦ κυλίνδρου μείζων ἐστὶν ἢ τρίτον μέρος.",
        "en": "I say next that neither is the cylinder less than triple of the cone, For, if possible, let the cylinder be less than triple of the cone, therefore, inversely, the cone is greater than a third part of the cylinder.",
        "cs": "Pravím již, že válec není ani menší než trojnásobek kužele. Nuže, možno-li, buď válec menší než trojnásobek kužele. Obráceně tedy kužel jest větší než třetina válce.",
        "cs_mod": "Dále tvrdím, že válec není ani menší než trojnásobek kužele. Nechť je totiž, je-li to možné, válec menší než trojnásobek kužele; obráceně je pak kužel větší než třetina válce."
      },
      {
        "part": "construction",
        "tools": ["squareOn", "pyramidVol"],
        "grc": "ἐγγεγράφθω δὴ εἰς τὸν ΑΒΓΔ κύκλον τετράγωνον τὸ ΑΒΓΔ· τὸ ΑΒΓΔ ἄρα τετράγωνον μεῖζόν ἐστιν ἢ τὸ ἥμισυ τοῦ ΑΒΓΔ κύκλου. καὶ ἀνεστάτω ἀπὸ τοῦ ΑΒΓΔ τετραγώνου πυραμὶς τὴν αὐτὴν κορυφὴν ἔχουσα τῷ κώνῳ·",
        "en": "Let the square ABCD be inscribed in the circle ABCD; therefore the square ABCD is greater than the half of the circle ABCD. Now let there be set up from the square ABCD a pyramid having the same vertex with the cone;",
        "cs": "Vpišme tedy do kruhu ABCD čtverec ABCD; čtverec ABCD je tedy větší než polovina kruhu ABCD. A na čtverci ABCD postavme jehlan mající totéž temeno jako kužel;",
        "cs_mod": "Vepišme do kruhu ABCD čtverec ABCD; čtverec ABCD je pak větší než polovina kruhu ABCD. Nad čtvercem ABCD sestrojme jehlan se stejným vrcholem, jaký má kužel;"
      },
      {
        "part": "proof",
        "tools": ["parallelepiped", "prismVol"],
        "grc": "ἡ ἄρα ἀνασταθεῖσα πυραμὶς μείζων ἐστὶν ἢ τὸ ἥμισυ μέρος τοῦ κώνου, ἐπειδήπερ, ὡς ἔμπροσθεν ἐδείκνυμεν, ὅτι ἐὰν περὶ τὸν κύκλον τετράγωνον περιγράψωμεν, ἔσται τὸ ΑΒΓΔ τετράγωνον ἥμισυ τοῦ περὶ τὸν κύκλον περιγεγραμμένου τετραγώνου· καὶ ἐὰν ἀπὸ τῶν τετραγώνων στερεὰ παραλληλεπίπεδα ἀναστήσωμεν ἰσοϋψῆ τῷ κώνῳ, ἃ καὶ καλεῖται πρίσματα, ἔσται τὸ ἀνασταθὲν ἀπὸ τοῦ ΑΒΓΔ τετραγώνου ἥμισυ τοῦ ἀνασταθέντος ἀπὸ τοῦ περὶ τὸν κύκλον περιγραφέντος τετραγώνου· πρὸς ἄλληλα γάρ εἰσιν ὡς αἱ βάσεις.",
        "en": "therefore the pyramid so set up is greater than the half part of the cone, seeing that, as we proved before, if we circumscribe a square about the circle, the square ABCD will be half of the square circumscribed about the circle, and if we set up from the squares parallelepipedal solids of equal height with the cone, which are also called prisms, the solid set up from the square ABCD will be half of that set up from the square circumscribed about the circle; for they are to one another as their bases. [XI. 32]",
        "cs": "tož postavený jehlan jest větší než polovina kužele, jelikož právě, jak jsme svrchu dokazovali, když se kol kruhu opíše čtverec, bude čtverec ABCD polovinou čtverce kol kruhu opsaného; a když se na těch čtvercích postaví rovnoběžnostěny stejné výšky jako kužel, jež se zovou též hranoly, bude postavený na čtverci ABCD polovinou postaveného na čtverci opsaném kolem kruhu, neboť se mají k sobě jako základny (XI. XXXII.).",
        "cs_mod": "sestrojený jehlan je pak větší než polovina kužele: opíšeme-li totiž kruhu čtverec, je vepsaný čtverec ABCD polovinou čtverce opsaného, a vztyčíme-li nad oběma čtverci rovnoběžnostěny o stejné výšce s kuželem (nazývané též hranoly), bude těleso nad čtvercem ABCD polovinou tělesa nad opsaným čtvercem, neboť jsou v poměru svých základen (XI.32)."
      },
      {
        "part": "proof",
        "tools": ["pyramidVol", "coneCylinder"],
        "grc": "ὥστε καὶ τὰ τρίτα· καὶ πυραμὶς ἄρα, ἧς βάσις τὸ ΑΒΓΔ τετράγωνον, ἥμισύ ἐστι τῆς πυραμίδος τῆς ἀνασταθείσης ἀπὸ τοῦ περὶ τὸν κύκλον περιγραφέντος τετραγώνου. καί ἐστι μείζων ἡ πυραμὶς ἡ ἀνασταθεῖσα ἀπὸ τοῦ περὶ τὸν κύκλον τετραγώνου τοῦ κώνου· ἐμπεριέχει γὰρ αὐτόν. ἡ ἄρα πυραμὶς, ἧς βάσις τὸ ΑΒΓΔ τετράγωνον, κορυφὴ δὲ ἡ αὐτὴ τῷ κώνῳ, μείζων ἐστὶν ἢ τὸ ἥμισυ τοῦ κώνου.",
        "en": "Hence also the thirds of them are in that ratio; therefore also the pyramid of which the square ABCD is the base is half of the pyramid set up from the square circumscribed about the circle. And the pyramid set up from the square about the circle is greater than the cone, for it encloses it. Therefore the pyramid of which the square ABCD is the base and the vertex is the same with that of the cone is greater than the half of the cone.",
        "cs": "Pročež tak tomu i s třetinami, tedy též jehlan, jemuž základnou čtverec ABCD, jest polovina jehlanu postaveného na čtverci kol kruhu opsaném. I jest jehlan postavený na čtverci kol kruhu opsaném větší než kužel, neboť ten jest v onom obsažen. Pročež jehlan, jemuž základnou čtverec ABCD a temeno totéž jako kuželi, jest větší než polovina kužele.",
        "cs_mod": "Ve stejném poměru jsou tudíž i jejich třetiny, takže jehlan o základně ABCD je polovinou jehlanu nad opsaným čtvercem. Jehlan nad opsaným čtvercem je však větší než kužel, protože jej obklopuje; proto je jehlan o základně ABCD a vrcholu totožném s vrcholem kužele větší než polovina kužele."
      },
      {
        "part": "construction",
        "tools": ["bisectArc", "pyramidVol"],
        "grc": "τετμήσθωσαν αἱ ΑΒ, ΒΓ, ΓΔ, ΔΑ περιφέρειαι δίχα κατὰ τὰ Ε, Ζ, Η, Θ σημεῖα, καὶ ἐπεζεύχθωσαν αἱ ΑΕ, ΕΒ, ΒΖ, ΖΓ, ΓΗ, ΗΔ, ΔΘ, ΘΑ· καὶ ἕκαστον ἄρα τῶν ΑΕΒ, ΒΖΓ, ΓΗΔ, ΔΘΑ τριγώνων μεῖζόν ἐστιν ἢ τὸ ἥμισυ μέρος τοῦ καθʼ ἑαυτὸ τμήματος τοῦ ΑΒΓΔ κύκλου. καὶ ἀνεστάτωσαν ἐφʼ ἑκάστου τῶν ΑΕΒ, ΒΖΓ, ΓΗΔ, ΔΘΑ τριγώνων πυραμίδες τὴν αὐτὴν κορυφὴν ἔχουσαι τῷ κώνῳ· καὶ ἑκάστη ἄρα τῶν ἀνασταθεισῶν πυραμίδων κατὰ τὸν αὐτὸν τρόπον μείζων ἐστὶν ἢ τὸ ἥμισυ μέρος τοῦ καθʼ ἑαυτὴν τμήματος τοῦ κώνου.",
        "en": "Let the circumferences AB, BC, CD, DA be bisected at the points E, F, G, H, and let AE, EB, BF, FC, CG, GD, DH, HA be joined; therefore also each of the triangles AEB, BFC, CGD, DHA is greater than the half part of that segment of the circle ABCD which is about it. Now, on each of the triangles AEB, BFC, CGD, DHA let pyramids be set up which have the same vertex as the cone; therefore also each of the pyramids so set up is, in the same manner, greater than the half part of that segment of the cone which is about it.",
        "cs": "Rozpolmež oblouky AB, BC, CD, DA v bodech E, F, G, H a veďme spojnice AE, EB, BF, FC, CG, GD, DH, HA; tedy též každý z trojúhelníkův AEB, BFC, CGD, DHA jest větší než polovina příslušné úseče kruhu ABCD. A postavme na △AEB, BFC, CGD, DHA jehlany mající totéž temeno jako kužel; tedy též každý z postavených jehlanů z téhož důvodu větší jest než polovina příslušného úseku kuželového.",
        "cs_mod": "Rozpůlme oblouky AB, BC, CD, DA v bodech E, F, G, H a spojme AE, EB, BF, FC, CG, GD, DH, HA; každý z trojúhelníků AEB, BFC, CGD, DHA je pak větší než polovina příslušné úseče kruhu ABCD. Nad každým z trojúhelníků AEB, BFC, CGD, DHA sestrojme jehlan se stejným vrcholem, jaký má kužel; stejným způsobem je pak i každý z těchto jehlanů větší než polovina příslušného úseku kužele."
      },
      {
        "part": "proof",
        "tools": ["exhaustion", "pyramidVol"],
        "grc": "τέμνοντες δὴ τὰς ὑπολειπομένας περιφερείας δίχα καὶ ἐπιζευγνύντες εὐθείας καὶ ἀνιστάντες ἐφʼ ἑκάστου τῶν τριγώνων πυραμίδα τὴν αὐτὴν κορυφὴν ἔχουσαν τῷ κώνῳ καὶ τοῦτο ἀεὶ ποιοῦντες καταλείψομέν τινα ἀποτμήματα τοῦ κώνου, ἃ ἔσται ἐλάττονα τῆς ὑπεροχῆς, ᾗ ὑπερέχει ὁ κῶνος τοῦ τρίτου μέρους τοῦ κυλίνδρου. λελείφθω, καὶ ἔστω τὰ ἐπὶ τῶν ΑΕ, ΕΒ, ΒΖ, ΖΓ, ΓΗ, ΗΔ, ΔΘ, ΘΑ· λοιπὴ ἄρα ἡ πυραμίς, ἧς βάσις μέν ἐστι τὸ ΑΕΒΖΓΗΔΘ πολύγωνον, κορυφὴ δὲ ἡ αὐτὴ τῷ κώνῳ, μείζων ἐστὶν ἢ τρίτον μέρος τοῦ κυλίνδρου.",
        "en": "Thus, by bisecting the circumferences that are left, joining straight lines, setting up on each of the triangles a pyramid which has the same vertex as the cone, and doing this continually, we shall leave some segments of the cone which will be less than the excess by which the cone exceeds the third part of the cylinder. [X. 1] Let such be left, and let them be the segments on AE, EB, BF, FC, CG, GD, DH, HA; therefore the remainder, the pyramid of which the polygon AEBFCGDH is the base and the vertex the same with that of the cone, is greater than a third part of the cylinder.",
        "cs": "Rozpolujíce tedy zbývající oblouky a vodíce spojnice a stavějíce na všech trojúhelnících jehlany, mající totéž temeno jako kužel, a to stále činíce ostavíme nějaké úseky kuželové, jež budou menší než rozdíl kužele a třetiny válce. Ostavmež, a buďte to ty, které jsou na AE, EB, BF, FC, CG, GD, DH, HA; tedy zbývající jehlan, jemuž základnou mnohoúhelník AEBFCGDH a temeno totéž jako kuželi, jest větší než třetina válce.",
        "cs_mod": "Opakovaným půlením zbývajících oblouků, spojováním tětiv a sestrojováním jehlanů se stejným vrcholem zůstanou podle X.1 jisté úseky kužele menší než přebytek, o nějž kužel převyšuje třetinu válce. Nechť jsou to úseky nad AE, EB, BF, FC, CG, GD, DH, HA; zbývající jehlan o základně AEBFCGDH a vrcholu totožném s vrcholem kužele je pak větší než třetina válce."
      },
      {
        "part": "proof",
        "tools": ["pyramidVol", "prismVol"],
        "grc": "ἀλλʼ ἡ πυραμίς, ἧς βάσις μέν ἐστι τὸ ΑΕΒΖΓ ΗΔΘ πολύγωνον, κορυφὴ δὲ ἡ αὐτὴ τῷ κώνῳ, τρίτον ἐστὶ μέρος τοῦ πρίσματος, οὗ βάσις μέν ἐστι τὸ ΑΕΒΖΓ ΗΔΘ πολύγωνον, ὕψος δὲ τὸ αὐτὸ τῷ κυλίνδρῳ· τὸ ἄρα πρίσμα, οὗ βάσις μέν ἐστι τὸ ΑΕΒΖΓΗΔΘ πολύγωνον, ὕψος δὲ τὸ αὐτὸ τῷ κυλίνδρῳ, μεῖζόν ἐστι τοῦ κυλίνδρου, οὗ βάσις ἐστὶν ὁ ΑΒΓΔ κύκλος.",
        "en": "But the pyramid of which the polygon AEBFCGDH is the base and the vertex the same with that of the cone is a third part of the prism of which the polygon AEBFCGDH is the base and the height is the same with that of the cylinder; therefore the prism of which the polygon AEBFCGDH is the base and the height is the same with that of the cylinder is greater than the cylinder of which the circle ABCD is the base.",
        "cs": "Avšak jehlan, jemuž základnou mnohoúhelník AEBFCGDH a temeno totéž jako kuželi, je třetina hranolu, jenž má za základnu mnohoúhelník AEBFCGDH a touž výšku jako válec; pročež hranol, jemuž základnou mnohoúhelník AEBFCGDH a táž výška jako válci, jest větší než válec, jenž má za základnu kruh ABCD.",
        "cs_mod": "Avšak jehlan o základně AEBFCGDH a vrcholu totožném s vrcholem kužele je třetinou hranolu o základně AEBFCGDH a výšce rovné výšce válce; proto je tento hranol o základně AEBFCGDH větší než válec o základně v kruhu ABCD."
      },
      {
        "part": "proof",
        "tools": ["coneCylinder"],
        "grc": "ἀλλὰ καὶ ἔλαττον· ἐμπεριέχεται γὰρ ὑπʼ αὐτοῦ· ὅπερ ἐστὶν ἀδύνατον. οὐκ ἄρα ὁ κύλινδρος τοῦ κώνου ἐλάττων ἐστὶν ἢ τριπλάσιος. ἐδείχθη δέ, ὅτι οὐδὲ μείζων ἢ τριπλάσιος· τριπλάσιος ἄρα ὁ κύλινδρος τοῦ κώνου· ὥστε ὁ κῶνος τρίτον ἐστὶ μέρος τοῦ κυλίνδρου.",
        "en": "But it is also less, for it is enclosed by it: which is impossible. Therefore the cylinder is not less than triple of the cone. But it was proved that neither is it greater than triple; therefore the cylinder is triple of the cone; hence the cone is a third part of the cylinder.",
        "cs": "Avšak i menší, neboť je v něm obsažen; což právě jest nemožné. Pročež válec není menší než trojnásobek kužele; dokázáno však bylo, že ani větší než trojnásobek; tedy válec je trojnásobek kužele; a tak jest kužel třetina válce.",
        "cs_mod": "Zároveň je však menší, neboť je ve válci obsažen — což je nemožné. Válec tedy není menší než trojnásobek kužele; bylo však dokázáno, že není ani větší než jeho trojnásobek; válec je tudíž trojnásobkem kužele, a kužel je tak třetinou válce."
      },
      {
        "part": "conclusion",
        "tools": ["coneCylinder"],
        "grc": "πᾶς ἄρα κῶνος κυλίνδρου τρίτον μέρος ἐστὶ τοῦ τὴν αὐτὴν βάσιν ἔχοντος αὐτῷ καὶ ὕψος ἴσον· ὅπερ ἔδει δεῖξαι.",
        "en": "Therefore etc. Q. E. D.",
        "cs": "Tedy každý kužel je třetina válce, — —",
        "cs_mod": "Každý kužel je tedy třetinou válce o téže základně a stejné výšce; což bylo třeba dokázat."
      }
    ]
  },
  {
    "number": 11,
    "title_cs": "Kužely a válce téže výšky se mají k sobě navzájem jako své základny.",
    "footnotes": [
      {
        "step": 0,
        "source": "Úměrnost kuželů a válců o stejné výšce základnám (XII.11)",
        "text": "Tato věta je křivočarým protějškem věty XII.5–6 pro jehlany a XI.32 pro rovnoběžnostěny: kužely ke kuželům a válce k válcům téže výšky jsou v poměru obsahů svých kruhových základen."
      },
      {
        "step": 3,
        "source": "Značení pomocných těles v řečtině, u Heatha a u Servíta",
        "text": "Řecká písmena Ξ a Ψ pro menší těleso a přebytek přepisuje Heath jako O a X, zatímco Servít jako O a Y (a vrchol osmiboké základny Χ přepisuje Heath jako W, Servít jako X)."
      }
    ],
    "segments": [
      {
        "part": "enunciation",
        "tools": ["coneCylinder"],
        "grc": "οἱ ὑπὸ τὸ αὐτὸ ὕψος ὄντες κῶνοι καὶ κύλινδροι πρὸς ἀλλήλους εἰσὶν ὡς αἱ βάσεις.",
        "en": "Cones and cylinders which are of the same height are to one another as their bases.",
        "cs": "Kužele a válce téže výšky mají se k sobě jako základny.",
        "cs_mod": "Kužely a válce o stejné výšce jsou k sobě navzájem v poměru svých základen."
      },
      {
        "part": "setting_out",
        "tools": ["coneCylinder"],
        "grc": "ἔστωσαν ὑπὸ τὸ αὐτὸ ὕψος κῶνοι καὶ κύλινδροι, ὧν βάσεις μὲν εἰσιν οἱ ΑΒΓΔ, ΕΖΗΘ κύκλοι, ἄξονες δὲ οἱ ΚΛ, ΜΝ, διάμετροι δὲ τῶν βάσεων αἱ ΑΓ, ΕΗ· λέγω, ὅτι ἐστὶν ὡς ὁ ΑΒΓΔ κύκλος πρὸς τὸν ΕΖΗΘ κύκλον, οὕτως ὁ ΑΛ κῶνος πρὸς τὸν ΕΝ κῶνον.",
        "en": "Let there be cones and cylinders of the same height, let the circles ABCD, EFGH be their bases, KL, MN their axes and AC, EG the diameters of their bases; I say that, as the circle ABCD is to the circle EFGH, so is the cone AL to the cone EN.",
        "cs": "Touž výšku mějte kužele a válce, jimž jsou základnami kruhy ABCD, EFGH a osami KL, MN, a průměry základen AC, EG; pravím, že kužel AL : EN = ABCD : EFGH.",
        "cs_mod": "Nechť jsou dány kužely a válce téže výšky se základnami v kruzích ABCD a EFGH, osami KL a MN a průměry základen AC a EG; tvrdím, že kruh ABCD se má ke kruhu EFGH jako kužel AL ke kuželu EN."
      },
      {
        "part": "proof",
        "tools": ["exhaustion"],
        "grc": "εἰ γὰρ μή, ἔσται ὡς ὁ ΑΒΓΔ κύκλος πρὸς τὸν ΕΖΗΘ κύκλον, οὕτως ὁ ΑΛ κῶνος ἤτοι πρὸς ἔλασσόν τι τοῦ ΕΝ κώνου στερεὸν ἢ πρὸς μεῖζον. ἔστω πρότερον πρὸς ἔλασσον τὸ Ξ, καὶ ᾧ ἔλασσόν ἐστι τὸ Ξ στερεὸν τοῦ ΕΝ κώνου, ἐκείνῳ ἴσον ἔστω τὸ Ψ στερεόν· ὁ ΕΝ κῶνος ἄρα ἴσος ἐστὶ τοῖς Ξ, Ψ στερεοῖς.",
        "en": "For, if not, then, as the circle ABCD is to the circle EFGH, so will the cone AL be either to some solid less than the cone EN or to a greater. First, let it be in that ratio to a less solid O, and let the solid X be equal to that by which the solid O is less than the cone EN; therefore the cone EN is equal to the solids O, X.",
        "cs": "Neboť, není-li tomu tak, bude se míti kruh ABCD k EFGH jako kužel AL buď k nějakému tělesu menšímu než EN nebo k většímu. Měj se dříve jako k menšímu O, a budiž EN − O = Y; pročež EN = O + Y.",
        "cs_mod": "Není-li tomu tak, bude se kruh ABCD mít ke kruhu EFGH jako kužel AL buď k nějakému tělesu menšímu než kužel EN, anebo k většímu. Nechť se tak má nejprve k menšímu tělesu O a nechť těleso X se rovná rozdílu, o nějž je O menší než kužel EN; pak se kužel EN rovná součtu těles O a X."
      },
      {
        "part": "construction",
        "tools": ["squareOn", "pyramidVol"],
        "grc": "ἐγγεγράφθω εἰς τὸν ΕΖΗΘ κύκλον τετράγωνον τὸ ΕΖΗΘ· τὸ ἄρα τετράγωνον μεῖζόν ἐστιν ἢ τὸ ἥμισυ τοῦ κύκλου. ἀνεστάτω ἀπὸ τοῦ ΕΖ ΗΘ τετραγώνου πυραμὶς ἰσοϋψὴς τῷ κώνῳ· ἡ ἄρα ἀνασταθεῖσα πυραμὶς μείζων ἐστὶν ἢ τὸ ἥμισυ τοῦ κώνου, ἐπειδήπερ ἐὰν περιγράψωμεν περὶ τὸν κύκλον τετράγωνον, καὶ ἀπʼ αὐτοῦ ἀναστήσωμεν πυραμίδα ἰσοϋψῆ τῷ κώνῳ, ἡ ἐγγραφεῖσα πυραμὶς ἥμισύ ἐστι τῆς περιγραφείσης· πρὸς ἀλλήλας γάρ εἰσιν ὡς αἱ βάσεις· ἐλάττων δὲ ὁ κῶνος τῆς περιγραφείσης πυραμίδος.",
        "en": "Let the square EFGH be inscribed in the circle EFGH; therefore the square is greater than the half of the circle. Let there be set up from the square EFGH a pyramid of equal height with the cone; therefore the pyramid so set up is greater than the half of the cone, inasmuch as, if we circumscribe a square about the circle, and set up from it a pyramid of equal height with the cone, the inscribed pyramid is half of the circumscribed pyramid, for they are to one another as their bases, [XII. 6] while the cone is less than the circumscribed pyramid.",
        "cs": "Vpišme do kruhu EFGH čtverec EFGH; tedy čtverec jest větší než polovina kruhu. Postavme na čtverci EFGH jehlan stejné s kuželem výšky; tedy postavený jehlan jest větší než polovina kužele, ježto právě, když kolem kruhu opíšeme čtverec a na něm postavíme jehlan stejné s kuželem výšky, vepsaný jehlan jest polovinou opsaného, neboť se mají k sobě jako základny (XII. VI.); a kužel jest menší než opsaný jehlan.",
        "cs_mod": "Vepišme do kruhu EFGH čtverec EFGH, jenž je větší než polovina kruhu, a vztyčme nad ním jehlan o stejné výšce s kuželem. Sestrojený jehlan je větší než polovina kužele, neboť opíšeme-li kruhu čtverec a vztyčíme-li nad ním jehlan téže výšky, je vepsaný jehlan polovinou opsaného (mají se k sobě jako základny dle XII.6), přičemž kužel je menší než opsaný jehlan."
      },
      {
        "part": "construction",
        "tools": ["bisectArc", "pyramidVol"],
        "grc": "τετμήσθωσαν αἱ ΕΖ, ΖΗ, ΗΘ, ΘΕ περιφέρειαι δίχα κατὰ τὰ Ο, Π, Ρ, Σ σημεῖα, καὶ ἐπεζεύχθωσαν αἱ ΘΟ, ΟΕ, ΕΠ, ΠΖ, ΖΡ, ΡΗ, ΗΣ, ΣΘ. ἕκαστον ἄρα τῶν ΘΟΕ, ΕΠΖ, ΖΡΗ, ΗΣΘ τριγώνων μεῖζόν ἐστιν ἢ τὸ ἥμισυ τοῦ καθʼ ἑαυτὸ τμήματος τοῦ κύκλου. ἀνεστάτω ἐφʼ ἑκάστου τῶν ΘΟΕ, ΕΠΖ, ΖΡΗ, ΗΣΘ τριγώνων πυραμὶς ἰσοϋψὴς τῷ κώνῳ· καὶ ἑκάστη ἄρα τῶν ἀνασταθεισῶν πυραμίδων μείζων ἐστὶν ἢ τὸ ἥμισυ τοῦ καθʼ ἑαυτὴν τμήματος τοῦ κώνου.",
        "en": "Let the circumferences EF, FG, GH, HE be bisected at the points P, Q, R, S, and let HP, PE, EQ, QF, FR, RG, GS, SH be joined. Therefore each of the triangles HPE, EQF, FRG, GSH is greater than the half of that segment of the circle which is about it. On each of the triangles HPE, EQF, FRG, GSH let there be set up a pyramid of equal height with the cone; therefore, also, each of the pyramids so set up is greater than the half of that segment of the cone which is about it.",
        "cs": "Rozpolmež oblouky EF, FG, GH, HE v bodech P, Q, R, S a veďme spojnice HP, PE, EQ, QF, FR, RG, GS, SH. Každý tedy z trojúhelníkův HPE, EQF, FRG, GSH jest větší než polovina příslušné úseče kruhové. Postavme na △HPE, EQF, FRG, GSH jehlany stejné výšky, jako má kužel; každý tedy z postavených jehlanů jest větší než polovina příslušného úseku kuželového.",
        "cs_mod": "Rozpůlme oblouky EF, FG, GH, HE v bodech P, Q, R, S a spojme úsečky HP, PE, EQ, QF, FR, RG, GS, SH; každý z trojúhelníků HPE, EQF, FRG, GSH je pak větší než polovina příslušné kruhové úseče. Nad každým z trojúhelníků HPE, EQF, FRG, GSH vztyčme jehlan o stejné výšce s kuželem; každý z těchto jehlanů je pak větší než polovina příslušného úseku kužele."
      },
      {
        "part": "proof",
        "tools": ["exhaustion", "pyramidVol"],
        "grc": "τέμνοντες δὴ τὰς ὑπολειπομένας περιφερείας δίχα καὶ ἐπιζευγνύντες εὐθείας καὶ ἀνιστάντες ἐπὶ ἑκάστου τῶν τριγώνων πυραμίδας ἰσοϋψεῖς τῷ κώνῳ καὶ ἀεὶ τοῦτο ποιοῦντες καταλείψομέν τινα ἀποτμήματα τοῦ κώνου, ἃ ἔσται ἐλάσσονα τοῦ Ψ στερεοῦ. λελείφθω, καὶ ἔστω τὰ ἐπὶ τῶν ΘΟΕ, ΕΠΖ, ΖΡΗ, ΗΣΘ· λοιπὴ ἄρα ἡ πυραμίς, ἧς βάσις τὸ ΘΟΕΠΖΡΗΣ πολύγωνον, ὕψος δὲ τὸ αὐτὸ τῷ κώνῳ, μείζων ἐστὶ τοῦ Ξ στερεοῦ.",
        "en": "Thus, bisecting the circumferences which are left, joining straight lines, setting up on each of the triangles pyramids of equal height with the cone, and doing this continually, we shall leave some segments of the cone which will be less than the solid X. [X. 1] Let such be left, and let them be the segments on HP, PE, EQ, QF, FR, RG, GS, SH; therefore the remainder, the pyramid of which the polygon HPEQFRGS is the base and the height the same with that of the cone, is greater than the solid O.",
        "cs": "Rozpolujíce zbývající oblouky a vodíce spojnice a stavějíce na všech trojúhelnících jehlany téže výšky, jako má kužel, a to stále činíce ostavíme zajisté nějaké úseky kuželové, jež budou menší než těleso Y. Ostavmež, a buďte to ty, které jsou na HPE, EQF, FRG, GSH; pročež zbývající jehlan, jemuž základnou mnohoúhelník HPEQFRGS a výška táž jako kuželi, větší jest než těleso O.",
        "cs_mod": "Opakovaným půlením zbývajících oblouků, spojováním tětiv a vztyčováním jehlanů téže výšky zůstanou podle X.1 jisté úseky kužele menší než těleso X. Nechť zůstanou úseky nad HP, PE, EQ, QF, FR, RG, GS, SH; zbývající jehlan o základně HPEQFRGS a výšce rovné výšce kužele je pak větší než těleso O."
      },
      {
        "part": "construction",
        "tools": ["simPoly", "pyramidVol"],
        "grc": "ἐγγεγράφθω καὶ εἰς τὸν ΑΒΓΔ κύκλον τῷ ΘΟΕΠΖΡΗΣ πολυγώνῳ ὅμοιόν τε καὶ ὁμοίως κείμενον πολύγωνον τὸ ΔΤΑΥΒ ΦΓΧ, καὶ ἀνεστάτω ἐπʼ αὐτοῦ πυραμὶς ἰσοϋψὴς τῷ ΑΛ κώνῳ.",
        "en": "Let there also be inscribed in the circle ABCD the polygon DTAUBVCW similar and similarly situated to the polygon HPEQFRGS, and on it let a pyramid be set up of equal height with the cone AL.",
        "cs": "Vpišme též do kruhu ABCD mnohoúhelník DTAUBVCX mnohoúhelníku HPEQFRGS podobný a podobně položený a postavme na něm jehlan stejné výšky, jako má kužel AL.",
        "cs_mod": "Vepišme také do kruhu ABCD mnohoúhelník DTAUBVCW podobný a podobně položený k mnohoúhelníku HPEQFRGS a vztyčme nad ním jehlan o stejné výšce s kuželem AL."
      },
      {
        "part": "proof",
        "tools": ["circleExhaust", "ratioTrans"],
        "grc": "ἐπεὶ οὖν ἐστιν ὡς τὸ ἀπὸ τῆς ΑΓ πρὸς τὸ ἀπὸ τῆς ΕΗ, οὕτως τὸ ΔΤΑΥΒΦΓΧ πολύγωνον πρὸς τὸ ΘΟΕ ΠΖΡΗΣ πολύγωνον, ὡς δὲ τὸ ἀπὸ τῆς ΑΓ πρὸς τὸ ἀπὸ τῆς ΕΗ, οὕτως ὁ ΑΒΓΔ κύκλος πρὸς τὸν ΕΖΗΘ κύκλον, καὶ ὡς ἄρα ὁ ΑΒΓΔ κύκλος πρὸς τὸν ΕΖΗΘ κύκλον, οὕτως τὸ ΔΤΑΥΒΦΓΧ πολύγωνον πρὸς τὸ ΘΟΕΠΖΡΗΣ πολύγωνον.",
        "en": "Since then, as the square on AC is to the square on EG, so is the polygon DTAUBVCW to the polygon HPEQFRGS, [XII. 1] while, as the square on AC is to the square on EG, so is the circle ABCD to the circle EFGH, [XII. 2] therefore also, as the circle ABCD is to the circle EFGH, so is the polygon DTAUBVCW to the polygon HPEQFRGS.",
        "cs": "Ježto tedy AC² : EG² = DTAUBVCX : HPEQFRGS (XII. I.) a AC² : EG² = kruh ABCD : EFGH (XII. II.), tedy též kruh ABCD : EFGH = DTAUBVCX : HPEQFRGS.",
        "cs_mod": "Protože pak čtverec nad AC se má ke čtverci nad EG jako mnohoúhelník DTAUBVCW k mnohoúhelníku HPEQFRGS (XII.1) a zároveň jako kruh ABCD ke kruhu EFGH (XII.2), má se i kruh ABCD ke kruhu EFGH jako mnohoúhelník DTAUBVCW k mnohoúhelníku HPEQFRGS."
      },
      {
        "part": "proof",
        "tools": ["pyramidVol", "alternando"],
        "grc": "ὡς δὲ ὁ ΑΒΓΔ κύκλος πρὸς τὸν ΕΖΗΘ κύκλον, οὕτως ὁ ΑΛ κῶνος πρὸς τὸ Ξ στερεόν, ὡς δὲ τὸ ΔΤΑΥΒΦΓΧ πολύγωνον πρὸς τὸ ΘΟΕΠΖ ΡΗΣ πολύγωνον, οὕτως ἡ πυραμίς, ἧς βάσις μὲν τὸ ΔΤΑΥΒΦΓΧ πολύγωνον, κορυφὴ δὲ τὸ Λ σημεῖον, πρὸς τὴν πυραμίδα, ἧς βάσις μὲν τὸ ΘΟΕΠΖΡΗΣ πολύγωνον, κορυφὴ δὲ τὸ Ν σημεῖον. καὶ ὡς ἄρα ὁ ΑΛ κῶνος πρὸς τὸ Ξ στερεόν, οὕτως ἡ πυραμίς, ἧς βάσις μὲν τὸ ΔΤΑΥΒΦΓΧ πολύγωνον, κορυφὴ δὲ τὸ Λ σημεῖον, πρὸς τὴν πυραμίδα, ἧς βάσις μὲν τὸ ΘΟΕΠΖΡΗΣ πολύγωνον, κορυφὴ δὲ τὸ Ν σημεῖον· ἐναλλὰξ ἄρα ἐστὶν ὡς ὁ ΑΛ κῶνος πρὸς τὴν ἐν αὐτῷ πυραμίδα, οὕτως τὸ Ξ στερεὸν πρὸς τὴν ἐν τῷ ΕΝ κώνῳ πυραμίδα.",
        "en": "But, as the circle ABCD is to the circle EFGH, so is the cone AL to the solid O, and, as the polygon DTAUBVCW is to the polygon HPEQFRGS, so is the pyramid of which the polygon DTAUBVCW is the base and the point L the vertex to the pyramid of which the polygon HPEQFRGS is the base and the point N the vertex. [XII. 6] Therefore also, as the cone AL is to the solid O, so is the pyramid of which the polygon DTAUBVCW is the base and the point L the vertex to the pyramid of which the polygon HPEQFRGS is the base and the point N the vertex; [V. 11] therefore, alternately, as the cone AL is to the pyramid in it, so is the solid O to the pyramid in the cone EN. [V. 16]",
        "cs": "Avšak kruh ABCD : EFGH = AL : O, a DTAUBVCX k HPEQFRGS jako jehlan, jehož základnou mnohoúhelník DTAUBVCX a temenem bod L, k jehlanu, jehož základnou HPEQFRGS a temenem bod N. Pročež i AL má se k O jako jehlan, jehož základnou DTAUBVCX a temenem L, k jehlanu, jehož základnou HPEQFRGS a temenem N; tedy střídavě kužel AL k jehlanu v něm obsaženému jako těleso O k jehlanu v kuželi EN.",
        "cs_mod": "Avšak kruh ABCD se má ke kruhu EFGH jako kužel AL k tělesu O, a mnohoúhelník DTAUBVCW k mnohoúhelníku HPEQFRGS jako jehlan o základně DTAUBVCW a vrcholu L k jehlanu o základně HPEQFRGS a vrcholu N (XII.6). Tedy i kužel AL se má k tělesu O jako první jehlan k druhému (V.11), a po vystřídání členů (V.16) se kužel AL má k jehlanu v něm vepsanému jako těleso O k jehlanu v kuželu EN."
      },
      {
        "part": "proof",
        "tools": ["coneCylinder", "exhaustion"],
        "grc": "μείζων δὲ ὁ ΑΛ κῶνος τῆς ἐν αὐτῷ πυραμίδος· μεῖζον ἄρα καὶ τὸ Ξ στερεὸν τῆς ἐν τῷ ΕΝ κώνῳ πυραμίδος. ἀλλὰ καὶ ἔλασσον· ὅπερ ἄτοπον. οὐκ ἄρα ἐστὶν ὡς ὁ ΑΒΓΔ κύκλος πρὸς τὸν ΕΖΗΘ κύκλον, οὕτως ὁ ΑΛ κῶνος πρὸς ἔλασσόν τι τοῦ ΕΝ κώνου στερεόν. ὁμοίως δὴ δείξομεν, ὅτι οὐδέ ἐστιν ὡς ὁ ΕΖΗΘ κύκλος πρὸς τὸν ΑΒΓΔ κύκλον, οὕτως ὁ ΕΝ κῶνος πρὸς ἔλασσόν τι τοῦ ΑΛ κώνου στερεόν.",
        "en": "But the cone AL is greater than the pyramid in it; therefore the solid O is also greater than the pyramid in the cone EN. But it is also less: which is absurd. Therefore the cone AL is not to any solid less than the cone EN as the circle ABCD is to the circle EFGH. Similarly we can prove that neither is the cone EN to any solid less than the cone AL as the circle EFGH is to the circle ABCD.",
        "cs": "Kužel AL však jest větší než jehlan v něm obsažený; pročež i těleso O jest větší než jehlan v kuželi EN. Avšak i menší; což právě jest nemožné. Tedy kruh ABCD nemá se ke kruhu EFGH jako kužel AL k nějakému tělesu menšímu než jest kužel EN. Podobně zajisté dokážeme, že ani se nemá kruh EFGH ke kruhu ABCD jako kužel EN k nějakému tělesu menšímu než jest AL.",
        "cs_mod": "Kužel AL je však větší než jehlan v něm vepsaný, a proto by i těleso O muselo být větší než jehlan v kuželu EN — je však zároveň menší, což je spor. Kužel AL se tedy nemá k žádnému tělesu menšímu než kužel EN jako kruh ABCD ke kruhu EFGH. Obdobně dokážeme, že ani kužel EN se nemá k žádnému tělesu menšímu než kužel AL jako kruh EFGH ke kruhu ABCD."
      },
      {
        "part": "proof",
        "tools": ["ratioTrans", "exhaustion"],
        "grc": "λέγω δή, ὅτι οὐδέ ἐστιν ὡς ὁ ΑΒΓΔ κύκλος πρὸς τὸν ΕΖΗΘ κύκλον, οὕτως ὁ ΑΛ κῶνος πρὸς μεῖζόν τι τοῦ ΕΝ κώνου στερεόν. εἰ γὰρ δυνατόν, ἔστω πρὸς μεῖζον τὸ Ξ· ἀνάπαλιν ἄρα ἐστὶν ὡς ὁ ΕΖΗΘ κύκλος πρὸς τὸν ΑΒΓΔ κύκλον, οὕτως τὸ Ξ στερεὸν πρὸς τὸν ΑΛ κῶνον. ἀλλʼ ὡς τὸ Ξ στερεὸν πρὸς τὸν ΑΛ κῶνον, οὕτως ὁ ΕΝ κῶνος πρὸς ἔλασσόν τι τοῦ ΑΛ κώνου στερεόν· καὶ ὡς ἄρα ὁ ΕΖΗΘ κύκλος πρὸς τὸν ΑΒΓΔ κύκλον, οὕτως ὁ ΕΝ κῶνος πρὸς ἔλασσόν τι τοῦ ΑΛ κώνου στερεόν· ὅπερ ἀδύνατον ἐδείχθη.",
        "en": "I say next that neither is the cone AL to any solid greater than the cone EN as the circle ABCD is to the circle EFGH. For, if possible, let it be in that ratio to a greater solid O; therefore, inversely, as the circle EFGH is to the circle ABCD, so is the solid O to the cone AL. But, as the solid O is to the cone AL, so is the cone EN to some solid less than the cone AL; therefore also, as the circle EFGH is to the circle ABCD, so is the cone EN to some solid less than the cone AL: which was proved impossible.",
        "cs": "Pravím již, že ani se nemá kruh ABCD k EFGH jako kužel AL k většímu nějakému tělesu než jest EN. Nuže, možno-li, měj se jako k většímu O; obráceně tedy kruh EFGH : ABCD = O : AL. Avšak O má se k AL jako EN k nějakému tělesu menšímu než jest AL; pročež také kruh EFGH k ABCD jako EN k nějakému tělesu menšímu než jest AL; což právě bylo svrchu dokázáno nemožným.",
        "cs_mod": "Dále tvrdím, že kužel AL se v poměru kruhu ABCD ke kruhu EFGH nemá ani k žádnému tělesu většímu než kužel EN. Kdyby se totiž tak měl k většímu tělesu O, pak by se obráceně kruh EFGH měl ke kruhu ABCD jako těleso O ke kuželu AL; avšak jako O ke kuželu AL, tak se má kužel EN k jistému tělesu menšímu než kužel AL — což se již ukázalo jako nemožné."
      },
      {
        "part": "proof",
        "tools": ["coneCylinder", "ratioTrans"],
        "grc": "οὐκ ἄρα ἐστὶν ὡς ὁ ΑΒΓΔ κύκλος πρὸς τὸν ΕΖΗΘ κύκλον, οὕτως ὁ ΑΛ κῶνος πρὸς μεῖζόν τι τοῦ ΕΝ κώνου στερεόν. ἐδείχθη δέ, ὅτι οὐδὲ πρὸς ἔλασσον· ἔστιν ἄρα ὡς ὁ ΑΒΓΔ κύκλος πρὸς τὸν ΕΖΗΘ κύκλον, οὕτως ὁ ΑΛ κῶνος πρὸς τὸν ΕΝ κῶνον. ἀλλʼ ὡς ὁ κῶνος πρὸς τὸν κῶνον, ὁ κύλινδρος πρὸς τὸν κύλινδρον· τριπλασίων γὰρ ἑκάτερος ἑκατέρου. καὶ ὡς ἄρα ὁ ΑΒΓΔ κύκλος πρὸς τὸν ΕΖΗΘ κύκλον, οὕτως οἱ ἐπʼ αὐτῶν ἰσοϋψεῖς τοῖς κώνοις κύλινδροι.",
        "en": "Therefore the cone AL is not to any solid greater than the cone EN as the circle ABCD is to the circle EFGH. But it was proved that neither is it in this ratio to a less solid; therefore, as the circle ABCD is to the circle EFGH, so is the cone AL to the cone EN. But, as the cone is to the cone, so is the cylinder to the cylinder, for each is triple of each; [XII. 10] Therefore also, as the circle ABCD is to the circle EFGH, so are the cylinders on them which are of equal height.",
        "cs": "Tedy nemá se kruh ABCD k EFGH jako kužel AL k většímu nějakému tělesu než jest EN. Dokázáno pak bylo, že ani jako k menšímu; pročež kruh ABCD : EFGH = kužel AL : EN. Avšak jako kužel ke kuželi, tak se má válec k válci; neboť tyto jsou každý třikrát větší než ony (XII. X.). Pročež jako kruh ABCD ke kruhu EFGH, tak se mají k sobě i válce stejně vysoké, postavené na nich.",
        "cs_mod": "Kužel AL se tedy jako kruh ABCD ke kruhu EFGH nemá ani k většímu, ani k menšímu tělesu, a proto se kruh ABCD má ke kruhu EFGH jako kužel AL ke kuželu EN. Protože však každý válec je trojnásobkem příslušného kužele (XII.10), mají se ve stejném poměru jako základny ABCD a EFGH i válce o stejné výšce nad nimi sestrojené."
      },
      {
        "part": "conclusion",
        "tools": ["coneCylinder"],
        "grc": "οἱ ἄρα ὑπὸ τὸ αὐτὸ ὕψος ὄντες κῶνοι καὶ κύλινδροι πρὸς ἀλλήλους εἰσὶν ὡς αἱ βάσεις· ὅπερ ἔδει δεῖξαι.",
        "en": "Therefore etc. Q. E. D.",
        "cs": "Tedy kužele a válce téže výšky — —",
        "cs_mod": "Kužely a válce téže výšky se tedy mají k sobě navzájem jako své základny; což bylo třeba dokázat."
      }
    ]
  }
]

b7 = [
  {
    "number": 13,
    "title_cs": "Protne-li se válec rovinou rovnoběžnou s jeho protějšími podstavami, má se dílčí válec k dílčímu válci jako příslušná část osy k části osy.",
    "footnotes": [
      {
        "step": 0,
        "source": "Přímá aplikace Eudoxovy definice rovnosti poměrů (Def.V.5 v XII.13)",
        "text": "Věta XII.13 je ukázkou přímého použití Eudoxovy definice úměrnosti (Def.V.5) v 3D geometrii: prodloužením osy EF na obě strany na libovolné stejné násobky KL = m·EK a KM = n·KF vzniknou dílčí válce stejných podstav i výšek (XII.11)."
      },
      {
        "step": 2,
        "source": "Značení vrcholů v XII.13",
        "text": "Řecké body Ξ, Π, Φ, Χ přepisuje Heath jako O, Q, V, W (válec PW se základnami PQ, VW), zatímco Servít užívá O, Q, V, X (válec PX se základnami PQ, VX)."
      }
    ],
    "segments": [
      {
        "part": "enunciation",
        "tools": ["coneCylinder", "planeParallel"],
        "grc": "ἐὰν κύλινδρος ἐπιπέδῳ τμηθῇ παραλλήλῳ ὄντι τοῖς ἀπεναντίον ἐπιπέδοις, ἔσται ὡς ὁ κύλινδρος πρὸς τὸν κύλινδρον, οὕτως ὁ ἄξων πρὸς τὸν ἄξονα.",
        "en": "If a cylinder be cut by a plane which is parallel to its opposite planes, then, as the cylinder is to the cylinder, so will the axis be to the axis.",
        "cs": "Když se protne válec rovinou, s rovinami protějšími rovnoběžnou, bude se míti válec k válci jako osa k ose.",
        "cs_mod": "Protne-li se válec rovinou rovnoběžnou s jeho protějšími podstavami, bude se dílčí válec mít k dílčímu válci jako osa k ose."
      },
      {
        "part": "setting_out",
        "tools": ["planeParallel", "coneCylinder"],
        "grc": "κύλινδρος γὰρ ὁ ΑΔ ἐπιπέδῳ τῷ ΗΘ τετμήσθω παραλλήλῳ ὄντι τοῖς ἀπεναντίον ἐπιπέδοις τοῖς ΑΒ, ΓΔ, καὶ συμβαλλέτω τῷ ἄξονι τὸ ΗΘ ἐπίπεδον κατὰ τὸ Κ σημεῖον· λέγω, ὅτι ἐστὶν ὡς ὁ ΒΗ κύλινδρος πρὸς τὸν ΗΔ κύλινδρον, οὕτως ὁ ΕΚ ἄξων πρὸς τὸν ΚΖ ἄξονα.",
        "en": "For let the cylinder AD be cut by the plane GH which is parallel to the opposite planes AB, CD, and let the plane GH meet the axis at the point K; I say that, as the cylinder BG is to the cylinder GD, so is the axis EK to the axis KF.",
        "cs": "Nuže protněme válec AD rovinou GH, s protějšími rovinami AB, CD rovnoběžnou, a rovina GH sbíhej se v bodě K s osou; pravím, že válec BG : GD = osa EK : KF.",
        "cs_mod": "Nechť je válec AD protnut rovinou GH rovnoběžnou s protějšími rovinami AB, CD a nechť rovina GH protíná osu v bodě K; tvrdím, že válec BG se má k válci GD jako osa EK k ose KF."
      },
      {
        "part": "construction",
        "tools": ["ruler", "equimultiple"],
        "grc": "Ἐκβεβλήσθω γὰρ ὁ ΕΖ ἄξων ἐφʼ ἑκάτερα τὰ μέρη ἐπὶ τὰ Λ, Μ σημεῖα, καὶ ἐκκείσθωσαν τῷ ΕΚ ἄξονι ἴσοι ὁσοιδηποτοῦν οἱ ΕΝ, ΝΛ, τῷ δὲ ΖΚ ἴσοι ὁσοιδηποτοῦν οἱ ΖΞ, ΞΜ, καὶ νοείσθω ὁ ἐπὶ τοῦ ΛΜ ἄξονος κύλινδρος ὁ ΟΧ, οὗ βάσεις οἱ ΟΠ, ΦΧ κύκλοι.",
        "en": "For let the axis EF be produced in both directions to the points L, M, and let there be set out any number whatever of axes EN, NL equal to the axis EK, and any number whatever FO, OM equal to FK; and let the cylinder PW on the axis LM be conceived of which the circles PQ, VW are the bases.",
        "cs": "Nuže prodlužmež osu EF na obě strany do bodův L, M, a budiž EK = EN = NL (jakýkoli počet) a FK = FO = OM (jakýkoli počet), a mysleme si na ose LM válec PX, jehož základnami jsou kruhy PQ, VX.",
        "cs_mod": "Prodlužme osu EF na obě strany do bodů L a M, nanesme libovolný počet úseků EN, NL rovných ose EK a libovolný počet úseků FO, OM rovných ose FK, a nad osou LM si představme válec PW se základnami v kruzích PQ a VW."
      },
      {
        "part": "construction",
        "tools": ["planeParallel"],
        "grc": "καὶ ἐκβεβλήσθω διὰ τῶν Ν, Ξ σημείων ἐπίπεδα παράλληλα τοῖς ΑΒ, ΓΔ καὶ ταῖς βάσεσι τοῦ ΟΧ κυλίνδρου καὶ ποιείτωσαν τοὺς ΡΣ, ΤΥ κύκλους περὶ τὰ Ν, Ξ κέντρα.",
        "en": "Let planes be carried through the points N, O parallel to AB, CD and to the bases of the cylinder PW, and let them produce the circles RS, TU about the centres N, O.",
        "cs": "A proložme body N, O roviny rovnoběžné s AB, CD i se základnami válce PX, a vznikejte tím kruhy RS, TU kolem středů N, O.",
        "cs_mod": "Body N a O proložme roviny rovnoběžné s rovinami AB, CD i se základnami válce PW, čímž vzniknou kruhy RS a TU se středy N a O."
      },
      {
        "part": "proof",
        "tools": ["coneCylinder"],
        "grc": "καὶ ἐπεὶ οἱ ΛΝ, ΝΕ, ΕΚ ἄξονες ἴσοι εἰσὶν ἀλλήλοις, οἱ ἄρα ΠΡ, ΡΒ, ΒΗ κύλινδροι πρὸς ἀλλήλους εἰσὶν ὡς αἱ βάσεις. ἴσαι δέ εἰσιν αἱ βάσεις· ἴσοι ἄρα καὶ οἱ ΠΡ, ΡΒ, ΒΗ κύλινδροι ἀλλήλοις.",
        "en": "Then, since the axes LN, NE, EK are equal to one another, therefore the cylinders QR, RB, BG are to one another as their bases. [XII. 11] But the bases are equal; therefore the cylinders QR, RB, BG are also equal to one another.",
        "cs": "A ježto osy LN, NE, EK jsou stejné, tedy válce QR, RB, BG mají se k sobě jako základny (XII. XI.). Základny však jsou stejné; pročež i válce QR, RB, BG jsou si rovny.",
        "cs_mod": "Protože osy LN, NE, EK jsou sobě rovny, mají se válce QR, RB, BG k sobě navzájem jako své základny (XII.11). Jejich základny jsou však shodné, a proto jsou si rovny i válce QR, RB, BG."
      },
      {
        "part": "proof",
        "tools": ["equimultiple"],
        "grc": "ἐπεὶ οὖν οἱ ΛΝ, ΝΕ, ΕΚ ἄξονες ἴσοι εἰσὶν ἀλλήλοις, εἰσὶ δὲ καὶ οἱ ΠΡ, ΡΒ, ΒΗ κύλινδροι ἴσοι ἀλλήλοις, καί ἐστιν ἴσον τὸ πλῆθος τῷ πλήθει, ὁσαπλασίων ἄρα ὁ ΚΛ ἄξων τοῦ ΕΚ ἄξονος, τοσαυταπλασίων ἔσται καὶ ὁ ΠΗ κύλινδρος τοῦ ΗΒ κυλίνδρου. διὰ τὰ αὐτὰ δὴ καὶ ὁσαπλασίων ἐστὶν ὁ ΜΚ ἄξων τοῦ ΚΖ ἄξονος, τοσαυταπλασίων ἐστὶ καὶ ὁ ΧΗ κύλινδρος τοῦ ΗΔ κυλίνδρου.",
        "en": "Since then the axes LN, NE, EK are equal to one another, and the cylinders QR, RB, BG are also equal to one another, and the multitude of the former is equal to the multitude of the latter, therefore, whatever multiple the axis KL is of the axis EK, the same multiple also will the cylinder QG be of the cylinder GB. For the same reason, whatever multiple the axis MK is of the axis KF, the same multiple also is the cylinder WG of the cylinder GD.",
        "cs": "Ježto tedy osy LN, NE, EK jsou stejné a též válce QR, RB, BG jsou si rovny a počet roven počtu, tedy kolikrát větší jest osa KL než EK, tolikrát i válec QG bude větší než GB. Z téže příčiny ovšem i kolikrát větší jest osa MK než KF, tolikrát větší jest i válec XG než GD.",
        "cs_mod": "Protože osy LN, NE, EK jsou sobě rovny, válce QR, RB, BG jsou si rovněž rovny a jejich počet je týž, je válec QG takovým násobkem válce GB, jakým násobkem osy EK je osa KL. Ze stejného důvodu je i válec WG takovým násobkem válce GD, jakým násobkem osy KF je osa MK."
      },
      {
        "part": "proof",
        "tools": ["coneCylinder", "equimultiple"],
        "grc": "καὶ εἰ μὲν ἴσος ἐστὶν ὁ ΚΛ ἄξων τῷ ΚΜ ἄξονι, ἴσος ἔσται καὶ ὁ ΠΗ κύλινδρος τῷ ΗΧ κυλίνδρῳ, εἰ δὲ μείζων ὁ ἄξων τοῦ ἄξονος, μείζων καὶ ὁ κύλινδρος τοῦ κυλίνδρου, καὶ εἰ ἐλάσσων, ἐλάσσων.",
        "en": "And, if the axis KL is equal to the axis KM, the cylinder QG will also be equal to the cylinder GW, if the axis is greater than the axis, the cylinder will also be greater than the cylinder, and if less, less.",
        "cs": "A jestli KL = KM, bude též QG = GX, pakli osa osy větší, větší též válec válce, pakli menší, menší.",
        "cs_mod": "A rovná-li se osa KL ose KM, rovná se i válec QG válci GW; je-li osa větší než osa, je i válec větší než válec, a je-li menší, je menší."
      },
      {
        "part": "conclusion",
        "tools": ["ratioDef5", "coneCylinder"],
        "grc": "τεσσάρων δὴ μεγεθῶν ὄντων, ἀξόνων μὲν τῶν ΕΚ, ΚΖ, κυλίνδρων δὲ τῶν ΒΗ, ΗΔ, εἴληπται ἰσάκις πολλαπλάσια, τοῦ μὲν ΕΚ ἄξονος καὶ τοῦ ΒΗ κυλίνδρου ὅ τε ΛΚ ἄξων καὶ ὁ ΠΗ κύλινδρος, τοῦ δὲ ΚΖ ἄξονος καὶ τοῦ ΗΔ κυλίνδρου ὅ τε ΚΜ ἄξων καὶ ὁ ΗΧ κύλινδρος, καὶ δέδεικται, ὅτι εἰ ὑπερέχει ὁ ΚΛ ἄξων τοῦ ΚΜ ἄξονος, ὑπερέχει καὶ ὁ ΠΗ κύλινδρος τοῦ ΗΧ κυλίνδρου, καὶ εἰ ἴσος, ἴσος, καὶ εἰ ἐλάσσων, ἐλάσσων. ἔστιν ἄρα ὡς ὁ ΕΚ ἄξων πρὸς τὸν ΚΖ ἄξονα, οὕτως ὁ ΒΗ κύλινδρος πρὸς τὸν ΗΔ κύλινδρον· ὅπερ ἔδει δεῖξαι.",
        "en": "Thus, there being four magnitudes, the axes EK, KF and the cylinders BG, GD, there have been taken equimultiples of the axis EK and of the cylinder BG, namely the axis LK and the cylinder QG, and equimultiples of the axis KF and of the cylinder GD, namely the axis KM and the cylinder GW; and it has been proved that, if the axis KL is in excess of the axis KM, the cylinder QG is also in excess of the cylinder GW, if equal, equal, and if less, less. Therefore, as the axis EK is to the axis KF, so is the cylinder BG to the cylinder GD. [V. Def. 5] Q. E. D.",
        "cs": "Když jsou tedy čtyři veličiny, osy EK, KF a válce BG, GD, osa LK a válec QG jsou vzaty za stejné násobky osy EK a válce BG, osa pak KM a válec GX za stejné násobky osy KF a válce GD, a dokázáno jest, když osa KL > KM, že též válec QG > GX, a když osy stejné, stejné i válce, a když menší, menší. Tedy válec BG : GD = osa EK : KF; což právě bylo dokázati.",
        "cs_mod": "Máme-li tedy čtyři veličiny — osy EK, KF a válce BG, GD — byly vzaty stejné násobky osy EK a válce BG (totiž osa LK a válec QG) a stejné násobky osy KF a válce GD (totiž osa KM a válec GW) a ukázalo se, že převyšuje-li osa KL osu KM, převyšuje i válec QG válec GW, při rovnosti jsou si rovny a je-li menší, je menší. Podle Def.V.5 se tedy osa EK má k ose KF jako válec BG k válci GD; což bylo třeba dokázat."
      }
    ]
  },
  {
    "number": 14,
    "title_cs": "Kužely a válce o stejných základnách se mají k sobě navzájem jako své výšky.",
    "footnotes": [
      {
        "step": 0,
        "source": "Spojení vět XII.10, XII.11 a XII.13 (XII.14)",
        "text": "Eukleidés prodlouží osu druhého válce o výšku prvního, čímž převede porovnání dvou válců o shodných základnách na XII.11 (stejné výšky) a XII.13 (řez téhož válce rovnoběžnou rovinou), a pomocí XII.10 výsledek okamžitě přenese i na kužely."
      },
      {
        "step": 2,
        "source": "Očištění Servítova textu v XII.14",
        "text": "V Servítově tisku byla ze znění XII.14 vyčleněna zalomená poznámka z paty strany „20) Rozuměj, že stejným poměrem“ a opraven OCR překlep „na kruzích ABP“ -> „na kruzích AB, CD“."
      }
    ],
    "segments": [
      {
        "part": "enunciation",
        "tools": ["coneCylinder"],
        "grc": "οἱ ἐπὶ ἴσων βάσεων ὄντες κῶνοι καὶ κύλινδροι πρὸς ἀλλήλους εἰσὶν ὡς τὰ ὕψη.",
        "en": "Cones and cylinders which are on equal bases are to one another as their heights.",
        "cs": "Kužele a válce na stejných základnách mají se k sobě jako výšky.",
        "cs_mod": "Kužely a válce o stejných základnách jsou k sobě navzájem v poměru svých výšek."
      },
      {
        "part": "setting_out",
        "tools": ["coneCylinder"],
        "grc": "ἔστωσαν γὰρ ἐπὶ ἴσων βάσεων τῶν ΑΒ, ΓΔ κύκλων κύλινδροι οἱ ΕΒ, ΖΔ· λέγω, ὅτι ἐστὶν ὡς ὁ ΕΒ κύλινδρος πρὸς τὸν ΖΔ κύλινδρον, οὕτως ὁ ΗΘ ἄξων πρὸς τὸν ΚΛ ἄξονα.",
        "en": "For let EB, FD be cylinders on equal bases, the circles AB, CD; I say that, as the cylinder EB is to the cylinder FD, so is the axis GH to the axis KL.",
        "cs": "Nuže buďte válce (kolmé) EB, FD na stejných základnách, totiž na kruzích AB, CD; pravím, že EB : FD = GH : KL.",
        "cs_mod": "Nechť jsou válce EB a FD postaveny na stejných základnách, kruzích AB a CD; tvrdím, že válec EB se má k válci FD jako osa GH k ose KL."
      },
      {
        "part": "construction",
        "tools": ["ruler", "transferSeg"],
        "grc": "Ἐκβεβλήσθω γὰρ ὁ ΚΛ ἄξων ἐπὶ τὸ Ν σημεῖον, καὶ κείσθω τῷ ΗΘ ἄξονι ἴσος ὁ ΛΝ, καὶ περὶ ἄξονα τὸν ΛΝ κύλινδρος νενοήσθω ὁ ΓΜ.",
        "en": "For let the axis KL be produced to the point N, let LN be made equal to the axis GH, and let the cylinder CM be conceived about LN as axis.",
        "cs": "Nuže prodlužmež osu KL do bodu N a budiž LN = GH, a kolem osy LN mysleme si válec CM.",
        "cs_mod": "Prodlužme osu KL do bodu N, učiňme LN rovnou ose GH a kolem osy LN si představme válec CM."
      },
      {
        "part": "proof",
        "tools": ["coneCylinder"],
        "grc": "ἐπεὶ οὖν οἱ ΕΒ, ΓΜ κύλινδροι ὑπὸ τὸ αὐτὸ ὕψος εἰσίν, πρὸς ἀλλήλους εἰσὶν ὡς αἱ βάσεις. ἴσαι δέ εἰσιν αἱ βάσεις ἀλλήλαις· ἴσοι ἄρα εἰσὶ καὶ οἱ ΕΒ, ΓΜ κύλινδροι.",
        "en": "Since then the cylinders EB, CM are of the same height, they are to one another as their bases. [XII. 11] But the bases are equal to one another; therefore the cylinders EB, CM are also equal.",
        "cs": "Ježto tedy válce EB, CM mají touž výšku, mají se k sobě jako základny (XII. XI.). Základny však jsou stejné; pročež stejné jsou i válce EB, CM.",
        "cs_mod": "Protože válce EB a CM mají stejnou výšku, mají se k sobě jako své základny (XII.11). Základny jsou si však rovny, a proto jsou si rovny i válce EB a CM."
      },
      {
        "part": "proof",
        "tools": ["planeParallel", "ratioTrans"],
        "grc": "καὶ ἐπεὶ κύλινδρος ὁ ΖΜ ἐπιπέδῳ τέτμηται τῷ ΓΔ παραλλήλῳ ὄντι τοῖς ἀπεναντίον ἐπιπέδοις, ἔστιν ἄρα ὡς ὁ ΓΜ κύλινδρος πρὸς τὸν ΖΔ κύλινδρον, οὕτως ὁ ΛΝ ἄξων πρὸς τὸν ΚΛ ἄξονα. ἴσος δέ ἐστιν ὁ μὲν ΓΜ κύλινδρος τῷ ΕΒ κυλίνδρῳ, ὁ δὲ ΛΝ ἄξων τῷ ΗΘ ἄξονι· ἔστιν ἄρα ὡς ὁ ΕΒ κύλινδρος πρὸς τὸν ΖΔ κύλινδρον, οὕτως ὁ ΗΘ ἄξων πρὸς τὸν ΚΛ ἄξονα.",
        "en": "And, since the cylinder FM has been cut by the plane CD which is parallel to its opposite planes, therefore, as the cylinder CM is to the cylinder FD, so is the axis LN to the axis KL. [XII. 13] But the cylinder CM is equal to the cylinder EB, and the axis LN to the axis GH; therefore, as the cylinder EB is to the cylinder FD, so is the axis GH to the axis KL.",
        "cs": "A ježto válec FM proťat jest rovinou CD, s rovinami protějšími rovnoběžnou, válec CM : FD = osa LN : KL (XII. XIII.). Avšak válec CM = EB a osa LN = GH; tedy válec EB : FD = osa GH : KL.",
        "cs_mod": "A protože válec FM je protnut rovinou CD rovnoběžnou s protějšími podstavami, má se válec CM k válci FD jako osa LN k ose KL (XII.13). Válec CM je však roven válci EB a osa LN ose GH; proto se válec EB má k válci FD jako osa GH k ose KL."
      },
      {
        "part": "conclusion",
        "tools": ["coneCylinder", "ratioTrans"],
        "grc": "ὡς δὲ ὁ ΕΒ κύλινδρος πρὸς τὸν ΖΔ κύλινδρον, οὕτως ὁ ΑΒΗ κῶνος πρὸς τὸν ΓΔΚ κῶνον. καὶ ὡς ἄρα ὁ ΗΘ ἄξων πρὸς τὸν ΚΛ ἄξονα, οὕτως ὁ ΑΒΗ κῶνος πρὸς τὸν ΓΔΚ κῶνον καὶ ὁ ΕΒ κύλινδρος πρὸς τὸν ΖΔ κύλινδρον· ὅπερ ἔδει δεῖξαι.",
        "en": "But, as the cylinder EB is to the cylinder FD, so is the cone ABG to the cone CDK. [XII. 10] Therefore also, as the axis GH is to the axis KL, so is the cone ABG to the cone CDK and the cylinder EB to the cylinder FD. Q. E. D.",
        "cs": "Jako však se má válec EB k FD, tak kužel ABG k CDK (XII. X.). Pročež ABG : CDK = GH : KL = EB : FD; což právě bylo dokázati.",
        "cs_mod": "Avšak jak se má válec EB k válci FD, tak se má i kužel ABG ke kuželu CDK (XII.10). Proto se osa GH má k ose KL stejně jako kužel ABG ke kuželu CDK i jako válec EB k válci FD; což bylo třeba dokázat."
      }
    ]
  },
  {
    "number": 15,
    "title_cs": "U objemově stejných kuželů a válců jsou základny nepřímo úměrné výškám; a kužely či válce, jejichž základny jsou nepřímo úměrné výškám, jsou si objemově rovny.",
    "footnotes": [
      {
        "step": 0,
        "source": "Nepřímá úměrnost základen a výšek u kuželů a válců (XII.15)",
        "text": "Křivočarý analog vět XI.34 (rovnoběžnostěny) a XII.9 (jehlany): V₁ = V₂ ⇔ S₁ : S₂ = h₂ : h₁, což odpovídá vzorcům V_válec = S·h a V_kužel = ⅓ S·h."
      },
      {
        "step": 4,
        "source": "Značení válců AO, EP a pomocného bodu Q",
        "text": "Řecké body Ξ, Ο, Π přepisuje Heath i Servít shodně jako O, P, Q (válce AO a EP, odříznutá výška QN = KL a pomocný válec ES)."
      }
    ],
    "segments": [
      {
        "part": "enunciation",
        "tools": ["coneCylinder"],
        "grc": "τῶν ἴσων κώνων καὶ κυλίνδρων ἀντιπεπόνθασιν αἱ βάσεις τοῖς ὕψεσιν· καὶ ὧν κώνων καὶ κυλίνδρων ἀντιπεπόνθασιν αἱ βάσεις τοῖς ὕψεσιν, ἴσοι εἰσὶν ἐκεῖνοι.",
        "en": "In equal cones and cylinders the bases are reciprocally proportional to the heights; and those cones and cylinders in which the bases are reciprocally proportional to the heights are equal.",
        "cs": "Ve stejných kuželích a válcích základny mají se k sobě obráceným poměrem výšek; a ve kterých kuželích a válcích mají se k sobě základny obráceným poměrem výšek, ty jsou stejné.",
        "cs_mod": "V objemově stejných kuželích a válcích jsou základny nepřímo úměrné výškám; a ty kužely a válce, v nichž jsou základny nepřímo úměrné výškám, mají stejný objem."
      },
      {
        "part": "setting_out",
        "tools": ["coneCylinder"],
        "grc": "ἔστωσαν ἴσοι κῶνοι καὶ κύλινδροι, ὧν βάσεις μὲν οἱ ΑΒΓΔ, ΕΖΗΘ κύκλοι, διάμετροι δὲ αὐτῶν αἱ ΑΓ, ΕΗ, ἄξονες δὲ οἱ ΚΛ, ΜΝ, οἵτινες καὶ ὕψη εἰσὶ τῶν κώνων ἢ κυλίνδρων, καὶ συμπεπληρώσθωσαν οἱ ΑΞ, ΕΟ κύλινδροι. λέγω, ὅτι τῶν ΑΞ, ΕΟ κυλίνδρων ἀντιπεπόνθασιν αἱ βάσεις τοῖς ὕψεσιν, καί ἐστιν ὡς ἡ ΑΒΓΔ βάσις πρὸς τὴν ΕΖΗΘ βάσιν, οὕτως τὸ ΜΝ ὕψος πρὸς τὸ ΚΛ ὕψος.",
        "en": "Let there be equal cones and cylinders of which the circles ABCD, EFGH are the bases; let AC, EG be the diameters of the bases, and KL, MN the axes, which are also the heights of the cones or cylinders; let the cylinders AO, EP be completed. I say that in the cylinders AO, EP the bases are reciprocally proportional to the heights, that is, as the base ABCD is to the base EFGH, so is the height MN to the height KL.",
        "cs": "Mějme stejné (obsahem) kužele a válce, jejichž základnami jsou kruhy ABCD, EFGH, průměry pak jejich AC, EG a osami KL, MN, jež jsou také výškami kuželů nebo válců, a doplňme válce AO, EP; pravím, že ve válcích AO, EP základny mají se k sobě obráceným poměrem výšek, a to ABCD : EFGH = MN : KL.",
        "cs_mod": "Nechť jsou dány objemově stejné kužely a válce se základnami v kruzích ABCD a EFGH, průměry základen AC a EG a osami KL a MN, které jsou zároveň jejich výškami; doplňme válce AO a EP. Tvrdím, že ve válcích AO a EP jsou základny nepřímo úměrné výškám, totiž že základna ABCD se má k základně EFGH jako výška MN k výšce KL."
      },
      {
        "part": "proof",
        "tools": ["coneCylinder"],
        "grc": "τὸ γὰρ ΛΚ ὕψος τῷ ΜΝ ὕψει ἤτοι ἴσον ἐστὶν ἢ οὔ. ἔστω πρότερον ἴσον. ἔστι δὲ καὶ ὁ ΑΞ κύλινδρος τῷ ΕΟ κυλίνδρῳ ἴσος. οἱ δὲ ὑπὸ τὸ αὐτὸ ὕψος ὄντες κῶνοι καὶ κύλινδροι πρὸς ἀλλήλους εἰσὶν ὡς αἱ βάσεις· ἴση ἄρα καὶ ἡ ΑΒΓΔ βάσις τῇ ΕΖΗΘ βάσει. ὥστε καὶ ἀντιπέπονθεν, ὡς ἡ ΑΒΓΔ βάσις πρὸς τὴν ΕΖΗΘ βάσιν, οὕτως τὸ ΜΝ ὕψος πρὸς τὸ ΚΛ ὕψος.",
        "en": "For the height LK is either equal to the height MN or not equal. First, let it be equal. Now the cylinder AO is also equal to the cylinder EP. But cones and cylinders which are of the same height are to one another as their bases; [XII. 11] therefore the base ABCD is also equal to the base EFGH. Hence also, reciprocally, as the base ABCD is to the base EFGH, so is the height MN to the height KL.",
        "cs": "Výška LK je zajisté s výškou MN buď stejná nebo nikoli. Budiž dříve stejná. Je však i válec AO = EP. A kužele i válce stejné výšky mají se k sobě jako základny; tedy též základna ABCD = EFGH. A tak jsou k sobě také v poměru obráceném, ABCD : EFGH = MN : KL.",
        "cs_mod": "Výška LK je totiž výšce MN buď rovna, nebo ne. Nechť je jí nejprve rovna. Válec AO má stejný objem jako válec EP, a protože kužely a válce téže výšky jsou v poměru svých základen (XII.11), rovná se i základna ABCD základně EFGH. Tedy i nepřímo platí ABCD : EFGH = MN : KL."
      },
      {
        "part": "construction",
        "tools": ["transferSeg", "planeParallel"],
        "grc": "ἀλλὰ δὴ μὴ ἔστω τὸ ΛΚ ὕψος τῷ ΜΝ ἴσον, ἀλλʼ ἔστω μεῖζον τὸ ΜΝ, καὶ ἀφῃρήσθω ἀπὸ τοῦ ΜΝ ὕψους τῷ ΚΛ ἴσον τὸ ΠΝ, καὶ διὰ τοῦ Π σημείου τετμήσθω ὁ ΕΟ κύλινδρος ἐπιπέδῳ τῷ ΤΥΣ παραλλήλῳ τοῖς τῶν ΕΖΗΘ, ΡΟ κύκλων ἐπιπέδοις, καὶ ἀπὸ βάσεως μὲν τοῦ ΕΖΗΘ κύκλου, ὕψους δὲ τοῦ ΝΠ κύλινδρος νενοήσθω ὁ ΕΣ.",
        "en": "Next, let the height LK not be equal to MN, but let MN be greater; from the height MN let QN be cut off equal to KL, through the point Q let the cylinder EP be cut by the plane TUS parallel to the planes of the circles EFGH, RP, and let the cylinder ES be conceived erected from the circle EFGH as base and with height NQ.",
        "cs": "Avšak již nebuď výška LK stejná s MN, nýbrž větší buď MN, a od výšky MN odřízněme QN stejnou s KL a v bodě Q protněme válec EP rovinou TUS rovnoběžnou s rovinami kruhovými EFGH, RP, a na základně EFGH do výšky NQ mysleme si válec ES.",
        "cs_mod": "Nechť nyní výška LK není rovna výšce MN a nechť je MN větší. Od výšky MN odřízněme úsek QN roven KL, bodem Q proložme rovinu TUS rovnoběžnou s rovinami kruhů EFGH a RP, která protne válec EP, a nad základnou EFGH o výšce NQ si představme válec ES."
      },
      {
        "part": "proof",
        "tools": ["coneCylinder", "ratioTrans"],
        "grc": "καὶ ἐπεὶ ἴσος ἐστὶν ὁ ΑΞ κύλινδρος τῷ ΕΟ κυλίνδρῳ, ἔστιν ἄρα ὡς ὁ ΑΞ κύλινδρος πρὸς τὸν ΕΣ κύλινδρον, οὕτως ὁ ΕΟ κύλινδρος πρὸς τὸν ΕΣ κύλινδρον. ἀλλʼ ὡς μὲν ὁ ΑΞ κύλινδρος πρὸς τὸν ΕΣ κύλινδρον, οὕτως ἡ ΑΒΓΔ βάσις πρὸς τὴν ΕΖΗΘ· ὑπὸ γὰρ τὸ αὐτὸ ὕψος εἰσὶν οἱ ΑΞ, ΕΣ κύλινδροι· ὡς δὲ ὁ ΕΟ κύλινδρος πρὸς τὸν ΕΣ, οὕτως τὸ ΜΝ ὕψος πρὸς τὸ ΠΝ ὕψος· ὁ γὰρ ΕΟ κύλινδρος ἐπιπέδῳ τέτμηται παραλλήλῳ ὄντι τοῖς ἀπεναντίον ἐπιπέδοις.",
        "en": "Now, since the cylinder AO is equal to the cylinder EP, therefore, as the cylinder AO is to the cylinder ES, so is the cylinder EP to the cylinder ES. [V. 7] But, as the cylinder AO is to the cylinder ES, so is the base ABCD to the base EFGH, for the cylinders AO, ES are of the same height; [XII. 11] and, as the cylinder EP is to the cylinder ES, so is the height MN to the height QN, for the cylinder EP has been cut by a plane which is parallel to its opposite planes. [XII. 13]",
        "cs": "A ježto válec AO = EP, tedy AO : ES = EP : ES. Avšak AO : ES = ABCD : EFGH, neboť válce AO, ES mají touž výšku (XII. XI.). A EP : ES = MN : QN, neboť válec EP jest proťat rovinou rovnoběžnou s rovinami protějšími (XII. XIII.).",
        "cs_mod": "Protože válec AO se rovná válci EP, platí AO : ES = EP : ES (V.7). Avšak AO : ES = ABCD : EFGH, neboť válce AO a ES mají stejnou výšku (XII.11), a zároveň EP : ES = MN : QN, neboť válec EP je protnut rovinou rovnoběžnou s protějšími podstavami (XII.13)."
      },
      {
        "part": "proof",
        "tools": ["ratioTrans"],
        "grc": "ἔστιν ἄρα καὶ ὡς ἡ ΑΒΓΔ βάσις πρὸς τὴν ΕΖΗΘ βάσιν, οὕτως τὸ ΜΝ ὕψος πρὸς τὸ ΠΝ ὕψος. ἴσον δὲ τὸ ΠΝ ὕψος τῷ ΚΛ ὕψει· ἔστιν ἄρα ὡς ἡ ΑΒΓΔ βάσις πρὸς τὴν ΕΖΗΘ βάσιν, οὕτως τὸ ΜΝ ὕψος πρὸς τὸ ΚΛ ὕψος. τῶν ἄρα ΑΞ, ΕΟ κυλίνδρων ἀντιπεπόνθασιν αἱ βάσεις τοῖς ὕψεσιν.",
        "en": "Therefore also, as the base ABCD is to the base EFGH, so is the height MN to the height QN. [V. 11] But the height QN is equal to the height KL; therefore, as the base ABCD is to the base EFGH, so is the height MN to the height KL. Therefore in the cylinders AO, EP the bases are reciprocally proportional to the heights.",
        "cs": "Pročež ABCD : EFGH = MN : QN. Avšak QN = KL; tedy ABCD : EFGH = MN : KL. Tedy ve válcích AO, EP základny mají se k sobě obráceným poměrem výšek.",
        "cs_mod": "Proto se také základna ABCD má k základně EFGH jako výška MN k výšce QN (V.11); jelikož však QN = KL, platí ABCD : EFGH = MN : KL. Ve válcích AO a EP jsou tedy základny nepřímo úměrné výškám."
      },
      {
        "part": "proof",
        "tools": ["coneCylinder", "ratioTrans"],
        "grc": "ἀλλὰ δὴ τῶν ΑΞ, ΕΟ κυλίνδρων ἀντιπεπονθέτωσαν αἱ βάσεις τοῖς ὕψεσιν, καὶ ἔστω ὡς ἡ ΑΒΓΔ βάσις πρὸς τὴν ΕΖΗΘ βάσιν, οὕτως τὸ ΜΝ ὕψος πρὸς τὸ ΚΛ ὕψος· λέγω, ὅτι ἴσος ἐστὶν ὁ ΑΞ κύλινδρος τῷ ΕΟ κυλίνδρῳ. τῶν γὰρ αὐτῶν κατασκευασθέντων ἐπεί ἐστιν ὡς ἡ ΑΒΓΔ βάσις πρὸς τὴν ΕΖΗΘ βάσιν, οὕτως τὸ ΜΝ ὕψος πρὸς τὸ ΚΛ ὕψος, ἴσον δὲ τὸ ΚΛ ὕψος τῷ ΠΝ ὕψει, ἔστιν ἄρα ὡς ἡ ΑΒΓΔ βάσις πρὸς τὴν ΕΖΗΘ βάσιν, οὕτως τὸ ΜΝ ὕψος πρὸς τὸ ΠΝ ὕψος.",
        "en": "Next, in the cylinders AO, EP let the bases be reciprocally proportional to the heights, that is, as the base ABCD is to the base EFGH, so let the height MN be to the height KL; I say that the cylinder AO is equal to the cylinder EP. For, with the same construction, since, as the base ABCD is to the base EFGH, so is the height MN to the height KL, while the height KL is equal to the height QN, therefore, as the base ABCD is to the base EFGH, so is the height MN to the height QN",
        "cs": "Avšak mějte se již základny válců k sobě obráceným poměrem výšek, takže ABCD : EFGH = MN : KL; pravím, že válec AO = EP. Neboť, vykonáme-li touž úpravu, ježto ABCD : EFGH = MN : KL a KL = QN, tedy ABCD : EFGH = MN : NQ.",
        "cs_mod": "Naopak nechť jsou ve válcích AO a EP základny nepřímo úměrné výškám, tedy ABCD : EFGH = MN : KL; tvrdím, že válec AO se rovná válci EP. Při téže konstrukci totiž z ABCD : EFGH = MN : KL a z rovnosti KL = QN plyne ABCD : EFGH = MN : QN."
      },
      {
        "part": "conclusion",
        "tools": ["coneCylinder", "ratioTrans"],
        "grc": "ἀλλʼ ὡς μὲν ἡ ΑΒΓΔ βάσις πρὸς τὴν ΕΖΗΘ βάσιν, οὕτως ὁ ΑΞ κύλινδρος πρὸς τὸν ΕΣ κύλινδρον· ὑπὸ γὰρ τὸ αὐτὸ ὕψος εἰσίν· ὡς δὲ τὸ ΜΝ ὕψος πρὸς τὸ ΠΝ ὕψος, οὕτως ὁ ΕΟ κύλινδρος πρὸς τὸν ΕΣ κύλινδρον· ἔστιν ἄρα ὡς ὁ ΑΞ κύλινδρος πρὸς τὸν ΕΣ κύλινδρον, οὕτως ὁ ΕΟ κύλινδρος πρὸς τὸν ΕΣ. ἴσος ἄρα ὁ ΑΞ κύλινδρος τῷ ΕΟ κυλίνδρῳ. ὡσαύτως δὲ καὶ ἐπὶ τῶν κώνων· ὅπερ ἔδει δεῖξαι.",
        "en": "But, as the base ABCD is to the base EFGH, so is the cylinder AO to the cylinder ES, for they are of the same height; [XII. 11] and, as the height MN is to QN, so is the cylinder EP to the cylinder ES; [XII. 13] therefore, as the cylinder AO is to the cylinder ES, so is the cylinder EP to the cylinder ES. [V. 11] Therefore the cylinder AO is equal to the cylinder EP. [V. 9] And the same is true for the cones also. Q. E. D.",
        "cs": "Avšak ABCD : EFGH = válec AO : ES, neboť mají touž výšku; a výška MN : QN = válec EP : ES; pročež AO : ES = EP : ES. Tedy AO = EP (V. IX.). A právě tak tomu i s kuželi; což právě bylo dokázati.",
        "cs_mod": "Avšak ABCD : EFGH = AO : ES (stejná výška, XII.11) a MN : QN = EP : ES (XII.13), odkud AO : ES = EP : ES (V.11), a tedy válec AO se rovná válci EP (V.9). Totéž platí i pro kužely; což bylo třeba dokázat."
      }
    ]
  },
  {
    "number": 16,
    "title_cs": "Jsou-li dány dva soustředné kruhy, vepsat do většího kruhu rovnostranný mnohoúhelník o sudém počtu stran tak, aby se nedotýkal menšího kruhu.",
    "footnotes": [
      {
        "step": 0,
        "source": "Přípravná rovinná úloha pro mnohostěn mezi dvěma koulemi (XII.16)",
        "text": "Úloha XII.16 připravuje klíčový krok pro XII.17 (vepsání mnohostěnu mezi dvě soustředné koule): opakovaným půlením čtvrtkruhu podle X.1 získáme tětivu LD kratší než tečnový oblouk AD, takže tětiva leží celá vně vnitřního kruhu."
      },
      {
        "step": 1,
        "source": "Očištění Servítova textu od poznámek z paty strany",
        "text": "V Servítově tisku (str. 280) zasahovaly poznámky k XII.15 („Střed kruhu EFGH označ N…“, „Písmě T u Heiberga v obrazci vynecháno…“) přímo doprostřed znění XII.16; zde jsou ze znění věty čistě vyčleněny."
      }
    ],
    "segments": [
      {
        "part": "enunciation",
        "tools": ["circleExhaust", "fitChord"],
        "grc": "δύο κύκλων περὶ τὸ αὐτὸ κέντρον ὄντων εἰς τὸν μείζονα κύκλον πολύγωνον ἰσόπλευρόν τε καὶ ἀρτιόπλευρον ἐγγράψαι μὴ ψαῦον τοῦ ἐλάσσονος κύκλου.",
        "en": "Given two circles about the same centre, to inscribe in the greater circle an equilateral polygon with an even number of sides which does not touch the lesser circle.",
        "cs": "Dány-li dva kruhy kolem téhož středu (soustředné), vpiš do kruhu většího mnohoúhelník stejnostranný i sudostranný, aby se nedotýkal kruhu menšího.",
        "cs_mod": "Jsou-li dány dva soustředné kruhy, vepišme do většího kruhu rovnostranný mnohoúhelník se sudým počtem stran tak, aby se nedotýkal menšího kruhu."
      },
      {
        "part": "setting_out",
        "tools": ["compass"],
        "grc": "ἔστωσαν οἱ δοθέντες δύο κύκλοι οἱ ΑΒΓΔ, ΕΖΗΘ περὶ τὸ αὐτὸ κέντρον τὸ Κ· δεῖ δὴ εἰς τὸν μείζονα κύκλον τὸν ΑΒΓΔ πολύγωνον ἰσόπλευρόν τε καὶ ἀρτιόπλευρον ἐγγράψαι μὴ ψαῦον τοῦ ΕΖΗΘ κύκλου.",
        "en": "Let ABCD, EFGH be the two given circles about the same centre K; thus it is required to inscribe in the greater circle ABCD an equilateral polygon with an even number of sides which does not touch the circle EFGH.",
        "cs": "Danými dvěma kruhy kolem téhož středu K buďtež ABCD, EFGH; má se tedy do většího kruhu ABCD vepsati mnohoúhelník stejnostranný i sudostranný, aby se nedotýkal kruhu EFGH.",
        "cs_mod": "Nechť jsou dány dva kruhy ABCD a EFGH se společným středem K; do většího kruhu ABCD máme vepsat rovnostranný mnohoúhelník o sudém počtu stran, který se nedotýká kruhu EFGH."
      },
      {
        "part": "construction",
        "tools": ["ruler", "tangentAt"],
        "grc": "ἤχθω γὰρ διὰ τοῦ Κ κέντρου εὐθεῖα ἡ ΒΚΔ, καὶ ἀπὸ τοῦ Η σημείου τῇ ΒΔ εὐθείᾳ πρὸς ὀρθὰς ἤχθω ἡ ΗΑ καὶ διήχθω ἐπὶ τὸ Γ· ἡ ΑΓ ἄρα ἐφάπτεται τοῦ ΕΖΗΘ κύκλου.",
        "en": "For let the straight line BKD be drawn through the centre K, and from the point G let GA be drawn at right angles to the straight line BD and carried through to C; therefore AC touches the circle EFGH. [III. 16, Por.]",
        "cs": "Nuže veďme středem K přímku BKD a v bodě G vztyčme na BD kolmici GA a prodlužme ji do C; tedy AC dotýká se kruhu EFGH (III. XVI. důsl.).",
        "cs_mod": "Veďme středem K přímku BKD a z bodu G vztyčme k úsečce BD kolmici GA a prodlužme ji do C; úsečka AC se tedy dotýká kruhu EFGH (III.16 Důsl.)."
      },
      {
        "part": "construction",
        "tools": ["bisectArc", "exhaustion"],
        "grc": "τέμνοντες δὴ τὴν ΒΑΔ περιφέρειαν δίχα καὶ τὴν ἡμίσειαν αὐτῆς δίχα καὶ τοῦτο ἀεὶ ποιοῦντες καταλείψομεν περιφέρειαν ἐλάσσονα τῆς ΑΔ.",
        "en": "Then, bisecting the circumference BAD, bisecting the half of it, and doing this continually, we shall leave a circumference less than AD. [X. 1]",
        "cs": "Rozpolujíce tedy oblouk BAD i polovinu jeho a to stále činíce ostavíme oblouk menší než AD.",
        "cs_mod": "Budeme-li pak půlit oblouk BAD, poté jeho polovinu a pokračovat tak neustále, zůstane podle X.1 oblouk menší než oblouk AD."
      },
      {
        "part": "construction",
        "tools": ["perpDrop", "congrSAS"],
        "grc": "λελείφθω, καὶ ἔστω ἡ ΛΔ, καὶ ἀπὸ τοῦ Λ ἐπὶ τὴν ΒΔ κάθετος ἤχθω ἡ ΛΜ καὶ διήχθω ἐπὶ τὸ Ν, καὶ ἐπεζεύχθωσαν αἱ ΛΔ, ΔΝ· ἴση ἄρα ἐστὶν ἡ ΛΔ τῇ ΔΝ.",
        "en": "Let such be left, and let it be LD; from L let LM be drawn perpendicular to BD and carried through to N, and let LD, DN be joined; therefore LD is equal to DN. [III. 3, I. 4]",
        "cs": "Ostavmež, a budiž to LD, a z L spusťme na BD kolmici LM a prodlužme ji do N a veďme spojnice LD, DN; tu jest LD = DN (III. III., I. IV.).",
        "cs_mod": "Nechť takový oblouk zůstane a je jím LD; z bodu L spusťme na BD kolmici LM, prodlužme ji do N a spojme úsečky LD a DN; pak platí LD = DN (III.3, I.4)."
      },
      {
        "part": "proof",
        "tools": ["parallel", "tangentAt"],
        "grc": "καὶ ἐπεὶ παράλληλός ἐστιν ἡ ΛΝ τῇ ΑΓ, ἡ δὲ ΑΓ ἐφάπτεται τοῦ ΕΖΗΘ κύκλου, ἡ ΛΝ ἄρα οὐκ ἐφάπτεται τοῦ ΕΖΗΘ κύκλου· πολλῷ ἄρα αἱ ΛΔ, ΔΝ οὐκ ἐφάπτονται τοῦ ΕΖΗΘ κύκλου.",
        "en": "Now, since LN is parallel to AC, and AC touches the circle EFGH, therefore LN does not touch the circle EFGH; therefore LD, DN are far from touching the circle EFGH.",
        "cs": "A ježto LN ∥ AC, AC pak dotýká se kruhu EFGH, tedy LN kruhu EFGH se nedotýká; pročež mnohem více LD, DN kruhu EFGH se nedotýkají.",
        "cs_mod": "Protože pak LN je rovnoběžná s AC a přitom se AC dotýká kruhu EFGH, úsečka LN se kruhu EFGH nedotýká; tím spíše se kruhu EFGH nedotýkají tětivy LD a DN."
      },
      {
        "part": "conclusion",
        "tools": ["fitChord"],
        "grc": "ἐὰν δὴ τῇ ΛΔ εὐθείᾳ ἴσας κατὰ τὸ συνεχὲς ἐναρμόσωμεν εἰς τὸν ΑΒΓΔ κύκλον, ἐγγραφήσεται εἰς τὸν ΑΒΓΔ κύκλον πολύγωνον ἰσόπλευρόν τε καὶ ἀρτιόπλευρον μὴ ψαῦον τοῦ ἐλάσσονος κύκλου τοῦ ΕΖΗΘ· ὅπερ ἔδει ποιῆσαι.",
        "en": "If then we fit into the circle ABCD straight lines equal to the straight line LD and placed continuously, there will be inscribed in the circle ABCD an equilateral polygon with an even number of sides which does not touch the lesser circle EFGH. Q. E. F.",
        "cs": "Když tedy zapustíme do kruhu ABCD spojitou řadou přímky stejné s LD, vepsán bude do kruhu ABCD mnohoúhelník stejnostranný i sudostranný, tak aby se nedotýkal menšího kruhu EFGH; což právě bylo vykonati.",
        "cs_mod": "Naneseme-li tedy do kruhu ABCD souvisle za sebou tětivy shodné s úsečkou LD, bude do kruhu ABCD vepsán rovnostranný mnohoúhelník o sudém počtu stran, který se nedotýká menšího kruhu EFGH; což bylo třeba sestrojit."
      }
    ]
  }
]

Path("ocr_work/b12_gold_batch_5.json").write_text(json.dumps(b5, ensure_ascii=False, indent=2), encoding="utf-8")
Path("ocr_work/b12_gold_batch_7.json").write_text(json.dumps(b7, ensure_ascii=False, indent=2), encoding="utf-8")
print("Wrote b12_gold_batch_5.json and b12_gold_batch_7.json")
