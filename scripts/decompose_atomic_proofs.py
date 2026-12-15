"""
Decomposes flagship complex proofs into atomic operation-by-operation steps (with
`op_label`, `claim`, and `focus` spotlight arrays) across all 5 language layers
(GRC, GRC-LAT, EN, CS-1907, Gold CS-MOD):
  - Book I:  I.47 (Pythagoras' theorem) -> 11 atomic operations (steps 0..10)
  - Book II: II.4 ((a+b)^2), II.5 ((a+b)(a-b)+b^2=a^2), II.11 (Golden ratio), II.14 (Quadrature)
"""
import json
import os
import sys

sys.path.insert(0, os.path.abspath("scripts"))
from greek_translit import transliterate_greek


def make_seg(step, part, op_label, claim, focus, grc, en, cs, cs_mod):
    return {
        "step": step,
        "part": part,
        "op_label": op_label,
        "claim": claim,
        "focus": focus,
        "grc": grc,
        "grc_lat": transliterate_greek(grc),
        "en": en,
        "cs": cs,
        "cs_mod": cs_mod,
    }


I47_ATOMIC = [
    make_seg(
        0, "enunciation", "Znění věty (Protasis)",
        "V pravoúhlém trojúhelníku se obsah čtverce nad přeponou rovná součtu obsahů čtverců nad odvěsnami.",
        ["tri:ABC"],
        "ἐν τοῖς ὀρθογωνίοις τριγώνοις τὸ ἀπὸ τῆς τὴν ὀρθὴν γωνίαν ὑποτεινούσης πλευρᾶς τετράγωνον ἴσον ἐστὶ τοῖς ἀπὸ τῶν τὴν ὀρθὴν γωνίαν περιεχουσῶν πλευρῶν τετραγώνοις.",
        "In right-angled triangles the square on the side subtending the right angle is equal to the squares on the sides containing the right angle.",
        "V pravoúhlých trojúhelnících čtverec na straně proti úhlu pravému ležící rovná se čtvercům na stranách pravý úhel svírajících (»věta Pythagorova«).",
        "V každém pravoúhlém trojúhelníku se obsah čtverce sestrojeného nad stranou ležící proti pravému úhlu (nad přeponou) rovná součtu obsahů čtverců sestrojených nad stranami pravý úhel svírajícími (nad odvěsnami) — Pythagorova věta.",
    ),
    make_seg(
        1, "setting_out", "Zadání (Ekthesis)",
        "Dán je pravoúhlý trojúhelník △ABC s pravým úhlem ∠BAC = 90°; dokážeme BC² = BA² + AC².",
        ["tri:ABC", "angle:BAC"],
        "ἔστω τρίγωνον ὀρθογώνιον τὸ ΑΒΓ ὀρθὴν ἔχον τὴν ὑπὸ ΒΑΓ γωνίαν· λέγω, ὅτι τὸ ἀπὸ τῆς ΒΓ τετράγωνον ἴσον ἐστὶ τοῖς ἀπὸ τῶν ΒΑ, ΑΓ τετραγώνοις.",
        "Let ABC be a right-angled triangle having the angle BAC right; I say that the square on BC is equal to the squares on BA, AC.",
        "Trojúhelníkem pravoúhlým buď ABC, maje pravý úhel BAC; pravím, že čtverec na BC rovná se (součtem) čtvercům na BA a na AC.",
        "Nechť je △ABC pravoúhlý trojúhelník s pravým úhlem ∠BAC. Tvrdím, že obsah čtverce nad přeponou BC se rovná součtu obsahů čtverců nad odvěsnami BA a AC.",
    ),
    make_seg(
        2, "construction", "Konstrukce 1 · Sestrojení tří čtverců (I.46)",
        "Nad všemi třemi stranami △ABC sestrojíme čtverce BDEC, GB a HC (I.46).",
        ["tri:BDEC", "tri:GB", "tri:HC"],
        "Ἀναγεγράφθω γὰρ ἀπὸ μὲν τῆς ΒΓ τετράγωνον τὸ ΒΔΕΓ, ἀπὸ δὲ τῶν ΒΑ, ΑΓ τὰ ΗΒ, ΘΓ,",
        "For let there be described on BC the square BDEC, and on BA, AC the squares GB, HC; [I. 46]",
        "Nuže buď narýsován na BC čtverec BDEC, na BA, AC pak GB, HC,",
        "Podle I.46 sestrojme nad stranou BC čtverec BDEC a nad stranami BA, AC čtverce GB a HC.",
    ),
    make_seg(
        3, "construction", "Konstrukce 2 · Rozdělení spodního čtverce (I.31)",
        "Rovnoběžka AL ∥ BD rozdělí čtverec BDEC na levý obdélník BL a pravý obdélník CL.",
        ["seg:AL", "tri:BL", "tri:CL"],
        "καὶ διὰ τοῦ Α ὁποτέρᾳ τῶν ΒΔ, ΓΕ παράλληλος ἤχθω ἡ ΑΛ·",
        "through A let AL be drawn parallel to either BD or CE,",
        "a z bodu A vedena buď AL ∥ BD nebo CE",
        "Bodem A veďme přímku AL rovnoběžnou s BD (a CE) (podle I.31), čímž čtverec BDEC rozdělíme na obdélníky BL a CL.",
    ),
    make_seg(
        4, "construction", "Konstrukce 3 · Pomocné spojnice AD a FC",
        "Spojnice AD a FC připraví pomocné trojúhelníky pro levou polovinu důkazu.",
        ["seg:AD", "seg:FC"],
        "καὶ ἐπεζεύχθωσαν αἱ ΑΔ, ΖΓ.",
        "and let AD, FC be joined.",
        "a spojnice AD, FC.",
        "Dále spojme body A, D a body F, C úsečkami AD a FC.",
    ),
    make_seg(
        5, "proof", "Důkaz 1 · Kolinearita CA a AG (I.14)",
        "Protože ∠BAC + ∠BAG = 2R, leží body C, A, G v jedné přímce (a stejně B, A, H) podle I.14.",
        ["angle:BAC", "angle:BAG", "seg:GC"],
        "καὶ ἐπεὶ ὀρθή ἐστιν ἑκατέρα τῶν ὑπὸ ΒΑΓ, ΒΑΗ γωνιῶν, πρὸς δή τινι εὐθείᾳ τῇ ΒΑ καὶ τῷ πρὸς αὐτῇ σημείῳ τῷ Α δύο εὐθεῖαι αἱ ΑΓ, ΑΗ μὴ ἐπὶ τὰ αὐτὰ μέρη κείμεναι τὰς ἐφεξῆς γωνίας δυσὶν ὀρθαῖς ἴσας ποιοῦσιν· ἐπʼ εὐθείας ἄρα ἐστὶν ἡ ΓΑ τῇ ΑΗ. διὰ τὰ αὐτὰ δὴ καὶ ἡ ΒΑ τῇ ΑΘ ἐστιν ἐπʼ εὐθείας.",
        "Then, since each of the angles BAC, BAG is right, it follows that with a straight line BA, and at the point A on it, the two straight lines AC, AG not lying on the same side make the adjacent angles equal to two right angles; therefore CA is in a straight line with AG. [I. 14] For the same reason BA is also in a straight line with AH.",
        "A ježto ∠BAC i ∠BAG jsou pravé, tož na jakési přímce BA a při bodě na ní A dvě přímky AC, AG na rozličných stranách tvoří styčné úhly rovné dvěma pravým, tedy CA, AG činí přímku; z téže příčiny ovšem též BA, AH činí přímku (I. XIV.).",
        "Protože oba úhly ∠BAC a ∠BAG jsou pravé, tvoří polopřímky AC a AG na opačných stranách BA součet dvou pravých úhlů, takže podle I.14 leží CA a AG v jedné přímce; stejně tak leží v jedné přímce BA a AH.",
    ),
    make_seg(
        6, "proof", "Důkaz 2 · Rovnost úhlů ∠DBA = ∠FBC",
        "K pravým úhlům ∠DBC = ∠FBA přičteme společný ∠ABC ⇒ ∠DBA = ∠FBC.",
        ["angle:DBA", "angle:FBC", "angle:ABC"],
        "καὶ ἐπεὶ ἴση ἐστὶν ἡ ὑπὸ ΔΒΓ γωνία τῇ ὑπὸ ΖΒΑ· ὀρθὴ γὰρ ἑκατέρα· κοινὴ προσκείσθω ἡ ὑπὸ ΑΒΓ· ὅλη ἄρα ἡ ὑπὸ ΔΒΑ ὅλῃ τῇ ὑπὸ ΖΒΓ ἐστιν ἴση.",
        "And, since the angle DBC is equal to the angle FBA: for each is right: let the angle ABC be added to each; therefore the whole angle DBA is equal to the whole angle FBC. [C.N. 2]",
        "A ježto ∠DBC = ∠FBA, oba totiž jsou pravé; společný přičtěmež ∠ABC; tedy celý ∠DBA = ∠FBC.",
        "Dále jsou si rovny pravé úhly ∠DBC = ∠FBA; přičtením společného úhlu ∠ABC k oběma dostaneme rovnost celých úhlů ∠DBA = ∠FBC.",
    ),
    make_seg(
        7, "proof", "Důkaz 3 · Shodnost △ABD ≅ △FBC (I.4)",
        "DB = BC, BA = FB a sevřený ∠ABD = ∠FBC ⇒ △ABD ≅ △FBC (věta sus, I.4).",
        ["tri:ABD", "tri:FBC"],
        "καὶ ἐπεὶ ἴση ἐστὶν ἡ μὲν ΔΒ τῇ ΒΓ, ἡ δὲ ΖΒ τῇ ΒΑ, δύο δὴ αἱ ΔΒ, ΒΑ δύο ταῖς ΖΒ, ΒΓ ἴσαι εἰσὶν ἑκατέρα ἑκατέρᾳ· καὶ γωνία ἡ ὑπὸ ΔΒΑ γωνίᾳ τῇ ὑπὸ ΖΒΓ ἴση· βάσις ἄρα ἡ ΑΔ βάσει τῇ ΖΓ ἐστιν ἴση, καὶ τὸ ΑΒΔ τρίγωνον τῷ ΖΒΓ τριγώνῳ ἐστὶν ἴσον·",
        "And, since DB is equal to BC, and FB to BA, the two sides AB, BD are equal to the two sides FB, BC respectively, and the angle ABD is equal to the angle FBC; therefore the base AD is equal to the base FC, and the triangle ABD is equal to the triangle FBC. [I. 4]",
        "A ježto DB = BC a FB = BA, jsou ovšem strany DB, BA oběma FB, BC jednotlivě rovny, a ∠DBA = ∠FBC; tedy základna AD = FC a △ABD = △FBC;",
        "Protože DB = BC, FB = BA a sevřené úhly ∠ABD = ∠FBC, jsou podle I.4 (věta sus) trojúhelníky △ABD a △FBC shodné, a mají tedy stejný obsah (a AD = FC).",
    ),
    make_seg(
        8, "proof", "Důkaz 4 · Levá rovnost ploch: BL = GB (I.41)",
        "BL = 2·△ABD a GB = 2·△FBC (podle I.41) ⇒ levý obdélník BL má stejný obsah jako levý čtverec GB!",
        ["tri:BL", "tri:GB"],
        "καὶ ἐστὶ τοῦ μὲν ΑΒΔ τριγώνου διπλάσιον τὸ ΒΛ παραλληλόγραμμον· βάσιν τε γὰρ τὴν αὐτὴν ἔχουσι τὴν ΒΔ καὶ ἐν ταῖς αὐταῖς εἰσι παραλλήλοις ταῖς ΒΔ, ΑΛ· τοῦ δὲ ΖΒΓ τριγώνου διπλάσιον τὸ ΗΒ τετράγωνον· βάσιν τε γὰρ πάλιν τὴν αὐτὴν ἔχουσι τὴν ΖΒ καὶ ἐν ταῖς αὐταῖς εἰσι παραλλήλοις ταῖς ΖΒ, ΗΓ. τὰ δὲ τῶν ἴσων διπλάσια ἴσα ἀλλήλοις ἐστίν· ἴσον ἄρα ἐστὶ καὶ τὸ ΒΛ παραλληλόγραμμον τῷ ΗΒ τετραγώνῳ.",
        "Now the parallelogram BL is double of the triangle ABD, for they have the same base BD and are in the same parallels BD, AL. [I. 41] And the square GB is double of the triangle FBC, for they again have the same base FB and are in the same parallels FB, GC. [I. 41] [But the doubles of equals are equal to one another.] Therefore the parallelogram BL is also equal to the square GB.",
        "a dvakrát větší než △ABD jest rovnoběžník BL, neboť mají touž základnu a jsou mezi týmiž rovnoběžkami BD, AL (I. XLI.); a dvakrát větší než △FBC je čtverec GB, neboť mají touž základnu a jsou mezi týmiž rovnoběžkami FB, GC. [Dvojnásobky pak týchž veličin jsou si rovny.] Tedy též rovnoběžník BL rovná se čtverci GB.",
        "Podle I.41 je obsah obdélníku BL dvojnásobkem obsahu △ABD (stejná základna BD, rovnoběžky BD, AL) a obsah čtverce GB je dvojnásobkem obsahu △FBC (stejná základna FB, rovnoběžky FB, GC); tedy obdélník BL má stejný obsah jako čtverec GB.",
    ),
    make_seg(
        9, "proof", "Důkaz 5 · Symetrická pravá rovnost: CL = HC",
        "Spojením AE a BK se stejně dokáže, že pravý obdélník CL má stejný obsah jako pravý čtverec HC.",
        ["seg:AE", "seg:BK", "tri:CL", "tri:HC"],
        "ὁμοίως δὴ ἐπιζευγνυμένων τῶν ΑΕ, ΒΚ δειχθήσεται καὶ τὸ ΓΛ παραλληλόγραμμον ἴσον τῷ ΘΓ τετραγώνῳ·",
        "Similarly, if AE, BK be joined, the parallelogram CL can also be proved equal to the square HC;",
        "Podobně ovšem vedením spojnic AE, BK dokáže se, že též rovnoběžník CL rovná se čtverci HC.",
        "Obdobně (spojením AE a BK) se dokáže, že pravý obdélník CL má stejný obsah jako pravý čtverec HC.",
    ),
    make_seg(
        10, "conclusion", "Závěr (Symperasma) · BDEC = GB + HC",
        "Sečtením BL + CL = GB + HC dostáváme BDEC = GB + HC, tedy BC² = BA² + AC² (Q.E.D.).",
        ["tri:BDEC", "tri:GB", "tri:HC"],
        "ὅλον ἄρα τὸ ΒΔΕΓ τετράγωνον δυσὶ τοῖς ΗΒ, ΘΓ τετραγώνοις ἴσον ἐστίν. καί ἐστι τὸ μὲν ΒΔΕΓ τετράγωνον ἀπὸ τῆς ΒΓ ἀναγραφέν, τὰ δὲ ΗΒ, ΘΓ ἀπὸ τῶν ΒΑ, ΑΓ. τὸ ἄρα ἀπὸ τῆς ΒΓ πλευρᾶς τετράγωνον ἴσον ἐστὶ τοῖς ἀπὸ τῶν ΒΑ, ΑΓ πλευρῶν τετραγώνοις· ὅπερ ἔδει δεῖξαι.",
        "therefore the whole square BDEC is equal to the two squares GB, HC. [C.N. 2] And the square BDEC is described on BC, and the squares GB, HC on BA, AC. Therefore the square on the side BC is equal to the squares on the sides BA, AC. Q. E. D.",
        "Celý tedy čtverec BDEC rovná se součtu obou čtverců GB, HC. I jest čtverec BDEC narýsován na BC, a GB, HC na BA, AC. Tedy BC² = BA² + AC². Tedy v pravoúhlých trojúhelnících — —.",
        "Součtem má tedy celý čtverec BDEC nad přeponou BC stejný obsah jako součet čtverců GB a HC nad odvěsnami BA a AC: BC² = BA² + AC² (Q.E.D.).",
    ),
]


