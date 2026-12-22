# -*- coding: utf-8 -*-
import json
from pathlib import Path

b6 = [
  {
    "number": 12,
    "title_cs": "Podobné kužely a válce jsou k sobě navzájem v trojnásobném poměru průměrů svých základen.",
    "footnotes": [
      {
        "step": 0,
        "source": "Kubický zákon podobných kuželů a válců (XII.12)",
        "text": "Podobné kolmé kužely a válce (Def.XI.24: jejich osy a průměry základen jsou úměrné) mají objemy v trojnásobném (kubickém) poměru průměrů základen, V₁ : V₂ = d₁³ : d₂³. Důkaz kombinuje Eudoxovo vyčerpání (X.1) s větou XII.8 o podobných trojbokých jehlanech."
      },
      {
        "step": 8,
        "source": "Značení vrcholů mnohoúhelníků a kolmost os (Servítova pozn. 1)",
        "text": "Řecké body Ξ, Π, Χ přepisuje Heath jako O, Q, W (mnohoúhelníky EPFQGRHS a ATBUCVDW), kdežto Servít užívá O, Q, X (ATBUCVDX). Jak Servít připomíná v pozn. 1, Eukleidés uvažuje kolmé kužely a válce, neboť v kroku podobnosti trojúhelníků LKT a NMP užívá pravých úhlů TKL a PMN mezi osou a poloměrem základny."
      },
      {
        "step": 19,
        "source": "Očištění Servítova textu od přesahující poznámky 18",
        "text": "V Servítově tisku z roku 1907 byla přímo za znění věty XII.12 zalomena poznámka „18) Bylo totiž připuštěno, že O > EN; tedy čtvrtý člen nutně jest menší než druhý (V. XIV.)“, patřící k závěru XII.11 (a analogicky využitá i v druhé části důkazu XII.12); z vlastního textu věty byla vyčleněna."
      }
    ],
    "segments": [
      {
        "part": "enunciation",
        "tools": ["coneCylinder", "simPoly"],
        "grc": "οἱ ὅμοιοι κῶνοι καὶ κύλινδροι πρὸς ἀλλήλους ἐν τριπλασίονι λόγῳ εἰσὶ τῶν ἐν ταῖς βάσεσι διαμέτρων.",
        "en": "Similar cones and cylinders are to one another in the triplicate ratio of the diameters in their bases.",
        "cs": "Podobné kužele a válce mají se k sobě jako krychle z průměrů základen.",
        "cs_mod": "Podobné kužely a válce jsou k sobě navzájem v trojnásobném poměru průměrů svých základen."
      },
      {
        "part": "setting_out",
        "tools": ["coneCylinder"],
        "grc": "ἔστωσαν ὅμοιοι κῶνοι καὶ κύλινδροι, ὧν βάσεις μὲν οἱ ΑΒΓΔ, ΕΖΗΘ κύκλοι, διάμετροι δὲ τῶν βάσεων αἱ ΒΔ, ΖΘ, ἄξονες δὲ τῶν κώνων καὶ κυλίνδρων οἱ ΚΛ, ΜΝ·",
        "en": "Let there be similar cones and cylinders, let the circles ABCD, EFGH be their bases, BD, FH the diameters of the bases, and KL, MN the axes of the cones and cylinders;",
        "cs": "Mějme podobné kužele a válce, jejichž základnami kruhy ABCD, EFGH a průměry základen BD, FH, osami pak kuželův i válců KL, MN;",
        "cs_mod": "Nechť jsou dány podobné kužely a válce, jejichž základnami jsou kruhy ABCD a EFGH, průměry základen úsečky BD a FH a osami kuželů i válců úsečky KL a MN;"
      },
      {
        "part": "specification",
        "tools": ["coneCylinder"],
        "grc": "λέγω, ὅτι ὁ κῶνος, οὗ βάσις μὲν ἐστιν ὁ ΑΒΓΔ κύκλος, κορυφὴ δὲ τὸ Λ σημεῖον, πρὸς τὸν κῶνον, οὗ βάσις μὲν ἐστιν ὁ ΕΖΗΘ κύκλος, κορυφὴ δὲ τὸ Ν σημεῖον, τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΔ πρὸς τὴν ΖΘ.",
        "en": "I say that the cone of which the circle ABCD is the base and the point L the vertex has to the cone of which the circle EFGH is the base and the point N the vertex the ratio triplicate of that which BD has to FH.",
        "cs": "pravím, že kužel, jehož základnou kruh ABCD a temenem bod L, má se ke kuželi, jehož základnou EFGH a temenem N, jako BD³ k FH³.",
        "cs_mod": "tvrdím, že kužel o základně v kruhu ABCD a vrcholu L má ke kuželu o základně v kruhu EFGH a vrcholu N trojnásobný poměr toho poměru, který má průměr BD k průměru FH."
      },
      {
        "part": "proof",
        "tools": ["exhaustion"],
        "grc": "εἰ γὰρ μὴ ἔχει ὁ ΑΒΓΔΛ κῶνος πρὸς τὸν ΕΖΗΘΝ κῶνον τριπλασίονα λόγον ἤπερ ἡ ΒΔ πρὸς τὴν ΖΘ, ἕξει ὁ ΑΒΓΔΛ κῶνος ἢ πρὸς ἔλασσόν τι τοῦ ΕΖΗΘΝ κώνου στερεὸν τριπλασίονα λόγον ἢ πρὸς μεῖζον. ἐχέτω πρότερον πρὸς ἔλασσον τὸ Ξ,",
        "en": "For, if the cone ABCDL has not to the cone EFGHN the ratio triplicate of that which BD has to FH, the cone ABCDL will have that triplicate ratio either to some solid less than the cone EFGHN or to a greater. First, let it have that triplicate ratio to a less solid O.",
        "cs": "Neboť, nemá-li se ABCDL : EFGHN = BD³ : FH³, bude se míti, jako BD³ k FH³, tak kužel ABCDL buďto k menšímu nějakému tělesu, než jest EFGHN, nebo k většímu. Měj se dříve k menšímu O,",
        "cs_mod": "Nemá-li totiž kužel ABCDL ke kuželu EFGHN trojnásobný poměr BD k FH, bude mít kužel ABCDL tento trojnásobný poměr buď k nějakému tělesu menšímu než kužel EFGHN, anebo k většímu. Nechť jej má nejprve k menšímu tělesu O."
      },
      {
        "part": "construction",
        "tools": ["squareOn", "pyramidVol"],
        "grc": "καὶ ἐγγεγράφθω εἰς τὸν ΕΖΗΘ κύκλον τετράγωνον τὸ ΕΖΗΘ· τὸ ἄρα ΕΖΗΘ τετράγωνον μεῖζόν ἐστιν ἢ τὸ ἥμισυ τοῦ ΕΖΗΘ κύκλου. καὶ ἀνεστάτω ἐπὶ τοῦ ΕΖΗΘ τετραγώνου πυραμὶς τὴν αὐτὴν κορυφὴν ἔχουσα τῷ κώνῳ· ἡ ἄρα ἀνασταθεῖσα πυραμὶς μείζων ἐστὶν ἢ τὸ ἥμισυ μέρος τοῦ κώνου.",
        "en": "Let the square EFGH be inscribed in the circle EFGH; [IV. 6] therefore the square EFGH is greater than the half of the circle EFGH. Now let there be set up on the square EFGH a pyramid having the same vertex with the cone; therefore the pyramid so set up is greater than the half part of the cone.",
        "cs": "a vpišme do kruhu EFGH čtverec EFGH; tedy čtverec EFGH jest větší než polovina kruhu EFGH. A postavme na čtverci EFGH jehlan, mající s kuželem totéž temeno; tož jest postavený jehlan větší než polovina kužele (XII. X.).",
        "cs_mod": "Vepišme do kruhu EFGH čtverec EFGH (IV.6); čtverec EFGH je pak větší než polovina kruhu EFGH. Nad čtvercem EFGH sestrojme jehlan se stejným vrcholem, jaký má kužel; sestrojený jehlan je tedy větší než polovina kužele."
      },
      {
        "part": "construction",
        "tools": ["bisectArc", "circleExhaust"],
        "grc": "τετμήσθωσαν δὴ αἱ ΕΖ, ΖΗ, ΗΘ, ΘΕ περιφέρειαι δίχα κατὰ τὰ Ο, Π, Ρ, Σ σημεῖα, καὶ ἐπεζεύχθωσαν αἱ ΕΟ, ΟΖ, ΖΠ, ΠΗ, ΗΡ, ΡΘ, ΘΣ, ΣΕ. καὶ ἕκαστον ἄρα τῶν ΕΟΖ, ΖΠΗ, ΗΡΘ, ΘΣΕ τριγώνων μεῖζόν ἐστιν ἢ τὸ ἥμισυ μέρος τοῦ καθʼ ἑαυτὸ τμήματος τοῦ ΕΖΗΘ κύκλου.",
        "en": "Let the circumferences EF, FG, GH, HE be bisected at the points P, Q, R, S, and let EP, PF, FQ, QG, GR, RH, HS, SE be joined. Therefore each of the triangles EPF, FQG, GRH, HSE is also greater than the half part of that segment of the circle EFGH which is about it.",
        "cs": "Rozpolme již oblouky EF, FG, GH, HE v bodech P, Q, R, S a veďme spojnice EP, PF, FQ, QG, GR, RH, HS, SE. Tedy též každý z trojúhelníkův EPF, FQG, GRH, HSE jest větší než polovina příslušné úseče kruhu EFGH.",
        "cs_mod": "Rozpůlme oblouky EF, FG, GH, HE v bodech P, Q, R, S a spojme úsečky EP, PF, FQ, QG, GR, RH, HS, SE. Každý z trojúhelníků EPF, FQG, GRH, HSE je pak rovněž větší než polovina příslušné úseče kruhu EFGH."
      },
      {
        "part": "construction",
        "tools": ["pyramidVol"],
        "grc": "καὶ ἀνεστάτω ἐφʼ ἑκάστου τῶν ΕΟΖ, ΖΠΗ, ΗΡΘ, ΘΣΕ τριγώνων πυραμὶς τὴν αὐτὴν κορυφὴν ἔχουσα τῷ κώνῳ· καὶ ἑκάστη ἄρα τῶν ἀνασταθεισῶν πυραμίδων μείζων ἐστὶν ἢ τὸ ἥμισυ μέρος τοῦ καθʼ ἑαυτὴν τμήματος τοῦ κώνου.",
        "en": "Now on each of the triangles EPF, FQG, GRH, HSE let a pyramid be set up having the same vertex with the cone; therefore each of the pyramids so set up is also greater than the half part of that segment of the cone which is about it.",
        "cs": "I postavme na △EPF, FQG, GRH, HSE jehlany téže výšky jako kužel; pročež i každý z postavených jehlanů větší jest než polovina příslušného úseku kuželového.",
        "cs_mod": "Nad každým z trojúhelníků EPF, FQG, GRH, HSE sestrojme jehlan se stejným vrcholem, jaký má kužel; každý z těchto jehlanů je pak větší než polovina příslušného úseku kužele."
      },
      {
        "part": "proof",
        "tools": ["exhaustion", "pyramidVol"],
        "grc": "τέμνοντες δὴ τὰς ὑπολειπομένας περιφερείας δίχα καὶ ἐπιζευγνύντες εὐθείας καὶ ἀνιστάντες ἐφʼ ἑκάστου τῶν τριγώνων πυραμίδας τὴν αὐτὴν κορυφὴν ἐχούσας τῷ κώνῳ καὶ τοῦτο ἀεὶ ποιοῦντες καταλείψομέν τινα ἀποτμήματα τοῦ κώνου, ἃ ἔσται ἐλάσσονα τῆς ὑπεροχῆς, ᾗ ὑπερέχει ὁ ΕΖΗΘΝ κῶνος τοῦ Ξ στερεοῦ. λελείφθω, καὶ ἔστω τὰ ἐπὶ τῶν ΕΟ, ΟΖ, ΖΠ, ΠΗ, ΗΡ, ΡΘ, ΘΣ, ΣΕ· λοιπὴ ἄρα ἡ πυραμίς, ἧς βάσις μέν ἐστι τὸ ΕΟΖΠΗΡΘΣ πολύγωνον, κορυφὴ δὲ τὸ Ν σημεῖον, μείζων ἐστὶ τοῦ Ξ στερεοῦ.",
        "en": "Thus, bisecting the circumferences so left, joining straight lines, setting up on each of the triangles pyramids having the same vertex with the cone, and doing this continually, we shall leave some segments of the cone which will be less than the excess by which the cone EFGHN exceeds the solid O. [X. 1] Let such be left, and let them be the segments on EP, PF, FQ, QG, GR, RH, HS, SE; therefore the remainder, the pyramid of which the polygon EPFQGRHS is the base and the point N the vertex, is greater than the solid O.",
        "cs": "Rozpolujíce tedy zbývající oblouky a vodíce spojnice a stavějíce na trojúhelnících jehlany téže výšky jako kužel a to stále činíce ostavíme nějaké úseky kuželové, jež budou menší než rozdíl kužele EFGHN a tělesa O. Ostavmež, a buďte to ty, které jsou na EP, PF, FQ, QG, GR, RH, HS, SE; pročež zbývající jehlan, jehož základnou mnohoúhelník EPFQGRHS a temenem bod N, větší jest než těleso O.",
        "cs_mod": "Opakovaným půlením zbývajících oblouků, spojováním tětiv a sestrojováním jehlanů se stejným vrcholem zůstanou podle X.1 jisté úseky kužele menší než přebytek, o nějž kužel EFGHN převyšuje těleso O. Nechť jsou to úseky nad EP, PF, FQ, QG, GR, RH, HS, SE; zbývající jehlan o základně EPFQGRHS a vrcholu N je pak větší než těleso O."
      },
      {
        "part": "construction",
        "tools": ["simPoly", "ruler"],
        "grc": "ἐγγεγράφθω καὶ εἰς τὸν ΑΒΓΔ κύκλον τῷ ΕΟΖΠΗΡΘΣ πολυγώνῳ ὅμοιόν τε καὶ ὁμοίως κείμενον πολύγωνον τὸ ΑΤΒΥΓΦΔΧ, καὶ ἀνεστάτω ἐπὶ τοῦ ΑΤΒΥΓΦΔΧ πολυγώνου πυραμὶς τὴν αὐτὴν κορυφὴν ἔχουσα τῷ κώνῳ, καὶ τῶν μὲν περιεχόντων τὴν πυραμίδα, ἧς βάσις μέν ἐστι τὸ ΑΤΒΥ ΓΦΔΧ πολύγωνον, κορυφὴ δὲ τὸ Λ σημεῖον, ἓν τρίγωνον ἔστω τὸ ΛΒΤ, τῶν δὲ περιεχόντων τὴν πυραμίδα, ἧς βάσις μέν ἐστι τὸ ΕΟΖΠΗΡΘΣ πολύγωνον, κορυφὴ δὲ τὸ Ν σημεῖον, ἓν τρίγωνον ἔστω τὸ ΝΖΟ, καὶ ἐπεζεύχθωσαν αἱ ΚΤ, ΜΟ.",
        "en": "Let there be also inscribed in the circle ABCD the polygon ATBUCVDW similar and similarly situated to the polygon EPFQGRHS, and let there be set up on the polygon ATBUCVDW a pyramid having the same vertex with the cone; of the triangles containing the pyramid of which the polygon ATBUCVDW is the base and the point L the vertex let LBT be one, and of the triangles containing the pyramid of which the polygon EPFQGRHS is the base and the point N the vertex let NFP be one; and let KT, MP be joined.",
        "cs": "Vpišme také do kruhu ABCD mnohoúhelník ATBUCVDX podobný mnohoúhelníku EPFQGRHS a podobně položený a postavme na mnohoúhelníku ATBUCVDX jehlan, mající totéž temeno jako kužel, a jedním z trojúhelníkův omezujících jehlan, jehož základnou ATBUCVDX a temenem bod L, budiž LBT, z těch pak trojúhelníků, jež omezují jehlan, jehož základnou EPFQGRHS a temenem N, jedním buď NFP, a veďme spojnice KT, MP.",
        "cs_mod": "Vepišme také do kruhu ABCD mnohoúhelník ATBUCVDW podobný a podobně položený k mnohoúhelníku EPFQGRHS a vztyčme nad ním jehlan se stejným vrcholem, jaký má kužel; z bočních trojúhelníků jehlanu o základně ATBUCVDW a vrcholu L buď jedním LBT a z bočních trojúhelníků jehlanu o základně EPFQGRHS a vrcholu N buď jedním NFP; spojme poloměry KT a MP."
      },
      {
        "part": "proof",
        "tools": ["alternando", "simSAS"],
        "grc": "καὶ ἐπεὶ ὅμοιός ἐστιν ὁ ΑΒΓΔΛ κῶνος τῷ ΕΖΗΘΝ κώνῳ, ἔστιν ἄρα ὡς ἡ ΒΔ πρὸς τὴν ΖΘ, οὕτως ὁ ΚΛ ἄξων πρὸς τὸν ΜΝ ἄξονα. ὡς δὲ ἡ ΒΔ πρὸς τὴν ΖΘ, οὕτως ἡ ΒΚ πρὸς τὴν ΖΜ· καὶ ὡς ἄρα ἡ ΒΚ πρὸς τὴν ΖΜ, οὕτως ἡ ΚΛ πρὸς τὴν ΜΝ. καὶ ἐναλλὰξ ὡς ἡ ΒΚ πρὸς τὴν ΚΛ, οὕτως ἡ ΖΜ πρὸς τὴν ΜΝ. καὶ περὶ ἴσας γωνίας τὰς ὑπὸ ΒΚΛ, ΖΜΝ αἱ πλευραὶ ἀνάλογόν εἰσιν· ὅμοιον ἄρα ἐστὶ τὸ ΒΚΛ τρίγωνον τῷ ΖΜΝ τριγώνῳ.",
        "en": "Now, since the cone ABCDL is similar to the cone EFGHN, therefore, as BD is to FH, so is the axis KL to the axis MN. [XI. Def. 24] But, as BD is to FH, so is BK to FM; therefore also, as BK is to FM, so is KL to MN. And, alternately, as BK is to KL, so is FM to MN. [V. 16] And the sides are proportional about equal angles, namely the angles BKL, FMN; therefore the triangle BKL is similar to the triangle FMN. [VI. 6]",
        "cs": "A ježto kužel ABCDL ∼ EFGHN, tedy BD : FH = osa KL : MN (XI. vým. 24.). A BD : FH = BK : FM; pročež i BK : FM = KL : MN. Také střídavě BK : KL = FM : MN. Také strany při stejných úhlech BKL, FMN jsou úměrné; tedy △BKL ∼ FMN (VI. VI.).",
        "cs_mod": "Protože kužel ABCDL je podobný kuželu EFGHN, platí BD : FH = KL : MN (Def.XI.24). Jako BD k FH, tak se má poloměr BK k poloměru FM, takže BK : FM = KL : MN a po vystřídání členů BK : KL = FM : MN (V.16). Strany kolem shodných pravých úhlů BKL a FMN jsou tedy úměrné, a proto je trojúhelník BKL podobný trojúhelníku FMN (VI.6)."
      },
      {
        "part": "proof",
        "tools": ["simSAS"],
        "grc": "πάλιν, ἐπεί ἐστιν ὡς ἡ ΒΚ πρὸς τὴν ΚΤ, οὕτως ἡ ΖΜ πρὸς τὴν ΜΟ, καὶ περὶ ἴσας γωνίας τὰς ὑπὸ ΒΚΤ, ΖΜΟ, ἐπειδήπερ, ὃ μέρος ἐστὶν ἡ ὑπὸ ΒΚΤ γωνία τῶν πρὸς τῷ Κ κέντρῳ τεσσάρων ὀρθῶν, τὸ αὐτὸ μέρος ἐστὶ καὶ ἡ ὑπὸ ΖΜΟ γωνία τῶν πρὸς τῷ Μ κέντρῳ τεσσάρων ὀρθῶν· ἐπεὶ οὖν περὶ ἴσας γωνίας αἱ πλευραὶ ἀνάλογόν εἰσιν, ὅμοιον ἄρα ἐστὶ τὸ ΒΚΤ τρίγωνον τῷ ΖΜΟ τριγώνῳ.",
        "en": "Again, since, as BK is to KT, so is FM to MP, and they are about equal angles, namely the angles BKT, FMP, inasmuch as, whatever part the angle BKT is of the four right angles at the centre K, the same part also is the angle FMP of the four right angles at the centre M; since then the sides are proportional about equal angles, therefore the triangle BKT is similar to the triangle FMP. [VI. 6]",
        "cs": "Ježto dále BK : KT = FM : MP a při stejných úhlech BKT, FMP (ježto právě, jakým dílem jest ∠BKT čtyř pravých kolem středu K, týmž dílem jest i ∠FMP čtyř pravých kolem středu M), ježto tedy při stejných úhlech strany jsou úměrné, tedy △BKT ∼ FMP.",
        "cs_mod": "Dále platí BK : KT = FM : MP a tyto strany svírají shodné středové úhly BKT a FMP (neboť jakou částí čtyř pravých úhlů kolem středu K je úhel BKT, touž částí čtyř pravých úhlů kolem středu M je úhel FMP); proto je trojúhelník BKT podobný trojúhelníku FMP (VI.6)."
      },
      {
        "part": "proof",
        "tools": ["simSAS"],
        "grc": "πάλιν, ἐπεὶ ἐδείχθη ὡς ἡ ΒΚ πρὸς τὴν ΚΛ, οὕτως ἡ ΖΜ πρὸς τὴν ΜΝ, ἴση δὲ ἡ μὲν ΒΚ τῇ ΚΤ, ἡ δὲ ΖΜ τῇ ΟΜ, ἔστιν ἄρα ὡς ἡ ΤΚ πρὸς τὴν ΚΛ, οὕτως ἡ ΟΜ πρὸς τὴν ΜΝ. καὶ περὶ ἴσας γωνίας τὰς ὑπὸ ΤΚΛ, ΟΜΝ· ὀρθαὶ γάρ· αἱ πλευραὶ ἀνάλογόν εἰσιν· ὅμοιον ἄρα ἐστὶ τὸ ΛΚΤ τρίγωνον τῷ ΝΜΟ τριγώνῳ.",
        "en": "Again, since it was proved that, as BK is to KL, so is FM to MN, while BK is equal to KT, and FM to PM, therefore, as TK is to KL, so is PM to MN; and the sides are proportional about equal angles, namely the angles TKL, PMN, for they are right; therefore the triangle LKT is similar to the triangle NMP. [VI. 6]",
        "cs": "Dále, ježto bylo dokázáno, že BK : KL = FM : MN a BK = KT, FM = PM, tedy TK : KL = PM : MN. A při stejných úhlech TKL, PMN (neboť jsou pravé) strany jsou úměrné; pročež △LKT ∼ NMP.",
        "cs_mod": "Protože bylo dále dokázáno BK : KL = FM : MN a přitom BK = KT a FM = PM, platí TK : KL = PM : MN; tyto strany svírají shodné úhly TKL a PMN (neboť jsou pravé), a proto je i trojúhelník LKT podobný trojúhelníku NMP (VI.6)."
      },
      {
        "part": "proof",
        "tools": ["exAequali"],
        "grc": "καὶ ἐπεὶ διὰ τὴν ὁμοιότητα τῶν ΛΚΒ, ΝΜΖ τριγώνων ἐστὶν ὡς ἡ ΛΒ πρὸς τὴν ΒΚ, οὕτως ἡ ΝΖ πρὸς τὴν ΖΜ, διὰ δὲ τὴν ὁμοιότητα τῶν ΒΚΤ, ΖΜΟ τριγώνων ἐστὶν ὡς ἡ ΚΒ πρὸς τὴν ΒΤ, οὕτως ἡ ΜΖ πρὸς τὴν ΖΟ, διʼ ἴσου ἄρα ὡς ἡ ΛΒ πρὸς τὴν ΒΤ, οὕτως ἡ ΝΖ πρὸς τὴν ΖΟ. πάλιν, ἐπεὶ διὰ τὴν ὁμοιότητα τῶν ΛΤΚ, ΝΟΜ τριγώνων ἐστὶν ὡς ἡ ΛΤ πρὸς τὴν ΤΚ, οὕτως ἡ ΝΟ πρὸς τὴν ΟΜ, διὰ δὲ τὴν ὁμοιότητα τῶν ΤΚΒ, ΟΜΖ τριγώνων ἐστὶν ὡς ἡ ΚΤ πρὸς τὴν ΤΒ, οὕτως ἡ ΜΟ πρὸς τὴν ΟΖ, διʼ ἴσου ἄρα ὡς ἡ ΛΤ πρὸς τὴν ΤΒ, οὕτως ἡ ΝΟ πρὸς τὴν ΟΖ.",
        "en": "And since, owing to the similarity of the triangles LKB, NMF, as LB is to BK, so is NF to FM, and, owing to the similarity of the triangles BKT, FMP, as KB is to BT, so is MF to FP, therefore, ex aequali, as LB is to BT, so is NF to FP. [V. 22] Again since, owing to the similarity of the triangles LTK, NPM, as LT is to TK, so is NP to PM, and, owing to the similarity of the triangles TKB, PMF, as KT is to TB, so is MP to PF; therefore, ex aequali, as LT is to TB, so is NP to PF. [V. 22]",
        "cs": "A ježto pro podobnost trojúhelníkův LKB, NMF LB : BK = NF : FM a pro podobnost △BKT, FMP, KB : BT = MF : FP, proto stejnořadně LB : BT = NF : FP. Dále, ježto pro podobnost △LTK, NPM LT : TK = NP : PM a pro podobnost △TKB, PMF KT : TB = MP : PF, tedy stejnořadně LT : TB = NP : PF.",
        "cs_mod": "Z podobnosti trojúhelníků LKB a NMF plyne LB : BK = NF : FM a z podobnosti trojúhelníků BKT a FMP plyne KB : BT = MF : FP, odkud ex aequali LB : BT = NF : FP (V.22). Podobně z podobnosti trojúhelníků LTK, NPM (LT : TK = NP : PM) a trojúhelníků TKB, PMF (KT : TB = MP : PF) plyne ex aequali LT : TB = NP : PF (V.22)."
      },
      {
        "part": "proof",
        "tools": ["exAequali", "simSSS"],
        "grc": "ἐδείχθη δὲ καὶ ὡς ἡ ΤΒ πρὸς τὴν ΒΛ, οὕτως ἡ ΟΖ πρὸς τὴν ΖΝ. διʼ ἴσου ἄρα ὡς ἡ ΤΛ πρὸς τὴν ΛΒ, οὕτως ἡ ΟΝ πρὸς τὴν ΝΖ. τῶν ΛΤΒ, ΝΟΖ ἄρα τριγώνων ἀνάλογόν εἰσιν αἱ πλευραί· ἰσογώνια ἄρα ἐστὶ τὰ ΛΤΒ, ΝΟΖ τρίγωνα· ὥστε καὶ ὅμοια.",
        "en": "But it was also proved that, as TB is to BL, so is PF to FN. Therefore, ex aequali, as TL is to LB, so is PN to NF. [V. 22] Therefore in the triangles LTB, NPF the sides are proportional; therefore the triangles LTB, NPF are equiangular; [VI. 5] hence they are also similar. [VI. Def. I]",
        "cs": "Bylo však dokázáno, že i TB : BL = PF : FN. Pročež stejnořadně TL : LB = PN : NF. Tedy v △LTB, NPF jsou strany úměrné; pročež △LTB, NPF jsou stejnoúhlé, a tím i podobné.",
        "cs_mod": "Bylo však již dokázáno i TB : BL = PF : FN, takže ex aequali platí také TL : LB = PN : NF (V.22). V trojúhelnících LTB a NPF jsou tudíž všechny strany úměrné, trojúhelníky LTB a NPF jsou rovnoúhlé (VI.5), a tedy i podobné (Def.VI.1)."
      },
      {
        "part": "proof",
        "tools": ["pyramidVol"],
        "grc": "καὶ πυραμὶς ἄρα, ἧς βάσις μὲν τὸ ΒΚΤ τρίγωνον, κορυφὴ δὲ τὸ Λ σημεῖον, ὁμοία ἐστὶ πυραμίδι, ἧς βάσις μὲν τὸ ΖΜΟ τρίγωνον, κορυφὴ δὲ τὸ Ν σημεῖον· ὑπὸ γὰρ ὁμοίων ἐπιπέδων περιέχονται ἴσων τὸ πλῆθος. αἱ δὲ ὅμοιαι πυραμίδες καὶ τριγώνους ἔχουσαι βάσεις ἐν τριπλασίονι λόγῳ εἰσὶ τῶν ὁμολόγων πλευρῶν. ἡ ἄρα ΒΚΤΛ πυραμὶς πρὸς τὴν ΖΜΟΝ πυραμίδα τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΚ πρὸς τὴν ΖΜ.",
        "en": "Therefore the pyramid of which the triangle BKT is the base and the point L the vertex is also similar to the pyramid of which the triangle FMP is the base and the point N the vertex, for they are contained by similar planes equal in multitude. [XI. Def. 9] But similar pyramids which have triangular bases are to one another in the triplicate ratio of their corresponding sides. [XII. 8] Therefore the pyramid BKTL has to the pyramid FMPN the ratio triplicate of that which BK has to FM.",
        "cs": "Tedy též jehlan, jehož základnou △BKT a temenem bod L, jest podoben jehlanu, jehož základnou △FMP a temenem N; neboť je omezují roviny podobné a počtem stejné (XI. vým. 9.). Podobné však jehlany, mající za základny trojúhelníky, mají se k sobě jako krychle ze stejnolehlých stran (XII. VIII.). Pročež jehlan BKTL : FMPN = BK³ : FM³.",
        "cs_mod": "Proto je i jehlan o základně BKT a vrcholu L podobný jehlanu o základně FMP a vrcholu N, neboť jsou ohraničeny stejným počtem podobných rovinných stěn (Def.XI.9). Podobné trojboké jehlany jsou však v trojnásobném poměru odpovídajících hran (XII.8), a tak má jehlan BKTL k jehlanu FMPN trojnásobný poměr BK k FM."
      },
      {
        "part": "proof",
        "tools": ["ruler", "pyramidVol"],
        "grc": "ὁμοίως δὴ ἐπιζευγνύντες ἀπὸ τῶν Α, Χ, Δ, Φ, Γ, Υ ἐπὶ τὸ Κ εὐθείας καὶ ἀπὸ τῶν Ε, Σ, Θ, Ρ, Η, Π ἐπὶ τὸ Μ καὶ ἀνιστάντες ἐφʼ ἑκάστου τῶν τριγώνων πυραμίδας τὴν αὐτὴν κορυφὴν ἐχούσας τοῖς κώνοις δείξομεν, ὅτι καὶ ἑκάστη τῶν ὁμοταγῶν πυραμίδων πρὸς ἑκάστην ὁμοταγῆ πυραμίδα τριπλασίονα λόγον ἕξει ἤπερ ἡ ΒΚ ὁμόλογος πλευρὰ πρὸς τὴν ΖΜ ὁμόλογον πλευράν, τουτέστιν ἤπερ ἡ ΒΔ πρὸς τὴν ΖΘ.",
        "en": "Similarly, by joining straight lines from A, W, D, V, C, U to K, and from E, S, H, R, G, Q to M, and setting up on each of the triangles pyramids which have the same vertex with the cones, we can prove that each of the similarly arranged pyramids will also have to each similarly arranged pyramid the ratio triplicate of that which the corresponding side BK has to the corresponding side FM, that is, which BD has to FH.",
        "cs": "Podobně zajisté, spojujíce A, X, D, V, C, U s K a E, S, H, R, G, Q s M a stavíce na trojúhelnících jehlany, mající táž temena jako kužele, dokážeme, že i každý ze stejnolehlých jehlanů má se ke každému z jehlanů stejnolehlých jako krychle ze stejnolehlých stran BK³ k FM³, t. j. BD³ k FH³.",
        "cs_mod": "Spojíme-li obdobně body A, W, D, V, C, U se středem K a body E, S, H, R, G, Q se středem M a sestrojíme-li nad každým trojúhelníkem jehlan se stejným vrcholem jako kužel, dokážeme, že každý z odpovídajících dílčích jehlanů má k odpovídajícímu jehlanu trojnásobný poměr BK k FM, tedy trojnásobný poměr průměru BD k průměru FH."
      },
      {
        "part": "proof",
        "tools": ["ratioTrans", "pyramidVol"],
        "grc": "καὶ ὡς ἓν τῶν ἡγουμένων πρὸς ἓν τῶν ἑπομένων, οὕτως ἅπαντα τὰ ἡγούμενα πρὸς ἅπαντα τὰ ἑπόμενα· ἔστιν ἄρα καὶ ὡς ἡ ΒΚΤΛ πυραμὶς πρὸς τὴν ΖΜΟΝ πυραμίδα, οὕτως ἡ ὅλη πυραμίς, ἧς βάσις τὸ ΑΤΒΥΓΦΔΧ πολύγωνον, κορυφὴ δὲ τὸ Λ σημεῖον, πρὸς τὴν ὅλην πυραμίδα, ἧς βάσις μὲν τὸ ΕΟΖΠΗΡΘΣ πολύγωνον, κορυφὴ δὲ τὸ Ν σημεῖον· ὥστε καὶ πυραμίς, ἧς βάσις μὲν τὸ ΑΤΒΥΓΦΔΧ, κορυφὴ δὲ τὸ Λ, πρὸς τὴν πυραμίδα, ἧς βάσις μὲν τὸ ΕΟΖΠΗΡΘΣ πολύγωνον, κορυφὴ δὲ τὸ Ν σημεῖον, τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΔ πρὸς τὴν ΖΘ.",
        "en": "And, as one of the antecedents is to one of the consequents, so are all the antecedents to all the consequents; [V. 12] therefore also, as the pyramid BKTL is to the pyramid FMPN, so is the whole pyramid of which the polygon ATBUCVDW is the base and the point L the vertex to the whole pyramid of which the polygon EPFQGRHS is the base and the point N the vertex; hence also the pyramid of which ATBUCVDW is the base and the point L the vertex has to the pyramid of which the polygon EPFQGRHS is the base and the point N the vertex the ratio triplicate of that which BD has to FH.",
        "cs": "A jako přední člen k zadnímu, tak se má součet předních k součtu zadních (V. XII.). Pročež také, jako se má jehlan BKTL k FMPN, tak celý jehlan, jehož základnou ATBUCVDX a temenem L, k celému jehlanu, jehož základnou EPFQGRHS a temenem N; a tak i jehlan, jehož základnou ATBUCVDX a temenem L, má se k jehlanu, jehož základnou EPFQGRHS a temenem N, jako BD³ k FH³.",
        "cs_mod": "A protože jak se má jeden přední člen k jednomu zadnímu, tak se má součet všech předních k součtu všech zadních (V.12), má se i celý jehlan o základně ATBUCVDW a vrcholu L k celému jehlanu o základně EPFQGRHS a vrcholu N jako jehlan BKTL k jehlanu FMPN, tedy v trojnásobném poměru průměru BD k průměru FH."
      },
      {
        "part": "proof",
        "tools": ["ratioTrans"],
        "grc": "ὑπόκειται δὲ καὶ ὁ κῶνος, οὗ βάσις μὲν ὁ ΑΒΓΔ κύκλος, κορυφὴ δὲ τὸ Λ σημεῖον, πρὸς τὸ Ξ στερεὸν τριπλασίονα λόγον ἔχων ἤπερ ἡ ΒΔ πρὸς τὴν ΖΘ· ἔστιν ἄρα ὡς ὁ κῶνος, οὗ βάσις μέν ἐστιν ὁ ΑΒΓΔ κύκλος, κορυφὴ δὲ τὸ Λ, πρὸς τὸ Ξ στερεόν, οὕτως ἡ πυραμίς, ἧς βάσις μὲν τὸ ΑΤΒΥΓΦΔΧ πολύγωνον, κορυφὴ δὲ τὸ Λ, πρὸς τὴν πυραμίδα, ἧς βάσις μέν ἐστι τὸ ΕΟΖΠΗΡΘΣ πολύγωνον, κορυφὴ δὲ τὸ Ν·",
        "en": "But, by hypothesis, the cone of which the circle ABCD is the base and the point L the vertex has also to the solid O the ratio triplicate of that which BD has to FH; therefore, as the cone of which the circle ABCD is the base and the point L the vertex is to the solid O, so is the pyramid of which the polygon ATBUCVDW is the base and L the vertex to the pyramid of which the polygon EPFQGRHS is the base and the point N the vertex;",
        "cs": "Připustili jsme však, že i kužel, jehož základnou kruh ABCD a temenem L, má se k tělesu O jako BD³ k FH³; tedy kužel, jehož základnou kruh ABCD a temenem L, má se k tělesu O jako jehlan, jehož základnou ATBUCVDX a temenem L, k jehlanu, jehož základnou EPFQGRHS a temenem N;",
        "cs_mod": "Podle předpokladu má však také kužel o základně ABCD a vrcholu L k tělesu O trojnásobný poměr BD k FH; proto se kužel o základně ABCD a vrcholu L má k tělesu O stejně jako jehlan o základně ATBUCVDW a vrcholu L k jehlanu o základně EPFQGRHS a vrcholu N (V.11);"
      },
      {
        "part": "proof",
        "tools": ["alternando", "exhaustion"],
        "grc": "ἐναλλὰξ ἄρα, ὡς ὁ κῶνος, οὗ βάσις μὲν ὁ ΑΒΓΔ κύκλος, κορυφὴ δὲ τὸ Λ, πρὸς τὴν ἐν αὐτῷ πυραμίδα, ἧς βάσις μὲν τὸ ΑΤΒΥΓΦΔΧ πολύγωνον, κορυφὴ δὲ τὸ Λ, οὕτως τὸ Ξ στερεὸν πρὸς τὴν πυραμίδα, ἧς βάσις μέν ἐστι τὸ ΕΟΖΠΗΡΘΣ πολύγωνον, κορυφὴ δὲ τὸ Ν. μείζων δὲ ὁ εἰρημένος κῶνος τῆς ἐν αὐτῷ πυραμίδος· ἐμπεριέχει γὰρ αὐτήν. μεῖζον ἄρα καὶ τὸ Ξ στερεὸν τῆς πυραμίδος, ἧς βάσις μέν ἐστι τὸ ΕΟΖΠΗΡΘΣ πολύγωνον, κορυφὴ δὲ τὸ Ν. ἀλλὰ καὶ ἔλαττον· ὅπερ ἐστὶν ἀδύνατον.",
        "en": "therefore, alternately, as the cone of which the circle ABCD is the base and L the vertex is to the pyramid contained in it of which the polygon ATBUCVDW is the base and L the vertex, so is the solid O to the pyramid of which the polygon EPFQGRHS is the base and N the vertex. [V. 16] But the said cone is greater than the pyramid in it; for it encloses it. Therefore the solid O is also greater than the pyramid of which the polygon EPFQGRHS is the base and N the vertex. But it is also less: which is impossible.",
        "cs": "pročež střídavě kužel, jehož základnou kruh ABCD a temenem L, k jehlanu v něm obsaženému, jehož základnou ATBUCVDX a temenem L, jako O k jehlanu, jehož základnou EPFQGRHS a temenem N. Rečený však kužel jest větší než příslušný jehlan, neboť ten je v něm obsažen; proto větší jest i těleso O než jehlan, jehož základnou EPFQGRHS a temenem N. Avšak i menší; což právě jest nemožné.",
        "cs_mod": "po vystřídání členů (V.16) se tedy kužel o základně ABCD a vrcholu L má k jehlanu v něm obsaženému o základně ATBUCVDW jako těleso O k jehlanu o základně EPFQGRHS a vrcholu N. Zmíněný kužel je však větší než jehlan v něm obsažený, takže i těleso O by muselo být větší než jehlan o základně EPFQGRHS a vrcholu N — je však zároveň menší, což je nemožné."
      },
      {
        "part": "proof",
        "tools": ["coneCylinder", "exhaustion"],
        "grc": "οὐκ ἄρα ὁ κῶνος, οὗ βάσις ὁ ΑΒΓΔ κύκλος, κορυφὴ δὲ τὸ Λ σημεῖον, πρὸς ἔλαττόν τι τοῦ κώνου στερεόν, οὗ βάσις μὲν ὁ ΕΖΗΘ κύκλος, κορυφὴ δὲ τὸ Ν σημεῖον, τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΔ πρὸς τὴν ΖΘ. ὁμοίως δὴ δείξομεν, ὅτι οὐδὲ ὁ ΕΖΗΘΝ κῶνος πρὸς ἔλαττόν τι τοῦ ΑΒΓΔΛ κώνου στερεὸν τριπλασίονα λόγον ἔχει ἤπερ ἡ ΖΘ πρὸς τὴν ΒΔ.",
        "en": "Therefore the cone of which the circle ABCD is the base and L the vertex has not to any solid less than the cone of which the circle EFGH is the base and the point N the vertex the ratio triplicate of that which BD has to FH: Similarly we can prove that neither has the cone EFGHN to any solid less than the cone ABCDL the ratio triplicate of that which FH has to BD.",
        "cs": "Tedy kužel, jehož základnou kruh ABCD a temenem L, nemá se k žádnému tělesu menšímu, než jest kužel, jehož základnou kruh EFGH a temenem N, tak jako BD³ k FH³. Podobně zajisté dokážeme, že nemá se ani kužel EFGHN k žádnému tělesu menšímu, než jest kužel ABCDL, tak jako FH³ k BD³.",
        "cs_mod": "Kužel o základně ABCD a vrcholu L tedy nemá k žádnému tělesu menšímu než kužel o základně EFGH a vrcholu N trojnásobný poměr BD k FH. Obdobně dokážeme, že ani kužel EFGHN nemá k žádnému tělesu menšímu než kužel ABCDL trojnásobný poměr FH k BD."
      },
      {
        "part": "proof",
        "tools": ["ratioTrans", "exhaustion"],
        "grc": "λέγω δή, ὅτι οὐδὲ ὁ ΑΒΓΔΛ κῶνος πρὸς μεῖζόν τι τοῦ ΕΖΗΘΝ κώνου στερεὸν τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΔ πρὸς τὴν ΖΘ. εἰ γὰρ δυνατόν, ἐχέτω πρὸς μεῖζον τὸ Ξ. ἀνάπαλιν ἄρα τὸ Ξ στερεὸν πρὸς τὸν ΑΒΓΔΛ κῶνον τριπλασίονα λόγον ἔχει ἤπερ ἡ ΖΘ πρὸς τὴν ΒΔ.",
        "en": "I say next that neither has the cone ABCDL to any solid greater than the cone EFGHN the ratio triplicate of that which BD has to FH. For, if possible, let it have that ratio to a greater solid O. Therefore, inversely, the solid O has to the cone ABCDL the ratio triplicate of that which FH has to BD.",
        "cs": "Pravím již, že kužel ABCDL nemá se ani k žádnému většímu tělesu, než jest kužel EFGHN, jako BD³ k FH³. Nuže, možno-li, měj se k většímu O. Obráceně tedy O : ABCDL = FH³ : BD³.",
        "cs_mod": "Dále tvrdím, že kužel ABCDL nemá trojnásobný poměr BD k FH ani k žádnému tělesu většímu než kužel EFGHN. Kdyby jej totiž měl k většímu tělesu O, mělo by obráceně těleso O ke kuželu ABCDL trojnásobný poměr FH k BD."
      },
      {
        "part": "proof",
        "tools": ["ratioTrans", "coneCylinder"],
        "grc": "ὡς δὲ τὸ Ξ στερεὸν πρὸς τὸν ΑΒΓΔΛ κῶνον, οὕτως ὁ ΕΖΗΘΝ κῶνος πρὸς ἔλαττόν τι τοῦ ΑΒΓΔΛ κώνου στερεόν. καὶ ὁ ΕΖΗΘΝ ἄρα κῶνος πρὸς ἔλαττόν τι τοῦ ΑΒΓΔΛ κώνου στερεὸν τριπλασίονα λόγον ἔχει ἤπερ ἡ ΖΘ πρὸς τὴν ΒΔ· ὅπερ ἀδύνατον ἐδείχθη. οὐκ ἄρα ὁ ΑΒΓΔΛ κῶνος πρὸς μεῖζόν τι τοῦ ΕΖΗΘΝ κώνου στερεὸν τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΔ πρὸς τὴν ΖΘ. ἐδείχθη δέ, ὅτι οὐδὲ πρὸς ἔλαττον. ὁ ΑΒΓΔΛ ἄρα κῶνος πρὸς τὸν ΕΖΗΘΝ κῶνον τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΔ πρὸς τὴν ΖΘ.",
        "en": "But, as the solid O is to the cone ABCDL, so is the cone EFGHN to some solid less than the cone ABCDL. Therefore the cone EFGHN also has to some solid less than the cone ABCDL the ratio triplicate of that which FH has to BD: which was proved impossible. Therefore the cone ABCDL has not to any solid greater than the cone EFGHN the ratio triplicate of that which BD has to FH. But it was proved that neither has it this ratio to a less solid than the cone EFGHN. Therefore the cone ABCDL has to the cone EFGHN the ratio triplicate of that which BD has to FH.",
        "cs": "Jako však těleso O ke kuželi ABCDL, tak se má kužel EFGHN k nějakému tělesu menšímu, než jest kužel ABCDL. Pročež i kužel EFGHN má se k nějakému tělesu menšímu, než jest ABCDL, jako FH³ k BD³; což právě se ukázalo nemožným. Tedy nemá se kužel ABCDL k žádnému většímu tělesu, než jest EFGHN, tak jako BD³ k FH³. Bylo pak dokázáno, že ani k menšímu. Pročež ABCDL : EFGHN = BD³ : FH³.",
        "cs_mod": "Jako se však má těleso O ke kuželu ABCDL, tak se má menší kužel EFGHN k jistému tělesu menšímu než kužel ABCDL; kužel EFGHN by tedy měl k tělesu menšímu než ABCDL trojnásobný poměr FH k BD — což se již ukázalo jako nemožné. Kužel ABCDL tedy nemá trojnásobný poměr BD k FH ani k většímu, ani k menšímu tělesu, a proto jej má přímo ke kuželu EFGHN."
      },
      {
        "part": "conclusion",
        "tools": ["coneCylinder"],
        "grc": "ὡς δὲ ὁ κῶνος πρὸς τὸν κῶνον, ὁ κύλινδρος πρὸς τὸν κύλινδρον· τριπλάσιος γὰρ ὁ κύλινδρος τοῦ κώνου ὁ ἐπὶ τῆς αὐτῆς βάσεως τῷ κώνῳ καὶ ἰσοϋψὴς αὐτῷ. καὶ ὁ κύλινδρος ἄρα πρὸς τὸν κύλινδρον τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΔ πρὸς τὴν ΖΘ. οἱ ἄρα ὅμοιοι κῶνοι καὶ κύλινδροι πρὸς ἀλλήλους ἐν τριπλασίονι λόγῳ εἰσὶ τῶν ἐν ταῖς βάσεσι διαμέτρων· ὅπερ ἔδει δεῖξαι.",
        "en": "But, as the cone is to the cone, so is the cylinder to the cylinder, for the cylinder which is on the same base as the cone and of equal height with it is triple of the cone; [XII. 10] therefore the cylinder also has to the cylinder the ratio triplicate of that which BD has to FH. Therefore etc. Q. E. D.",
        "cs": "Avšak jako kužel ke kuželi, tak se má válec k válci; neboť válec na téže základně jako kužel a stejně vysoký je třikrát větší než kužel. Proto též válec má se k válci jako BD³ k FH³. Tedy podobné kužele a válce — —",
        "cs_mod": "Avšak jak se má kužel ke kuželu, tak se má i válec k válci, neboť válec o téže základně a výšce je trojnásobkem kužele (XII.10); proto má i válec k válci trojnásobný poměr BD k FH. Podobné kužely a válce jsou tedy k sobě navzájem v trojnásobném poměru průměrů svých základen; což bylo třeba dokázat."
      }
    ]
  }
]

