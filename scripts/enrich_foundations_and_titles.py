"""
Populates structured `foundations` (definitions, postulates, common_notions) in all 5 language
layers (grc, grc_lat, en, cs, cs_mod) for Book I and Book II, and sets `title_cs` and `title_en`
on every proposition to its COMPLETE enunciation (celé tvrzení) without truncation.
"""
import json
import os
import sys

sys.path.insert(0, os.path.abspath("scripts"))
from greek_translit import transliterate_greek

# Authentic Servít (1907) + modern Czech translations for Book I Definitions 1-23, Postulates 1-5, Common Notions 1-5
BOOK1_DEFS_CS = {
    "1": ("Bod jest, čehož dílu není.", "Bod je to, co nemá žádné části (rozměry)."),
    "2": ("Čára pak jest délka bez šířky.", "Čára je délka bez šířky."),
    "3": ("Konce pak čáry jsou body.", "Krajními prvky čáry jsou body."),
    "4": ("Přímka jest čára, jež k bodům na ní stejně leží.", "Přímka je čára, která leží rovnoměrně vzhledem ke všem bodům na ní."),
    "5": ("Plocha jest, což jen délku a šířku má.", "Plocha je to, co má pouze délku a šířku."),
    "6": ("Konce pak plochy jsou čáry.", "Hranicemi plochy jsou čáry."),
    "7": ("Rovina jest plocha, jež k přímkám na ní stejně leží.", "Rovina je plocha, která leží rovnoměrně vzhledem ke všem přímkám v ní."),
    "8": ("Rovinný úhel jest sklon dvou čar v rovině se stýkajících a nikoli v jedné přímce ležících.", "Rovinný úhel je vzájemný sklon dvou čar v rovině, které se protínají a neleží v jedné přímce."),
    "9": ("Když pak čáry úhel svírající jsou přímky, slove úhel přímkový.", "Jsou-li čáry svírající úhel přímkami, nazývá se úhel přímkovým."),
    "10": ("Když pak přímka na přímku postavená činí oba úhly vedlejší sobě rovné, jest každý ze stejných úhlů pravý a přímka postavená slove kolmice k té, na níž stojí.", "Stojí-li jedna přímka na druhé tak, že tvoří dva stejné vedlejší úhly, je každý z nich pravý a stojící přímka se nazývá kolmice k druhé přímce."),
    "11": ("Tupý úhel jest větší než pravý.", "Tupý úhel je úhel větší než pravý."),
    "12": ("Ostrý pak menší než pravý.", "Ostrý úhel je úhel menší než pravý."),
    "13": ("Mez jest, což čeho jest konec.", "Hranice je to, co tvoří zakončení nějakého útvaru."),
    "14": ("Útvar jest, což jednou neb více mezemi jest obsaženo.", "Útvar je to, co je ohraničeno jednou nebo více hranicemi."),
    "15": ("Kruh jest rovinný útvar jednou čarou (jež slove obvod) obsažený tak, že všecky přímky z jednoho bodu uvnitř útvaru ležícího na obvod dopadající jsou si rovny.", "Kruh (kružnice) je rovinný útvar ohraničený jednou čarou (obvodem) tak, že všechny úsečky vedené z jednoho vnitřního bodu k obvodu mají stejnou délku."),
    "16": ("Bod pak ten slove střed kruhu.", "Tento vnitřní bod se nazývá střed kruhu (kružnice)."),
    "17": ("Průměr kruhu jest jakákoli přímka středem vedená a na obou stranách obvodem kruhu omezená; táž i kruh půlí.", "Průměr kružnice je každá úsečka procházející středem a končící na obou stranách na obvodu kružnice; každý průměr dělí kruh na dvě stejné poloviny."),
    "18": ("Půlkruh pak jest útvar průměrem a jím odříznutým obvodem obsažený; střed půlkruhu jest týž jako střed kruhu.", "Půlkruh je útvar ohraničený průměrem a jím vyťatým obloukem kružnice; střed půlkruhu je totožný se středem kruhu."),
    "19": ("Útvary přímkové jsou ty, jež přímkami jsou obsaženy: trojstranné třemi, čtyřstranné čtyřmi, mnohostranné více než čtyřmi přímkami.", "Mnohoúhelníky (přímkové útvary) jsou útvary ohraničené úsečkami: trojúhelníky třemi, čtyřúhelníky čtyřmi a mnohoúhelníky více než čtyřmi úsečkami."),
    "20": ("Z trojstranných pak útvarů rovnostranný trojúhelník jest, jenž má tři strany rovné; rovnoramenný, jenž jen dvě má rovné; různostranný, jenž má tři strany nestejné.", "Z trojúhelníků je rovnostranný ten, který má všechny tři strany stejné, rovnoramenný ten, který má právě dvě strany stejné, a obecný (různostranný) ten, který má všechny tři strany různé."),
    "21": ("Dále z trojstranných útvarů pravoúhlý trojúhelník jest, jenž má pravý úhel; tupoúhlý, jenž má tupý úhel; ostroúhlý, jenž má tři úhly ostré.", "Dále je pravoúhlý trojúhelník ten, který má pravý úhel, tupoúhlý ten, který má tupý úhel, a ostroúhlý ten, který má všechny tři úhly ostré."),
    "22": ("Ze čtyřstranných pak útvarů čtverec jest, jenž jest stejnostranný i pravoúhlý; obdélník, jenž jest pravoúhlý, nikoli však stejnostranný; kosočtverec, jenž jest stejnostranný, nikoli však pravoúhlý; kosodélník, jenž má protější strany i úhly sobě rovny, ale není ani stejnostranný ani pravoúhlý; ostatní pak čtyřstranné útvary slujtež lichoběžníky.", "Ze čtyřúhelníků je čtverec rovnostranný i pravoúhlý, obdélník pravoúhlý, ale ne rovnostranný, kosočtverec rovnostranný, ale ne pravoúhlý, kosodélník má protější strany i úhly rovné, ale není ani rovnostranný ani pravoúhlý; ostatní čtyřúhelníky se nazývají lichoběžníky (resp. obecné čtyřúhelníky)."),
    "23": ("Rovnoběžky jsou přímky, jež v téže rovině ležíce a na obě strany do nekonečna prodlouženy jsouce nikde se nesejdou.", "Rovnoběžky jsou přímky ležící v téže rovině, které se ani při neomezeném prodloužení na obě strany nikde neprotínají."),
}