def split_book2_prop(prop, specs):
    """Build atomic steps for a Book II proposition, preserving grc/en/cs/cs_mod."""
    orig = {s["part"]: s for s in prop["segments"]}
    new_segs = []
    for sp in specs:
        step, part, op_label, claim, focus = sp["step"], sp["part"], sp["op_label"], sp["claim"], sp["focus"]
        grc = sp["grc"] if "grc" in sp else orig[part]["grc"]
        en = sp["en"] if "en" in sp else orig[part]["en"]
        cs = sp["cs"] if "cs" in sp else orig[part]["cs"]
        cs_mod = sp["cs_mod"] if "cs_mod" in sp else orig[part]["cs_mod"]
        new_segs.append(make_seg(step, part, op_label, claim, focus, grc, en, cs, cs_mod))
    prop["segments"] = new_segs


BOOK2_ATOMIC = {
    "II.4": [
        {"step": 0, "part": "enunciation", "op_label": "Znění věty (Protasis)", "claim": "(a + b)² = a² + b² + 2ab", "focus": ["seg:AB"]},
        {"step": 1, "part": "setting_out", "op_label": "Zadání (Ekthesis)", "claim": "Úsečka AB je libovolně rozdělena v bodě C.", "focus": ["seg:AC", "seg:CB", "pt:C"]},
        {
            "step": 2, "part": "construction", "op_label": "Konstrukce 1 · Čtverec ADEB a úhlopříčka BD (I.46)",
            "claim": "Nad AB sestrojíme čtverec ADEB (I.46) a jeho úhlopříčku BD.",
            "focus": ["tri:ADEB", "seg:BD"],
            "grc": "Ἀναγεγράφθω γὰρ ἀπὸ τῆς ΑΒ τετράγωνον τὸ ΑΔΕΒ, καὶ ἐπεζεύχθω ἡ ΒΔ,",
            "en": "For let the square ADEB be described on AB, [I. 46] let BD be joined;",
            "cs": "Nuže narýsujme z AB čtverec ADEB a veďme spojnici BD;",
            "cs_mod": "Nad úsečkou AB sestrojme čtverec ADEB (I.46) a sestrojme jeho úhlopříčku BD.",
        },
        {
            "step": 3, "part": "construction", "op_label": "Konstrukce 2 · Mřížka rovnoběžek CF a HK (I.31)",
            "claim": "Rovnoběžky CF ∥ AD a HK ∥ AB (I.31) rozdělí čtverec ADEB na 4 části.",
            "focus": ["seg:CF", "seg:HK", "pt:G"],
            "grc": "καὶ διὰ μὲν τοῦ Γ ὁποτέρᾳ τῶν ΑΔ, ΕΒ παράλληλος ἤχθω ἡ ΓΖ, διὰ δὲ τοῦ Η ὁποτέρᾳ τῶν ΑΒ, ΔΕ παράλληλος ἤχθω ἡ ΘΚ.",
            "en": "through C let CF be drawn parallel to either AD or EB, and through G let HK be drawn parallel to either AB or DE. [I. 31]",
            "cs": "z bodu C veďme přímku CF ∥ AD nebo BE a bodem G veďme přímku HK ∥ AB nebo DE.",
            "cs_mod": "Bodem C veďme přímku CF rovnoběžnou s AD i EB a průsečíkem G veďme přímku HK rovnoběžnou s AB i DE (I.31).",
        },
        {
            "step": 4, "part": "proof", "op_label": "Důkaz 1 · Vnitřní čtverce CGKB (= CB²) a HF (= AC²)",
            "claim": "Pomocí úhlů při úhlopříčce (I.29, I.5, I.6, I.34) dokážeme, že CGKB (CK) a HF jsou čtverce.",
            "focus": ["tri:CGKB", "tri:HF", "angle:CGB", "angle:ADB", "angle:ABD"],
            "grc": "καὶ ἐπεὶ παράλληλός ἐστιν ἡ ΓΖ τῇ ΑΔ, καὶ εἰς αὐτὰς ἐμπέπτωκεν ἡ ΒΔ, ἡ ἐκτὸς γωνία ἡ ὑπὸ ΓΗΒ ἴση ἐστὶ τῇ ἐντὸς καὶ ἀπεναντίον τῇ ὑπὸ ΑΔΒ. ἀλλʼ ἡ ὑπὸ ΑΔΒ τῇ ὑπὸ ΑΒΔ ἐστιν ἴση, ἐπεὶ καὶ πλευρὰ ἡ ΒΑ τῇ ΑΔ ἐστιν ἴση· καὶ ἡ ὑπὸ ΓΗΒ ἄρα τῇ ὑπὸ ΗΒΓ ἐστιν ἴση· ὥστε καὶ πλευρὰ ἡ ΒΓ πλευρᾷ τῇ ΓΗ ἐστιν ἴση. ἀλλʼ ἡ μὲν ΓΒ τῇ ΗΚ ἐστιν ἴση, ἡ δὲ ΓΗ τῇ ΚΒ· καὶ ἡ ΗΚ ἄρα τῇ ΚΒ ἐστιν ἴση· ἰσόπλευρον ἄρα ἐστὶ τὸ ΓΗΚΒ. λέγω δή, ὅτι καὶ ὀρθογώνιον... τετράγωνον ἄρα ἐστὶ τὸ ΓΗΚΒ· καί ἐστιν ἀπὸ τῆς ΓΒ. διὰ τὰ αὐτὰ δὴ καὶ τὸ ΘΖ τετράγωνόν ἐστιν· καί ἐστιν ἀπὸ τῆς ΘΗ, τουτέστιν ἀπὸ τῆς ΑΓ. τὰ ἄρα ΘΖ, ΚΓ τετράγωνα ἀπὸ τῶν ΑΓ, ΓΒ εἰσιν.",
            "en": "Then, since CF is parallel to AD, and BD has fallen on them, the exterior angle CGB is equal to the interior and opposite angle ADB. [I. 29] But angle ADB equals ABD [I. 5], so BC = CG [I. 6], and CGKB is equilateral and right-angled [I. 29, I. 34]; therefore CGKB is a square on CB. For the same reason HF is a square on HG = AC. Therefore HF, KC are the squares on AC, CB.",
            "cs": "A ježto CF ∥ AD a protíná je BD, ∠CGB = ∠ADB = ∠ABD, tedy BC = CG; i protější strany jsou si rovny a všechny úhly pravé, tedy CGKB jest čtverec z CB. Z téže příčiny i HF jest čtverec z HG, t. j. AC. Tedy HF, KC jsou čtverce z AC, CB.",
            "cs_mod": "Z rovnoběžnosti CF ∥ AD a úhlopříčky BD plyne ∠CGB = ∠ADB = ∠ABD (I.29, I.5), odkud BC = CG (I.6) a všechny úhly CGKB jsou pravé (I.29, I.34); čtyřúhelník CGKB je tedy čtverec nad CB. Ze stejného důvodu je HF čtverec nad HG = AC.",
        },
        {
            "step": 5, "part": "proof", "op_label": "Důkaz 2 · Rovné doplňky AG = GE = AC · CB (I.43)",
            "claim": "Doplňky kolem úhlopříčky mají stejný obsah (I.43): AG = GE = AC · CB ⇒ AG + GE = 2 · AC · CB.",
            "focus": ["tri:AG", "tri:GE"],
            "grc": "καὶ ἐπεὶ ἴσον ἐστὶ τὸ ΑΗ τῷ ΗΕ, καί ἐστι τὸ ΑΗ τὸ ὑπὸ τῶν ΑΓ, ΓΒ· ἴση γὰρ ἡ ΗΓ τῇ ΓΒ· καὶ τὸ ΗΕ ἄρα ἴσον ἐστὶ τῷ ὑπὸ τῶν ΑΓ, ΓΒ. τὰ ἄρα ΑΗ, ΗΕ ἴσα ἐστὶ τῷ δὶς ὑπὸ τῶν ΑΓ, ΓΒ.",
            "en": "Now, since AG is equal to GE [I. 43], and AG is the rectangle AC, CB, for GC is equal to CB, therefore GE is also equal to the rectangle AC, CB. Therefore AG, GE are equal to twice the rectangle AC, CB.",
            "cs": "A ježto AG = GE (I. XLIII.) a jest AG z AC, CB, neboť GC = CB, tedy též GE = AC × CB; tedy AG + GE = 2 AC × CB.",
            "cs_mod": "Doplňky AG a GE kolem úhlopříčky mají stejný obsah (I.43) a každý z nich je obdélníkem o stranách AC a CB (neboť GC = CB), takže dohromady dávají AG + GE = 2 · (AC · CB).",
        },
        {
            "step": 6, "part": "conclusion", "op_label": "Závěr (Symperasma) · ADEB = HF + CK + AG + GE",
            "claim": "Všechny 4 části tvoří celý čtverec ADEB: AB² = AC² + CB² + 2 · AC · CB (Q.E.D.).",
            "focus": ["tri:ADEB", "tri:HF", "tri:CK", "tri:AG", "tri:GE"],
        },
    ],
    "II.5": [
        {"step": 0, "part": "enunciation", "op_label": "Znění věty (Protasis)", "claim": "AD · DB + CD² = CB²  [(a + b)(a − b) + b² = a²]", "focus": ["seg:AB"]},
        {"step": 1, "part": "setting_out", "op_label": "Zadání (Ekthesis)", "claim": "AB rozpůlena v C a nerovnoměrně rozdělena v D.", "focus": ["seg:AC", "seg:CB", "seg:CD", "pt:C", "pt:D"]},
        {
            "step": 2, "part": "construction", "op_label": "Konstrukce 1 · Čtverec CEFB nad polovinou CB (I.46)",
            "claim": "Nad polovinou CB sestrojíme čtverec CEFB (I.46) a úhlopříčku BE.",
            "focus": ["tri:CEFB", "seg:BE"],
            "grc": "Ἀναγεγράφθω γὰρ ἀπὸ τῆς ΓΒ τετράγωνον τὸ ΓΕΖΒ, καὶ ἐπεζεύχθω ἡ ΒΕ,",
            "en": "For let the square CEFB be described on CB, [I. 46] and let BE be joined;",
            "cs": "Nuže narýsujme z CB čtverec CEFB a spojnici BE,",
            "cs_mod": "Nad polovinou CB sestrojme čtverec CEFB (I.46) a jeho úhlopříčku BE.",
        },
        {
            "step": 3, "part": "construction", "op_label": "Konstrukce 2 · Rovnoběžky DG, KM, AK (I.31)",
            "claim": "Rovnoběžky DG, KM a AK (I.31) vytvoří obdélníky AL, CH, HF, DM a vnitřní čtverec LG.",
            "focus": ["seg:DG", "seg:KM", "seg:AK"],
            "grc": "καὶ διὰ μὲν τοῦ Δ ὁποτέρᾳ τῶν ΓΕ, ΒΖ παράλληλος ἤχθω ἡ ΔΗ, διὰ δὲ τοῦ Θ πάλιν ὁποτέρᾳ τῶν ΑΒ, ΕΖ παράλληλος ἤχθω ἡ ΚΜ, καὶ πάλιν διὰ τοῦ Α ὁποτέρᾳ τῶν ΓΛ, ΒΜ παράλληλος ἤχθω ἡ ΑΚ.",
            "en": "through D let DG be drawn parallel to either CE or BF, through H let KM be drawn parallel to either AB or EF, and through A let AK be drawn parallel to either CL or BM. [I. 31]",
            "cs": "a z D veďme DG ∥ CE nebo BF, z H pak KM ∥ AB nebo EF a dále z A veďme AK ∥ CL nebo BM.",
            "cs_mod": "Bodem D veďme DG rovnoběžnou s CE i BF, bodem H veďme KM rovnoběžnou s AB i EF a bodem A veďme AK rovnoběžnou s CL i BM (I.31).",
        },
        {
            "step": 4, "part": "proof", "op_label": "Důkaz 1 · Přesun ploch: CH = HF (I.43) a AL = DF (I.36)",
            "claim": "Doplňky CH = HF (I.43) ⇒ CM = DF; a protože AC = CB, platí AL = CM = DF (I.36).",
            "focus": ["tri:CH", "tri:HF", "tri:AL", "tri:DF"],
            "grc": "καὶ ἐπεὶ ἴσον ἐστὶ τὸ ΓΘ παραπλήρωμα τῷ ΘΖ παραπληρώματι, κοινὸν προσκείσθω τὸ ΔΜ· ὅλον ἄρα τὸ ΓΜ ὅλῳ τῷ ΔΖ ἴσον ἐστίν. ἀλλὰ τὸ ΓΜ τῷ ΑΛ ἴσον ἐστίν, ἐπεὶ καὶ ἡ ΑΓ τῇ ΓΒ ἴση ἐστίν· καὶ τὸ ΑΛ ἄρα τῷ ΔΖ ἴσον ἐστίν.",
            "en": "Then, since the complement CH is equal to the complement HF, [I. 43] let DM be added to each; therefore the whole CM is equal to the whole DF. But CM is equal to AL, since AC is also equal to CB; [I. 36] therefore AL is also equal to DF.",
            "cs": "A ježto doplněk CH rovná se doplňku HF (I. XLIII.), společným přičtěme DM; tedy celý CM = DF. Avšak CM = AL, ježto též AC = CB (I. XXXVI.); tedy též AL = DF.",
            "cs_mod": "Doplňky CH a HF kolem úhlopříčky mají stejný obsah (I.43); přičtením DM dostaneme CM = DF. Protože AC = CB, mají obdélníky CM a AL stejný obsah (I.36), tedy AL = DF.",
        },
        {
            "step": 5, "part": "proof", "op_label": "Důkaz 2 · Gnómon NOP = AD · DB + čtverec LG = CD²",
            "claim": "Přičtením CH dostaneme gnómon NOP = AH = AD · DB; přičtením LG = CD² vyplníme celý čtverec CEFB!",
            "focus": ["tri:NOP", "tri:LG"],
            "grc": "κοινὸν προσκείσθω τὸ ΓΘ· ὅλον ἄρα τὸ ΑΘ τῷ ΝΞΟ γνώμονι ἴσον ἐστίν. ἀλλὰ τὸ ΑΘ τὸ ὑπὸ τῶν ΑΔ, ΔΒ ἐστίν· ἴση γὰρ ἡ ΔΘ τῇ ΔΒ· καὶ ὁ ΝΞΟ ἄρα γνώμων ἴσος ἐστὶ τῷ ὑπὸ τῶν ΑΔ, ΔΒ. κοινὸν προσκείσθω τὸ ΛΗ, ὅ ἐστιν ἴσον τῷ ἀπὸ τῆς ΓΔ· ὁ ἄρα ΝΞΟ γνώμων καὶ τὸ ΛΗ ἴσα ἐστὶ τῷ τε ὑπὸ τῶν ΑΔ, ΔΒ περιεχομένῳ ὀρθογωνίῳ καὶ τῷ ἀπὸ τῆς ΓΔ τετραγώνῳ.",
            "en": "Let CH be added to each; therefore the whole AH is equal to the gnomon NOP. But AH is the rectangle AD, DB, for DH is equal to DB, therefore the gnomon NOP is also equal to the rectangle AD, DB. Let LG, which is equal to the square on CD, be added to each; therefore the gnomon NOP and LG are equal to the rectangle AD, DB and the square on CD.",
            "cs": "Společným přičtěme CH; celý tedy AH rovná se soudélníku NOP. Avšak AH je z AD, DB, neboť DH = DB; tedy též soudélník NOP = AD × DB. Společným přičtěme LG, jenž jest čtverec z CD; tedy soudélník NOP + LG = AD × DB + CD².",
            "cs_mod": "Přičtením CH k oběma stranám získáme, že obdélník AH (= AD · DB) má stejný obsah jako gnómon NOP. Přičtením čtverce LG nad CD k oběma stranám dostaneme NOP + LG = AD · DB + CD².",
        },
        {
            "step": 6, "part": "conclusion", "op_label": "Závěr (Symperasma) · NOP + LG = CEFB = CB²",
            "claim": "Gnómon NOP + čtverec LG = čtverec CEFB ⇒ AD · DB + CD² = CB² (Q.E.D.).",
            "focus": ["tri:CEFB", "tri:NOP", "tri:LG"],
        },
    ],
    "II.11": [
        {"step": 0, "part": "enunciation", "op_label": "Znění úlohy (Protasis)", "claim": "Rozdělit úsečku ve zlatém řezu: AB · BH = AH² (φ ≈ 1,6180).", "focus": ["seg:AB"]},
        {"step": 1, "part": "setting_out", "op_label": "Zadání (Ekthesis)", "claim": "Je dána úsečka AB; hledáme dělící bod H na AB.", "focus": ["seg:AB"]},
        {
            "step": 2, "part": "construction", "op_label": "Konstrukce 1 · Čtverec ABDC a střed E strany AC (I.46, I.10)",
            "claim": "Nad AB sestrojíme čtverec ABDC (I.46), rozpolíme AC v E (I.10) a spojíme BE.",
            "focus": ["tri:ABDC", "pt:E", "seg:BE"],
            "grc": "Ἀναγεγράφθω γὰρ ἀπὸ τῆς ΑΒ τετράγωνον τὸ ΑΒΔΓ, καὶ τετμήσθω ἡ ΑΓ δίχα κατὰ τὸ Ε σημεῖον, καὶ ἐπεζεύχθω ἡ ΒΕ,",
            "en": "For let the square ABDC be described on AB; [I. 46] let AC be bisected at the point E, and let BE be joined;",
            "cs": "Nuže narýsujme z AB čtverec ABDC a rozpolme AC v bodě E i spojme BE,",
            "cs_mod": "Nad úsečkou AB sestrojme čtverec ABDC (I.46), rozpolme stranu AC v bodě E (I.10) a spojme BE.",
        },
        {
            "step": 3, "part": "construction", "op_label": "Konstrukce 2 · Oblouk EF = BE a čtverec FH (I.3, I.46)",
            "claim": "Přenosem EF = BE na prodlouženou CA získáme bod F, nad AF čtverec FH a bod H na AB!",
            "focus": ["circle:EBF", "seg:AF", "tri:FH", "pt:H"],
            "grc": "καὶ διήχθω ἡ ΓΑ ἐπὶ τὸ Ζ, καὶ κείσθω τῇ ΒΕ ἴση ἡ ΕΖ, καὶ ἀναγεγράφθω ἀπὸ τῆς ΑΖ τετράγωνον τὸ ΖΘ, καὶ διήχθω ἡ ΗΘ ἐπὶ τὸ Κ· λέγω, ὅτι ἡ ΑΒ τέτμηται κατὰ τὸ Θ, ὥστε τὸ ὑπὸ τῶν ΑΒ, ΒΘ ὀρθογώνιον ἴσον ποιεῖν τῷ ἀπὸ τῆς ΑΘ τετραγώνῳ.",
            "en": "let CA be drawn through to F, and let EF be made equal to BE; let the square FH be described on AF, and let GH be drawn through to K. I say that AB has been cut at H so as to make the rectangle AB, BH equal to the square on AH.",
            "cs": "a prodlužme CA do F, a buď EF = BE, a narýsujme z AF čtverec FH a prodlužme GH do K; pravím, že AB jest rozdělena v H, takže činí pravoúhelník z AB, BH rovným čtverci z AH.",
            "cs_mod": "Prodloužme stranu CA za bod A do bodu F tak, aby EF = BE (I.3), nad AF sestrojme čtverec FH a prodloužme GH do bodu K na CD. Tvrdím, že bod H dělí AB ve zlatém řezu (AB · BH = AH²).",
        },
        {
            "step": 4, "part": "proof", "op_label": "Důkaz 1 · Aplikace II.6 a Pythagorovy věty I.47 na △BAE",
            "claim": "CF · FA + AE² = EF² (II.6) = EB² = BA² + AE² (I.47) ⇒ CF · FA = AB², tj. FK = AD.",
            "focus": ["tri:BAE", "tri:FK", "tri:AD"],
            "grc": "ἐπεὶ γὰρ εὐθεῖα ἡ ΑΓ τέτμηται δίχα κατὰ τὸ Ε, πρόσκειται δὲ αὐτῇ ἡ ΖΑ, τὸ ἄρα ὑπὸ τῶν ΓΖ, ΖΑ ὀρθογώνιον μετὰ τοῦ ἀπὸ τῆς ΑΕ τετραγώνου ἴσον ἐστὶ τῷ ἀπὸ τῆς ΕΖ τετραγώνῳ. ἴση δὲ ἡ ΕΖ τῇ ΕΒ· τὸ ἄρα ὑπὸ τῶν ΓΖ, ΖΑ μετὰ τοῦ ἀπὸ τῆς ΑΕ ἴσον ἐστὶ τῷ ἀπὸ τῆς ΕΒ. ἀλλὰ τῷ ἀπὸ τῆς ΕΒ ἴσα ἐστὶ τὰ ἀπὸ τῶν ΒΑ, ΑΕ τετράγωνα· ὀρθὴ γὰρ ἡ πρὸς τῷ Α γωνία· τὸ ἄρα ὑπὸ τῶν ΓΖ, ΖΑ μετὰ τοῦ ἀπὸ τῆς ΑΕ ἴσον ἐστὶ τοῖς ἀπὸ τῶν ΒΑ, ΑΕ τετραγώνοις. κοινὸν ἀφῃρήσθω τὸ ἀπὸ τῆς ΑΕ τετράγωνον· λοιπὸν ἄρα τὸ ὑπὸ τῶν ΓΖ, ΖΑ περιεχόμενον ὀρθογώνιον ἴσον ἐστὶ τῷ ἀπὸ τῆς ΑΒ τετραγώνῳ. καί ἐστι τὸ μὲν ὑπὸ τῶν ΓΖ, ΖΑ τὸ ΖΚ· ἴση γὰρ ἡ ΑΖ τῇ ΖΗ· τὸ δὲ ἀπὸ τῆς ΑΒ τὸ ΑΔ· τὸ ἄρα ΖΚ ἴσον ἐστὶ τῷ ΑΔ.",
            "en": "Since AC is bisected at E and FA is added, CF·FA + AE² = EF² [II. 6] = EB² = BA² + AE² [I. 47]. Subtracting AE² gives CF·FA = AB², i.e. FK = AD.",
            "cs": "Neboť AC rozpůlena jest v E a připojena k ní FA, tedy CF × FA + AE² = EF² (II. VI.) = EB² = BA² + AE² (I. XLVII.). Odečtěme společný AE², tedy CF × FA = AB², čili FK = AD.",
            "cs_mod": "Protože AC je rozpůlena v E a prodloužena o FA, platí podle II.6 rovnost CF · FA + AE² = EF² = EB² = BA² + AE² (podle I.47 v △BAE). Odečtením AE² dostaneme CF · FA = AB², tedy obdélník FK má stejný obsah jako čtverec AD.",
        },
        {
            "step": 5, "part": "proof", "op_label": "Důkaz 2 · Odečtení společného AK ⇒ FH = HD",
            "claim": "Odečteme-li společný obdélník AK od FK = AD, zbyde rovnost obsahů čtverce FH a obdélníku HD!",
            "focus": ["tri:FH", "tri:HD", "tri:AK"],
            "grc": "κοινὸν ἀφῃρήσθω τὸ ΑΚ· λοιπὸν ἄρα τὸ ΖΘ τῷ ΘΔ ἴσον ἐστίν.",
            "en": "Let AK be subtracted from each; therefore FH which remains is equal to HD.",
            "cs": "Odečten buď společný AK, zbývající tedy FH = HD.",
            "cs_mod": "Odečtením společného obdélníku AK od obou stran získáme rovnost obsahů zbývajících útvarů: čtverec FH = obdélník HD.",
        },
        {
            "step": 6, "part": "conclusion", "op_label": "Závěr (Symperasma) · AB · BH = AH² (zlatý řez)",
            "claim": "HD = AB · BH a FH = AH² ⇒ AB · BH = AH² (Q.E.F.).",
            "focus": ["tri:FH", "tri:HD"],
        },
    ],
    "II.14": [
        {"step": 0, "part": "enunciation", "op_label": "Znění úlohy (Protasis)", "claim": "K danému mnohoúhelníku sestrojit čtverec se stejným obsahem (kvadratura).", "focus": ["tri:BD"]},
        {"step": 1, "part": "setting_out", "op_label": "Zadání & Přeměna na obdélník BD (I.45)", "claim": "Mnohoúhelník A převedeme podle I.45 na obdélník BD o stejném obsahu.", "focus": ["tri:BD"]},
        {
            "step": 2, "part": "construction", "op_label": "Konstrukce 1 · Prodloužení EF = ED a půlkružnice BHF",
            "claim": "Prodloužíme BE o EF = ED (I.3), najdeme střed G úsečky BF (I.10) a narýsujeme půlkružnici BHF.",
            "focus": ["seg:EF", "pt:G", "circle:BHF"],
            "grc": "Εἰ μὲν οὖν ἴση ἐστὶν ἡ ΒΕ τῇ ΕΔ, γεγονὸς ἂν εἴη τὸ ἐπιταχθέν· εἰ δὲ μή, μία τῶν ΒΕ, ΕΔ μείζων ἐστίν. ἔστω μείζων ἡ ΒΕ, καὶ ἐκβεβλήσθω ἐπὶ τὸ Ζ, καὶ κείσθω τῇ ΕΔ ἴση ἡ ΕΖ, καὶ τετμήσθω ἡ ΒΖ δίχα κατὰ τὸ Η, καὶ κέντρῳ τῷ Η διαστήματι δὲ ἑνὶ τῶν ΗΒ, ΗΖ ἡμικύκλιον γεγράφθω τὸ ΒΘΖ,",
            "en": "If BE = ED, the task is done; otherwise let BE be greater, produce it to F with EF = ED, bisect BF at G, and with centre G and distance GB describe the semicircle BHF;",
            "cs": "Jestliže BE = ED, byl by úkol vykonán; pakli ne, buď větší BE a prodloužena buď do F, a buď ED = EF, a rozpolme BF v G a ze středu G narýsujme poloměrem GB nebo GF polokruh BHF,",
            "cs_mod": "Pokud BE = ED, je BD již hledaný čtverec. Jinak prodloužme delší stranu BE o úsečku EF = ED (I.3), rozpolme BF v bodě G (I.10) a se středem G a poloměrem GB (= GF) sestrojme půlkružnici BHF.",
        },
        {
            "step": 3, "part": "construction", "op_label": "Konstrukce 2 · Výška EH a poloměr GH",
            "claim": "Prodloužením DE do průsečíku H s půlkružnicí získáme stranu hledaného čtverce EH a pravoúhlý △HEG.",
            "focus": ["seg:EH", "seg:GH", "tri:HEG", "angle:HEG"],
            "grc": "καὶ ἐκβεβλήσθω ἡ ΔΕ ἐπὶ τὸ Θ, καὶ ἐπεζεύχθω ἡ ΗΘ.",
            "en": "let DE be produced to H, and let GH be joined.",
            "cs": "a prodlužme DE do H. Veďme spojnici GH.",
            "cs_mod": "Prodloužme stranu DE až do průsečíku H s půlkružnicí BHF a spojme body G a H poloměrem GH.",
        },
        {
            "step": 4, "part": "proof", "op_label": "Důkaz · Aplikace II.5 a Pythagorovy věty I.47 ⇒ EH² = BE · ED",
            "claim": "BE · EF + EG² = GF² (II.5) = GH² = HE² + EG² (I.47) ⇒ EH² = BE · EF = BD!",
            "focus": ["tri:BD", "tri:EH"],
            "grc": "ἐπεὶ οὖν εὐθεῖα ἡ ΒΖ τέτμηται εἰς μὲν ἴσα κατὰ τὸ Η, εἰς δὲ ἄνισα κατὰ τὸ Ε, τὸ ἄρα ὑπὸ τῶν ΒΕ, ΕΖ περιεχόμενον ὀρθογώνιον μετὰ τοῦ ἀπὸ τῆς ΕΗ τετραγώνου ἴσον ἐστὶ τῷ ἀπὸ τῆς ΗΖ τετραγώνῳ. ἴση δὲ ἡ ΗΖ τῇ ΗΘ· τὸ ἄρα ὑπὸ τῶν ΒΕ, ΕΖ μετὰ τοῦ ἀπὸ τῆς ΗΕ ἴσον ἐστὶ τῷ ἀπὸ τῆς ΗΘ. τῷ δὲ ἀπὸ τῆς ΗΘ ἴσα ἐστὶ τὰ ἀπὸ τῶν ΘΕ, ΕΗ τετράγωνα· τὸ ἄρα ὑπὸ τῶν ΒΕ, ΕΖ μετὰ τοῦ ἀπὸ τῆς ΗΕ ἴσον ἐστὶ τοῖς ἀπὸ τῶν ΘΕ, ΕΗ τετραγώνοις. κοινὸν ἀφῃρήσθω τὸ ἀπὸ τῆς ΗΕ τετράγωνον· λοιπὸν ἄρα τὸ ὑπὸ τῶν ΒΕ, ΕΖ περιεχόμενον ὀρθογώνιον ἴσον ἐστὶ τῷ ἀπὸ τῆς ΕΘ τετραγώνῳ. ἀλλὰ τὸ ὑπὸ τῶν ΒΕ, ΕΖ τὸ ΒΔ ἐστίν· ἴση γὰρ ἡ ΕΖ τῇ ΕΔ· τὸ ἄρα ΒΔ παραλληλόγραμμον ἴσον ἐστὶ τῷ ἀπὸ τῆς ΘΕ τετραγώνῳ.",
            "en": "Since BF is cut equally at G and unequally at E, BE·EF + EG² = GF² [II. 5] = GH² = HE² + EG² [I. 47]. Subtracting GE² gives BE·EF = EH². Since EF = ED, BD = EH².",
            "cs": "Ježto tedy BF rozdělena v G na díly stejné a v E na nestejné, tedy BE × EF + EG² = GF² (II. V.) = GH² = HE² + EG² (I. XLVII.). Odečtěme společný GE²; tedy BE × EF = EH². Avšak BE × EF = BD, tedy BD = HE².",
            "cs_mod": "Podle II.5 platí BE · EF + EG² = GF² = GH²; a podle I.47 v pravoúhlém △HEG platí GH² = HE² + EG². Odečtením společného EG² získáme BE · EF = EH², a protože EF = ED, má čtverec nad EH stejný obsah jako obdélník BD (= mnohoúhelník A).",
        },
        {
            "step": 5, "part": "conclusion", "op_label": "Závěr (Symperasma) · Čtverec nad EH = mnohoúhelník A",
            "claim": "Sestrojený čtverec nad EH má přesně stejný obsah jako daný mnohoúhelník A (Q.E.F.).",
            "focus": ["tri:BD", "tri:EH"],
        },
    ],
}