b8 = [
  {
    "number": 17,
    "title_cs": "Jsou-li dány dvě soustředné koule, vepsat do větší koule mnohostěn, který se svým povrchem nedotýká menší koule.",
    "footnotes": [
      {
        "step": 0,
        "source": "Konstrukce sférického pásového mnohostěnu (XII.17)",
        "text": "Jedna z technicky nejnáročnějších prostorových konstrukcí v celých Základech: pomocí XII.16 vepíše Eukleidés rovnostranný 4m-úhelník mezi rovníkové kruhy obou koulí a přenese jeho tětivy na poledníkové polokruhy, čímž vytvoří mnohostěn z lichoběžníkových a trojúhelníkových stěn, jehož vzdálenost AX od středu A převyšuje poloměr AG vnitřní koule."
      },
      {
        "step": 9,
        "source": "Značení pat kolmic u Heatha a u Servíta",
        "text": "Řecká písmena Φ, Χ, Ψ přepisuje Heath jako V, W, X (kolmice PV, SW na rovník a kolmice AX na stěnu KBPS), kdežto Servít užívá V, X, Y (kolmice PV, SX a kolmice AY na stěnu KBPS)."
      },
      {
        "step": 20,
        "source": "Proč Eukleidova kolmice ΚΩ (KZ) splývá se Servítovou KV (Servítova pozn. 24)",
        "text": "V řeckém textu a u Heatha spouští Eukleidés z bodu K na průměr BD kolmici ΚΩ (KZ) s novým písmenem Ω (Z). Servít v pozn. 24 bystře upozorňuje, že protože tětiva BP v polokruhu BOD se rovná tětivě BK ve shodném rovníkovém kruhu BCDE, má kolmice z K na BD tutéž patu V jako kolmice PV, a proto ve svém českém textu důsledně píše KV místo KΩ."
      }
    ],
    "segments": [
      {
        "part": "enunciation",
        "tools": ["sphereVol", "platonicSolid"],
        "grc": "δύο σφαιρῶν περὶ τὸ αὐτὸ κέντρον οὐσῶν εἰς τὴν μείζονα σφαῖραν στερεὸν πολύεδρον ἐγγράψαι μὴ ψαῦον τῆς ἐλάσσονος σφαίρας κατὰ τὴν ἐπιφάνειαν.",
        "en": "Given two spheres about the same centre, to inscribe in the greater sphere a polyhedral solid which does not touch the lesser sphere at its surface.",
        "cs": "Dány-li dvě koule soustředné, vpiš do větší koule mnohostěn, aby se povrchu menší koule nedotýkal.",
        "cs_mod": "Jsou-li dány dvě soustředné koule, vepišme do větší koule mnohostěn, který se nedotýká povrchu menší koule."
      },
      {
        "part": "setting_out",
        "tools": ["sphereVol"],
        "grc": "Νενοήσθωσαν δύο σφαῖραι περὶ τὸ αὐτὸ κέντρον τὸ Α· δεῖ δὴ εἰς τὴν μείζονα σφαῖραν στερεὸν πολύεδρον ἐγγράψαι μὴ ψαῦον τῆς ἐλάσσονος σφαίρας κατὰ τὴν ἐπιφάνειαν.",
        "en": "Let two spheres be conceived about the same centre A; thus it is required to inscribe in the greater sphere a polyhedral solid which does not touch the lesser sphere at its surface.",
        "cs": "Mysleme si dvě koule kolem téhož středu A; má se tedy vepsati do větší koule mnohostěn, aby se povrchu menší koule nedotýkal.",
        "cs_mod": "Představme si dvě koule se společným středem A; do větší koule máme vepsat mnohostěn tak, aby se nedotýkal povrchu menší koule."
      },
      {
        "part": "construction",
        "tools": ["sphereVol", "compass"],
        "grc": "τετμήσθωσαν αἱ σφαῖραι ἐπιπέδῳ τινὶ διὰ τοῦ κέντρου· ἔσονται δὴ αἱ τομαὶ κύκλοι, ἐπειδήπερ μενούσης τῆς διαμέτρου καὶ περιφερομένου τοῦ ἡμικυκλίου ἐγίγνετο ἡ σφαῖρα· ὥστε καὶ καθʼ οἵας ἂν θέσεως ἐπινοήσωμεν τὸ ἡμικύκλιον, τὸ διʼ αὐτοῦ ἐκβαλλόμενον ἐπίπεδον ποιήσει ἐπὶ τῆς ἐπιφανείας τῆς σφαίρας κύκλον. καὶ φανερόν, ὅτι καὶ μέγιστον, ἐπειδήπερ ἡ διάμετρος τῆς σφαίρας, ἥτις ἐστὶ καὶ τοῦ ἡμικυκλίου διάμετρος δηλαδὴ καὶ τοῦ κύκλου, μείζων ἐστὶ πασῶν τῶν εἰς τὸν κύκλον ἢ τὴν σφαῖραν διαγομένων εὐθειῶν.",
        "en": "Let the spheres be cut by any plane through the centre; then the sections will be circles, inasmuch as the sphere was produced by the diameter remaining fixed and the semicircle being carried round it; [XI. Def. 14] hence, in whatever position we conceive the semicircle to be, the plane carried through it will produce a circle on the circumference of the sphere. And it is manifest that this circle is the greatest possible, inasmuch as the diameter of the sphere, which is of course the diameter both of the semicircle and of the circle, is greater than all the straight lines drawn across in the circle or the sphere.",
        "cs": "Protněme koule středem nějakou rovinou; řezy zajisté budou kruhy, ježto právě tím, že průměr zůstával pevný a polokruh se otáčel, vznikala koule (XI. vým. 14.); a tak také, v jakékoli poloze si pomyslíme polokruh, rovina jím vedená bude činiti kruh. I jest na jevě, že také největší, ježto právě průměr kulový, kterýžto průměr, jak patrno, náleží i polokruhu i kruhu, jest větší než jakékoli přímky do kruhu nebo koule zapuštěné.",
        "cs_mod": "Protněme obě koule libovolnou rovinou procházející středem; řezy budou kruhy, neboť koule vzniká otáčením polokruhu kolem pevného průměru (Def.XI.14), takže v jakékoli poloze polokruhu vytne jeho rovina na kulové ploše kružnici. Je přitom zřejmé, že jde o hlavní (největší) kruh, protože průměr koule — jenž je zároveň průměrem polokruhu i kruhu — je delší než kterákoli jiná tětiva v kruhu či kouli."
      },
      {
        "part": "construction",
        "tools": ["perpAt", "circleExhaust"],
        "grc": "ἔστω οὖν ἐν μὲν τῇ μείζονι σφαίρᾳ κύκλος ὁ ΒΓΔΕ, ἐν δὲ τῇ ἐλάσσονι σφαίρᾳ κύκλος ὁ ΖΗΘ, καὶ ἤχθωσαν αὐτῶν δύο διάμετροι πρὸς ὀρθὰς ἀλλήλαις αἱ ΒΔ, ΓΕ, καὶ δύο κύκλων περὶ τὸ αὐτὸ κέντρον ὄντων τῶν ΒΓΔΕ, ΖΗΘ εἰς τὸν μείζονα κύκλον τὸν ΒΓΔΕ πολύγωνον ἰσόπλευρον καὶ ἀρτιόπλευρον ἐγγεγράφθω μὴ ψαῦον τοῦ ἐλάσσονος κύκλου τοῦ ΖΗΘ, οὗ πλευραὶ ἔστωσαν ἐν τῷ ΒΕ τεταρτημορίῳ αἱ ΒΚ, ΚΛ, ΛΜ, ΜΕ,",
        "en": "Let then BCDE be the circle in the greater sphere, and FGH the circle in the lesser sphere; let two diameters in them, BD, CE, be drawn at right angles to one another; then, given the two circles BCDE, FGH about the same centre, let there be inscribed in the greater circle BCDE an equilateral polygon with an even number of sides which does not touch the lesser circle FGH, let BK, KL, LM ME be its sides in the quadrant BE.",
        "cs": "Mějme tedy ve větší kouli kruh BCDE, v menší pak kouli kruh FGH, a veďme v nich dva průměry na sobě kolmé BD, CE, a majíce dva kruhy soustředné BCDE, FGH vpišme do kruhu většího BCDE mnohoúhelník stejnostranný i sudostranný, aby se nedotýkal menšího kruhu FGH, a stranami jeho ve čtverníku BE buďte BK, KL, LM, ME,",
        "cs_mod": "Nechť je tedy BCDE hlavní kruh ve větší kouli a FGH kruh v menší kouli; sestrojme v nich dva navzájem kolmé průměry BD a CE a do většího ze soustředných kruhů BCDE, FGH vepišme podle XII.16 rovnostranný mnohoúhelník o sudém počtu stran, jenž se nedotýká menšího kruhu FGH; jeho stranami v kvadrantu BE nechť jsou BK, KL, LM, ME."
      },
      {
        "part": "construction",
        "tools": ["ruler", "planePerp"],
        "grc": "καὶ ἐπιζευχθεῖσα ἡ ΚΑ διήχθω ἐπὶ τὸ Ν, καὶ ἀνεστάτω ἀπὸ τοῦ Α σημείου τῷ τοῦ ΒΓΔΕ κύκλου ἐπιπέδῳ πρὸς ὀρθὰς ἡ ΑΞ καὶ συμβαλλέτω τῇ ἐπιφανείᾳ τῆς σφαίρας κατὰ τὸ Ξ, καὶ διὰ τῆς ΑΞ καὶ ἑκατέρας τῶν ΒΔ, ΚΝ ἐπίπεδα ἐκβεβλήσθω· ποιήσουσι δὴ διὰ τὰ εἰρημένα ἐπὶ τῆς ἐπιφανείας τῆς σφαίρας μεγίστους κύκλους. ποιείτωσαν, ὧν ἡμικύκλια ἔστω ἐπὶ τῶν ΒΔ, ΚΝ διαμέτρων τὰ ΒΞΔ, ΚΞΝ.",
        "en": "let KA be joined and carried through to N, let AO be set up from the point A at right angles to the plane of the circle BCDE, and let it meet the surface of the sphere at O, and through AO and each of the straight lines BD, KN let planes be carried; they will then make greatest circles on the surface of the sphere, for the reason stated. Let them make such, and in them let BOD, KON be the semicircles on BD, KN.",
        "cs": "a spojnici KA prodlužme do N a vztyčme v bodě A na rovině kruhu BCDE kolmici AO, a ta stýkej se s povrchem kulovým v O, a přímkami AO, BD, KN proložme roviny; budou zajisté z důvodu řečeného činiti na povrchu koule největší kruhy. Čiňtež, a polokruhy jejich na průměrech BD, KN buďtež BOD, KON.",
        "cs_mod": "Spojme poloměr KA a prodlužme jej na průměr KN, v bodě A vztyčme kolmici AO k rovině kruhu BCDE až do průsečíku O s kulovou plochou a přímkou AO spolu s každou z přímek BD a KN proložme roviny; ty vytnou na kulové ploše hlavní kruhy, jejichž polokruhy nad průměry BD a KN označme BOD a KON."
      },
      {
        "part": "proof",
        "tools": ["planePerp"],
        "grc": "καὶ ἐπεὶ ἡ ΞΑ ὀρθή ἐστι πρὸς τὸ τοῦ ΒΓΔΕ κύκλου ἐπίπεδον, καὶ πάντα ἄρα τὰ διὰ τῆς ΞΑ ἐπίπεδά ἐστιν ὀρθὰ πρὸς τὸ τοῦ ΒΓΔΕ κύκλου ἐπίπεδον· ὥστε καὶ τὰ ΒΞΔ, ΚΞΝ ἡμικύκλια ὀρθά ἐστι πρὸς τὸ τοῦ ΒΓΔΕ κύκλου ἐπίπεδον.",
        "en": "Now, since OA is at right angles to the plane of the circle BCDE, therefore all the planes through OA are also at right angles to the plane of the circle BCDE; [XI. 18] hence the semicircles BOD, KON are also at right angles to the plane of the circle BCDE.",
        "cs": "A ježto AO jest na rovině kruhu BCDE kolmo, tedy také všechny roviny kolmicí OA proložené jsou kolmo na rovině kruhu BCDE; a tak i polokruhy BOD, KON jsou na rovině kruhu BCDE kolmo.",
        "cs_mod": "Protože OA je kolmá k rovině kruhu BCDE, jsou i všechny roviny procházející přímkou OA kolmé k rovině kruhu BCDE (XI.18); polokruhy BOD a KON jsou tudíž rovněž kolmé k rovině kruhu BCDE."
      },
      {
        "part": "proof",
        "tools": ["compass", "fitChord"],
        "grc": "καὶ ἐπεὶ ἴσα ἐστὶ τὰ ΒΕΔ, ΒΞΔ, ΚΞΝ ἡμικύκλια· ἐπὶ γὰρ ἴσων εἰσὶ διαμέτρων τῶν ΒΔ, ΚΝ· ἴσα ἐστὶ καὶ τὰ ΒΕ, ΒΞ, ΚΞ τεταρτημόρια ἀλλήλοις. ὅσαι ἄρα εἰσὶν ἐν τῷ ΒΕ τεταρτημορίῳ πλευραὶ τοῦ πολυγώνου, τοσαῦταί εἰσι καὶ ἐν τοῖς ΒΞ, ΚΞ τεταρτημορίοις ἴσαι ταῖς ΒΚ, ΚΛ, ΛΜ, ΜΕ εὐθείαις.",
        "en": "And, since the semicircles BED, BOD, KON are equal, for they are on the equal diameters BD, KN, therefore the quadrants BE, BO, KO are also equal to one another. Therefore there are as many straight lines in the quadrants BO, KO equal to the straight lines BK, KL, LM, ME as there are sides of the polygon in the quadrant BE.",
        "cs": "A ježto polokruhy BED, BOD, KON jsou stejné (mají totiž stejné průměry BD, KN), také čtverníky BE, BO, KO jsou stejné. Kolik tedy je stran mnohoúhelníku ve čtverníku BE, tolik i ve čtverníku BO i v KO stejných s BK, KL, LM, ME.",
        "cs_mod": "Protože polokruhy BED, BOD, KON jsou shodné (leží nad shodnými průměry BD, KN), jsou shodné i čtvrtkruhy BE, BO, KO. Do čtvrtkruhů BO a KO se tedy vejde právě tolik tětiv shodných s úsečkami BK, KL, LM, ME, kolik má mnohoúhelník stran ve čtvrtkruhu BE."
      },
      {
        "part": "construction",
        "tools": ["fitChord", "planePerp"],
        "grc": "ἐγγεγράφθωσαν καὶ ἔστωσαν αἱ ΒΟ, ΟΠ, ΠΡ, ΡΞ, ΚΣ, ΣΤ, ΤΥ, ΥΞ, καὶ ἐπεζεύχθωσαν αἱ ΣΟ, ΤΠ, ΥΡ, καὶ ἀπὸ τῶν Ο, Σ ἐπὶ τὸ τοῦ ΒΓΔΕ κύκλου ἐπίπεδον κάθετοι ἤχθωσαν· πεσοῦνται δὴ ἐπὶ τὰς κοινὰς τομὰς τῶν ἐπιπέδων τὰς ΒΔ, ΚΝ, ἐπειδήπερ καὶ τὰ τῶν ΒΞΔ, ΚΞΝ ἐπίπεδα ὀρθά ἐστι πρὸς τὸ τοῦ ΒΓΔΕ κύκλου ἐπίπεδον. πιπτέτωσαν, καὶ ἔστωσαν αἱ ΟΦ, ΣΧ, καὶ ἐπεζεύχθω ἡ ΧΦ.",
        "en": "Let them be inscribed, and let them be BP, PQ, QR, RO and KS, ST, TU, UO, let SP, TQ, UR be joined, and from P, S let perpendiculars be drawn to the plane of the circle BCDE; [XI. 11] these will fall on BD, KN, the common sections of the planes, inasmuch as the planes of BOD, KON are also at right angles to the plane of the circle BCDE. [cf. XI. Def. 4] Let them so fall, and let them be PV, SW, and let WV be joined.",
        "cs": "Vpišme je, a buďte to BP, PQ, QR, RO, KS, ST, TU, UO, a veďme spojnice SP, TQ, UR a z bodů P, S na rovinu kruhu BCDE spusťme kolmice; dopadnou zajisté na společné průseky rovin BD, KN, ježto právě též roviny BOD, KON jsou kolmo na rovině kruhu BCDE. Dopadejtež, a buďte to PV, SX, a veďme spojnici XV.",
        "cs_mod": "Vepišme tyto tětivy jako BP, PQ, QR, RO a KS, ST, TU, UO, spojme úsečky SP, TQ, UR a z bodů P a S spusťme kolmice k rovině kruhu BCDE (XI.11); ty padnou na společné průsečnice rovin BD a KN, neboť roviny BOD a KON jsou kolmé k rovině kruhu BCDE. Nechť jsou to kolmice PV a SW a spojme úsečku WV."
      },
      {
        "part": "proof",
        "tools": ["congrASA", "thalesParallel"],
        "grc": "καὶ ἐπεὶ ἐν ἴσοις ἡμικυκλίοις τοῖς ΒΞΔ, ΚΞΝ ἴσαι ἀπειλημμέναι εἰσὶν αἱ ΒΟ, ΚΣ, καὶ κάθετοι ἠγμέναι εἰσὶν αἱ ΟΦ, ΣΧ, ἴση ἄρα ἐστὶν ἡ μὲν ΟΦ τῇ ΣΧ, ἡ δὲ ΒΦ τῇ ΚΧ. ἔστι δὲ καὶ ὅλη ἡ ΒΑ ὅλῃ τῇ ΚΑ ἴση· καὶ λοιπὴ ἄρα ἡ ΦΑ λοιπῇ τῇ ΧΑ ἐστιν ἴση· ἔστιν ἄρα ὡς ἡ ΒΦ πρὸς τὴν ΦΑ, οὕτως ἡ ΚΧ πρὸς τὴν ΧΑ· παράλληλος ἄρα ἐστὶν ἡ ΧΦ τῇ ΚΒ.",
        "en": "Now since, in the equal semicircles BOD, KON, equal straight lines BP, KS have been cut off, and the perpendiculars PV, SW have been drawn, therefore PV is equal to SW, and BV to KW. [III. 27, I. 26] But the whole BA is also equal to the whole KA; therefore the remainder VA is also equal to the remainder WA; therefore, as BV is to VA, so is KW to WA; therefore WV is parallel to KB. [VI. 2]",
        "cs": "A ježto v stejných polokruzích BOD, KON odříznuty stejné tětivy BP, KS a spuštěny kolmice PV, SX, tedy PV = SX a BV = KX (III. XXVII., I. XXVI.). Také však celá BA = KA; pročež i zbývající VA = XA. Tedy BV : VA = KX : XA; pročež XV ∥ KB.",
        "cs_mod": "Protože ve shodných polokruzích BOD a KON byly odťaty shodné tětivy BP a KS a spuštěny kolmice PV a SW, platí PV = SW a BV = KW (III.27, I.26). Celý poloměr BA je však roven celému poloměru KA, takže i zbytek VA se rovná zbytku WA; platí tedy BV : VA = KW : WA, a proto je WV rovnoběžná s KB (VI.2)."
      },
      {
        "part": "proof",
        "tools": ["planePerp", "parallel"],
        "grc": "καὶ ἐπεὶ ἑκατέρα τῶν ΟΦ, ΣΧ ὀρθή ἐστι πρὸς τὸ τοῦ ΒΓΔΕ κύκλου ἐπίπεδον, παράλληλος ἄρα ἐστὶν ἡ ΟΦ τῇ ΣΧ. ἐδείχθη δὲ αὐτῇ καὶ ἴση· καὶ αἱ ΧΦ, ΣΟ ἄρα ἴσαι εἰσὶ καὶ παράλληλοι. καὶ ἐπεὶ παράλληλός ἐστιν ἡ ΧΦ τῇ ΣΟ, ἀλλὰ ἡ ΧΦ τῇ ΚΒ ἐστι παράλληλος, καὶ ἡ ΣΟ ἄρα τῇ ΚΒ ἐστι παράλληλος.",
        "en": "And, since each of the straight lines PV, SW is at right angles to the plane of the circle BCDE, therefore PV is parallel to SW. [XI. 6] But it was also proved equal to it; therefore WV, SP are also equal and parallel. [I. 33] And, since WV is parallel to SP, while WV is parallel to KB, therefore SP is also parallel to KB. [XI. 9]",
        "cs": "A ježto PV i SX jsou na rovině kruhu BCDE kolmo, jest PV ∥ SX. Bylo však dokázáno, že jsou i stejné; tedy XV, SP jsou i stejné i rovnoběžné (I. XXXIII.). A ježto XV ∥ SP, avšak XV ∥ KB, tedy též SP ∥ KB.",
        "cs_mod": "Jelikož jsou obě úsečky PV a SW kolmé k rovině kruhu BCDE, je PV rovnoběžná se SW (XI.6), a protože jsou i shodné, jsou také úsečky WV a SP shodné a rovnoběžné (I.33). Protože WV je rovnoběžná jak s SP, tak s KB, je i SP rovnoběžná s KB (XI.9)."
      },
      {
        "part": "proof",
        "tools": ["planeParallel"],
        "grc": "καὶ ἐπιζευγνύουσιν αὐτὰς αἱ ΒΟ, ΚΣ· τὸ ΚΒΟΣ ἄρα τετράπλευρον ἐν ἑνί ἐστιν ἐπιπέδῳ, ἐπειδήπερ, ἐὰν ὦσι δύο εὐθεῖαι παράλληλοι, καὶ ἐφʼ ἑκατέρας αὐτῶν ληφθῇ τυχόντα σημεῖα, ἡ ἐπὶ τὰ σημεῖα ἐπιζευγνυμένη εὐθεῖα ἐν τῷ αὐτῷ ἐπιπέδῳ ἐστὶ ταῖς παραλλήλοις. διὰ τὰ αὐτὰ δὴ καὶ ἑκάτερον τῶν ΣΟΠΤ, ΤΠΡΥ τετραπλεύρων ἐν ἑνί ἐστιν ἐπιπέδῳ. ἔστι δὲ καὶ τὸ ΥΡΞ τρίγωνον ἐν ἑνὶ ἐπιπέδῳ.",
        "en": "And BP, KS join their extremities; therefore the quadrilateral KBPS is in one plane, inasmuch as, if two straight lines be parallel, and points be taken at random on each of them, the straight line joining the points is in the same plane with the parallels. [XI. 7] For the same reason each of the quadrilaterals SPQT, TQRU is also in one plane. But the triangle URO is also in one plane. [XI. 2]",
        "cs": "A spojují je BP, KS; pročež čtyřúhelník (čtyřstran) KBPS jest v jedné rovině, jelikož právě, když jsou dvě přímky rovnoběžné a na obou se vytknou nahodilé body, spojnice těch bodů jest v téže rovině jako rovnoběžky (XI. VII.). Z téže příčiny ovšem i čtyřúhelníky SPQT, TQRU jsou každý v jedné rovině; jest pak v jedné rovině i △URO.",
        "cs_mod": "Jejich koncové body spojují úsečky BP a KS, a proto leží čtyřúhelník KBPS v jedné rovině — neboť spojnice bodů na dvou rovnoběžkách leží s nimi v téže rovině (XI.7). Ze stejného důvodu leží v jedné rovině i každý ze čtyřúhelníků SPQT a TQRU, a rovněž trojúhelník URO leží v jedné rovině (XI.2)."
      },
      {
        "part": "construction",
        "tools": ["ruler", "pyramidVol"],
        "grc": "ἐὰν δὴ νοήσωμεν ἀπὸ τῶν Ο, Σ, Π, Τ, Ρ, Υ σημείων ἐπὶ τὸ Α ἐπιζευγνυμένας εὐθείας, συσταθήσεταί τι σχῆμα στερεὸν πολύεδρον μεταξὺ τῶν ΒΞ, ΚΞ περιφερειῶν ἐκ πυραμίδων συγκείμενον, ὧν βάσεις μὲν τὰ ΚΒΟΣ, ΣΟΠΤ, ΤΠΡΥ τετράπλευρα καὶ τὸ ΥΡΞ τρίγωνον, κορυφὴ δὲ τὸ Α σημεῖον.",
        "en": "If then we conceive straight lines joined from the points P, S, Q, T, R, U to A, there will be constructed a certain polyhedral solid figure between the circumferences BO, KO, consisting of pyramids of which the quadrilaterals KBPS, SPQT, TQRU and the triangle URO are the bases and the point A the vertex.",
        "cs": "Když si tedy pomyslíme z bodů P, S, Q, T, R, U do A vedené spojnice, sestaven bude jakýsi útvar mnohostěnný mezi oblouky BO, KO, složený z jehlanů, jejichž základnami jsou čtyřúhelníky KBPS, SPQT, TQRU a △URO, temenem pak bod A.",
        "cs_mod": "Představíme-li si nyní úsečky spojené z bodů P, S, Q, T, R, U do středu A, vznikne mezi oblouky BO a KO mnohostěnný útvar složený z jehlanů se základnami ve čtyřúhelnících KBPS, SPQT, TQRU a trojúhelníku URO a se společným vrcholem A."
      },
      {
        "part": "construction",
        "tools": ["platonicSolid", "sphereVol"],
        "grc": "ἐὰν δὲ καὶ ἐπὶ ἑκάστης τῶν ΚΛ, ΛΜ, ΜΕ πλευρῶν καθάπερ ἐπὶ τῆς ΒΚ τὰ αὐτὰ κατασκευάσωμεν καὶ ἔτι ἐπὶ τῶν λοιπῶν τριῶν τεταρτημορίων, συσταθήσεταί τι σχῆμα πολύεδρον ἐγγεγραμμένον εἰς τὴν σφαῖραν πυραμίσι περιεχόμενον, ὧν βάσεις μὲν τὰ εἰρημένα τετράπλευρα καὶ τὸ ΥΡΞ τρίγωνον καὶ τὰ ὁμοταγῆ αὐτοῖς, κορυφὴ δὲ τὸ Α σημεῖον.",
        "en": "And, if we make the same construction in the case of each of the sides KL, LM, ME as in the case of BK, and further in the case of the remaining three quadrants, there will be constructed a certain polyhedral figure inscribed in the sphere and contained by pyramids, of which the said quadrilaterals and the triangle URO, and the others corresponding to them, are the bases and the point A the vertex.",
        "cs": "Když pak také na každé z přímek KL, LM, ME jako právě na BK upravíme totéž a rovněž na ostatních třech čtvernících, sestaven bude jakýsi útvar mnohostěnný, vepsaný do koule, složený z jehlanů, jejichž základnami jsou řečené čtyřúhelníky a △URO i útvary stejnolehlé, temenem pak bod A.",
        "cs_mod": "Provedeme-li tutéž konstrukci i nad každou ze stran KL, LM, ME stejně jako nad BK, a dále i ve zbývajících třech oktantech a na druhé polokouli, vznikne mnohostěn vepsaný do větší koule, složený z jehlanů se základnami v uvedených čtyřúhelnících a trojúhelnících a s vrcholem A."
      },
      {
        "part": "specification",
        "tools": ["sphereVol"],
        "grc": "λέγω, ὅτι τὸ εἰρημένον πολύεδρον οὐκ ἐφάψεται τῆς ἐλάσσονος σφαίρας κατὰ τὴν ἐπιφάνειαν, ἐφʼ ἧς ἐστιν ὁ ΖΗΘ κύκλος.",
        "en": "I say that the said polyhedron will not touch the lesser sphere at the surface on which the circle FGH is.",
        "cs": "Pravím, že řečený mnohostěn se nedotýká povrchu koule menší, na níž jest kruh FGH.",
        "cs_mod": "Tvrdím, že sestrojený mnohostěn se nedotkne povrchu menší koule, na němž leží kruh FGH."
      },
      {
        "part": "construction",
        "tools": ["planePerp", "ruler"],
        "grc": "ἤχθω ἀπὸ τοῦ Α σημείου ἐπὶ τὸ τοῦ ΚΒΟΣ τετραπλεύρου ἐπίπεδον κάθετος ἡ ΑΨ καὶ συμβαλλέτω τῷ ἐπιπέδῳ κατὰ τὸ Ψ σημεῖον, καὶ ἐπεζεύχθωσαν αἱ ΨΒ, ΨΚ. καὶ ἐπεὶ ἡ ΑΨ ὀρθή ἐστι πρὸς τὸ τοῦ ΚΒΟΣ τετραπλεύρου ἐπίπεδον, καὶ πρὸς πάσας ἄρα τὰς ἁπτομένας αὐτῆς εὐθείας καὶ οὔσας ἐν τῷ τοῦ τετραπλεύρου ἐπιπέδῳ ὀρθή ἐστιν. ἡ ΑΨ ἄρα ὀρθή ἐστι πρὸς ἑκατέραν τῶν ΒΨ, ΨΚ.",
        "en": "Let AX be drawn from the point A perpendicular to the plane of the quadrilateral KBPS, and let it meet the plane at the point X; [XI. 11] let XB, XK be joined. Then, since AX is at right angles to the plane of the quadrilateral KBPS, therefore it is also at right angles to all the straight lines which meet it and are in the plane of the quadrilateral. [XI. Def. 3] Therefore AX is at right angles to each of the straight lines BX, XK.",
        "cs": "Veďme z bodu A na rovinu čtyřúhelníku KBPS kolmici AY, a stýkej se s rovinou v bodě Y, a veďme spojnice YB, YK. A ježto AY ⊥ KBPS, tedy též na všech přímkách s ní se stýkajících a jsoucích v rovině čtyřúhelníku jest kolmo. Pročež AY ⊥ BY, AY ⊥ YK.",
        "cs_mod": "Spusťme z bodu A kolmici AX na rovinu čtyřúhelníku KBPS s patou X (XI.11) a spojme úsečky XB a XK. Protože AX je kolmá k rovině čtyřúhelníku KBPS, je kolmá ke všem přímkám v této rovině procházejícím bodem X (Def.XI.3); AX je tedy kolmá k BX i k XK."
      },
      {
        "part": "proof",
        "tools": ["pythagoras"],
        "grc": "καὶ ἐπεὶ ἴση ἐστὶν ἡ ΑΒ τῇ ΑΚ, ἴσον ἐστὶ καὶ τὸ ἀπὸ τῆς ΑΒ τῷ ἀπὸ τῆς ΑΚ. καί ἐστι τῷ μὲν ἀπὸ τῆς ΑΒ ἴσα τὰ ἀπὸ τῶν ΑΨ, ΨΒ· ὀρθὴ γὰρ ἡ πρὸς τῷ Ψ· τῷ δὲ ἀπὸ τῆς ΑΚ ἴσα τὰ ἀπὸ τῶν ΑΨ, ΨΚ. τὰ ἄρα ἀπὸ τῶν ΑΨ, ΨΒ ἴσα ἐστὶ τοῖς ἀπὸ τῶν ΑΨ, ΨΚ. κοινὸν ἀφῃρήσθω τὸ ἀπὸ τῆς ΑΨ· λοιπὸν ἄρα τὸ ἀπὸ τῆς ΒΨ λοιπῷ τῷ ἀπὸ τῆς ΨΚ ἴσον ἐστίν· ἴση ἄρα ἡ ΒΨ τῇ ΨΚ.",
        "en": "And, since AB is equal to AK, the square on AB is also equal to the square on AK. And the squares on AX, XB are equal to the square on AB, for the angle at X is right; [I. 47] and the squares on AX, XK are equal to the square on AK. [id.] Therefore the squares on AX, XB are equal to the squares on AX, XK. Let the square on AX be subtracted from each; therefore the remainder, the square on BX, is equal to the remainder, the square on XK; therefore BX is equal to XK.",
        "cs": "A ježto AB = AK, též AB² = AK². A AB² = AY² + YB², neboť ∠Y jest pravý; a AK² = AY² + YK². Pročež AY² + YB² = AY² + YK². Odečtěme společné AY²; tedy zbývající BY² = YK²; proto BY = YK.",
        "cs_mod": "Jelikož poloměry AB a AK jsou shodné, platí AB² = AK². Podle Pythagorovy věty (I.47) je však AX² + XB² = AB² a AX² + XK² = AK², takže AX² + XB² = AX² + XK². Po odečtení společného čtverce AX² zůstává BX² = XK², a tedy BX = XK."
      },
      {
        "part": "proof",
        "tools": ["circumcircle"],
        "grc": "ὁμοίως δὴ δείξομεν, ὅτι καὶ αἱ ἀπὸ τοῦ Ψ ἐπὶ τὰ Ο, Σ ἐπιζευγνύμεναι εὐθεῖαι ἴσαι εἰσὶν ἑκατέρᾳ τῶν ΒΨ, ΨΚ. ὁ ἄρα κέντρῳ τῷ Ψ καὶ διαστήματι ἑνὶ τῶν ΨΒ, ΨΚ γραφόμενος κύκλος ἥξει καὶ διὰ τῶν Ο, Σ, καὶ ἔσται ἐν κύκλῳ τὸ ΚΒΟΣ τετράπλευρον.",
        "en": "Similarly we can prove that the straight lines joined from X to P, S are equal to each of the straight lines BX, XK. Therefore the circle described with centre X and distance one of the straight lines XB, XK will pass through P, S also, and KBPS will be a quadrilateral in a circle.",
        "cs": "Podobně zajisté dokážeme, že také spojnice bodu Y s P, S jsou stejné s BY, YK. Tedy kruh rýsovaný ze středu Y a rozpětím YB neb YK zasáhne i body P, S, a čtyřúhelník KBPS bude v kruhu.",
        "cs_mod": "Zcela obdobně dokážeme, že i spojnice bodu X s body P a S jsou rovny úsečkám BX a XK. Kružnice opsaná se středem X a poloměrem XB (či XK) tedy projde i body P a S, takže KBPS je tětivový čtyřúhelník."
      },
      {
        "part": "proof",
        "tools": ["circumcircle", "pythagoras"],
        "grc": "καὶ ἐπεὶ μείζων ἐστὶν ἡ ΚΒ τῆς ΧΦ, ἴση δὲ ἡ ΧΦ τῇ ΣΟ, μείζων ἄρα ἡ ΚΒ τῆς ΣΟ. ἴση δὲ ἡ ΚΒ ἑκατέρᾳ τῶν ΚΣ, ΒΟ· καὶ ἑκατέρα ἄρα τῶν ΚΣ, ΒΟ τῆς ΣΟ μείζων ἐστίν. καὶ ἐπεὶ ἐν κύκλῳ τετράπλευρόν ἐστι τὸ ΚΒΟΣ, καὶ ἴσαι αἱ ΚΒ, ΒΟ, ΚΣ, καὶ ἐλάττων ἡ ΟΣ, καὶ ἐκ τοῦ κέντρου τοῦ κύκλου ἐστὶν ἡ ΒΨ, τὸ ἄρα ἀπὸ τῆς ΚΒ τοῦ ἀπὸ τῆς ΒΨ μεῖζόν ἐστιν ἢ διπλάσιον.",
        "en": "Now, since KB is greater than WV, while WV is equal to SP, therefore KB is greater than SP. But KB is equal to each of the straight lines KS, BP; therefore each of the straight lines KS, BP is greater than SP. And, since KBPS is a quadrilateral in a circle, and KB, BP, KS are equal, and PS less, and BX is the radius of the circle, therefore the square on KB is greater than double of the square on BX.",
        "cs": "A ježto KB > XV a XV = SP, tedy KB > SP. Avšak KB = KS = BP; pročež i KS > SP, BP > SP. A ježto čtyřúhelník KBPS jest v kruhu a KB, BP, KS jsou stejné, PS však menší a BY jest poloměrem kruhu, tedy KB² > 2 BY².",
        "cs_mod": "Protože KB je větší než WV a WV = SP, je KB > SP; a jelikož KB = KS = BP, jsou tři strany KB, BP, KS tětivového čtyřúhelníku KBPS shodné a čtvrtá strana PS je kratší. Odtud (neboť tětiva KB vytíná více než čtvrtkruh kružnice o poloměru BX) je čtverec nad KB větší než dvojnásobek čtverce nad poloměrem BX: KB² > 2·BX²."
      },
      {
        "part": "proof",
        "tools": ["perpDrop", "euclidAlt"],
        "grc": "ἤχθω ἀπὸ τοῦ Κ ἐπὶ τὴν ΒΦ κάθετος ἡ ΚΩ. καὶ ἐπεὶ ἡ ΒΔ τῆς ΔΩ ἐλάττων ἐστὶν ἢ διπλῆ, καί ἐστιν ὡς ἡ ΒΔ πρὸς τὴν ΔΩ, οὕτως τὸ ὑπὸ τῶν ΔΒ, ΒΩ πρὸς τὸ ὑπὸ τῶν ΔΩ, ΩΒ, ἀναγραφομένου ἀπὸ τῆς ΒΩ τετραγώνου καὶ συμπληρουμένου τοῦ ἐπὶ τῆς ΩΔ παραλληλογράμμου καὶ τὸ ὑπὸ ΔΒ, ΒΩ ἄρα τοῦ ὑπὸ ΔΩ, ΩΒ ἔλαττόν ἐστιν ἢ διπλάσιον. καί ἐστι τῆς ΚΔ ἐπιζευγνυμένης τὸ μὲν ὑπὸ ΔΒ, ΒΩ ἴσον τῷ ἀπὸ τῆς ΒΚ, τὸ δὲ ὑπὸ τῶν ΔΩ, ΩΒ ἴσον τῷ ἀπὸ τῆς ΚΩ· τὸ ἄρα ἀπὸ τῆς ΚΒ τοῦ ἀπὸ τῆς ΚΩ ἔλασσόν ἐστιν ἢ διπλάσιον.",
        "en": "Let KZ be drawn from K perpendicular to BV. Then, since BD is less than double of DZ, and, as BD is to DZ, so is the rectangle DB, BZ to the rectangle DZ, ZB, if a square be described upon BZ and the parallelogram on ZD be completed, then the rectangle DB, BZ is also less than double of the rectangle DZ, ZB. And, if KD be joined, the rectangle DB, BZ is equal to the square on BK, and the rectangle DZ, ZB equal to the square on KZ; [III. 31, VI. 8 and Por.] therefore the square on KB is less than double of the square on KZ.",
        "cs": "Veďme z K na BV kolmici KV. A ježto BD < 2 DV a BD : DV = DB × BV : DV × VB, narýsujeme-li z BV čtverec a doplníme-li na VD rovnoběžník, tedy též DB × BV < 2 DV × VB. A vedeme-li spojnici KD, jest DB × BV = BK² a DV × VB = KV²; pročež KB² < 2 KV².",
        "cs_mod": "Spusťme z bodu K na průměr BV kolmici KZ. Protože průměr BD je menší než dvojnásobek úseku DZ a platí BD : DZ = (DB·BZ) : (DZ·ZB), je i obdélník DB·BZ menší než dvojnásobek obdélníku DZ·ZB. Spojíme-li KD, je v pravoúhlém trojúhelníku BKD (III.31, VI.8) obdélník DB·BZ roven BK² a obdélník DZ·ZB roven KZ²; proto je KB² < 2·KZ²."
      },
      {
        "part": "proof",
        "tools": ["pythagoras"],
        "grc": "ἀλλὰ τὸ ἀπὸ τῆς ΚΒ τοῦ ἀπὸ τῆς ΒΨ μεῖζόν ἐστιν ἢ διπλάσιον· μεῖζον ἄρα τὸ ἀπὸ τῆς ΚΩ τοῦ ἀπὸ τῆς ΒΨ. καὶ ἐπεὶ ἴση ἐστὶν ἡ ΒΑ τῇ ΚΑ, ἴσον ἐστὶ τὸ ἀπὸ τῆς ΒΑ τῷ ἀπὸ τῆς ΑΚ. καί ἐστι τῷ μὲν ἀπὸ τῆς ΒΑ ἴσα τὰ ἀπὸ τῶν ΒΨ, ΨΑ, τῷ δὲ ἀπὸ τῆς ΚΑ ἴσα τὰ ἀπὸ τῶν ΚΩ, ΩΑ· τὰ ἄρα ἀπὸ τῶν ΒΨ, ΨΑ ἴσα ἐστὶ τοῖς ἀπὸ τῶν ΚΩ, ΩΑ, ὧν τὸ ἀπὸ τῆς ΚΩ μεῖζον τοῦ ἀπὸ τῆς ΒΨ· λοιπὸν ἄρα τὸ ἀπὸ τῆς ΩΑ ἔλασσόν ἐστι τοῦ ἀπὸ τῆς ΨΑ.",
        "en": "But the square on KB is greater than double of the square on BX; therefore the square on KZ is greater than the square on BX. And, since BA is equal to KA, the square on BA is equal to the square on AK. And the squares on BX, XA are equal to the square on BA, and the squares on KZ, ZA equal to the square on KA; [I. 47] therefore the squares on BX, XA are equal to the squares on KZ, ZA, and of these the square on KZ is greater than the square on BX; therefore the remainder, the square on ZA, is less than the square on XA.",
        "cs": "Avšak KB² > 2 BY², tedy KV² > BY². A ježto BA = KA, tedy BA² = KA². A BA² = BY² + YA² a KA² = KV² + VA²; pročež BY² + YA² = KV² + VA², z čehož KV² > BY²; tedy zbývající VA² < YA².",
        "cs_mod": "Bylo však dokázáno KB² > 2·BX², a proto KZ² > BX². Protože poloměry BA a KA jsou shodné, platí dle I.47 rovnost BX² + XA² = BA² = KA² = KZ² + ZA²; jelikož přitom KZ² > BX², je zbývající čtverec ZA² menší než čtverec XA²."
      },
      {
        "part": "proof",
        "tools": ["sphereVol"],
        "grc": "μείζων ἄρα ἡ ΑΨ τῆς ΑΩ· πολλῷ ἄρα ἡ ΑΨ μείζων ἐστὶ τῆς ΑΗ. καί ἐστιν ἡ μὲν ΑΨ ἐπὶ μίαν τοῦ πολυέδρου βάσιν, ἡ δὲ ΑΗ ἐπὶ τὴν τῆς ἐλάσσονος σφαίρας ἐπιφάνειαν· ὥστε τὸ πολύεδρον οὐ ψαύσει τῆς ἐλάσσονος σφαίρας κατὰ τὴν ἐπιφάνειαν.",
        "en": "Therefore AX is greater than AZ; therefore AX is much greater than AG. And AX is the perpendicular on one base of the polyhedron, and AG on the surface of the lesser sphere; hence the polyhedron will not touch the lesser sphere on its surface.",
        "cs": "Pročež AY > AV; tedy o mnoho větší jest AY než AG. I dosahuje AY jedné základny mnohostěnu, AG pak povrchu menší koule; a tak mnohostěn povrchu menší koule nebude se dotýkati.",
        "cs_mod": "Odtud je AX > AZ, a tím spíše je AX větší než poloměr AG vnitřní koule (neboť tětiva BK se vnitřního kruhu FGH nedotýká, takže AZ > AG). Úsečka AX je přitom kolmá vzdálenost stěny mnohostěnu od středu A a AG je poloměr menší koule; mnohostěn se tedy povrchu menší koule nedotýká."
      },
      {
        "part": "conclusion",
        "tools": ["sphereVol", "platonicSolid"],
        "grc": "δύο ἄρα σφαιρῶν περὶ τὸ αὐτὸ κέντρον οὐσῶν εἰς τὴν μείζονα σφαῖραν στερεὸν πολύεδρον ἐγγέγραπται μὴ ψαῦον τῆς ἐλάσσονος σφαίρας κατὰ τὴν ἐπιφάνειαν· ὅπερ ἔδει ποιῆσαι.",
        "en": "Therefore, given two spheres about the same centre, a polyhedral solid has been inscribed in the greater sphere which does not touch the lesser sphere at its surface. Q. E. F.",
        "cs": "Dány-li tedy dvě koule soustředné, do větší koule jest vepsán mnohostěn, takže se nedotýká povrchu koule menší; což právě bylo vykonati.",
        "cs_mod": "Jsou-li tedy dány dvě soustředné koule, byl do větší koule vepsán mnohostěn, který se nedotýká povrchu menší koule; což bylo třeba sestrojit."
      },
      {
        "part": "proof",
        "tools": ["sphereVol", "pyramidVol"],
        "grc": "Πόρισμα ἐὰν δὲ καὶ εἰς ἑτέραν σφαῖραν τῷ ἐν τῇ ΒΓΔΕ σφαίρᾳ στερεῷ πολυέδρῳ ὅμοιον στερεὸν πολύεδρον ἐγγραφῇ, τὸ ἐν τῇ ΒΓΔΕ σφαίρᾳ στερεὸν πολύεδρον πρὸς τὸ ἐν τῇ ἑτέρᾳ σφαίρᾳ στερεὸν πολύεδρον τριπλασίονα λόγον ἔχει, ἤπερ ἡ τῆς ΒΓΔΕ σφαίρας διάμετρος πρὸς τὴν τῆς ἑτέρας σφαίρας διάμετρον. διαιρεθέντων γὰρ τῶν στερεῶν εἰς τὰς ὁμοιοπληθεῖς καὶ ὁμοιοταγεῖς πυραμίδας ἔσονται αἱ πυραμίδες ὅμοιαι.",
        "en": "Porism. But if in another sphere also a polyhedral solid be inscribed similar to the solid in the sphere BCDE, the polyhedral solid in the sphere BCDE has to the polyhedral solid in the other sphere the ratio triplicate of that which the diameter of the sphere BCDE has to the diameter of the other sphere. For, the solids being divided into their pyramids similar in multitude and arrangement, the pyramids will be similar.",
        "cs": "Důsledek. Když pak se vpíše i do jiné koule mnohostěn podobný mnohostěnu v kouli BCDE, mnohostěn v kouli BCDE má se k mnohostěnu v kouli druhé jako krychle z průměru koule BCDE ke krychli z průměru koule druhé. Neboť rozdělí-li se ta tělesa v jehlany stejného počtu a stejnolehlé, budou to jehlany podobné.",
        "cs_mod": "Důsledek. Vepíšeme-li i do jiné koule mnohostěn podobný mnohostěnu v kouli BCDE, bude mít mnohostěn v kouli BCDE k mnohostěnu v druhé kouli trojnásobný poměr průměru koule BCDE k průměru druhé koule. Rozdělíme-li totiž oba mnohostěny na stejný počet odpovídajících jehlanů se společnými vrcholy ve středech koulí, budou si tyto jehlany podobné."
      },
      {
        "part": "proof",
        "tools": ["pyramidVol"],
        "grc": "αἱ δὲ ὅμοιαι πυραμίδες πρὸς ἀλλήλας ἐν τριπλασίονι λόγῳ εἰσὶ τῶν ὁμολόγων πλευρῶν· ἡ ἄρα πυραμίς, ἧς βάσις μέν ἐστι τὸ ΚΒΟΣ τετράπλευρον, κορυφὴ δὲ τὸ Α σημεῖον, πρὸς τὴν ἐν τῇ ἑτέρᾳ σφαίρᾳ ὁμοιοταγῆ πυραμίδα τριπλασίονα λόγον ἔχει, ἤπερ ἡ ὁμόλογος πλευρὰ πρὸς τὴν ὁμόλογον πλευράν, τουτέστιν ἤπερ ἡ ΑΒ ἐκ τοῦ κέντρου τῆς σφαίρας τῆς περὶ κέντρον τὸ Α πρὸς τὴν ἐκ τοῦ κέντρου τῆς ἑτέρας σφαίρας. ὁμοίως καὶ ἑκάστη πυραμὶς τῶν ἐν τῇ περὶ κέντρον τὸ Α σφαίρᾳ πρὸς ἑκάστην ὁμοταγῆ πυραμίδα τῶν ἐν τῇ ἑτέρᾳ σφαίρᾳ τριπλασίονα λόγον ἕξει, ἤπερ ἡ ΑΒ πρὸς τὴν ἐκ τοῦ κέντρου τῆς ἑτέρας σφαίρας.",
        "en": "But similar pyramids are to one another in the triplicate ratio of their corresponding sides; [XII. 8, Por.] therefore the pyramid of which the quadrilateral KBPS is the base, and the point A the vertex, has to the similarly arranged pyramid in the other sphere the ratio triplicate of that which the corresponding side has to the corresponding side, that is, of that which the radius AB of the sphere about A as centre has to the radius of the other sphere. Similarly also each pyramid of those in the sphere about A as centre has to each similarly arranged pyramid of those in the other sphere the ratio triplicate of that which AB has to the radius of the other sphere.",
        "cs": "Podobné jehlany mají se k sobě jako krychle stejnolehlých hran (XII. VIII. důsl.); tedy jehlan, jehož základnou čtyřúhelník KBPS a temenem bod A, má se k stejnolehlému jehlanu v kouli druhé jako krychle stejnolehlé hrany ke krychli hrany stejnolehlé, t. j. jako krychle poloměru AB té koule, jejímž středem jest A, ke krychli poloměru koule druhé. Podobně i každý jehlan v kouli, jejímž středem jest A, ke každému stejnolehlému jehlanu v kouli druhé bude se míti tak, jako AB³ ke krychli poloměru koule druhé.",
        "cs_mod": "Podobné jehlany jsou však k sobě v trojnásobném poměru odpovídajících hran (XII.8 Důsl.); proto má jehlan o základně KBPS a vrcholu A k odpovídajícímu jehlanu v druhé kouli trojnásobný poměr poloměru AB koule se středem A k poloměru druhé koule, a totéž platí pro každý další dílčí jehlan."
      },
      {
        "part": "conclusion",
        "tools": ["ratioTrans", "sphereVol"],
        "grc": "καὶ ὡς ἓν τῶν ἡγουμένων πρὸς ἓν τῶν ἑπομένων, οὕτως ἅπαντα τὰ ἡγούμενα πρὸς ἅπαντα τὰ ἑπόμενα· ὥστε ὅλον τὸ ἐν τῇ περὶ κέντρον τὸ Α σφαίρᾳ στερεὸν πολύεδρον πρὸς ὅλον τὸ ἐν τῇ ἑτέρᾳ σφαίρᾳ στερεὸν πολύεδρον τριπλασίονα λόγον ἕξει, ἤπερ ἡ ΑΒ πρὸς τὴν ἐκ τοῦ κέντρου τῆς ἑτέρας σφαίρας, τουτέστιν ἤπερ ἡ ΒΔ διάμετρος πρὸς τὴν τῆς ἑτέρας σφαίρας διάμετρον· ὅπερ ἔδει δεῖξαι.",
        "en": "And, as one of the antecedents is to one of the consequents, so are all the antecedents to all the consequents; [V. 12] hence the whole polyhedral solid in the sphere about A as centre has to the whole polyhedral solid in the other sphere the ratio triplicate of that which AB has to the radius of the other sphere, that is, of that which the diameter BD has to the diameter of the other sphere. Q. E. D.",
        "cs": "A jako se má jeden člen přední k jednomu zadnímu, tak součet předních k součtu zadních; a tak celý mnohostěn v kouli, jejímž středem A, bude se míti k celému mnohostěnu v kouli druhé jako AB³ ke krychli poloměru koule druhé, t. j. jako krychle průměru BD ke krychli průměru koule druhé; což právě bylo dokázati.",
        "cs_mod": "Podle věty o součtu úměrných veličin (V.12) má tudíž celý mnohostěn v kouli se středem A k celému mnohostěnu v druhé kouli trojnásobný poměr poloměru AB k poloměru druhé koule, tedy trojnásobný poměr průměru BD k průměru druhé koule; což bylo třeba dokázat."
      }
    ]
  },
  {
    "number": 18,
    "title_cs": "Koule jsou k sobě navzájem v trojnásobném poměru svých průměrů.",
    "footnotes": [
      {
        "step": 0,
        "source": "Vyvrcholení Knihy XII: objem koule V ~ d³ (XII.18)",
        "text": "Závěrečná věta Eudoxovy teorie vyčerpání spojuje konstrukci mnohostěnu mezi soustřednými koulemi (XII.17) a kubický poměr podobných vepsaných mnohostěnů (XII.17 Důsl.) v krátký a elegantní dvojitý důkaz sporem, že V₁ : V₂ = d₁³ : d₂³."
      },
      {
        "step": 4,
        "source": "Opravy OCR v Servítově XII.18",
        "text": "V surovém OCR Servítova překladu XII.18 byly opraveny zkomoleniny symbolů těles a třetích mocnin (A6(, A450 -> ABC; DEPF, JZF, DJEZF -> DEF; BC? : EF% -> BC³ : EF³; ZMN -> LMN a koncový artefakt PFW)."
      },
      {
        "step": 8,
        "source": "Použití lemmatu o čtvrté úměrné (XII.2 Lemma)",
        "text": "Ve druhé větvi sporu (kdyby koule ABC měla poměr BC³ : EF³ k větší kouli LMN > DEF) přechází Eukleidés obrácením poměru k LMN : ABC = EF³ : BC³; protože LMN > DEF, existuje podle lemmatu k XII.2 (a V.14) koule menší než ABC, k níž má DEF týž poměr EF³ : BC³, což odporuje první větvi důkazu."
      }
    ],
    "segments": [
      {
        "part": "enunciation",
        "tools": ["sphereVol"],
        "grc": "αἱ σφαῖραι πρὸς ἀλλήλας ἐν τριπλασίονι λόγῳ εἰσὶ τῶν ἰδίων διαμέτρων.",
        "en": "Spheres are to one another in the triplicate ratio of their respective diameters.",
        "cs": "Koule mají se k sobě jako krychle vlastních průměrů.",
        "cs_mod": "Koule jsou k sobě navzájem v trojnásobném poměru svých průměrů."
      },
      {
        "part": "setting_out",
        "tools": ["sphereVol"],
        "grc": "Νενοήσθωσαν σφαῖραι αἱ ΑΒΓ, ΔΕΖ, διάμετροι δὲ αὐτῶν αἱ ΒΓ, ΕΖ· λέγω, ὅτι ἡ ΑΒΓ σφαῖρα πρὸς τὴν ΔΕΖ σφαῖραν τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΓ πρὸς τὴν ΕΖ.",
        "en": "Let the spheres ABC, DEF be conceived, and let BC, EF be their diameters; I say that the sphere ABC has to the sphere DEF the ratio triplicate of that which BC has to EF.",
        "cs": "Mysleme si koule ABC, DEF, průměry pak jejich BC, EF; pravím, že ABC : DEF = BC³ : EF³.",
        "cs_mod": "Představme si koule ABC a DEF s průměry BC a EF; tvrdím, že koule ABC má ke kouli DEF trojnásobný poměr toho poměru, který má průměr BC k průměru EF."
      },
      {
        "part": "proof",
        "tools": ["exhaustion"],
        "grc": "εἰ γὰρ μὴ ἡ ΑΒΓ σφαῖρα πρὸς τὴν ΔΕΖ σφαῖραν τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΓ πρὸς τὴν ΕΖ, ἕξει ἄρα ἡ ΑΒΓ σφαῖρα πρὸς ἐλάσσονά τινα τῆς ΔΕΖ σφαίρας τριπλασίονα λόγον ἢ πρὸς μείζονα ἤπερ ἡ ΒΓ πρὸς τὴν ΕΖ.",
        "en": "For, if the sphere ABC has not to the sphere DEF the ratio triplicate of that which BC has to EF, then the sphere ABC will have either to some less sphere than the sphere DEF, or to a greater, the ratio triplicate of that which BC has to EF.",
        "cs": "Neboť, nemá-li se ABC : DEF = BC³ : EF³, bude se tedy míti koule ABC buď k nějaké kouli menší, než jest DEF, nebo k větší tak, jako BC³ k EF³.",
        "cs_mod": "Nemá-li totiž koule ABC ke kouli DEF trojnásobný poměr BC k EF, bude mít koule ABC tento trojnásobný poměr buď k nějaké kouli menší než DEF, anebo k větší."
      },
      {
        "part": "construction",
        "tools": ["sphereVol", "platonicSolid"],
        "grc": "ἐχέτω πρότερον πρὸς ἐλάσσονα τὴν ΗΘΚ, καὶ νενοήσθω ἡ ΔΕΖ τῇ ΗΘΚ περὶ τὸ αὐτὸ κέντρον, καὶ ἐγγεγράφθω εἰς τὴν μείζονα σφαῖραν τὴν ΔΕΖ στερεὸν πολύεδρον μὴ ψαῦον τῆς ἐλάσσονος σφαίρας τῆς ΗΘΚ κατὰ τὴν ἐπιφάνειαν, ἐγγεγράφθω δὲ καὶ εἰς τὴν ΑΒΓ σφαῖραν τῷ ἐν τῇ ΔΕΖ σφαίρᾳ στερεῷ πολυέδρῳ ὅμοιον στερεὸν πολύεδρον· τὸ ἄρα ἐν τῇ ΑΒΓ στερεὸν πολύεδρον πρὸς τὸ ἐν τῇ ΔΕΖ στερεὸν πολύεδρον τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΓ πρὸς τὴν ΕΖ.",
        "en": "First, let it have that ratio to a less sphere GHK, let DEF be conceived about the same centre with GHK, let there be inscribed in the greater sphere DEF a polyhedral solid which does not touch the lesser sphere GHK at its surface, [XII. 17] and let there also be inscribed in the sphere ABC a polyhedral solid similar to the polyhedral solid in the sphere DEF; therefore the polyhedral solid in ABC has to the polyhedral solid in DEF the ratio triplicate of that which BC has to EF. [XII. 17, Por.]",
        "cs": "Měj se dříve k menší GHK, a mysleme si DEF soustřednou s GHK a vpišme do větší koule DEF mnohostěn, tak aby se nedotýkal povrchu menší koule GHK (XII. XVII.), a vpišme rovněž do koule ABC mnohostěn mnohostěnu v kouli DEF podobný; tedy mnohostěn v ABC má se k mnohostěnu v DEF jako BC³ k EF³ (XII. XVII. důsl.).",
        "cs_mod": "Nechť jej má nejprve k menší kouli GHK. Umístěme kouli DEF soustředně s koulí GHK, do větší koule DEF vepišme podle XII.17 mnohostěn, jenž se nedotýká povrchu menší koule GHK, a do koule ABC vepišme mnohostěn podobný mnohostěnu v kouli DEF; pak má mnohostěn v ABC k mnohostěnu v DEF trojnásobný poměr průměru BC k průměru EF (XII.17 Důsl.)."
      },
      {
        "part": "proof",
        "tools": ["ratioTrans", "alternando"],
        "grc": "ἔχει δὲ καὶ ἡ ΑΒΓ σφαῖρα πρὸς τὴν ΗΘΚ σφαῖραν τριπλασίονα λόγον ἤπερ ἡ ΒΓ πρὸς τὴν ΕΖ· ἔστιν ἄρα ὡς ἡ ΑΒΓ σφαῖρα πρὸς τὴν ΗΘΚ σφαῖραν, οὕτως τὸ ἐν τῇ ΑΒΓ σφαίρᾳ στερεὸν πολύεδρον πρὸς τὸ ἐν τῇ ΔΕΖ σφαίρᾳ στερεὸν πολύεδρον· ἐναλλὰξ ἄρα ὡς ἡ ΑΒΓ σφαῖρα πρὸς τὸ ἐν αὐτῇ πολύεδρον, οὕτως ἡ ΗΘΚ σφαῖρα πρὸς τὸ ἐν τῇ ΔΕΖ σφαίρᾳ στερεὸν πολύεδρον.",
        "en": "But the sphere ABC also has to the sphere GHK the ratio triplicate of that which BC has to EF; therefore, as the sphere ABC is to the sphere GHK, so is the polyhedral solid in the sphere ABC to the polyhedral solid in the sphere DEF; and, alternately, as the sphere ABC is to the polyhedron in it, so is the sphere GHK to the polyhedral solid in the sphere DEF. [V. 16]",
        "cs": "Avšak i koule ABC : GHK = BC³ : EF³; pročež má se koule ABC ku GHK jako mnohostěn v ABC k mnohostěnu v DEF; střídavě tedy koule ABC ke svému mnohostěnu jako koule GHK k mnohostěnu v DEF.",
        "cs_mod": "Podle předpokladu má však i koule ABC ke kouli GHK trojnásobný poměr BC k EF; proto se koule ABC má ke kouli GHK jako mnohostěn v kouli ABC k mnohostěnu v kouli DEF (V.11), a po vystřídání členů (V.16) se koule ABC má k mnohostěnu v ní vepsanému jako koule GHK k mnohostěnu v kouli DEF."
      },
      {
        "part": "proof",
        "tools": ["sphereVol", "exhaustion"],
        "grc": "μείζων δὲ ἡ ΑΒΓ σφαῖρα τοῦ ἐν αὐτῇ πολυέδρου· μείζων ἄρα καὶ ἡ ΗΘΚ σφαῖρα τοῦ ἐν τῇ ΔΕΖ σφαίρᾳ πολυέδρου. ἀλλὰ καὶ ἐλάττων· ἐμπεριέχεται γὰρ ὑπʼ αὐτοῦ.",
        "en": "But the sphere ABC is greater than the polyhedron in it; therefore the sphere GHK is also greater than the polyhedron in the sphere DEF. But it is also less, for it is enclosed by it.",
        "cs": "Koule ABC však jest větší než vepsaný mnohostěn; pročež i koule GHK jest větší než mnohostěn v DEF. Avšak i menší, neboť jest v něm obsažena.",
        "cs_mod": "Koule ABC je však větší než mnohostěn v ní vepsaný, takže i koule GHK by musela být větší než mnohostěn v kouli DEF — je však zároveň menší, neboť je uvnitř něho obsažena."
      },
      {
        "part": "proof",
        "tools": ["sphereVol"],
        "grc": "οὐκ ἄρα ἡ ΑΒΓ σφαῖρα πρὸς ἐλάσσονα τῆς ΔΕΖ σφαίρας τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΓ διάμετρος πρὸς τὴν ΕΖ. ὁμοίως δὴ δείξομεν, ὅτι οὐδὲ ἡ ΔΕΖ σφαῖρα πρὸς ἐλάσσονα τῆς ΑΒΓ σφαίρας τριπλασίονα λόγον ἔχει ἤπερ ἡ ΕΖ πρὸς τὴν ΒΓ.",
        "en": "Therefore the sphere ABC has not to a less sphere than the sphere DEF the ratio triplicate of that which the diameter BC has to EF. Similarly we can prove that neither has the sphere DEF to a less sphere than the sphere ABC the ratio triplicate of that which EF has to BC.",
        "cs": "Tedy koule ABC nemá se ke kouli menší, než jest DEF, jako BC³ k EF³. Podobně zajisté dokážeme, že ani koule DEF nemá se ke kouli menší, než jest ABC, jako EF³ k BC³.",
        "cs_mod": "Koule ABC tedy nemá k žádné kouli menší než DEF trojnásobný poměr průměru BC k průměru EF. Obdobně dokážeme, že ani koule DEF nemá k žádné kouli menší než ABC trojnásobný poměr průměru EF k průměru BC."
      },
      {
        "part": "proof",
        "tools": ["exhaustion"],
        "grc": "λέγω δή, ὅτι οὐδὲ ἡ ΑΒΓ σφαῖρα πρὸς μείζονά τινα τῆς ΔΕΖ σφαίρας τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΓ πρὸς τὴν ΕΖ. εἰ γὰρ δυνατόν, ἐχέτω πρὸς μείζονα τὴν ΛΜΝ· ἀνάπαλιν ἄρα ἡ ΛΜΝ σφαῖρα πρὸς τὴν ΑΒΓ σφαῖραν τριπλασίονα λόγον ἔχει ἤπερ ἡ ΕΖ διάμετρος πρὸς τὴν ΒΓ διάμετρον.",
        "en": "I say next that neither has the sphere ABC to any greater sphere than the sphere DEF the ratio triplicate of that which BC has to EF. For, if possible, let it have that ratio to a greater, LMN; therefore, inversely, the sphere LMN has to the sphere ABC the ratio triplicate of that which the diameter EF has to the diameter BC.",
        "cs": "Pravím již, že koule ABC nemá se ani ke kouli větší, než jest DEF, jako BC³ k EF³. Nuže, možno-li, měj se k větší LMN; obráceně tedy LMN : ABC = EF³ : BC³.",
        "cs_mod": "Dále tvrdím, že koule ABC nemá trojnásobný poměr BC k EF ani k žádné kouli větší než DEF. Kdyby jej totiž měla k větší kouli LMN, měla by obráceně koule LMN ke kouli ABC trojnásobný poměr průměru EF k průměru BC."
      },
      {
        "part": "proof",
        "tools": ["ratioTrans", "exhaustion"],
        "grc": "ὡς δὲ ἡ ΛΜΝ σφαῖρα πρὸς τὴν ΑΒΓ σφαῖραν, οὕτως ἡ ΔΕΖ σφαῖρα πρὸς ἐλάσσονά τινα τῆς ΑΒΓ σφαίρας, ἐπειδήπερ μείζων ἐστὶν ἡ ΛΜΝ τῆς ΔΕΖ, ὡς ἔμπροσθεν ἐδείχθη. καὶ ἡ ΔΕΖ ἄρα σφαῖρα πρὸς ἐλάσσονά τινα τῆς ΑΒΓ σφαίρας τριπλασίονα λόγον ἔχει ἤπερ ἡ ΕΖ πρὸς τὴν ΒΓ· ὅπερ ἀδύνατον ἐδείχθη.",
        "en": "But, inasmuch as LMN is greater than DEF, therefore, as the sphere LMN is to the sphere ABC, so is the sphere DEF to some less sphere than the sphere ABC, as was before proved. [XII. 2, Lemma] Therefore the sphere DEF also has to some less sphere than the sphere ABC the ratio triplicate of that which EF has to BC: which was proved impossible.",
        "cs": "Jako však LMN k ABC, tak se má koule DEF k nějaké menší kouli, než jest ABC, ježto právě LMN > DEF, jakož bylo svrchu dokázáno. Pročež také se má koule DEF k nějaké menší kouli, než jest ABC, jako EF³ k BC³; což právě dokázáno bylo nemožným.",
        "cs_mod": "Protože však koule LMN je větší než koule DEF, má se koule LMN ke kouli ABC jako koule DEF k jisté kouli menší než ABC (XII.2 Lemma). Koule DEF by tedy měla k jisté kouli menší než ABC trojnásobný poměr EF k BC — což se již ukázalo jako nemožné."
      },
      {
        "part": "conclusion",
        "tools": ["sphereVol"],
        "grc": "οὐκ ἄρα ἡ ΑΒΓ σφαῖρα πρὸς μείζονά τινα τῆς ΔΕΖ σφαίρας τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΓ πρὸς τὴν ΕΖ. ἐδείχθη δέ, ὅτι οὐδὲ πρὸς ἐλάσσονα. ἡ ἄρα ΑΒΓ σφαῖρα πρὸς τὴν ΔΕΖ σφαῖραν τριπλασίονα λόγον ἔχει ἤπερ ἡ ΒΓ πρὸς τὴν ΕΖ· ὅπερ ἔδει δεῖξαι.",
        "en": "Therefore the sphere ABC has not to any sphere greater than the sphere DEF the ratio triplicate of that which BC has to EF. But it was proved that neither has it that ratio to a less sphere. Therefore the sphere ABC has to the sphere DEF the ratio triplicate of that which BC has to EF. Q. E. D.",
        "cs": "Proto koule ABC nemá se k žádné kouli větší, než jest DEF, jako BC³ k EF³. Dokázáno však, že ani k menší. Tedy ABC : DEF = BC³ : EF³; což právě bylo dokázati.",
        "cs_mod": "Koule ABC tedy nemá trojnásobný poměr BC k EF k žádné kouli větší než DEF; bylo však dokázáno, že jej nemá ani k menší kouli. Koule ABC má tudíž ke kouli DEF trojnásobný poměr průměru BC k průměru EF; což bylo třeba dokázat."
      }
    ]
  }
]

Path("ocr_work/b12_gold_batch_6.json").write_text(json.dumps(b6, ensure_ascii=False, indent=2), encoding="utf-8")
Path("ocr_work/b12_gold_batch_8.json").write_text(json.dumps(b8, ensure_ascii=False, indent=2), encoding="utf-8")
print("Wrote b12_gold_batch_6.json and b12_gold_batch_8.json")