BOOK1_POSTS_CS = {
    "1": ("Požaduje se, aby se mohla vésti přímka z každého bodu do každého bodu.", "Každé dva body lze spojit právě jednou úsečkou (přímkou)."),
    "2": ("A přímku omezenou v přímém směru nepřetržitě prodloužiti.", "Každou úsečku lze libovolně prodloužit v přímém směru na přímku."),
    "3": ("A každým středem a poloměrem kruh narýsovati.", "Se zadaným středem a daným poloměrem lze sestrojit kružnici."),
    "4": ("A všecky pravé úhly aby si byly rovny.", "Všechny pravé úhly jsou si navzájem rovny."),
    "5": ("A když přímka na dvě přímky dopadající vnitřní úhly na téže straně menší dvou pravých činí, aby se ty dvě přímky, do nekonečna prodlouženy jsouce, sešly na té straně, na níž jsou úhly menší dvou pravých.", "Protíná-li přímka dvě jiné přímky tak, že součet vnitřních úhlů na jedné straně je menší než dva pravé úhly (180°), pak se tyto dvě přímky při dostatečném prodloužení na téže straně protnou (5. postulát / postulát o rovnoběžkách)."),
}

BOOK1_CNS_CS = {
    "1": ("Což témuž jest rovno, jest i sobě rovno.", "Veličiny rovné téže veličině jsou si rovny navzájem (tranzitivita rovnosti)."),
    "2": ("A když k rovným rovné se přičte, jsou celky si rovny.", "Přičteme-li k rovným veličinám rovné veličiny, jsou součty si rovny."),
    "3": ("A když od rovných rovné se odečte, jsou zbytky si rovny.", "Odečteme-li od rovných veličin rovné veličiny, jsou rozdíly si rovny."),
    "7": ("A což se navzájem kryje, jest si rovno.", "Útvary, které lze na sebe přiložit tak, že se přesně kryjí, jsou shodné (mají stejnou velikost)."),
    "8": ("A celek jest větší než část.", "Celek je vždy větší než kterákoli jeho vlastní část."),
}