def main():
    # 1. Update Book I (I.47 Pythagoras -> 11 atomic steps)
    with open("data/book1_all48_aligned.json", "r", encoding="utf-8") as f:
        b1 = json.load(f)
    for p in b1["propositions"]:
        if p["id"] == "I.47":
            p["segments"] = I47_ATOMIC
            print(f"Updated I.47 -> {len(I47_ATOMIC)} atomic steps (0..{I47_ATOMIC[-1]['step']})")
    with open("data/book1_all48_aligned.json", "w", encoding="utf-8") as f:
        json.dump(b1, f, ensure_ascii=False, indent=2)

    # 2. Update Book II (II.4, II.5, II.11, II.14 -> atomic steps)
    with open("data/book2_aligned.json", "r", encoding="utf-8") as f:
        b2 = json.load(f)
    for p in b2["propositions"]:
        if p["id"] in BOOK2_ATOMIC:
            split_book2_prop(p, BOOK2_ATOMIC[p["id"]])
            print(f"Updated {p['id']} -> {len(p['segments'])} atomic steps (0..{p['segments'][-1]['step']})")
    with open("data/book2_aligned.json", "w", encoding="utf-8") as f:
        json.dump(b2, f, ensure_ascii=False, indent=2)


if __name__ == "__main__":
    main()