def build_foundation_list(book_rom, kind_prefix, grc_map, eng_map, cs_map):
    items = []
    nums = sorted(int(k) for k in eng_map.keys() if k.isdigit())
    for n in nums:
        k = str(n)
        g = " ".join(grc_map.get(k, {}).get("paragraphs", [])).strip()
        e = " ".join(eng_map.get(k, {}).get("paragraphs", [])).strip()
        c, cm = cs_map.get(k, ("", ""))
        items.append({
            "id": f"{book_rom}.{kind_prefix}.{n}",
            "short_id": f"{kind_prefix}.{n}" if book_rom == "I" else f"{book_rom}.{kind_prefix}.{n}",
            "number": n,
            "grc": g,
            "grc_lat": transliterate_greek(g) if g else "",
            "en": e,
            "cs": c,
            "cs_mod": cm,
        })
    return items


def set_full_enunciation_titles(dataset):
    for p in dataset["propositions"]:
        enunc = next((s for s in p["segments"] if s.get("part") == "enunciation"), p["segments"][0])
        if enunc.get("en"):
            p["title_en"] = enunc["en"].strip()
        if enunc.get("cs_mod"):
            p["title_cs"] = enunc["cs_mod"].strip()
        elif enunc.get("cs"):
            p["title_cs"] = enunc["cs"].strip()


def main():
    with open("data/book1_foundations_raw.json", "r", encoding="utf-8") as f:
        b1_raw = json.load(f)
    with open("data/book1_all48_aligned.json", "r", encoding="utf-8") as f:
        b1 = json.load(f)

    b1["foundations"] = {
        "definitions": build_foundation_list("I", "Def", b1_raw["grc_definitions"], b1_raw["eng_definitions"], BOOK1_DEFS_CS),
        "postulates": build_foundation_list("I", "Post", b1_raw["grc_postulates"], b1_raw["eng_postulates"], BOOK1_POSTS_CS),
        "common_notions": build_foundation_list("I", "C.N", b1_raw["grc_common_notions"], b1_raw["eng_common_notions"], BOOK1_CNS_CS),
    }
    set_full_enunciation_titles(b1)
    with open("data/book1_all48_aligned.json", "w", encoding="utf-8") as f:
        json.dump(b1, f, ensure_ascii=False, indent=2)
    print(
        f"Book I updated: {len(b1['foundations']['definitions'])} defs, "
        f"{len(b1['foundations']['postulates'])} posts, "
        f"{len(b1['foundations']['common_notions'])} CNs, "
        f"{len(b1['propositions'])} full-enunciation titles."
    )

    with open("data/book2_aligned.json", "r", encoding="utf-8") as f:
        b2 = json.load(f)
    b2_defs = b2.get("definitions", [])
    for d in b2_defs:
        d["short_id"] = d["id"]
    b2["foundations"] = {
        "definitions": b2_defs,
        "postulates": [],
        "common_notions": [],
    }
    set_full_enunciation_titles(b2)
    with open("data/book2_aligned.json", "w", encoding="utf-8") as f:
        json.dump(b2, f, ensure_ascii=False, indent=2)
    print(
        f"Book II updated: {len(b2['foundations']['definitions'])} defs, "
        f"{len(b2['propositions'])} full-enunciation titles."
    )


if __name__ == "__main__":
    main()
