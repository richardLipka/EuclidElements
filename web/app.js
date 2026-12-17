/**
 * Euclid's Elements — Unified Multi-Book Interactive Application (CZ / EN)
 * Uses standalone `EuclidGeom` (`packages/euclid-geom/src/geom_engine.js`),
 * `window.EUCLID_BUNDLE` (books, foundations, svgPreviews, dag),
 * and `window.EUCLID_BUILDERS` (interactive SVG builders).
 */
(function () {
  const BUNDLE = window.EUCLID_BUNDLE;
  const BUILDERS = window.EUCLID_BUILDERS || {};
  const GEOM = window.EuclidGeom;

  const I18N = {
    cs: {
      appTitle: 'Eukleidovy Základy',
      book0Label: '0 · Úvod, definice a postuláty',
      bookLabel: (n) => `Kniha ${['', 'I (I–XLVIII)', 'II (I–XIV)', 'III (I–XXXVII)', 'IV (I–XVI)', 'V (I–XXV)', 'VI (I–XXXIII)', 'VII (I–XXXIX)', 'VIII (I–XXVII)', 'IX (I–XXXVI)', 'X (I–CXV)', 'XI (I–XXXIX)', 'XII (I–XVIII)', 'XIII (I–XVIII)'][n] || n}`,
      introChapters: [
        { id: 'intro', label: 'Úvod & Zdroje' },
        { id: 'posts1', label: 'Postuláty (I.1–5)' },
        { id: 'cns1', label: 'Obecné pojmy (I)' },
        { id: 'defs1', label: 'Definice (Kniha I)' },
        { id: 'defs2', label: 'Definice (Kniha II)' },
        { id: 'defs3', label: 'Definice (Kniha III)' },
        { id: 'defs4', label: 'Definice (Kniha IV)' },
        { id: 'defs5', label: 'Definice (Kniha V)' },
        { id: 'defs6', label: 'Definice (Kniha VI)' },
        { id: 'defs7', label: 'Definice (Kniha VII)' },
        { id: 'defs10', label: 'Definice (Kniha X)' },
        { id: 'defs11', label: 'Definice (Kniha XI)' }
      ],
      dagBtn: 'Graf závislostí',
      searchPh: 'Hledat (GRC/EN/CS)…',
      searchTitle: (q, n) => `Výsledky hledání pro „${q}“ (${n})`,
      searchEmpty: 'Nebyly nalezeny žádné shody v žádné jazykové vrstvě.',
      searchBack: '← Zpět na text',
      searchAllLangs: 'Všechny jazyky',
      sections: {
        0: [
          { id: 'all', label: 'Vše (Úvod & Základy)', items: ['intro', 'posts1', 'cns1', 'defs1', 'defs2', 'defs3', 'defs4', 'defs5', 'defs6', 'defs7', 'defs10', 'defs11'] },
          { id: 's0', label: 'Úvod & Zdroje', items: ['intro'] },
          { id: 's1', label: 'Základy Knihy I', items: ['posts1', 'cns1', 'defs1'] },
          { id: 's2', label: 'Základy Knihy II', items: ['defs2'] },
          { id: 's3', label: 'Základy Knihy III', items: ['defs3'] },
          { id: 's4', label: 'Základy Knihy IV', items: ['defs4'] },
          { id: 's5', label: 'Základy Knihy V', items: ['defs5'] },
          { id: 's6', label: 'Základy Knihy VI', items: ['defs6'] },
          { id: 's7', label: 'Základy Knihy VII', items: ['defs7'] },
          { id: 's10', label: 'Základy Knihy X', items: ['defs10'] },
          { id: 's11', label: 'Základy Knihy XI', items: ['defs11'] }
        ],
        1: [
          { id: 'all', label: 'Všechny (I.1–48)', min: 1, max: 48 },
          { id: 's1', label: 'I–X · Trojúhelníky', min: 1, max: 10 },
          { id: 's2', label: 'XI–XXVI · Kolmice & shodnost', min: 11, max: 26 },
          { id: 's3', label: 'XXVII–XXXIV · Rovnoběžky', min: 27, max: 34 },
          { id: 's4', label: 'XXXV–XLVIII · Obsahy & Pythagoras', min: 35, max: 48 }
        ],
        2: [
          { id: 'all', label: 'Všechny (II.1–14)', min: 1, max: 14 },
          { id: 'alg', label: 'II.1–8 · Geometrická algebra', min: 1, max: 8 },
          { id: 'pyth', label: 'II.9–10 · Pythagorovské identity', min: 9, max: 10 },
          { id: 'gold', label: 'II.11–13 · Zlatý řez & Kosinové věty', min: 11, max: 13 },
          { id: 'quad', label: 'II.14 · Kvadratura', min: 14, max: 14 }
        ],
        3: [
          { id: 'all', label: 'Všechny (III.1–37)', min: 1, max: 37 },
          { id: 'chords', label: 'III.1–15 · Středy, tětivy & dotyk', min: 1, max: 15 },
          { id: 'tang', label: 'III.16–19 · Tečny', min: 16, max: 19 },
          { id: 'angles', label: 'III.20–34 · Obvodové úhly & úseče', min: 20, max: 34 },
          { id: 'power', label: 'III.35–37 · Mocnost bodu', min: 35, max: 37 }
        ],
        4: [
          { id: 'all', label: 'Všechny (IV.1–16)', min: 1, max: 16 },
          { id: 'tri', label: 'IV.1–5 · Tětiva & trojúhelníky', min: 1, max: 5 },
          { id: 'sq', label: 'IV.6–9 · Čtverce', min: 6, max: 9 },
          { id: 'pent', label: 'IV.10–14 · Zlatý trojúhelník & pětiúhelník', min: 10, max: 14 },
          { id: 'hex', label: 'IV.15–16 · Šestiúhelník & 15-úhelník', min: 15, max: 16 }
        ],
        5: [
          { id: 'all', label: 'Všechny (V.1–25)', min: 1, max: 25 },
          { id: 'mult', label: 'V.1–6 · Násobky & distributivita', min: 1, max: 6 },
          { id: 'ord', label: 'V.7–15 · Rovnost & uspořádání poměrů', min: 7, max: 15 },
          { id: 'trans', label: 'V.16–19 · Úpravy úměr (alternando–separando)', min: 16, max: 19 },
          { id: 'exaq', label: 'V.20–25 · Ex aequali & součty', min: 20, max: 25 }
        ],
        6: [
          { id: 'all', label: 'Všechny (VI.1–33)', min: 1, max: 33 },
          { id: 'sim', label: 'VI.1–8 · Podobnost trojúhelníků', min: 1, max: 8 },
          { id: 'prop', label: 'VI.9–13 · Dělení & úměrné úsečky', min: 9, max: 13 },
          { id: 'areas', label: 'VI.14–23 · Obsahy & podobné mnohoúhelníky', min: 14, max: 23 },
          { id: 'appl', label: 'VI.24–33 · Přikládání ploch, zlatý řez & Pythagoras', min: 24, max: 33 }
        ],
        7: [
          { id: 'all', label: 'Všechny (VII.1–39)', min: 1, max: 39 },
          { id: 'gcd', label: 'VII.1–3 · Eukleidův algoritmus & NSD', min: 1, max: 3 },
          { id: 'arith', label: 'VII.4–19 · Díly, úměry & násobení', min: 4, max: 19 },
          { id: 'prime', label: 'VII.20–32 · Nesoudělnost & prvočísla', min: 20, max: 32 },
          { id: 'lcm', label: 'VII.33–39 · NSN & díly čísel', min: 33, max: 39 }
        ],
        8: [
          { id: 'all', label: 'Všechny (VIII.1–27)', min: 1, max: 27 },
          { id: 'gp', label: 'VIII.1–5 · Spojitě úměrné řady & rovinná čísla', min: 1, max: 5 },
          { id: 'means', label: 'VIII.6–10 · Dělitelnost & vkládání průměrů', min: 6, max: 10 },
          { id: 'sqcb', label: 'VIII.11–17 · Čtvercová & krychlová čísla', min: 11, max: 17 },
          { id: 'sim', label: 'VIII.18–27 · Podobná rovinná & tělesová čísla', min: 18, max: 27 }
        ],
        9: [
          { id: 'all', label: 'Všechny (IX.1–36)', min: 1, max: 36 },
          { id: 'pow', label: 'IX.1–13 · Součiny, krychle & mocniny v posloupnosti', min: 1, max: 13 },
          { id: 'primes', label: 'IX.14–20 · Jednoznačnost rozkladu & nekonečnost prvočísel', min: 14, max: 20 },
          { id: 'parity', label: 'IX.21–34 · Aritmetika sudých a lichých čísel', min: 21, max: 34 },
          { id: 'perf', label: 'IX.35–36 · Geometrická řada & dokonalá čísla', min: 35, max: 36 }
        ],
        10: [
          { id: 'all', label: 'Všechny (X.1–115)', min: 1, max: 115 },
          { id: 'comm', label: 'X.1–20 · Vyčerpání, souměřitelnost & přikládání', min: 1, max: 20 },
          { id: 'med', label: 'X.21–35 · Střední (mediální) úsečky & plochy', min: 21, max: 35 },
          { id: 'bin', label: 'X.36–47 · Součtové iracionály (6 druhů)', min: 36, max: 47 },
          { id: 'bin2', label: 'X.48–72 · Dvojčlenky (6 řádů) & odmocniny', min: 48, max: 72 },
          { id: 'apo', label: 'X.73–84 · Rozdílové iracionály (úsečnice)', min: 73, max: 84 },
          { id: 'apo2', label: 'X.85–115 · Úsečnice (6 řádů), odmocniny & ∞ iracionál', min: 85, max: 115 }
        ],
        11: [
          { id: 'all', label: 'Všechny (XI.1–39)', min: 1, max: 39 },
          { id: 'planes', label: 'XI.1–19 · Přímky a roviny v prostoru', min: 1, max: 19 },
          { id: 'sangles', label: 'XI.20–23 · Prostorové (mnohostěnné) úhly', min: 20, max: 23 },
          { id: 'parall', label: 'XI.24–34 · Rovnoběžnostěny, objemy & podobnost', min: 24, max: 34 },
          { id: 'prisms', label: 'XI.35–39 · Úhly, poměry & trojboké hranoly', min: 35, max: 39 }
        ],
        12: [
          { id: 'all', label: 'Všechny (XII.1–18)', min: 1, max: 18 },
          { id: 'circles', label: 'XII.1–2 · Kruhy & vepsané mnohoúhelníky (d²)', min: 1, max: 2 },
          { id: 'pyramids', label: 'XII.3–9 · Jehlany (⅓ hranolu & podobnost)', min: 3, max: 9 },
          { id: 'cones', label: 'XII.10–15 · Kužele & válce (⅓ objemu & d³)', min: 10, max: 15 },
          { id: 'spheres', label: 'XII.16–18 · Koule (kubický zákon d³)', min: 16, max: 18 }
        ],
        13: [
          { id: 'all', label: 'Všechny (XIII.1–18)', min: 1, max: 18 },
          { id: 'gold', label: 'XIII.1–6 · Zlatý řez & úsečnice', min: 1, max: 6 },
          { id: 'pent', label: 'XIII.7–12 · 5-, 6- & 10-úhelník (s₅²=s₆²+s₁₀²)', min: 7, max: 12 },
          { id: 'platonic', label: 'XIII.13–17 · Pět Platónských těles v kouli', min: 13, max: 17 },
          { id: 'classif', label: 'XIII.18 · Srovnání 5 hran & úplná klasifikace', min: 18, max: 18 }
        ]
      },
      dragHint: 'Modré body lze táhnout myší',
      dragHint3D: 'Tažením plochy otáčejte 3D těleso · Shift+tah posun · modré body lze táhnout',
      reset3DTitle: 'Resetovat 3D pohled a zoom do výchozí polohy',
      staticHint: 'Vizuální náhled (lze stáhnout SVG/PNG)',
      prevBtn: '◀ Zpět',
      nextBtn: 'Další ▶',
      playBtn: '▶ Přehrát',
      pauseBtn: '⏸ Pauza',
      allBtn: 'Vše',
      areasBtn: 'Barvy ploch',
      resetBtn: 'Reset',
      stepLabel: (c, m) => `${c} / ${m}`,
      stepFull: (c, m) => `Krok ${c} / ${m}`,
      kindConstr: 'Konstrukční úloha',
      kindThm: 'Důkazová věta',
      claimPrefix: 'Tvrzení',
      footnotesHead: 'Poznámky pod čarou',
      negCondHead: (n) => `Negativní podmínky a hraniční případy (${n})`,
      depsHead: 'Vnořené konstrukce, použité věty a skryté axiomy',
      usesLabel: 'Používá:',
      hiddenLabel: 'Skrytý předpoklad:',
      inspectorIdle: 'Najeďte myší na výraz v textu nebo na bod, úsečku, kružnici, plochu či <strong>úhel</strong> v obrázku.',
      foundInspector: 'Klikněte na postulát, obecný pojem či definici vlevo pro zobrazení jeho náhledu.',
      lockedHint: 'Uzamčeno (klikem uvolníte)',
      previewHint: 'Náhled',
      popupJumpHere: 'Kliknutím přejdete na větu →',
      popupJumpBook: (bk) => `Kliknutím přepnete na Knihu ${bk} →`,
      popupJumpFound: 'Kliknutím otevřete v Úvodu & Postulátech →',
      dagTitle: 'Graf závislostí vět a axiomů (DAG)',
      dagFilterLabel: 'Rozsah:',
      dagAll: (maxRom) => `Všechny knihy (I–${maxRom})`,
      dagGrpLabel: 'Tematické celky',
      dagBooksLabel: 'Jednotlivé knihy',
      dagGrp14: 'Rovinná geometrie (I–IV)',
      dagGrp56: 'Poměry a podobnost (V–VI)',
      dagGrp79: 'Teorie čísel (VII–IX)',
      dagGrp1013: 'Iracionální & prostorová geom. (X–XIII)',
      dagAncBtn: (id) => `Zobrazit jen předky ${id}`,
      dagAncReset: '← Zpět na celý výběr',
      dagAncBadge: (id) => `Filtr: předci ${id} ✕`,
      dagLayoutLabel: 'Rozložení:',
      dagReheat: '⟳ Zatřást',
      dagLayouts: [
        { id: 'layered', label: 'Vrstvy (→)', desc: 'Původní deduktivní vrstvy zleva doprava (axiomy → hluboké věty)' },
        { id: 'circular', label: 'Po kruhu', desc: 'Kruhový chord-diagram podle knih — zvýrazní meziknižní svazky' },
        { id: 'force', label: 'Pružiny & tlumení', desc: 'Dynamická fyzikální simulace — uzly lze táhnout myší!' },
        { id: 'radial', label: 'Soustředné prstence', desc: 'Axiomy uprostřed, každá deduktivní vrstva na větším poloměru' },
        { id: 'books', label: 'Pásy po knihách', desc: 'Vodorovné pásy (Základy, Knihy I–IX) pro meziknižní závislosti' },
        { id: 'topdown', label: 'Pyramida (↓)', desc: 'Hierarchický DAG shora dolů s barycentrickým omezením křížení' }
      ],
      dagClose: 'Zavřít ✕',
      dagHint: 'Klikněte na libovolný uzel v grafu — rozsvítí se všechny vstupní (modře) i výstupní (jantarově) vazby a zde zobrazíte detaily s tlačítkem pro přechod na stranu.',
      dagDependsOn: 'Závisí na (vstupní):',
      dagUsedBy: 'Použito v (výstupní):',
      dagNone: 'žádné',
      dagOpenBtn: 'Přejít na tuto stranu →',
      dagLegPost: 'Postulát / Obecný pojem',
      dagLegDef: 'Definice',
      dagLegConstr: 'Konstrukční úloha',
      dagLegThm: 'Důkazová věta',
      dagLegSel: 'Vybraný uzel',
      dagLegIn: 'Závisí na (vstupní)',
      dagLegOut: 'Použito v (výstupní)',
      footerLicense: 'Kód &amp; <code>euclid-geom</code>: <a href="https://opensource.org/licenses/MIT" target="_blank" rel="noopener">MIT</a> · Texty PerseusDL: <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>',
      parts: {
        enunciation: 'Znění věty (Protasis)', setting_out: 'Zadání (Ekthesis)',
        specification: 'Úkol / Tvrzení (Diorismos)', construction: 'Konstrukce (Kataskeue)',
        proof: 'Důkaz (Apodeixis)', conclusion: 'Závěr (Symperasma)'
      },
      geomKind: {
        pt: 'Bod', seg: 'Úsečka / přímka', circle: 'Kružnice',
        angle: 'Úhel (objekt + ramena)', tri: 'Trojúhelník',
        poly: 'Čtverec / obdélník (plocha)', gnomon: 'Gnómon / soudélník (plocha)'
      }
    },
    en: {
      appTitle: "Euclid's Elements",
      book0Label: '0 · Introduction, Definitions & Postulates',
      bookLabel: (n) => `Book ${['', 'I (I–XLVIII)', 'II (I–XIV)', 'III (I–XXXVII)', 'IV (I–XVI)', 'V (I–XXV)', 'VI (I–XXXIII)', 'VII (I–XXXIX)', 'VIII (I–XXVII)', 'IX (I–XXXVI)', 'X (I–CXV)', 'XI (I–XXXIX)', 'XII (I–XVIII)', 'XIII (I–XVIII)'][n] || n}`,
      introChapters: [
        { id: 'intro', label: 'Introduction & Sources' },
        { id: 'posts1', label: 'Postulates (I.1–5)' },
        { id: 'cns1', label: 'Common Notions (I)' },
        { id: 'defs1', label: 'Definitions (Book I)' },
        { id: 'defs2', label: 'Definitions (Book II)' },
        { id: 'defs3', label: 'Definitions (Book III)' },
        { id: 'defs4', label: 'Definitions (Book IV)' },
        { id: 'defs5', label: 'Definitions (Book V)' },
        { id: 'defs6', label: 'Definitions (Book VI)' },
        { id: 'defs7', label: 'Definitions (Book VII)' },
        { id: 'defs10', label: 'Definitions (Book X)' },
        { id: 'defs11', label: 'Definitions (Book XI)' }
      ],
      dagBtn: 'Dependency Graph',
      searchPh: 'Search (GRC/EN/CS)…',
      searchTitle: (q, n) => `Search results for “${q}” (${n})`,
      searchEmpty: 'No matches found across any language layer.',
      searchBack: '← Back to book',
      searchAllLangs: 'All languages',
      sections: {
        0: [
          { id: 'all', label: 'All (Intro & Foundations)', items: ['intro', 'posts1', 'cns1', 'defs1', 'defs2', 'defs3', 'defs4', 'defs5', 'defs6', 'defs7', 'defs10', 'defs11'] },
          { id: 's0', label: 'Intro & Sources', items: ['intro'] },
          { id: 's1', label: 'Book I Foundations', items: ['posts1', 'cns1', 'defs1'] },
          { id: 's2', label: 'Book II Foundations', items: ['defs2'] },
          { id: 's3', label: 'Book III Foundations', items: ['defs3'] },
          { id: 's4', label: 'Book IV Foundations', items: ['defs4'] },
          { id: 's5', label: 'Book V Foundations', items: ['defs5'] },
          { id: 's6', label: 'Book VI Foundations', items: ['defs6'] },
          { id: 's7', label: 'Book VII Foundations', items: ['defs7'] },
          { id: 's10', label: 'Book X Foundations', items: ['defs10'] },
          { id: 's11', label: 'Book XI Foundations', items: ['defs11'] }
        ],
        1: [
          { id: 'all', label: 'All (I.1–48)', min: 1, max: 48 },
          { id: 's1', label: 'I–X · Triangles', min: 1, max: 10 },
          { id: 's2', label: 'XI–XXVI · Perpendiculars & Congruence', min: 11, max: 26 },
          { id: 's3', label: 'XXVII–XXXIV · Parallels', min: 27, max: 34 },
          { id: 's4', label: 'XXXV–XLVIII · Areas & Pythagoras', min: 35, max: 48 }
        ],
        2: [
          { id: 'all', label: 'All (II.1–14)', min: 1, max: 14 },
          { id: 'alg', label: 'II.1–8 · Geometric Algebra', min: 1, max: 8 },
          { id: 'pyth', label: 'II.9–10 · Pythagorean Identities', min: 9, max: 10 },
          { id: 'gold', label: 'II.11–13 · Golden Ratio & Law of Cosines', min: 11, max: 13 },
          { id: 'quad', label: 'II.14 · Quadrature', min: 14, max: 14 }
        ],
        3: [
          { id: 'all', label: 'All (III.1–37)', min: 1, max: 37 },
          { id: 'chords', label: 'III.1–15 · Centres, Chords & Tangency', min: 1, max: 15 },
          { id: 'tang', label: 'III.16–19 · Tangents', min: 16, max: 19 },
          { id: 'angles', label: 'III.20–34 · Inscribed Angles & Segments', min: 20, max: 34 },
          { id: 'power', label: 'III.35–37 · Power of a Point', min: 35, max: 37 }
        ],
        4: [
          { id: 'all', label: 'All (IV.1–16)', min: 1, max: 16 },
          { id: 'tri', label: 'IV.1–5 · Chords & Triangles', min: 1, max: 5 },
          { id: 'sq', label: 'IV.6–9 · Squares', min: 6, max: 9 },
          { id: 'pent', label: 'IV.10–14 · Golden Triangle & Pentagon', min: 10, max: 14 },
          { id: 'hex', label: 'IV.15–16 · Hexagon & 15-gon', min: 15, max: 16 }
        ],
        5: [
          { id: 'all', label: 'All (V.1–25)', min: 1, max: 25 },
          { id: 'mult', label: 'V.1–6 · Equimultiples & Distributivity', min: 1, max: 6 },
          { id: 'ord', label: 'V.7–15 · Equal & Greater Ratios', min: 7, max: 15 },
          { id: 'trans', label: 'V.16–19 · Alternando, Separando & Componendo', min: 16, max: 19 },
          { id: 'exaq', label: 'V.20–25 · Ex aequali & Sums', min: 20, max: 25 }
        ],
        6: [
          { id: 'all', label: 'All (VI.1–33)', min: 1, max: 33 },
          { id: 'sim', label: 'VI.1–8 · Similar Triangles', min: 1, max: 8 },
          { id: 'prop', label: 'VI.9–13 · Division & Proportionals', min: 9, max: 13 },
          { id: 'areas', label: 'VI.14–23 · Areas & Similar Polygons', min: 14, max: 23 },
          { id: 'appl', label: 'VI.24–33 · Application of Areas, Golden Ratio & Pythagoras', min: 24, max: 33 }
        ],
        7: [
          { id: 'all', label: 'All (VII.1–39)', min: 1, max: 39 },
          { id: 'gcd', label: 'VII.1–3 · Euclidean Algorithm & GCD', min: 1, max: 3 },
          { id: 'arith', label: 'VII.4–19 · Parts, Proportions & Products', min: 4, max: 19 },
          { id: 'prime', label: 'VII.20–32 · Coprimality & Primes', min: 20, max: 32 },
          { id: 'lcm', label: 'VII.33–39 · LCM & Parts of Numbers', min: 33, max: 39 }
        ],
        8: [
          { id: 'all', label: 'All (VIII.1–27)', min: 1, max: 27 },
          { id: 'gp', label: 'VIII.1–5 · Continued Proportions & Plane Numbers', min: 1, max: 5 },
          { id: 'means', label: 'VIII.6–10 · Divisibility & Mean Insertion', min: 6, max: 10 },
          { id: 'sqcb', label: 'VIII.11–17 · Square & Cube Numbers', min: 11, max: 17 },
          { id: 'sim', label: 'VIII.18–27 · Similar Plane & Solid Numbers', min: 18, max: 27 }
        ],
        9: [
          { id: 'all', label: 'All (IX.1–36)', min: 1, max: 36 },
          { id: 'pow', label: 'IX.1–13 · Products, Cubes & Powers in Progression', min: 1, max: 13 },
          { id: 'primes', label: 'IX.14–20 · Unique Factorization & Infinitude of Primes', min: 14, max: 20 },
          { id: 'parity', label: 'IX.21–34 · Even & Odd Parity Arithmetic', min: 21, max: 34 },
          { id: 'perf', label: 'IX.35–36 · Geometric Series & Perfect Numbers', min: 35, max: 36 }
        ],
        10: [
          { id: 'all', label: 'All (X.1–115)', min: 1, max: 115 },
          { id: 'comm', label: 'X.1–20 · Exhaustion, Commensurability & Application', min: 1, max: 20 },
          { id: 'med', label: 'X.21–35 · Medial Straight Lines & Areas', min: 21, max: 35 },
          { id: 'bin', label: 'X.36–47 · Additive Irrationals (6 Species)', min: 36, max: 47 },
          { id: 'bin2', label: 'X.48–72 · Binomials (6 Orders) & Square Roots', min: 48, max: 72 },
          { id: 'apo', label: 'X.73–84 · Subtractive Irrationals (Apotomes)', min: 73, max: 84 },
          { id: 'apo2', label: 'X.85–115 · Apotomes (6 Orders), Roots & ∞ Irrationals', min: 85, max: 115 }
        ],
        11: [
          { id: 'all', label: 'All (XI.1–39)', min: 1, max: 39 },
          { id: 'planes', label: 'XI.1–19 · Lines & Planes in Space', min: 1, max: 19 },
          { id: 'sangles', label: 'XI.20–23 · Solid (Polyhedral) Angles', min: 20, max: 23 },
          { id: 'parall', label: 'XI.24–34 · Parallelepipeds, Volumes & Similarity', min: 24, max: 34 },
          { id: 'prisms', label: 'XI.35–39 · Angles, Proportions & Triangular Prisms', min: 35, max: 39 }
        ],
        12: [
          { id: 'all', label: 'All (XII.1–18)', min: 1, max: 18 },
          { id: 'circles', label: 'XII.1–2 · Circles & Inscribed Polygons (d²)', min: 1, max: 2 },
          { id: 'pyramids', label: 'XII.3–9 · Pyramids (⅓ Prism & Similarity)', min: 3, max: 9 },
          { id: 'cones', label: 'XII.10–15 · Cones & Cylinders (⅓ Volume & d³)', min: 10, max: 15 },
          { id: 'spheres', label: 'XII.16–18 · Spheres (Cubic Law d³)', min: 16, max: 18 }
        ],
        13: [
          { id: 'all', label: 'All (XIII.1–18)', min: 1, max: 18 },
          { id: 'gold', label: 'XIII.1–6 · Golden Ratio & Apotomes', min: 1, max: 6 },
          { id: 'pent', label: 'XIII.7–12 · 5-, 6- & 10-gon (s₅²=s₆²+s₁₀²)', min: 7, max: 12 },
          { id: 'platonic', label: 'XIII.13–17 · Five Platonic Solids in a Sphere', min: 13, max: 17 },
          { id: 'classif', label: 'XIII.18 · Comparison of 5 Edges & Classification', min: 18, max: 18 }
        ]
      },
      dragHint: 'Blue points are draggable',
      dragHint3D: 'Drag canvas to rotate 3D solid · Shift+drag to pan · drag blue points',
      reset3DTitle: 'Reset 3D rotation & zoom to default view',
      staticHint: 'Visual diagram (downloadable SVG/PNG)',
      prevBtn: '◀ Prev',
      nextBtn: 'Next ▶',
      playBtn: '▶ Play',
      pauseBtn: '⏸ Pause',
      allBtn: 'All',
      areasBtn: 'Area colors',
      resetBtn: 'Reset',
      stepLabel: (c, m) => `${c} / ${m}`,
      stepFull: (c, m) => `Step ${c} / ${m}`,
      kindConstr: 'Construction (Q.E.F.)',
      kindThm: 'Theorem (Q.E.D.)',
      claimPrefix: 'Claim',
      footnotesHead: 'Footnotes',
      negCondHead: (n) => `Boundary & negative conditions (${n})`,
      depsHead: 'Dependencies, cited propositions & hidden axioms',
      usesLabel: 'Uses:',
      hiddenLabel: 'Hidden assumption:',
      inspectorIdle: 'Hover any geometric symbol in the text or any point, segment, circle, polygon, or <strong>angle</strong> in the figure.',
      foundInspector: 'Click any postulate, common notion, or definition on the left to preview its diagram.',
      lockedHint: 'Locked (click to release)',
      previewHint: 'Preview',
      popupJumpHere: 'Click to jump to proposition →',
      popupJumpBook: (bk) => `Click to open Book ${bk} →`,
      popupJumpFound: 'Click to open in Introduction & Postulates →',
      dagTitle: 'Theorem & Axiom Dependency Graph (DAG)',
      dagFilterLabel: 'Scope:',
      dagAll: (maxRom) => `All Books (I–${maxRom})`,
      dagGrpLabel: 'Thematic groups',
      dagBooksLabel: 'Individual books',
      dagGrp14: 'Plane Geometry (I–IV)',
      dagGrp56: 'Ratios & Similarity (V–VI)',
      dagGrp79: 'Number Theory (VII–IX)',
      dagGrp1013: 'Irrationals & Solid Geometry (X–XIII)',
      dagAncBtn: (id) => `Show ancestors of ${id}`,
      dagAncReset: '← Back to full selection',
      dagAncBadge: (id) => `Filter: ancestors of ${id} ✕`,
      dagLayoutLabel: 'Layout:',
      dagReheat: '⟳ Reheat',
      dagLayouts: [
        { id: 'layered', label: 'Layered (→)', desc: 'Classic left-to-right deductive layers (axioms → deep theorems)' },
        { id: 'circular', label: 'Circular', desc: 'Chord layout grouped by book — highlights cross-book bundles' },
        { id: 'force', label: 'Springs & Damping', desc: 'Live force-directed physics — drag any node with the mouse!' },
        { id: 'radial', label: 'Concentric Rings', desc: 'Axioms at center, deeper deductive layers on outer rings' },
        { id: 'books', label: 'Book Swimlanes', desc: 'Horizontal lanes (Foundations, Books I–IX) for book structure' },
        { id: 'topdown', label: 'Top-Down Pyramid (↓)', desc: 'Vertical DAG with barycentric ordering to reduce edge crossings' }
      ],
      dagClose: 'Close ✕',
      dagHint: 'Click any node in the graph to highlight all incoming (blue) and outgoing (amber) connections and inspect details, then use the button below to jump to that page.',
      dagDependsOn: 'Depends on (incoming):',
      dagUsedBy: 'Used by (outgoing):',
      dagNone: 'none',
      dagOpenBtn: 'Open this page →',
      dagLegPost: 'Postulate / Common Notion',
      dagLegDef: 'Definition',
      dagLegConstr: 'Construction',
      dagLegThm: 'Theorem',
      dagLegSel: 'Selected node',
      dagLegIn: 'Depends on (in)',
      dagLegOut: 'Used by (out)',
      footerLicense: 'Code &amp; <code>euclid-geom</code>: <a href="https://opensource.org/licenses/MIT" target="_blank" rel="noopener">MIT</a> · PerseusDL texts: <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>',
      parts: {
        enunciation: 'Enunciation (Protasis)', setting_out: 'Setting-out (Ekthesis)',
        specification: 'Specification (Diorismos)', construction: 'Construction (Kataskeue)',
        proof: 'Proof (Apodeixis)', conclusion: 'Conclusion (Symperasma)'
      },
      geomKind: {
        pt: 'Point', seg: 'Line / segment', circle: 'Circle',
        angle: 'Angle (object + arms)', tri: 'Triangle',
        poly: 'Square / rectangle (area)', gnomon: 'Gnomon (area)'
      }
    }
  };

  const GRC_TO_LAT_DEFAULT = {
    'Α': 'A', 'Β': 'B', 'Γ': 'C', 'Δ': 'D', 'Ε': 'E',
    'Ζ': 'F', 'Η': 'G', 'Θ': 'H', 'Κ': 'K', 'Λ': 'L', 'Μ': 'M',
    'Ν': 'N', 'Ξ': 'O', 'Ο': 'P', 'Π': 'Q', 'Ρ': 'R', 'Σ': 'S', 'Τ': 'T', 'Υ': 'U'
  };

  const FOUNDATION_MAP = {};
  const FOUNDATION_ALIAS = {};
  const BOOK_INT_TO_ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII'];
  for (const bk of Object.values(BUNDLE.books)) {
    const f = bk.foundations || {};
    const bkRom = BOOK_INT_TO_ROM[bk.book] || String(bk.book);
    for (const [grp, prefix] of [['definitions', 'Def'], ['postulates', 'Post'], ['common_notions', 'C.N']]) {
      for (const item of (f[grp] || [])) {
        FOUNDATION_MAP[item.id] = { ...item, group: grp, book: bk.book };
        FOUNDATION_ALIAS[item.id] = item.id;
        FOUNDATION_ALIAS[`${bkRom}.${prefix}.${item.number}`] = item.id;
        FOUNDATION_ALIAS[`${prefix}.${bkRom}.${item.number}`] = item.id;
        if (bkRom === 'I') FOUNDATION_ALIAS[`${prefix}.${item.number}`] = item.id;
      }
    }
  }
  const canonFoundId = (fid) => FOUNDATION_ALIAS[fid] || (FOUNDATION_MAP[fid] ? fid : null);

  const state = {
    uiLang: 'cs',
    bookNum: 1,            // 0 = Intro & Postulates book; 1 = Book I; 2 = Book II
    activeSection: 'all',
    introChapter: 'intro', // 'intro' | 'posts1' | 'cns1' | 'defs1' | 'defs2'
    selectedFoundId: 'I.Post.1',
    propIdx: 0,
    step: 0,
    searchMode: false,
    searchQuery: '',
    searchLangFilter: 'all',
    searchPreviewId: null,
    langs: { grc: true, grc_lat: false, en: true, cs: true, cs_mod: true },
    labelScript: 'lat',
    hoveredGeom: null,
    lockedGeom: null,
    hoveredAreaGroup: null,
    hoveredParallelGroup: null,
    showAreaColors: true,
    freePoints: {},
    circleTfs: {},
    dragging: null,
    currentScene: null,
    canvasZoom: { x: 0, y: 0, w: 560, h: 440 },
    cam3D: { yaw: -0.48, pitch: 0.34 },
    dagFilter: 'all',
    dagAncestorsOf: null,
    dagLayout: 'layered',
    dagSelectedId: null,
    dagZoom: 1,
    dagBaseSize: { w: 700, h: 400 },
    playTimer: null
  };

  const T = () => I18N[state.uiLang];
  const getBook = () => BUNDLE.books[String(state.bookNum)];
  const getProp = () => state.bookNum === 0 ? null : getBook().propositions[state.propIdx];
  const maxStep = (prop) => prop ? Math.max(...prop.segments.map(s => s.step || 0), 0) : 0;

  function getFreePoints(propId) {
    if (!state.freePoints[propId]) {
      const b = BUILDERS[propId];
      state.freePoints[propId] = b && b.defaults ? JSON.parse(JSON.stringify(b.defaults)) : {};
    }
    return state.freePoints[propId];
  }

  /**
   * For every proposition with a given circle (step <= 1, non-construction),
   * ensures the circle has both a draggable center and a draggable radius handle
   * (changing center translates the construction; changing radius scales it cleanly).
   */
  function applyGivenCircleTransform(propId, scene) {
    if (!scene || scene.customCircleHandles) return;
    const givenCircles = (scene.circles || []).filter(c => (c.step || 1) <= 1 && c.cls !== 'construction' && c.r > 5);
    if (!givenCircles.length) return;
    const c0 = givenCircles[0];
    const cx0 = c0.cx, cy0 = c0.cy, r0 = c0.r;
    const tf = state.circleTfs[propId] || { dx: 0, dy: 0, scale: 1, handleAngle: -Math.PI / 6 };
    const tr = (p) => p ? { ...p, x: cx0 + tf.dx + (p.x - cx0) * tf.scale, y: cy0 + tf.dy + (p.y - cy0) * tf.scale } : p;

    if (tf.dx !== 0 || tf.dy !== 0 || tf.scale !== 1) {
      scene.points = (scene.points || []).map(tr);
      scene.circles = (scene.circles || []).map(c => ({
        ...c,
        cx: cx0 + tf.dx + (c.cx - cx0) * tf.scale,
        cy: cy0 + tf.dy + (c.cy - cy0) * tf.scale,
        r: c.r * tf.scale
      }));
      scene.segments = (scene.segments || []).map(s => ({ ...s, a: tr(s.a), b: tr(s.b) }));
      scene.angles = (scene.angles || []).map(a => ({ ...a, vertex: tr(a.vertex), p1: tr(a.p1), p2: tr(a.p2) }));
      scene.polygons = (scene.polygons || []).map(pl => ({ ...pl, pts: (pl.pts || []).map(tr) }));
    }

    const curC = scene.circles.find(c => c.id === c0.id) || { cx: cx0 + tf.dx, cy: cy0 + tf.dy, r: r0 * tf.scale };
    scene._circleTf = { cx0, cy0, r0, tf };

    // 1. Ensure a draggable center point is visible from step 1
    const existingCenter = (scene.points || []).find(p => Math.hypot(p.x - curC.cx, p.y - curC.cy) < 6);
    if (existingCenter) {
      existingCenter.draggable = true;
      existingCenter.dragMode = 'circle-center';
      existingCenter.step = Math.min(existingCenter.step || 1, 1);
    } else {
      scene.points = scene.points || [];
      scene.points.push({
        id: 'pt:_O', key: '_O', label: 'O',
        x: curC.cx, y: curC.cy, step: 1,
        draggable: true, dragMode: 'circle-center', dx: -12, dy: 14
      });
    }

    // 2. Ensure a draggable radius handle on the circumference + subtle dashed radius segment
    const rx = curC.cx + curC.r * Math.cos(tf.handleAngle);
    const ry = curC.cy + curC.r * Math.sin(tf.handleAngle);
    scene.segments = scene.segments || [];
    scene.segments.push({
      id: 'seg:_radius', a: { x: curC.cx, y: curC.cy }, b: { x: rx, y: ry },
      step: 1, cls: 'construction'
    });
    scene.points = scene.points || [];
    scene.points.push({
      id: 'pt:_R', key: '_R', label: 'r',
      x: rx, y: ry, step: 1,
      draggable: true, dragMode: 'circle-radius', dx: 12, dy: -8
    });
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  }

  function latToGrc(lat, prop) {
    const inv = {};
    const lmap = (prop && prop.letter_map) || GRC_TO_LAT_DEFAULT;
    Object.entries(lmap).forEach(([g, l]) => inv[l] = g);
    Object.entries(GRC_TO_LAT_DEFAULT).forEach(([g, l]) => { if (!inv[l]) inv[l] = g; });
    return lat.split('').map(ch => inv[ch] || ch).join('');
  }

  function circlePerms(abc) {
    const [a, b, c] = abc.split('');
    return [a+b+c, a+c+b, b+a+c, b+c+a, c+a+b, c+b+a];
  }

  function romanToInt(rom) {
    const vals = { I: 1, V: 5, X: 10, L: 50, C: 100 };
    let total = 0, prev = 0;
    for (let i = rom.length - 1; i >= 0; i--) {
      const v = vals[rom[i]] || 0;
      total += v < prev ? -v : v;
      prev = v;
    }
    return total;
  }

  const BOOK_ROM_RE = '(?:XIII|XII|XI|IX|VIII|VII|VI|IV|III|II|X|V|I)';

  function linkifyRefs(htmlStr) {
    if (!htmlStr) return '';
    const savedLinks = [];
    const save = (aHtml) => { const i = savedLinks.length; savedLinks.push(aHtml); return `@@LNK${i}@@`; };

    // 1. Foundations: I.Post.1, Post. 5, C.N. 2, I.Def.15, Def.VII.11, VII.Def.20, VII. vým. 8
    const foundRe = new RegExp(`\\b(?:(${BOOK_ROM_RE})\\.\\s*)?(Post|C\\.\\s*N|Def|vým)\\.?\\s*(?:(${BOOK_ROM_RE})\\.\\s*)?(\\d{1,2})\\b`, 'gi');
    let out = htmlStr.replace(foundRe, (match, bk1, kindRaw, bk2, numStr) => {
      const kLow = kindRaw.replace(/\s+/g, '').toLowerCase();
      const prefix = kLow.startsWith('post') ? 'Post' : (kLow.startsWith('c.') ? 'C.N' : 'Def');
      const num = parseInt(numStr, 10);
      const explicitBk = (bk1 || bk2 || '').toUpperCase();
      let fid = null;
      if (explicitBk) {
        fid = canonFoundId(`${explicitBk}.${prefix}.${num}`) || canonFoundId(`${prefix}.${explicitBk}.${num}`);
      } else {
        if (prefix === 'Def' && state.bookNum >= 2) {
          const curRom = BOOK_INT_TO_ROM[state.bookNum];
          fid = canonFoundId(`${curRom}.Def.${num}`) || canonFoundId(`Def.${curRom}.${num}`);
        }
        if (!fid) fid = canonFoundId(`I.${prefix}.${num}`) || canonFoundId(`${prefix}.I.${num}`);
      }
      if (!fid) return match;
      return save(`<a class="prop-ref-link foundation-ref" href="#${fid}" data-found-jump="${fid}">${match}</a>`);
    });

    // 2. Proposition ranges (e.g. VII.20–21, IX.21–34, X.100–115)
    const propRangeRe = new RegExp(`\\b(${BOOK_ROM_RE})\\.\\s*(\\d{1,3})\\s*([–-])\\s*(\\d{1,3})\\b(?!\\s*(?:Post|Def|C\\.\\s*N|vým))`, 'g');
    out = out.replace(propRangeRe, (match, bk, n1Str, dash, n2Str) => {
      const bkNum = romanToInt(bk);
      const bkObj = BUNDLE.books[String(bkNum)];
      if (!bkObj) return match;
      const id1 = `${bk}.${parseInt(n1Str, 10)}`;
      const id2 = `${bk}.${parseInt(n2Str, 10)}`;
      const has1 = bkObj.propositions.some(p => p.id === id1);
      const has2 = bkObj.propositions.some(p => p.id === id2);
      if (!has1 && !has2) return match;
      const cls = bkNum === state.bookNum ? 'prop-ref-link' : 'prop-ref-link external-book';
      const p1 = has1 ? `<a class="${cls}" href="#${id1}" data-prop-jump="${id1}">${bk}.${n1Str}</a>` : `${bk}.${n1Str}`;
      const p2 = has2 ? `<a class="${cls}" href="#${id2}" data-prop-jump="${id2}">${n2Str}</a>` : n2Str;
      return save(`${p1}${dash}${p2}`);
    });

    // 3. Single propositions: I.46, VII. 14, IX. xii., X.115
    const propRe = new RegExp(`\\b(${BOOK_ROM_RE})\\.\\s*(\\d{1,3}|[IVXLC]{1,7}|[ivxlc]{2,7})\\.?(?!\\s*(?:Post|Def|C\\.\\s*N|vým))`, 'g');
    out = out.replace(propRe, (match, bk, numRaw) => {
      const num = /^\d+$/.test(numRaw) ? parseInt(numRaw, 10) : romanToInt(numRaw.toUpperCase());
      if (!num || num < 1) return match;
      const bkNum = romanToInt(bk);
      const targetId = `${bk}.${num}`;
      const bkObj = BUNDLE.books[String(bkNum)];
      if (!bkObj || !bkObj.propositions.some(p => p.id === targetId)) return match;
      const cls = bkNum === state.bookNum ? 'prop-ref-link' : 'prop-ref-link external-book';
      return save(`<a class="${cls}" href="#${targetId}" data-prop-jump="${targetId}">${match}</a>`);
    });

    if (savedLinks.length) out = out.replace(/@@LNK(\d+)@@/g, (_, i) => savedLinks[Number(i)]);
    return out;
  }

  function annotateText(text, lang, prop) {
    if (!text) return '';
    const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const lmap = prop.letter_map || GRC_TO_LAT_DEFAULT;
    const toLatFromGrc = (s) => s.split('').map(ch => lmap[ch] || GRC_TO_LAT_DEFAULT[ch] || ch).join('');
    const toLatFromTranslit = (s) => {
      const res = [];
      for (let i = 0; i < s.length; i++) {
        if (s.slice(i, i + 2) === 'TH') { res.push('H'); i++; }
        else if (s[i] === 'Ē') res.push('G');
        else if (s[i] === 'Z') res.push('F');
        else if (s[i] === 'G') res.push('C');
        else res.push(s[i]);
      }
      return res.join('');
    };

    const scene = state.currentScene;
    const ptSet = new Set(), segList = [], polyList = [], angMap = {}, circList = [];
    const canonKey = (s) => [...new Set(s.split(''))].sort().join('');
    if (scene) {
      (scene.points || []).forEach(p => {
        const k = p.label || p.key; if (k && k.length === 1) ptSet.add(k);
        const idK = (p.id || '').replace('pt:', ''); if (idK && idK.length === 1) ptSet.add(idK);
      });
      (scene.segments || []).forEach(s => { const nm = s.id.replace('seg:', ''); if (!segList.includes(nm)) segList.push(nm); });
      (scene.polygons || []).forEach(p => { const nm = p.id.replace('tri:', ''); if (!polyList.includes(nm)) polyList.push(nm); });
      (scene.angles || []).forEach(a => {
        const canon = a.id, raw = canon.replace('angle:', '');
        angMap[raw] = canon; angMap[raw.split('').reverse().join('')] = canon;
        (a.aliases || []).forEach(al => { const ar = al.replace(/^angle:/, ''); angMap[ar] = canon; angMap[ar.split('').reverse().join('')] = canon; });
      });
      (scene.circles || []).forEach(c => {
        const name = (c.label || c.id.split('|')[1] || c.id.replace('circle:', '')).replace(/[^A-Z]/g, '');
        if (name && name.length >= 3) {
          circList.push({ id: c.id, name, key: canonKey(name), set: new Set(name.split('')) });
        }
      });
    }
    const segSet = new Set(segList.flatMap(s => [s, s.split('').reverse().join('')]));
    const findPoly = (lat) => {
      if (lat.length < 2) return null;
      const ck = canonKey(lat);
      const exact = polyList.find(t => t.length === lat.length && canonKey(t) === ck);
      if (exact) return 'tri:' + exact;
      // Fallback: same unique vertex set (handles e.g. 5/6-gons listed in cyclic order)
      const bySet = polyList.find(t => t.length >= 3 && canonKey(t) === ck);
      return bySet ? 'tri:' + bySet : null;
    };
    const findCircle = (lat, allowSubset = false) => {
      if (!circList.length || lat.length < 3) return null;
      const ck = canonKey(lat);
      // 1. Exact canonical letter-set match (works for 3, 4, 5, 6+ letter circle names in any permutation)
      const exact = circList.find(c => c.key === ck);
      if (exact) return exact.id;
      if (allowSubset && lat.length >= 3) {
        // 2. All letters of token are subset of a circle's label (only for >=3 letters, never 2-letter chords/arcs!)
        const subMatches = circList.filter(c => lat.split('').every(ch => c.set.has(ch)));
        if (subMatches.length === 1) return subMatches[0].id;
        // 3. Or circle's label is subset of token (e.g. 'circle ABCD' when builder named it ABC)
        const supMatches = circList.filter(c => [...c.set].every(ch => lat.includes(ch)));
        if (supMatches.length === 1) return supMatches[0].id;
        // 4. Single circle in scene with explicit circle keyword
        if (circList.length === 1 && lat.length >= 3) return circList[0].id;
      }
      return null;
    };
    const findSeg = (lat) => {
      const rev = lat.split('').reverse().join('');
      if (segSet.has(lat)) { const c = segList.find(s => s === lat || s === rev); return c ? 'seg:' + c : null; }
      return (lat.length === 1 && segList.includes(lat)) ? 'seg:' + lat : null;
    };
    const findDynSeg = (lat) => (lat.length === 2 && lat[0] !== lat[1] && ptSet.has(lat[0]) && ptSet.has(lat[1])) ? 'seg:' + lat : null;
    const allInPts = (lat) => lat.length >= 3 && new Set(lat.split('')).size === lat.length && lat.split('').every(ch => ptSet.has(ch));
    const findDynAngle = (lat) => (lat.length === 3 && allInPts(lat)) ? 'angle:' + lat : null;
    const findDynPoly = (lat) => (lat.length >= 3 && lat.length <= 6 && allInPts(lat)) ? 'tri:' + lat : null;
    const findDynArc = (lat) => {
      if (!circList.length || lat.length < 2 || lat.length > 3) return null;
      if (new Set(lat.split('')).size !== lat.length) return null;
      if (!lat.split('').every(ch => ptSet.has(ch))) return null;
      return 'arc:' + lat;
    };

    // Phase 2: Distance-weighted multilingual shape-context detector (uses open EuclidGeom.SHAPE_REGISTRY)
    const SHAPE_RULES = GEOM.getShapeRules ? GEOM.getShapeRules() : [];

    function detectContext(beforeStr, afterStr) {
      // Stop at sentence/clause boundaries (. ; · :) so we only inspect the local phrase
      const bTail = beforeStr.slice(-68);
      const bClause = bTail.split(/[.;·:?!]/).pop() || '';
      const aHead = (afterStr.slice(0, 36).split(/[.;·:?!]/)[0]) || '';

      let bestKind = null, bestDist = Infinity;
      for (const rule of SHAPE_RULES) {
        rule.re.lastIndex = 0;
        let m;
        while ((m = rule.re.exec(bClause)) !== null) {
          const dist = bClause.length - (m.index + m[0].length);
          if (dist < bestDist) { bestDist = dist; bestKind = rule.kind; }
        }
        // Check immediate post-position (very common in Ancient Greek: "ὁ ΑΒΓΔ κύκλος", "τὸ ΑΒΓΔΕ πεντάγωνον")
        rule.re.lastIndex = 0;
        const ma = rule.re.exec(aHead);
        if (ma && ma.index <= 14) {
          // Slight preference for immediate post-keyword if closer than preceding keyword
          const dist = ma.index + 2;
          if (dist < bestDist) { bestDist = dist; bestKind = rule.kind; }
        }
      }
      return bestKind;
    }

    function resolveRef(rawLetters, ctxHint) {
      const lat = lang === 'grc' ? toLatFromGrc(rawLetters) : (lang === 'grc_lat' ? toLatFromTranslit(rawLetters) : rawLetters);
      if (ctxHint === 'angle') { const am = angMap[lat] || findDynAngle(lat); if (am) return am; }
      if (ctxHint === 'arc') {
        const arc = findDynArc(lat); if (arc) return arc;
        const sm = findSeg(lat) || findDynSeg(lat); if (sm) return sm;
      }
      if (ctxHint === 'circle') {
        const cm = findCircle(lat, true); if (cm) return cm;
        if (lat.length === 2) { const sm = findSeg(lat) || findDynSeg(lat); if (sm) return sm; }
      }
      if (ctxHint === 'poly') { const pm = findPoly(lat) || findDynPoly(lat); if (pm) return pm; }
      if (ctxHint === 'pt' && lat.length === 1 && ptSet.has(lat)) return 'pt:' + lat;
      if (ctxHint === 'seg' || ctxHint === 'magnitude' || ctxHint === 'ratio') {
        const sm = findSeg(lat) || findDynSeg(lat); if (sm) return sm;
        if (lat.length === 3 && allInPts(lat)) return findSeg(lat[0] + lat[2]) || findDynSeg(lat[0] + lat[2]);
      }
      // Context-free fallbacks (1..8 letters including dynamic polygons & angles when all vertices exist!)
      if (lat.length >= 5) return findPoly(lat) || findCircle(lat, false) || findDynPoly(lat);
      if (lat.length === 4) return findPoly(lat) || findCircle(lat, false) || findDynPoly(lat);
      if (lat.length === 3) return findCircle(lat, false) || angMap[lat] || findPoly(lat) || findDynPoly(lat);
      if (lat.length === 2) return findSeg(lat) || findPoly(lat) || findDynSeg(lat);
      if (lat.length === 1) return segList.includes(lat) ? 'seg:' + lat : (ptSet.has(lat) ? 'pt:' + lat : null);
      return null;
    }

    const refPlaceholders = [];
    const litPlaceholders = [];
    let work = escaped;
    if (lang !== 'grc' && lang !== 'grc_lat') {
      // Protect Latin conclusion abbreviations (Q. E. D. / Q. E. F.) so E, D, F are never linked as points
      work = work.replace(/\bQ\.\s*E\.\s*[DF]\.?/g, (m) => {
        const idx = litPlaceholders.length; litPlaceholders.push(m); return `@@LIT${idx}@@`;
      });
      work = work.replace(new RegExp(`\\b(?:(?:${BOOK_ROM_RE})\\.\\s*)?(?:Post|C\\.\\s*N|Def|vým)\\.?\\s*(?:(?:${BOOK_ROM_RE})\\.\\s*)?\\d{1,2}\\b|\\b(?:${BOOK_ROM_RE})\\.\\s*(?:\\d{1,3}(?:\\s*[–-]\\s*\\d{1,3})?|[IVXLC]{1,7}|[ivxlc]{2,7})\\.?`, 'gi'), (m) => {
        const idx = refPlaceholders.length; refPlaceholders.push(m); return `@@REF${idx}@@`;
      });
    }
    const ROMAN_SKIP = /^(?:I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX|XXXI|XXXII|XXXIII|XXXIV|XXXV|XXXVI|XXXVII)$/;
    if (lang === 'grc') {
      work = work.replace(/[ΑΒΓΔΕΖΗΘΚΛΜΝΞΟΠΡΣΤΥ]{1,8}/g, (m, off, full) => {
        const ref = resolveRef(m, detectContext(full.slice(0, off), full.slice(off + m.length)));
        return ref ? `<span class="geom-token" data-geom="${ref}">${m}</span>` : m;
      });
    } else if (lang === 'grc_lat') {
      work = work.replace(/\b(?:TH|[ABGDEZĒKLMNXOPRSTU]){1,8}\b/g, (m, off, full) => {
        const ref = resolveRef(m, detectContext(full.slice(0, off), full.slice(off + m.length)));
        return ref ? `<span class="geom-token" data-geom="${ref}">${m}</span>` : m;
      });
    } else {
      work = work.replace(/([∠△]?)(\b[A-U]{1,8}\b)/g, (m, sym, letters, off, full) => {
        if (ROMAN_SKIP.test(letters) && !ptSet.has(letters)) return m;
        const ctx = sym === '∠' ? 'angle' : (sym === '△' ? 'poly' : detectContext(full.slice(0, off), full.slice(off + m.length)));
        const inMathExpr = /^\s*[:=><·+−-]/.test(full.slice(off + m.length)) || /[:=><·+−-]\s*$/.test(full.slice(0, off));
        if (letters === 'A' && !sym && ctx !== 'pt' && ctx !== 'seg' && ctx !== 'magnitude' && ctx !== 'ratio' && !inMathExpr) return m;
        const ref = resolveRef(letters, ctx);
        return ref ? `<span class="geom-token" data-geom="${ref}">${sym}${letters}</span>` : m;
      });
    }
    if (refPlaceholders.length) work = work.replace(/@@REF(\d+)@@/g, (_, i) => linkifyRefs(refPlaceholders[Number(i)]));
    if (litPlaceholders.length) work = work.replace(/@@LIT(\d+)@@/g, (_, i) => litPlaceholders[Number(i)]);
    return work;
  }

  function describeGeomId(id, prop) {
    if (!id) return '';
    const [kind, rest] = id.split(':');
    const raw = rest.split('|')[1] || rest;
    const grc = latToGrc(raw, prop);
    const label = GEOM.describeShape ? GEOM.describeShape(kind, raw, state.uiLang) : (T().geomKind[kind] || kind);
    return `<strong>${label} ${raw}</strong> &nbsp;·&nbsp; GRC: <span style="font-family:var(--font-grc)">${grc}</span>`;
  }

  function stopPlayback() {
    if (state.playTimer) { clearInterval(state.playTimer); state.playTimer = null; }
    const bp = document.getElementById('btn-play');
    if (bp) { bp.textContent = T().playBtn; bp.classList.remove('active'); }
  }

  function scrollToActiveSegment() {
    const card = document.querySelector(`.segment-card[data-step="${state.step}"]`);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function jumpToPropById(targetId, targetStep = null) {
    stopPlayback();
    state.searchMode = false;
    const parts = targetId.split('.');
    const bkNum = romanToInt(parts[0]);
    const bkObj = BUNDLE.books[String(bkNum)];
    if (!bkObj) return false;
    const idx = bkObj.propositions.findIndex(p => p.id === targetId);
    if (idx < 0) return false;
    state.bookNum = bkNum;
    state.activeSection = 'all';
    state.propIdx = idx;
    state.step = targetStep !== null ? targetStep : maxStep(bkObj.propositions[idx]);
    state.hoveredGeom = null; state.lockedGeom = null; state.hoveredAreaGroup = null;
    resetCanvasZoom();
    resetCam3D();
    if (window.location.hash !== '#' + targetId) history.replaceState(null, '', '#' + targetId);
    renderAll();
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (targetStep !== null) scrollToActiveSegment();
    return true;
  }

  function jumpToFoundation(fid) {
    const resolved = canonFoundId(fid);
    const item = resolved ? FOUNDATION_MAP[resolved] : null;
    if (!item) return;
    fid = resolved;
    stopPlayback();
    state.searchMode = false;
    state.bookNum = 0;
    state.activeSection = 'all';
    state.selectedFoundId = fid;
    resetCanvasZoom();
    resetCam3D();
    if (item.book === 2) state.introChapter = 'defs2';
    else if (item.book === 3) state.introChapter = 'defs3';
    else if (item.book === 4) state.introChapter = 'defs4';
    else if (item.book === 5) state.introChapter = 'defs5';
    else if (item.book === 6) state.introChapter = 'defs6';
    else if (item.book === 7) state.introChapter = 'defs7';
    else if (item.book === 10) state.introChapter = 'defs10';
    else if (item.book === 11) state.introChapter = 'defs11';
    else if (item.group === 'postulates') state.introChapter = 'posts1';
    else if (item.group === 'common_notions') state.introChapter = 'cns1';
    else state.introChapter = 'defs1';
    if (window.location.hash !== '#' + fid) history.replaceState(null, '', '#' + fid);
    renderAll();
    const el = document.getElementById('found-card-' + fid);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function renderHeader() {
    document.getElementById('app-title').textContent = T().appTitle;
    document.getElementById('btn-dag').textContent = T().dagBtn;
    document.getElementById('search-input').placeholder = T().searchPh;
    document.getElementById('btn-prev').textContent = T().prevBtn;
    document.getElementById('btn-next').textContent = T().nextBtn;
    document.getElementById('btn-play').textContent = state.playTimer ? T().pauseBtn : T().playBtn;
    document.getElementById('btn-all').textContent = T().allBtn;
    document.getElementById('btn-areas').textContent = T().areasBtn;
    document.getElementById('btn-reset').textContent = T().resetBtn;
    document.getElementById('footer-license').innerHTML = T().footerLicense;

    const sel = document.getElementById('book-select');
    sel.innerHTML = '';
    const opt0 = document.createElement('option');
    opt0.value = '0';
    opt0.textContent = T().book0Label;
    if (state.bookNum === 0) opt0.selected = true;
    sel.appendChild(opt0);

    Object.keys(BUNDLE.books).sort((a, b) => Number(a) - Number(b)).forEach(bkKey => {
      const n = Number(bkKey);
      const opt = document.createElement('option');
      opt.value = String(n);
      opt.textContent = T().bookLabel(n);
      if (n === state.bookNum) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function renderCarousel() {
    // Row 1: Book Sections
    const secs = T().sections[state.bookNum] || [{ id: 'all', label: 'All', min: 1, max: 99 }];
    const activeSec = secs.find(s => s.id === state.activeSection) || secs[0];
    const secRow = document.getElementById('section-row');
    secRow.innerHTML = '';
    secs.forEach(sec => {
      const sb = document.createElement('button');
      sb.textContent = sec.label;
      if (sec.id === activeSec.id) sb.classList.add('active');
      sb.onclick = () => {
        stopPlayback();
        state.searchMode = false;
        state.activeSection = sec.id;
        if (state.bookNum === 0 && sec.items && sec.items.length) {
          state.introChapter = sec.items[0];
        } else if (state.bookNum > 0) {
          const firstIdx = getBook().propositions.findIndex(p => p.number >= sec.min && p.number <= sec.max);
          if (firstIdx >= 0) {
            state.propIdx = firstIdx;
            state.step = maxStep(getBook().propositions[firstIdx]);
            state.hoveredGeom = null; state.lockedGeom = null; state.hoveredAreaGroup = null;
          }
        }
        renderAll();
        window.scrollTo({ top: 0, behavior: 'instant' });
      };
      secRow.appendChild(sb);
    });

    // Row 2: Scrollbar-free DnD Chapter Carousel
    const car = document.getElementById('chapter-carousel');
    car.innerHTML = '';
    if (state.bookNum === 0) {
      const allowed = activeSec.items ? new Set(activeSec.items) : null;
      T().introChapters.forEach(ch => {
        if (allowed && !allowed.has(ch.id)) return;
        const b = document.createElement('button');
        b.textContent = ch.label;
        if (state.introChapter === ch.id) b.classList.add('active');
        b.onclick = () => {
          state.searchMode = false;
          state.introChapter = ch.id;
          if (ch.id === 'posts1') state.selectedFoundId = 'I.Post.1';
          else if (ch.id === 'cns1') state.selectedFoundId = 'I.C.N.1';
          else if (ch.id === 'defs1') state.selectedFoundId = 'I.Def.15';
          else if (ch.id === 'defs2') state.selectedFoundId = 'II.Def.2';
          else if (ch.id === 'defs3') state.selectedFoundId = 'Def.III.1';
          else if (ch.id === 'defs4') state.selectedFoundId = 'Def.IV.1';
          else if (ch.id === 'defs5') state.selectedFoundId = 'Def.V.5';
          else if (ch.id === 'defs6') state.selectedFoundId = 'Def.VI.1';
          else if (ch.id === 'defs7') state.selectedFoundId = 'Def.VII.1';
          else if (ch.id === 'defs10') state.selectedFoundId = 'Def.X.1';
          else if (ch.id === 'defs11') state.selectedFoundId = 'Def.XI.1';
          renderAll();
          window.scrollTo({ top: 0, behavior: 'instant' });
        };
        car.appendChild(b);
      });
    } else {
      getBook().propositions.forEach((p, idx) => {
        if (activeSec.min !== undefined && (p.number < activeSec.min || p.number > activeSec.max)) return;
        const b = document.createElement('button');
        b.textContent = p.id;
        b.title = state.uiLang === 'en' ? p.title_en : p.title_cs;
        if (idx === state.propIdx && !state.searchMode) b.classList.add('active');
        b.onclick = () => {
          stopPlayback();
          state.searchMode = false;
          state.propIdx = idx;
          state.step = maxStep(p);
          state.hoveredGeom = null; state.lockedGeom = null; state.hoveredAreaGroup = null;
          resetCanvasZoom();
    resetCam3D();
          history.replaceState(null, '', '#' + p.id);
          renderAll();
          window.scrollTo({ top: 0, behavior: 'instant' });
        };
        car.appendChild(b);
      });
    }
    const activeBtn = car.querySelector('button.active');
    if (activeBtn) activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  function clearSvgLayers() {
    ['layer-polys', 'layer-circles', 'layer-angles', 'layer-segments', 'layer-angle-arms', 'layer-marks', 'layer-angle-hits', 'layer-points', 'layer-static-svg']
      .forEach(id => { const el = document.getElementById(id); if (el) el.innerHTML = ''; });
  }

  function renderStaticPreviewOnCanvas(previewId, customTitle) {
    clearSvgLayers();
    state.currentScene = null;
    document.getElementById('warning-banner').classList.remove('visible');
    document.getElementById('step-claim-banner').classList.remove('visible');
    document.getElementById('step-timeline').innerHTML = '';
    document.getElementById('area-legend').classList.remove('visible');
    document.getElementById('live-metrics').classList.remove('visible');
    const rail0 = document.getElementById('step-tools-rail'); if (rail0) rail0.innerHTML = '';
    document.getElementById('step-controls-left').style.display = 'none';
    document.getElementById('btn-areas').style.display = 'none';
    document.getElementById('btn-reset').style.display = 'none';
    const c3dOff = document.getElementById('controls-3d');
    if (c3dOff) c3dOff.style.display = 'none';
    document.getElementById('drag-hint').textContent = T().staticHint;

    const prev = BUNDLE.svgPreviews[previewId] || BUNDLE.svgPreviews['I.Post.1'];
    document.getElementById('canvas-title').textContent = customTitle || previewId;
    if (prev && prev.svg) {
      const inner = prev.svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
      document.getElementById('layer-static-svg').innerHTML = inner;
    }
    document.getElementById('inspector-bar').innerHTML = `<span>${T().foundInspector}</span>`;
  }

  function renderIntroCanvas() {
    const previewId = state.introChapter === 'intro' ? 'I.47' : state.selectedFoundId;
    const found = FOUNDATION_MAP[previewId];
    const title = found
      ? `${found.short_id || found.id} — ${(state.uiLang === 'en' ? found.en : (found.cs_mod || found.cs)).slice(0, 68)}`
      : (previewId === 'I.47' ? (state.uiLang === 'en' ? 'I.47 — Pythagorean Theorem (Preview)' : 'I.47 — Pythagorova věta (náhled)') : previewId);
    renderStaticPreviewOnCanvas(previewId, title);
  }

  function scrollToGeomInText(geomId) {
    if (!geomId) return;
    // Collect all matching .geom-token elements in the text (including angle aliases!)
    const matchIds = new Set([geomId]);
    const scene = state.currentScene;
    if (scene && geomId.startsWith('angle:')) {
      (scene.angles || []).forEach(ang => {
        const normAl = (ang.aliases || []).map(a => a.startsWith('angle:') ? a : 'angle:' + a);
        const all = [ang.id, ...normAl];
        if (all.includes(geomId)) all.forEach(x => matchIds.add(x));
      });
    }
    const allToks = [...document.querySelectorAll('#text-column .geom-token')].filter(t => matchIds.has(t.dataset.geom));
    if (!allToks.length) return;
    // Prefer a match in the active step; otherwise jump to the first occurrence in the proposition
    const activeTok = allToks.find(t => t.closest('.segment-card.active-step')) || allToks[0];
    activeTok.scrollIntoView({ behavior: 'smooth', block: 'center' });
    activeTok.classList.remove('is-jumped');
    void activeTok.offsetWidth;
    activeTok.classList.add('is-jumped');
  }

  function renderGeometry() {
    if (state.searchMode) {
      const pid = state.searchPreviewId || 'I.47';
      renderStaticPreviewOnCanvas(pid, `${pid} — ${T().previewHint}`);
      return;
    }
    if (state.bookNum === 0) { renderIntroCanvas(); return; }

    document.getElementById('step-controls-left').style.display = 'inline-flex';
    document.getElementById('btn-areas').style.display = '';
    document.getElementById('btn-reset').style.display = '';
    document.getElementById('drag-hint').textContent = T().dragHint;

    const prop = getProp();
    const builder = BUILDERS[prop.id];
    const scene = builder
      ? (builder.dsl ? GEOM.buildSceneFromDSL(builder.dsl, getFreePoints(prop.id)) : builder.build(getFreePoints(prop.id), state.cam3D))
      : { points: [], circles: [], segments: [], angles: [], polygons: [], warnings: [], broken: false };
    applyGivenCircleTransform(prop.id, scene);
    state.currentScene = scene;
    const is3D = !!scene.is3D;
    const c3d = document.getElementById('controls-3d');
    if (c3d) {
      c3d.style.display = is3D ? 'inline-flex' : 'none';
      const r3dBtn = document.getElementById('btn-3d-reset');
      if (r3dBtn) r3dBtn.title = T().reset3DTitle;
    }
    document.getElementById('drag-hint').textContent = is3D ? T().dragHint3D : T().dragHint;
    const curStep = state.step, maxS = maxStep(prop);

    const shortTitle = (state.uiLang === 'en' ? prop.title_en : prop.title_cs) || '';
    document.getElementById('canvas-title').textContent = `${prop.id} — ${shortTitle.length > 68 ? shortTitle.slice(0, 66) + '…' : shortTitle}`;
    document.getElementById('step-indicator').textContent = T().stepLabel(curStep, maxS);
    document.getElementById('btn-prev').disabled = curStep <= 0;
    document.getElementById('btn-next').disabled = curStep >= maxS;

    const banner = document.getElementById('warning-banner');
    const frame = document.getElementById('canvas-frame');
    if (scene.warnings && scene.warnings.length) { banner.innerHTML = scene.warnings.join('<br>'); banner.classList.add('visible'); }
    else { banner.innerHTML = ''; banner.classList.remove('visible'); }
    frame.classList.toggle('is-broken', !!scene.broken);

    const curSeg = prop.segments.find(s => s.step === curStep);
    const claimBanner = document.getElementById('step-claim-banner');
    if (curSeg && (curSeg.claim || curSeg.op_label)) {
      const titleStr = `${T().stepFull(curStep, maxS)} · ${curSeg.op_label || T().parts[curSeg.part] || curSeg.part}`;
      const claimStr = curSeg.claim ? `<span class="step-claim-text">${annotateText(curSeg.claim, 'cs_mod', prop)}</span>` : '';
      claimBanner.innerHTML = `<span class="step-claim-title">${titleStr}</span>${claimStr}`;
      claimBanner.querySelectorAll('.geom-token').forEach(tok => {
        tok.addEventListener('mouseenter', () => { state.hoveredGeom = tok.dataset.geom; applyHighlights(); });
        tok.addEventListener('mouseleave', () => { state.hoveredGeom = null; applyHighlights(); });
        tok.addEventListener('click', (e) => {
          e.stopPropagation();
          state.lockedGeom = tok.dataset.geom;
          applyHighlights();
          scrollToGeomInText(tok.dataset.geom);
        });
      });
      claimBanner.classList.add('visible');
    } else { claimBanner.innerHTML = ''; claimBanner.classList.remove('visible'); }

    const timeline = document.getElementById('step-timeline');
    timeline.innerHTML = '';
    for (let sIdx = 0; sIdx <= maxS; sIdx++) {
      const sObj = prop.segments.find(s => s.step === sIdx);
      const dot = document.createElement('button');
      dot.className = 'step-dot' + (sIdx === curStep ? ' active' : (sIdx < curStep ? ' visited' : ''));
      dot.textContent = String(sIdx);
      dot.title = sObj ? `${T().stepFull(sIdx, maxS)}: ${sObj.op_label || T().parts[sObj.part] || sObj.part}` : `${sIdx}`;
      dot.onclick = () => { stopPlayback(); state.step = sIdx; renderAll(); scrollToActiveSegment(); };
      timeline.appendChild(dot);
    }

    const railEl = document.getElementById('step-tools-rail');
    if (railEl) {
      const tools = (GEOM.inferStepTools ? GEOM.inferStepTools(prop, scene, curStep) : []);
      const isEn = state.uiLang === 'en';
      if (tools.length) {
        const head = `<div class="tools-rail-head">${isEn ? 'Step Tools' : 'Nástroje kroku'}</div>`;
        const chips = tools.map(tl => {
          const nm = isEn ? tl.nameEn : tl.nameCs;
          const desc = isEn ? tl.descEn : tl.descCs;
          const built = (tl.builtFrom || []).map(bid => {
            const bt = GEOM.EUCLID_TOOLS && GEOM.EUCLID_TOOLS[bid];
            return bt ? (isEn ? bt.nameEn : bt.nameCs) : bid;
          }).join(' + ');
          const isFound = tl.ref && (tl.ref.includes('Post') || tl.ref.includes('Def'));
          const refAttr = isFound ? `data-found-jump="${tl.ref}"` : `data-prop-jump="${tl.ref}"`;
          const refHtml = tl.ref ? `<a class="tool-chip-ref" href="#${tl.ref}" ${refAttr}>${tl.ref}</a>` : '';
          const builtHtml = built ? `<div class="tool-chip-built">← ${built}</div>` : `<div class="tool-chip-built">${isEn ? 'Axiomatic' : 'Základní'}</div>`;
          return `<div class="tool-chip tier-${tl.tier || 0}" title="${desc}"><div class="tool-chip-top"><span class="tool-chip-icon">${tl.icon || ''}</span><span>${nm}</span></div>${refHtml}${builtHtml}</div>`;
        }).join('');
        railEl.innerHTML = head + chips;
        railEl.querySelectorAll('[data-prop-jump]').forEach(a => {
          a.onclick = (e) => { e.preventDefault(); jumpToPropById(a.dataset.propJump); };
        });
        railEl.querySelectorAll('[data-found-jump]').forEach(a => {
          a.onclick = (e) => { e.preventDefault(); jumpToFoundation(a.dataset.foundJump); };
        });
      } else {
        railEl.innerHTML = `<div class="tools-rail-head">${isEn ? 'Step Tools' : 'Nástroje kroku'}</div><div class="tools-rail-empty">${isEn ? 'Statement / reasoning' : 'Zadání / úsudek'}</div>`;
      }
    }

    const metricsEl = document.getElementById('live-metrics');
    if (scene.metrics) { metricsEl.textContent = scene.metrics; metricsEl.classList.add('visible'); }
    else metricsEl.classList.remove('visible');

    const legendEl = document.getElementById('area-legend');
    if (scene.areaLegend && scene.areaLegend.length && state.showAreaColors) {
      legendEl.innerHTML = '';
      scene.areaLegend.forEach(item => {
        const chip = document.createElement('span');
        chip.className = 'area-chip';
        chip.dataset.areaGroup = item.group;
        chip.innerHTML = `<span class="area-swatch swatch-${item.group}"></span><span>${item.label}</span>`;
        chip.addEventListener('mouseenter', () => { state.hoveredAreaGroup = item.group; applyHighlights(); });
        chip.addEventListener('mouseleave', () => { state.hoveredAreaGroup = null; applyHighlights(); });
        legendEl.appendChild(chip);
      });
      legendEl.classList.add('visible');
    } else { legendEl.innerHTML = ''; legendEl.classList.remove('visible'); }

    const gStep = (curSeg && curSeg.geom_step !== undefined) ? curSeg.geom_step : curStep;
    const inStep = (item) => item.step <= gStep && (item.untilStep === undefined || gStep <= item.untilStep);
    const isNew = (item) => gStep > 0 && item.step === gStep && (!curSeg || curSeg.substep_index === undefined || curSeg.substep_index === 1);
    clearSvgLayers();

    const lPolys = document.getElementById('layer-polys'), lCircles = document.getElementById('layer-circles'),
          lAngles = document.getElementById('layer-angles'), lSegs = document.getElementById('layer-segments'),
          lArms = document.getElementById('layer-angle-arms'), lMarks = document.getElementById('layer-marks'),
          lAngleHits = document.getElementById('layer-angle-hits'), lPts = document.getElementById('layer-points');

    function attachInteract(el, geomId, aliases = []) {
      el.dataset.geom = geomId;
      if (aliases.length) el.dataset.aliases = aliases.join(',');
      el.addEventListener('mouseenter', () => { state.hoveredGeom = geomId; applyHighlights(); });
      el.addEventListener('mouseleave', () => { state.hoveredGeom = null; applyHighlights(); });
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const willLock = state.lockedGeom !== geomId;
        state.lockedGeom = willLock ? geomId : null;
        applyHighlights();
        if (willLock) scrollToGeomInText(geomId);
      });
    }

    (scene.polygons || []).filter(inStep).forEach(poly => {
      const showArea = state.showAreaColors && poly.areaGroup && (poly.areaStep === undefined || gStep >= poly.areaStep);
      const areaCls = showArea ? ` area-${poly.areaGroup}` : '';
      const newCls = (isNew(poly) || (poly.areaStep !== undefined && poly.areaStep === gStep)) ? ' is-newly-added' : '';
      const el = svgEl('polygon', { class: 'g-poly' + areaCls + newCls, points: poly.pts.map(pt => `${pt.x},${pt.y}`).join(' ') });
      if (showArea) el.dataset.areaGroup = poly.areaGroup;
      attachInteract(el, poly.id);
      if (showArea) {
        el.addEventListener('mouseenter', () => { state.hoveredAreaGroup = poly.areaGroup; applyHighlights(); });
        el.addEventListener('mouseleave', () => { state.hoveredAreaGroup = null; applyHighlights(); });
      }
      lPolys.appendChild(el);
    });

    (scene.circles || []).filter(inStep).forEach(c => {
      const vis = svgEl('circle', { class: `g-circle-vis ${c.broken ? 'is-broken' : ''} ${isNew(c) ? 'is-newly-added' : ''}`, cx: c.cx, cy: c.cy, r: c.r });
      vis.dataset.geom = c.id;
      const hit = svgEl('circle', { class: 'g-circle-hit', cx: c.cx, cy: c.cy, r: c.r });
      attachInteract(hit, c.id);
      lCircles.appendChild(vis); lCircles.appendChild(hit);
    });

    const visSegs = (scene.segments || []).filter(inStep);
    const visPts = (scene.points || []).filter(inStep);
    const explicitAngles = (scene.angles || []).filter(inStep);
    const autoRightAngles = (GEOM.detectRightAngles ? GEOM.detectRightAngles(visSegs, visPts, explicitAngles) : []);
    const allAngles = [...explicitAngles, ...autoRightAngles];
    scene._allAngles = allAngles;

    allAngles.forEach(ang => {
      const u1 = GEOM.norm(GEOM.sub(ang.p1, ang.vertex)), u2 = GEOM.norm(GEOM.sub(ang.p2, ang.vertex));
      const isRight = !!ang.right || Math.abs(u1.x * u2.x + u1.y * u2.y) < 0.022;
      const aliases = ang.aliases || [];
      if (isRight && GEOM.rightAnglePaths) {
        const sz = Math.min(15, Math.max(10, (ang.r || 15) * 0.78));
        const { sector, corner, dot } = GEOM.rightAnglePaths(ang.vertex, ang.p1, ang.p2, sz);
        const secEl = svgEl('path', { class: `g-angle-sector ${isNew(ang) ? 'is-newly-added' : ''}`, d: sector });
        secEl.dataset.geom = ang.id; if (aliases.length) secEl.dataset.aliases = aliases.join(',');
        lAngles.appendChild(secEl);
        const corEl = svgEl('path', { class: 'g-right-corner', d: corner });
        corEl.dataset.geom = ang.id; if (aliases.length) corEl.dataset.aliases = aliases.join(',');
        lAngles.appendChild(corEl);
        const dotEl = svgEl('circle', { class: 'g-right-dot', cx: dot.x.toFixed(1), cy: dot.y.toFixed(1), r: 1.7 });
        dotEl.dataset.geom = ang.id; if (aliases.length) dotEl.dataset.aliases = aliases.join(',');
        lAngles.appendChild(dotEl);
        if (lAngleHits) {
          const hitSec = svgEl('path', { class: 'g-angle-hit', d: sector });
          attachInteract(hitSec, ang.id, aliases);
          lAngleHits.appendChild(hitSec);
          const hitCor = svgEl('path', { class: 'g-angle-arc-hit', d: corner });
          attachInteract(hitCor, ang.id, aliases);
          lAngleHits.appendChild(hitCor);
        }
      } else {
        const { sector, arcList } = GEOM.anglePaths(ang.vertex, ang.p1, ang.p2, ang.r, ang.arcs || 1);
        const secEl = svgEl('path', { class: `g-angle-sector ${isNew(ang) ? 'is-newly-added' : ''}`, d: sector });
        secEl.dataset.geom = ang.id; if (aliases.length) secEl.dataset.aliases = aliases.join(',');
        lAngles.appendChild(secEl);
        arcList.forEach(d => {
          const arcEl = svgEl('path', { class: 'g-angle-arc', d });
          arcEl.dataset.geom = ang.id; if (aliases.length) arcEl.dataset.aliases = aliases.join(',');
          lAngles.appendChild(arcEl);
        });
        if (lAngleHits) {
          const hitSec = svgEl('path', { class: 'g-angle-hit', d: sector });
          attachInteract(hitSec, ang.id, aliases);
          lAngleHits.appendChild(hitSec);
          if (arcList[0]) {
            const hitArc = svgEl('path', { class: 'g-angle-arc-hit', d: arcList[0] });
            attachInteract(hitArc, ang.id, aliases);
            lAngleHits.appendChild(hitArc);
          }
        }
      }
      [ang.p1, ang.p2].forEach(endPt => {
        const arm = svgEl('line', { class: 'g-angle-arm', x1: ang.vertex.x, y1: ang.vertex.y, x2: endPt.x, y2: endPt.y });
        arm.dataset.angleOwner = ang.id; if (aliases.length) arm.dataset.aliases = aliases.join(',');
        lArms.appendChild(arm);
      });
    });

    visSegs.forEach(s => {
      const vis = svgEl('line', { class: `g-seg-vis ${s.cls || ''} ${isNew(s) ? 'is-newly-added' : ''}`, x1: s.a.x, y1: s.a.y, x2: s.b.x, y2: s.b.y });
      vis.dataset.geom = s.id;
      const hit = svgEl('line', { class: 'g-seg-hit', x1: s.a.x, y1: s.a.y, x2: s.b.x, y2: s.b.y });
      attachInteract(hit, s.id);
      lSegs.appendChild(vis); lSegs.appendChild(hit);
    });

    // Auto-detect and render parallel line chevron marks (›, ››, ›››) with group hover highlight
    const parallelGroups = (GEOM.detectParallelGroups ? GEOM.detectParallelGroups(visSegs) : []);
    scene._parallelGroups = parallelGroups;
    if (lMarks && GEOM.parallelMarkPath) {
      parallelGroups.forEach(grp => {
        const segIds = grp.segments.map(s => s.id);
        grp.segments.forEach(s => {
          const d = GEOM.parallelMarkPath(s.a, s.b, grp.groupIdx, grp.dir);
          const mk = svgEl('path', { class: 'g-parallel-mark', d });
          mk.dataset.parallelGroup = String(grp.groupIdx);
          lMarks.appendChild(mk);
          const hit = svgEl('path', { class: 'g-parallel-hit', d });
          hit.addEventListener('mouseenter', () => { state.hoveredParallelGroup = grp; applyHighlights(); });
          hit.addEventListener('mouseleave', () => { state.hoveredParallelGroup = null; applyHighlights(); });
          hit.addEventListener('click', (e) => { e.stopPropagation(); state.hoveredParallelGroup = grp; applyHighlights(); });
          lMarks.appendChild(hit);
        });
      });
    }

    // Render explicit number-line jump arcs (Books VII–IX) & collect ALL labels for collision-free placement
    const liveLabelQueue = [];
    if (lMarks && scene.arcs && scene.arcs.length) {
      scene.arcs.filter(inStep).forEach(arc => {
        const xm = (arc.x1 + arc.x2) / 2;
        const sign = arc.dir === 'down' ? 1 : -1;
        const h = arc.h || 28;
        const cy = arc.y + sign * h * 1.45;
        const d = `M ${arc.x1.toFixed(1)},${arc.y.toFixed(1)} Q ${xm.toFixed(1)},${cy.toFixed(1)} ${arc.x2.toFixed(1)},${arc.y.toFixed(1)}`;
        const pEl = svgEl('path', {
          d, fill: 'none', stroke: arc.color || '#1B4F8C',
          'stroke-width': arc.width || 1.8, 'stroke-linecap': 'round',
          ...(arc.dash ? { 'stroke-dasharray': arc.dash } : {})
        });
        lMarks.appendChild(pEl);
        if (arc.arrow !== false && Math.abs(arc.x2 - arc.x1) > 10) {
          const dirX = arc.x2 >= arc.x1 ? 1 : -1;
          const ax = arc.x2, ay = arc.y;
          const tip = `M ${(ax - dirX * 6).toFixed(1)},${(ay + sign * 5.5).toFixed(1)} L ${ax.toFixed(1)},${ay.toFixed(1)} L ${(ax - dirX * 2).toFixed(1)},${(ay + sign * 7.5).toFixed(1)}`;
          lMarks.appendChild(svgEl('path', { d: tip, fill: 'none', stroke: arc.color || '#1B4F8C', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
        }
        if (arc.label) {
          const ly = arc.y + sign * (h * 0.85 + 8);
          liveLabelQueue.push({
            kind: 'arc', x: xm, y: ly, ax: xm, ay: arc.y, dir: arc.dir || 'up',
            text: arc.label, size: 11, anchor: 'middle', weight: 700, color: arc.color || '#1B4F8C'
          });
        }
      });
    }

    // Render 2D dot grids (Book IX plane/square/cube numbers)
    if (lMarks && scene.dots && scene.dots.length) {
      scene.dots.filter(inStep).forEach(dt => {
        lMarks.appendChild(svgEl('circle', {
          cx: dt.x.toFixed(1), cy: dt.y.toFixed(1), r: dt.r || 3.4,
          fill: dt.color || '#1B4F8C', opacity: dt.opacity || 0.85
        }));
      });
    }

    // Queue numeric axis tick & diagram labels
    if (scene.labels && scene.labels.length) {
      scene.labels.filter(inStep).forEach(lb => {
        const isTick = /^\d+$/.test(String(lb.text || '').trim()) && (lb.size || 11) <= 11;
        liveLabelQueue.push({
          kind: isTick ? 'tick' : 'label',
          x: lb.x, y: lb.y, ax: lb.x, ay: lb.y,
          text: lb.text, size: lb.size || 11, anchor: lb.anchor || 'middle',
          weight: lb.weight || 500, color: lb.color || '#5A5041'
        });
      });
    }

    visPts.forEach(p => {
      const bindId = p.bindGeom || p.id;
      if (!p.labelOnly) {
        const dot = svgEl('circle', { class: `g-pt-dot ${p.draggable ? 'draggable' : ''} ${isNew(p) ? 'is-newly-added' : ''}`, cx: p.x, cy: p.y, r: p.draggable ? 6 : (p.subtle ? 3.5 : 4.5) });
        attachInteract(dot, bindId);
        if (p.draggable) {
          dot.addEventListener('pointerdown', (e) => {
            e.stopPropagation();
            state.dragging = { propId: prop.id, key: p.key || p.id.replace('pt:', ''), mode: p.dragMode || 'point' };
            dot.setPointerCapture(e.pointerId);
          });
        }
        lPts.appendChild(dot);
      }
      const baseLbl = p.label || p.key || '';
      const lblText = state.labelScript === 'grc' ? latToGrc(baseLbl, prop) : baseLbl;
      if (lblText) {
        liveLabelQueue.push({
          kind: 'point', x: p.x + (p.dx || 0), y: p.y + (p.dy || 0),
          ax: p.x, ay: p.y, text: lblText, size: 15, anchor: 'middle', bindId
        });
      }
    });

    const placedLive = (GEOM && GEOM.layoutLabels) ? GEOM.layoutLabels(liveLabelQueue, { pad: 2.2 }) : liveLabelQueue;
    placedLive.forEach(lb => {
      if (lb.hidden) return;
      if (lb.kind === 'point') {
        if (lMarks && Math.hypot(lb.x - lb.ax, lb.y - lb.ay) > 28) {
          lMarks.appendChild(svgEl('line', {
            x1: lb.ax.toFixed(1), y1: lb.ay.toFixed(1), x2: lb.x.toFixed(1), y2: (lb.y - 4).toFixed(1),
            stroke: '#B8AA93', 'stroke-width': 0.9, 'stroke-dasharray': '2 2', 'pointer-events': 'none'
          }));
        }
        const lbl = svgEl('text', { class: 'g-pt-label', x: lb.x.toFixed(1), y: lb.y.toFixed(1), 'text-anchor': 'middle' });
        lbl.textContent = lb.text;
        if (lb.bindId) lbl.dataset.geom = lb.bindId;
        lPts.appendChild(lbl);
      } else {
        const targetLayer = lb.kind === 'arc' && lMarks ? lMarks : lPts;
        const tx = svgEl('text', {
          x: lb.x.toFixed(1), y: lb.y.toFixed(1),
          'text-anchor': lb.anchor || 'middle',
          'font-family': 'Georgia, serif',
          'font-size': lb.size || 11,
          'font-weight': lb.weight || 500,
          fill: lb.color || '#5A5041',
          'pointer-events': 'none'
        });
        tx.textContent = lb.text;
        targetLayer.appendChild(tx);
      }
    });

    applyHighlights();
  }

  function renderIntroText() {
    const col = document.getElementById('text-column');
    const isEn = state.uiLang === 'en';
    const b1f = BUNDLE.books['1'].foundations;
    const b2f = BUNDLE.books['2'].foundations;
    const b3f = (BUNDLE.books['3'] && BUNDLE.books['3'].foundations) || { definitions: [] };
    const b4f = (BUNDLE.books['4'] && BUNDLE.books['4'].foundations) || { definitions: [] };
    const b5f = (BUNDLE.books['5'] && BUNDLE.books['5'].foundations) || { definitions: [] };
    const b6f = (BUNDLE.books['6'] && BUNDLE.books['6'].foundations) || { definitions: [] };
    const b7f = (BUNDLE.books['7'] && BUNDLE.books['7'].foundations) || { definitions: [] };
    const b10f = (BUNDLE.books['10'] && BUNDLE.books['10'].foundations) || { definitions: [] };
    const b11f = (BUNDLE.books['11'] && BUNDLE.books['11'].foundations) || { definitions: [] };

    if (state.introChapter === 'intro') {
      col.innerHTML = isEn ? `
        <div class="prop-header">
          <span class="prop-badge">Introduction · Project &amp; Methodology</span>
          <h2 class="prop-title">Euclid's Elements — Multilingual Interactive Edition</h2>
          <p class="prop-subtitle">Aligned Ancient Greek, transliteration, English, historical 1907 Czech, and modern Czech paired with interactive Euclidean SVG geometry.</p>
        </div>
        <div class="intro-card">
          <h3>Textual Sources</h3>
          <ul>
            <li><strong>Ancient Greek (GRC):</strong> J. L. Heiberg, <em>Euclidis Elementa</em> — Perseus Digital Library (<code>perseus-grc2.xml</code>, CC BY-SA 4.0).</li>
            <li><strong>English (EN):</strong> T. L. Heath, <em>The Thirteen Books of Euclid's Elements</em> — Perseus Digital Library (<code>perseus-eng2.xml</code>, CC BY-SA 4.0).</li>
            <li><strong>Historical Czech (CS-1907):</strong> František Servít, <em>Eukleidovy Základy</em> (1907, Public Domain PDF scan).</li>
            <li><strong>Multilingual display inspiration:</strong> <a href="https://github.com/richardLipka/SanskrtNaWeb" target="_blank" rel="noopener">SanskrtNaWeb</a>.</li>
          </ul>
        </div>
        <div class="intro-card">
          <h3>Tools &amp; Models Used</h3>
          <ul>
            <li><strong>OCR (Optical Character Recognition):</strong> <strong>Tesseract OCR 5.4.0</strong> (<code>ces.traineddata</code>) + <strong>PyMuPDF</strong> (300 DPI splitting of 2-up Servít 1907 PDF spreads).</li>
            <li><strong>Text post-processing (Local LLM):</strong> <strong>Ollama · <code>jirictrnacty/OpenEuroLLM-Czech-FIX</code></strong> (Gemma-based Czech model). <em>Note: Gemma does not perform OCR; it exclusively cleans and repairs already-extracted Tesseract text paragraph by paragraph (≤ 480 chars) anchored against the English point alphabet.</em></li>
            <li><strong>Curatorial LLM (Antigravity / Gemini):</strong> Trilingual verification (<code>GRC ↔ EN ↔ CS-1907</code>), Gold modern Czech (<code>CS-MOD</code>), mathematical footnotes, atomic proof decomposition, and interactive SVG / DSL geometry.</li>
            <li><strong>Geometry Library:</strong> Standalone MIT-licensed <code>packages/euclid-geom</code> (reusable Euclidean DSL + SVG/PNG exporter).</li>
          </ul>
        </div>
        <div class="intro-card">
          <h3>Conversion Pipeline</h3>
          <div class="pipeline-steps">
            <span class="pipe-chip">1. Perseus XML Extract</span><span class="pipe-arrow">→</span>
            <span class="pipe-chip">2. Tesseract 5.4 OCR</span><span class="pipe-arrow">→</span>
            <span class="pipe-chip">3. Gemma Text Cleanup</span><span class="pipe-arrow">→</span>
            <span class="pipe-chip">4. 5-Layer Alignment &amp; Atomic Steps</span><span class="pipe-arrow">→</span>
            <span class="pipe-chip">5. Automated Validation</span><span class="pipe-arrow">→</span>
            <span class="pipe-chip">6. euclid-geom + DAG</span>
          </div>
        </div>
      ` : `
        <div class="prop-header">
          <span class="prop-badge">Úvod · Projekt, zdroje a postup</span>
          <h2 class="prop-title">Eukleidovy Základy — Vícejazyčná interaktivní edice</h2>
          <p class="prop-subtitle">Propojení pěti zarovnaných jazykových vrstev (starořečtina, transliterace, angličtina, Servít 1907, moderní čeština) se živou SVG geometrií a grafem závislostí vět.</p>
        </div>
        <div class="intro-card">
          <h3>Zdroje textů</h3>
          <ul>
            <li><strong>Starořečtina (GRC):</strong> J. L. Heiberg, <em>Euclidis Elementa</em> — Perseus Digital Library (<code>perseus-grc2.xml</code>, CC BY-SA 4.0).</li>
            <li><strong>Angličtina (EN):</strong> T. L. Heath, <em>The Thirteen Books of Euclid's Elements</em> — Perseus Digital Library (<code>perseus-eng2.xml</code>, CC BY-SA 4.0).</li>
            <li><strong>Historická čeština (CS-1907):</strong> František Servít, <em>Eukleidovy Základy</em> (1907, Public Domain, sken PDF).</li>
            <li><strong>Inspirace pro vícejazyčné zobrazení:</strong> projekt <a href="https://github.com/richardLipka/SanskrtNaWeb" target="_blank" rel="noopener">SanskrtNaWeb</a>.</li>
          </ul>
        </div>
        <div class="intro-card">
          <h3>Použité nástroje a modely</h3>
          <ul>
            <li><strong>OCR (rozpoznávání textu ze skenů):</strong> <strong>Tesseract OCR 5.4.0</strong> (<code>ces.traineddata</code>) + <strong>PyMuPDF</strong> (rozdělení dvoustran PDF Servíta v 300 DPI).</li>
            <li><strong>Post-processing textu (lokální LLM):</strong> <strong>Ollama · <code>jirictrnacty/OpenEuroLLM-Czech-FIX</code></strong> (český model na bázi Gemmy). <em>Gemma neprovádí OCR — zpracovává a čistí již připravený text z Tesseractu po malých odstavcích (≤ 480 znaků) s ukotvením v anglické abecedě bodů.</em></li>
            <li><strong>Kurátorský LLM (Antigravity / Gemini):</strong> Trojjazyčné srovnání (<code>GRC ↔ EN ↔ CS-1907</code>), modernizace češtiny (<code>CS-MOD Gold</code>), poznámky pod čarou, rozklad dlouhých důkazů na atomické kroky a interaktivní SVG / DSL konstrukce.</li>
            <li><strong>Geometrická knihovna:</strong> Samostatný znovupoužitelný balíček <code>packages/euclid-geom</code> (licence MIT).</li>
          </ul>
        </div>
        <div class="intro-card">
          <h3>Stručný nástin postupu převodu</h3>
          <div class="pipeline-steps">
            <span class="pipe-chip">1. Extrakce Perseus XML</span><span class="pipe-arrow">→</span>
            <span class="pipe-chip">2. Tesseract 5.4 OCR</span><span class="pipe-arrow">→</span>
            <span class="pipe-chip">3. Čištění textu Gemmou</span><span class="pipe-arrow">→</span>
            <span class="pipe-chip">4. 5 vrstev &amp; atomické kroky</span><span class="pipe-arrow">→</span>
            <span class="pipe-chip">5. Automatický audit</span><span class="pipe-arrow">→</span>
            <span class="pipe-chip">6. euclid-geom + DAG</span>
          </div>
        </div>
      `;
      return;
    }

    const mapChap = {
      posts1: { title: isEn ? 'Book I — Postulates (1–5)' : 'Kniha I — Postuláty (1–5)', items: b1f.postulates || [] },
      cns1: { title: isEn ? 'Book I — Common Notions (1, 2, 3, 7, 8)' : 'Kniha I — Obecné pojmy (1, 2, 3, 7, 8)', items: b1f.common_notions || [] },
      defs1: { title: isEn ? 'Book I — Definitions (1–23)' : 'Kniha I — Definice (1–23)', items: b1f.definitions || [] },
      defs2: { title: isEn ? 'Book II — Definitions (1–2)' : 'Kniha II — Definice (1–2)', items: b2f.definitions || [] },
      defs3: { title: isEn ? 'Book III — Definitions (1–11)' : 'Kniha III — Definice (1–11)', items: b3f.definitions || [] },
      defs4: { title: isEn ? 'Book IV — Definitions (1–7)' : 'Kniha IV — Definice (1–7)', items: b4f.definitions || [] },
      defs5: { title: isEn ? 'Book V — Definitions (1–18)' : 'Kniha V — Definice (1–18)', items: b5f.definitions || [] },
      defs6: { title: isEn ? 'Book VI — Definitions (1–4)' : 'Kniha VI — Definice (1–4)', items: b6f.definitions || [] },
      defs7: { title: isEn ? 'Book VII — Definitions (1–22)' : 'Kniha VII — Definice (1–22)', items: b7f.definitions || [] },
      defs10: { title: isEn ? 'Book X — Definitions (I.1–4, II.1–6, III.1–6)' : 'Kniha X — Definice (I.1–4, II.1–6, III.1–6)', items: b10f.definitions || [] },
      defs11: { title: isEn ? 'Book XI — Definitions (1–28 · Solid Geometry)' : 'Kniha XI — Definice (1–28 · Prostorová geometrie)', items: b11f.definitions || [] }
    };
    const chap = mapChap[state.introChapter] || mapChap.posts1;
    let html = `<div class="prop-header"><span class="prop-badge">${T().book0Label}</span><h2 class="prop-title">${chap.title}</h2></div>`;
    chap.items.forEach(it => {
      const isSel = it.id === state.selectedFoundId;
      const hasPrev = !!BUNDLE.svgPreviews[it.id];
      html += `<div class="segment-card ${isSel ? 'active-step' : ''}" id="found-card-${it.id}" data-found-select="${it.id}">`;
      html += `<div class="segment-meta"><span>${it.short_id || it.id}</span>${hasPrev ? `<span class="step-pill">SVG</span>` : ''}</div>`;
      if (state.langs.grc && it.grc) html += `<div class="lang-line"><span class="lang-tag">GRC</span><div class="lang-grc">${it.grc}</div></div>`;
      if (state.langs.grc_lat && it.grc_lat) html += `<div class="lang-line"><span class="lang-tag">GRC-LAT</span><div class="lang-grc-lat">${it.grc_lat}</div></div>`;
      if (state.langs.en && it.en) html += `<div class="lang-line"><span class="lang-tag">EN</span><div class="lang-en">${it.en}</div></div>`;
      if (state.langs.cs && it.cs) html += `<div class="lang-line"><span class="lang-tag">CS-1907</span><div class="lang-cs">${it.cs}</div></div>`;
      if (state.langs.cs_mod && it.cs_mod) html += `<div class="lang-line"><span class="lang-tag">CS-MOD</span><div class="lang-cs-mod">${it.cs_mod}</div></div>`;
      html += `</div>`;
    });
    col.innerHTML = html;
    col.querySelectorAll('[data-found-select]').forEach(card => {
      card.addEventListener('click', () => {
        state.selectedFoundId = card.dataset.foundSelect;
        renderIntroCanvas();
        col.querySelectorAll('.segment-card').forEach(c => c.classList.toggle('active-step', c.dataset.foundSelect === state.selectedFoundId));
      });
    });
  }

  const normSearch = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function makeHighlightSnippet(text, queryRaw) {
    if (!text) return '';
    const nText = normSearch(text);
    const nQ = normSearch(queryRaw);
    const idx = nText.indexOf(nQ);
    if (idx < 0) return '';
    // Map normalized index roughly back to original string slice
    const start = Math.max(0, idx - 48);
    const end = Math.min(text.length, idx + queryRaw.length + 72);
    const rawSlice = (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
    const esc = rawSlice.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    // Highlight matching substring case/diacritic-insensitively
    const safePattern = queryRaw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try {
      const re = new RegExp(safePattern, 'gi');
      if (re.test(esc)) return esc.replace(re, (m) => `<mark>${m}</mark>`);
    } catch (_) {}
    return esc;
  }

  function runFulltextSearch(queryRaw) {
    const q = normSearch(queryRaw.trim());
    if (!q) return [];
    const results = [];
    const langs = ['grc', 'grc_lat', 'en', 'cs', 'cs_mod'];
    const langLabels = { grc: 'GRC', grc_lat: 'GRC-LAT', en: 'EN', cs: 'CS-1907', cs_mod: 'CS-MOD' };

    // 1. Search Foundations (Def., Post., C.N.) across all books
    Object.values(FOUNDATION_MAP).forEach(it => {
      const matches = [];
      langs.forEach(l => {
        if (state.searchLangFilter !== 'all' && state.searchLangFilter !== l) return;
        if (it[l] && normSearch(it[l]).includes(q)) {
          matches.push({ lang: langLabels[l], snippet: makeHighlightSnippet(it[l], queryRaw) });
        }
      });
      if (matches.length) {
        results.push({
          kind: 'found', id: it.id, shortId: it.short_id || it.id,
          title: state.uiLang === 'en' ? it.en : (it.cs_mod || it.cs),
          matches
        });
      }
    });

    // 2. Search all Propositions (all 5 layers + claims + footnotes) across all books
    Object.values(BUNDLE.books).forEach(bk => {
      (bk.propositions || []).forEach(p => {
        const matches = [];
        let firstStep = null;
        (p.segments || []).forEach(seg => {
          langs.forEach(l => {
            if (state.searchLangFilter !== 'all' && state.searchLangFilter !== l) return;
            if (seg[l] && normSearch(seg[l]).includes(q)) {
              if (firstStep === null) firstStep = seg.step;
              if (matches.length < 3) matches.push({ lang: langLabels[l], step: seg.step, snippet: makeHighlightSnippet(seg[l], queryRaw) });
            }
          });
        });
        if (state.searchLangFilter === 'all' || state.searchLangFilter === 'cs_mod') {
          (p.footnotes || []).forEach(fn => {
            if (fn.text && normSearch(fn.text).includes(q) && matches.length < 3) {
              matches.push({ lang: 'FN', step: fn.step || 0, snippet: makeHighlightSnippet(fn.text, queryRaw) });
            }
          });
        }
        if (matches.length) {
          results.push({
            kind: 'prop', id: p.id, shortId: p.id, step: firstStep,
            title: state.uiLang === 'en' ? p.title_en : p.title_cs,
            matches
          });
        }
      });
    });
    return results;
  }

  function renderSearchResults() {
    const col = document.getElementById('text-column');
    const q = state.searchQuery.trim();
    const hits = runFulltextSearch(q);
    if (hits.length && !state.searchPreviewId) state.searchPreviewId = hits[0].id;

    const filterBtns = [
      ['all', T().searchAllLangs], ['grc', 'GRC'], ['grc_lat', 'GRC-LAT'],
      ['en', 'EN'], ['cs', 'CS-1907'], ['cs_mod', 'CS-MOD']
    ].map(([k, lbl]) => `<button class="btn ${state.searchLangFilter === k ? 'active' : ''}" data-sf="${k}">${lbl}</button>`).join('');

    let html = `
      <div class="search-header">
        <div>
          <span class="prop-badge">Fulltext · GRC · GRC-LAT · EN · CS-1907 · CS-MOD</span>
          <h2 class="prop-title">${T().searchTitle(q, hits.length)}</h2>
        </div>
        <button class="btn" id="btn-search-back">${T().searchBack}</button>
      </div>
      <div class="search-filters">${filterBtns}</div>
    `;

    if (!hits.length) {
      html += `<p style="color:var(--ink-muted)">${T().searchEmpty}</p>`;
    } else {
      html += hits.map(h => `
        <div class="search-hit-card" data-hit-kind="${h.kind}" data-hit-id="${h.id}" data-hit-step="${h.step ?? ''}">
          <div class="search-hit-head">
            <span class="search-hit-id ${h.kind === 'found' ? 'found' : ''}">${h.shortId}</span>
            <span class="search-hit-title">${h.title.length > 120 ? h.title.slice(0, 118) + '…' : h.title}</span>
          </div>
          ${h.matches.map(m => `<div class="search-snippet"><span class="lang-tag" style="margin-right:6px">${m.lang}</span>${m.snippet}</div>`).join('')}
        </div>
      `).join('');
    }
    col.innerHTML = html;

    document.getElementById('btn-search-back').onclick = () => { state.searchMode = false; renderAll(); };
    col.querySelectorAll('[data-sf]').forEach(btn => {
      btn.onclick = () => { state.searchLangFilter = btn.dataset.sf; renderSearchResults(); };
    });
    col.querySelectorAll('.search-hit-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        state.searchPreviewId = card.dataset.hitId;
        renderStaticPreviewOnCanvas(card.dataset.hitId, `${card.dataset.hitId} — ${T().previewHint}`);
      });
      card.addEventListener('click', () => {
        if (card.dataset.hitKind === 'found') jumpToFoundation(card.dataset.hitId);
        else jumpToPropById(card.dataset.hitId, card.dataset.hitStep !== '' ? Number(card.dataset.hitStep) : null);
      });
    });
  }

  function intToRoman(n) {
    const vals = [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    let v = Number(n) || 0, out = '';
    for (const [num, sym] of vals) { while (v >= num) { out += sym; v -= num; } }
    return out;
  }

  function renderText() {
    if (state.searchMode) { renderSearchResults(); return; }
    if (state.bookNum === 0) { renderIntroText(); return; }
    const prop = getProp();
    const col = document.getElementById('text-column');
    const kindLabel = prop.kind === 'construction' ? T().kindConstr : T().kindThm;
    const footnotes = (prop.footnotes || []).map((fn, i) => ({
      ...fn,
      num: i + 1,
      source: fn.source || fn.anchor || fn.category || ''
    }));
    const propRoman = prop.roman || intToRoman(prop.number) || String(prop.number || '');
    const mainTitle = (state.uiLang === 'en' ? prop.title_en : prop.title_cs) || prop.id || '';
    const subTitle = (state.uiLang === 'en' ? prop.title_cs : prop.title_en) || '';

    let html = `
      <div class="prop-header">
        <span class="prop-badge">${prop.id} · ${kindLabel}</span>
        <h2 class="prop-title">${propRoman}. ${linkifyRefs(mainTitle)}</h2>
        <p class="prop-subtitle">${linkifyRefs(subTitle)}</p>
      </div>
    `;

    const isEn = state.uiLang === 'en';
    const romBook = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII'][prop.book || state.bookNum] || String(state.bookNum);
    let openGroupId = null;

    prop.segments.forEach((seg, idx) => {
      const grpId = (seg.orig_group && seg.substep_total > 1) ? seg.orig_group : null;
      if (openGroupId && grpId !== openGroupId) {
        html += `</div>`;
        openGroupId = null;
      }
      if (grpId && grpId !== openGroupId) {
        const partLbl = T().parts[seg.orig_section || seg.part] || seg.part;
        const grpHead = isEn
          ? `Book ${romBook} · ${prop.id} (${propRoman}) · ${partLbl}`
          : `Kniha ${romBook} · ${prop.id} (${propRoman}) · ${partLbl}`;
        const grpNote = isEn
          ? `Single original passage · split into ${seg.substep_total} atomic steps`
          : `V originále jeden celek · rozděleno na ${seg.substep_total} atomické kroky`;
        html += `<div class="orig-group-box"><div class="orig-group-header"><span class="orig-group-ref">${grpHead}</span><span class="orig-group-note">${grpNote}</span></div>`;
        openGroupId = grpId;
      }

      const isActive = seg.step === state.step;
      const stepFns = footnotes.filter(fn => fn.step === seg.step);
      const fnSup = stepFns.map(fn => `<a class="fn-ref" data-fn="${fn.num}" title="${fn.source}">${fn.num}</a>`).join('');
      const subCls = grpId ? ' is-substep' : '';
      html += `<div class="segment-card${subCls} ${isActive ? 'active-step' : ''}" data-step="${seg.step}" data-seg-idx="${idx}">`;
      html += `<div class="segment-meta"><span>${linkifyRefs(seg.op_label || T().parts[seg.part] || seg.part)}${fnSup}</span><span class="step-pill">${T().stepFull(seg.step, maxStep(prop))}</span></div>`;
      if (seg.claim) html += `<div class="seg-claim-badge">${T().claimPrefix}: ${annotateText(seg.claim, 'cs_mod', prop)}</div>`;
      if (state.langs.grc && seg.grc) html += `<div class="lang-line"><span class="lang-tag">GRC</span><div class="lang-grc">${annotateText(seg.grc, 'grc', prop)}</div></div>`;
      if (state.langs.grc_lat && seg.grc_lat) html += `<div class="lang-line"><span class="lang-tag">GRC-LAT</span><div class="lang-grc-lat">${annotateText(seg.grc_lat, 'grc_lat', prop)}</div></div>`;
      if (state.langs.en && seg.en) html += `<div class="lang-line"><span class="lang-tag">EN</span><div class="lang-en">${annotateText(seg.en, 'en', prop)}</div></div>`;
      if (state.langs.cs && seg.cs) html += `<div class="lang-line"><span class="lang-tag">CS-1907</span><div class="lang-cs">${annotateText(seg.cs, 'cs', prop)}</div></div>`;
      if (state.langs.cs_mod && seg.cs_mod) html += `<div class="lang-line"><span class="lang-tag">CS-MOD</span><div class="lang-cs-mod">${annotateText(seg.cs_mod, 'cs_mod', prop)}</div></div>`;
      html += `</div>`;
    });
    if (openGroupId) { html += `</div>`; openGroupId = null; }

    if (footnotes.length) {
      html += `<div class="footnotes-section"><h3>${T().footnotesHead}</h3><ol class="footnotes-list">` +
        footnotes.map(fn => `<li id="fn-item-${fn.num}">${fn.source ? `<span class="fn-source">${linkifyRefs(fn.source)}</span>` : ''}${linkifyRefs(fn.text || '')}</li>`).join('') + `</ol></div>`;
    }
    if (prop.negative_conditions && prop.negative_conditions.length) {
      html += `<details class="meta-box"><summary>${T().negCondHead(prop.negative_conditions.length)}</summary><ul>` +
        prop.negative_conditions.map(c => `<li>${linkifyRefs(c)}</li>`).join('') + `</ul></details>`;
    }
    if (prop.dependencies && ((prop.dependencies.explicit || []).length || (prop.dependencies.hidden_or_axiomatic || []).length)) {
      html += `<details class="meta-box" open><summary>${T().depsHead}</summary><ul>` +
        (prop.dependencies.explicit || []).map(d => `<li><strong>${T().usesLabel}</strong> ${linkifyRefs(d)}</li>`).join('') +
        (prop.dependencies.hidden_or_axiomatic || []).map(d => `<li><strong>${T().hiddenLabel}</strong> ${linkifyRefs(d)}</li>`).join('') + `</ul></details>`;
    }

    col.innerHTML = html;

    col.querySelectorAll('.segment-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.geom-token, .fn-ref, .prop-ref-link')) return;
        stopPlayback(); state.step = Number(card.dataset.step); renderAll();
      });
    });
    col.querySelectorAll('.fn-ref').forEach(ref => {
      ref.addEventListener('click', (e) => {
        e.stopPropagation();
        const li = document.getElementById('fn-item-' + ref.dataset.fn);
        if (li) { li.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); li.classList.add('fn-flash'); setTimeout(() => li.classList.remove('fn-flash'), 1200); }
      });
    });
    col.querySelectorAll('.geom-token').forEach(tok => {
      tok.addEventListener('mouseenter', () => { state.hoveredGeom = tok.dataset.geom; applyHighlights(); });
      tok.addEventListener('mouseleave', () => { state.hoveredGeom = null; applyHighlights(); });
      tok.addEventListener('click', (e) => {
        e.stopPropagation();
        stopPlayback();
        const gid = tok.dataset.geom;
        const card = tok.closest('.segment-card');
        const cardStep = card ? Number(card.dataset.step) : null;
        // Move visualization to the step containing this shape (or the clicked card's step!)
        const scene = state.currentScene;
        let targetStep = cardStep;
        if (scene) {
          const allEls = [...(scene.points || []), ...(scene.segments || []), ...(scene.circles || []), ...(scene.angles || []), ...(scene.polygons || [])];
          const match = allEls.find(el => el.id === gid || (el.aliases && el.aliases.some(a => a === gid || 'angle:' + a === gid)));
          if (match) {
            const visibleAtCard = cardStep !== null && match.step <= cardStep && (match.untilStep === undefined || cardStep <= match.untilStep);
            if (!visibleAtCard) targetStep = match.step;
          }
        }
        state.lockedGeom = gid;
        if (targetStep !== null && targetStep !== state.step) {
          state.step = targetStep;
          renderAll();
        } else {
          applyHighlights();
        }
      });
    });
  }

  function applyHighlights() {
    if (state.bookNum === 0) return;
    const prop = getProp(), scene = state.currentScene, active = state.hoveredGeom || state.lockedGeom;
    const textSet = new Set(), svgSet = new Set();

    if (state.hoveredAreaGroup && state.showAreaColors && scene) {
      (scene.polygons || []).forEach(poly => { if (poly.areaGroup === state.hoveredAreaGroup) { svgSet.add(poly.id); textSet.add(poly.id); } });
    }
    if (state.hoveredParallelGroup && scene) {
      (state.hoveredParallelGroup.segments || []).forEach(s => { svgSet.add(s.id); textSet.add(s.id); });
    }
    document.querySelectorAll('.area-chip').forEach(ch => ch.classList.toggle('active', ch.dataset.areaGroup === state.hoveredAreaGroup));

    const allSceneAngles = (scene && scene._allAngles) ? scene._allAngles : ((scene && scene.angles) || []);
    const expandId = (gid) => {
      textSet.add(gid); svgSet.add(gid);
      if (!scene) return;
      allSceneAngles.forEach(ang => {
        const normAliases = (ang.aliases || []).map(al => al.startsWith('angle:') ? al : 'angle:' + al);
        const allIds = [ang.id, ...normAliases];
        if (allIds.includes(gid)) { allIds.forEach(id => { textSet.add(id); svgSet.add(id); }); (ang.rays || []).forEach(r => svgSet.add(r)); }
      });
      (scene.polygons || []).forEach(poly => { if (poly.id === gid) (poly.edges || []).forEach(e => svgSet.add(e)); });
    };

    if (active) expandId(active);
    else if (scene && !state.hoveredParallelGroup) { const curSeg = prop.segments.find(s => s.step === state.step); if (curSeg && curSeg.focus) curSeg.focus.forEach(expandId); }

    document.querySelectorAll('#geom-svg .g-dyn-seg, #geom-svg .g-dyn-poly, #geom-svg .g-dyn-angle, #geom-svg .g-dyn-angle-arc, #geom-svg .g-dyn-arc').forEach(n => n.remove());
    if (scene) {
      const staticSegs = new Set((scene.segments || []).map(s => s.id));
      const staticPolys = new Set((scene.polygons || []).map(p => p.id));
      const staticAngs = new Set(allSceneAngles.flatMap(a => [a.id, ...(a.aliases || []).map(x => x.startsWith('angle:') ? x : 'angle:' + x)]));
      const ptByKey = {};
      (scene.points || []).forEach(p => { const k = p.label || p.key; if (k) ptByKey[k] = p; const idK = (p.id || '').replace('pt:', ''); if (idK) ptByKey[idK] = p; });
      const lAngles = document.getElementById('layer-angles');
      svgSet.forEach(gid => {
        if (!lAngles) return;
        if (gid.startsWith('seg:') && !staticSegs.has(gid)) {
          const raw = gid.slice(4);
          if (raw.length === 2 && ptByKey[raw[0]] && ptByKey[raw[1]]) {
            const p1 = ptByKey[raw[0]], p2 = ptByKey[raw[1]];
            lAngles.appendChild(svgEl('line', { class: 'g-dyn-seg', x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y }));
            svgSet.add('pt:' + raw[0]); svgSet.add('pt:' + raw[1]);
          }
        } else if (gid.startsWith('angle:') && !staticAngs.has(gid)) {
          const raw = gid.slice(6);
          if (raw.length === 3 && ptByKey[raw[0]] && ptByKey[raw[1]] && ptByKey[raw[2]] && GEOM.anglePaths) {
            const p1 = ptByKey[raw[0]], v = ptByKey[raw[1]], p2 = ptByKey[raw[2]];
            const { sector, arcList } = GEOM.anglePaths(v, p1, p2, 24, 1);
            lAngles.appendChild(svgEl('path', { class: 'g-dyn-angle', d: sector }));
            arcList.forEach(d => lAngles.appendChild(svgEl('path', { class: 'g-dyn-angle-arc', d })));
            lAngles.appendChild(svgEl('line', { class: 'g-dyn-seg', x1: v.x, y1: v.y, x2: p1.x, y2: p1.y }));
            lAngles.appendChild(svgEl('line', { class: 'g-dyn-seg', x1: v.x, y1: v.y, x2: p2.x, y2: p2.y }));
            svgSet.add('pt:' + raw[0]); svgSet.add('pt:' + raw[1]); svgSet.add('pt:' + raw[2]);
          }
        } else if (gid.startsWith('arc:')) {
          const raw = gid.slice(4);
          const pts = raw.split('').map(ch => ptByKey[ch]).filter(Boolean);
          const circ = (scene.circles || []).find(c => pts.every(p => Math.abs(Math.hypot(p.x - c.cx, p.y - c.cy) - c.r) < 12));
          if (circ && pts.length >= 2) {
            const pStart = pts[0], pEnd = pts[pts.length - 1];
            const a1 = Math.atan2(pStart.y - circ.cy, pStart.x - circ.cx);
            const a2 = Math.atan2(pEnd.y - circ.cy, pEnd.x - circ.cx);
            let cw = ((a2 - a1) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
            let sweep = 1, large = 0;
            if (pts.length === 3) {
              const aMid = Math.atan2(pts[1].y - circ.cy, pts[1].x - circ.cx);
              const cwMid = ((aMid - a1) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
              if (cwMid <= cw) { sweep = 1; large = cw > Math.PI ? 1 : 0; }
              else { sweep = 0; large = (2 * Math.PI - cw) > Math.PI ? 1 : 0; }
            } else {
              if (cw <= Math.PI) { sweep = 1; large = 0; }
              else { sweep = 0; large = 0; }
            }
            const d = `M ${pStart.x.toFixed(1)} ${pStart.y.toFixed(1)} A ${circ.r.toFixed(1)} ${circ.r.toFixed(1)} 0 ${large} ${sweep} ${pEnd.x.toFixed(1)} ${pEnd.y.toFixed(1)}`;
            lAngles.appendChild(svgEl('path', { class: 'g-dyn-arc', d }));
            raw.split('').forEach(ch => svgSet.add('pt:' + ch));
          }
        } else if (gid.startsWith('tri:') && !staticPolys.has(gid)) {
          const raw = gid.slice(4);
          const pts = raw.split('').map(ch => ptByKey[ch]).filter(Boolean);
          if (pts.length === raw.length && pts.length >= 3) {
            lAngles.appendChild(svgEl('polygon', { class: 'g-dyn-poly', points: pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') }));
            raw.split('').forEach(ch => svgSet.add('pt:' + ch));
          }
        }
      });
    }

    document.querySelectorAll('.geom-token').forEach(tok => tok.classList.toggle('is-highlighted', textSet.has(tok.dataset.geom)));
    document.querySelectorAll('#geom-svg [data-geom]').forEach(el => {
      const hit = svgSet.has(el.dataset.geom) || (el.dataset.aliases && el.dataset.aliases.split(',').some(a => svgSet.has(a) || svgSet.has('angle:' + a)));
      el.classList.toggle('is-highlighted', !!hit);
    });
    document.querySelectorAll('#geom-svg .g-angle-arm').forEach(arm => {
      const hit = svgSet.has(arm.dataset.angleOwner) || (arm.dataset.aliases && arm.dataset.aliases.split(',').some(a => svgSet.has(a) || svgSet.has('angle:' + a)));
      arm.classList.toggle('is-highlighted', !!hit);
    });
    document.querySelectorAll('#geom-svg .g-parallel-mark').forEach(mk => {
      const hit = state.hoveredParallelGroup && String(state.hoveredParallelGroup.groupIdx) === mk.dataset.parallelGroup;
      mk.classList.toggle('is-highlighted', !!hit);
    });

    const bar = document.getElementById('inspector-bar');
    if (state.hoveredParallelGroup) {
      const names = (state.hoveredParallelGroup.segments || []).map(s => (s.id || '').replace('seg:', '')).filter(Boolean).join(' ∥ ');
      const lbl = state.uiLang === 'en' ? 'Parallel lines' : 'Rovnoběžky';
      bar.innerHTML = `<span><strong>${lbl}: ${names}</strong></span><span style="font-size:0.71rem;opacity:0.75">${T().previewHint}</span>`;
    } else if (active) {
      const matchedAng = allSceneAngles.find(a => a.id === active || (a.aliases || []).includes(active));
      const isRt = matchedAng && (matchedAng.right || Math.abs(GEOM.norm(GEOM.sub(matchedAng.p1, matchedAng.vertex)).x * GEOM.norm(GEOM.sub(matchedAng.p2, matchedAng.vertex)).x + GEOM.norm(GEOM.sub(matchedAng.p1, matchedAng.vertex)).y * GEOM.norm(GEOM.sub(matchedAng.p2, matchedAng.vertex)).y) < 0.022);
      const desc = active.startsWith('angle:_rt')
        ? `<strong>${state.uiLang === 'en' ? 'Right angle (90°)' : 'Pravý úhel (90°)'}</strong>`
        : (describeGeomId(active, prop) + (isRt ? ' &nbsp;·&nbsp; <strong>90°</strong>' : ''));
      bar.innerHTML = `<span>${desc}</span><span style="font-size:0.71rem;opacity:0.75">${state.lockedGeom ? T().lockedHint : T().previewHint}</span>`;
    } else {
      bar.innerHTML = `<span>${T().inspectorIdle}</span>`;
    }
  }

  // Interactive DAG: 6 switchable layouts (layered, circular, force springs+damping, radial, books, topdown)
  let dagForceRaf = null;
  let dagForceState = null;

  function stopDagForce() {
    if (dagForceRaf !== null) { cancelAnimationFrame(dagForceRaf); dagForceRaf = null; }
    dagForceState = null;
  }

  function dagNodeSortKey(n) {
    const isFound = (n.kind === 'postulate' || n.kind === 'common_notion' || n.kind === 'definition');
    const numMatch = (n.id || '').match(/(\d+)$/);
    const num = numMatch ? Number(numMatch[1]) : 0;
    return (isFound ? 0 : n.book * 1000) + (isFound ? n.book * 100 : 0) + num;
  }

  function computeDagLayout(layoutId, nodes, edges, nodeW, nodeH) {
    const pos = {};
    const bgEls = [];
    let svgW = 900, svgH = 600;
    let edgePath = (p1, p2) => `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`;

    if (layoutId === 'layered') {
      const byLayer = new Map();
      nodes.forEach(n => { if (!byLayer.has(n.layer)) byLayer.set(n.layer, []); byLayer.get(n.layer).push(n); });
      const layers = [...byLayer.keys()].sort((a, b) => a - b);
      const colW = 100, rowH = 48, padX = 24, padY = 20;
      const maxPerLayer = Math.max(...layers.map(l => byLayer.get(l).length), 1);
      svgW = Math.max(700, layers.length * colW + padX * 2);
      svgH = Math.max(400, maxPerLayer * rowH + padY * 2);
      layers.forEach((l, li) => {
        const list = byLayer.get(l);
        const startY = (svgH - list.length * rowH) / 2 + rowH / 2;
        list.forEach((n, ni) => { pos[n.id] = { x: padX + li * colW + nodeW / 2, y: startY + ni * rowH }; });
      });
      edgePath = (p1, p2) => {
        const mx = (p1.x + p2.x) / 2;
        return `M ${p1.x + nodeW / 2} ${p1.y} C ${mx} ${p1.y}, ${mx} ${p2.y}, ${p2.x - nodeW / 2} ${p2.y}`;
      };
    } else if (layoutId === 'circular') {
      const sorted = [...nodes].sort((a, b) => dagNodeSortKey(a) - dagNodeSortKey(b));
      const N = Math.max(1, sorted.length);
      const R = Math.max(240, Math.min(1150, (N * 34) / (2 * Math.PI)));
      const pad = 110;
      const cx = R + pad, cy = R + pad;
      svgW = Math.round((R + pad) * 2);
      svgH = Math.round((R + pad) * 2);
      bgEls.push(svgEl('circle', { class: 'dag-ring', cx, cy, r: R }));
      const bookSpans = new Map();
      sorted.forEach((n, i) => {
        const ang = (2 * Math.PI * i) / N - Math.PI / 2;
        pos[n.id] = { x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang) };
        const bkKey = (n.kind === 'postulate' || n.kind === 'common_notion' || n.kind === 'definition') ? 0 : n.book;
        if (!bookSpans.has(bkKey)) bookSpans.set(bkKey, { min: i, max: i });
        else bookSpans.get(bkKey).max = i;
      });
      const roms = ['Základy', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
      bookSpans.forEach((sp, bkKey) => {
        const mid = (sp.min + sp.max) / 2;
        const ang = (2 * Math.PI * mid) / N - Math.PI / 2;
        const lx = cx + (R + 62) * Math.cos(ang), ly = cy + (R + 62) * Math.sin(ang);
        const t = svgEl('text', { class: 'dag-lane-label', x: lx, y: ly + 4, 'text-anchor': 'middle' });
        t.textContent = bkKey === 0 ? (state.uiLang === 'en' ? 'Found.' : 'Základy') : `${state.uiLang === 'en' ? 'Book' : 'Kniha'} ${roms[bkKey] || bkKey}`;
        bgEls.push(t);
      });
      edgePath = (p1, p2) => {
        const qx = cx + ((p1.x + p2.x) / 2 - cx) * 0.28;
        const qy = cy + ((p1.y + p2.y) / 2 - cy) * 0.28;
        return `M ${p1.x} ${p1.y} Q ${qx.toFixed(1)} ${qy.toFixed(1)}, ${p2.x} ${p2.y}`;
      };
    } else if (layoutId === 'radial') {
      const byLayer = new Map();
      nodes.forEach(n => { if (!byLayer.has(n.layer)) byLayer.set(n.layer, []); byLayer.get(n.layer).push(n); });
      const layers = [...byLayer.keys()].sort((a, b) => a - b);
      const ringStep = layers.length > 14 ? 54 : 74;
      const baseR = 90;
      const maxR = baseR + Math.max(1, layers.length - 1) * ringStep;
      const pad = 90;
      const cx = maxR + pad, cy = maxR + pad;
      svgW = Math.round((maxR + pad) * 2);
      svgH = Math.round((maxR + pad) * 2);
      layers.forEach((l, li) => {
        const list = byLayer.get(l).sort((a, b) => dagNodeSortKey(a) - dagNodeSortKey(b));
        const r = li === 0 && list.length === 1 ? 0 : baseR + li * ringStep;
        if (r > 0) {
          bgEls.push(svgEl('circle', { class: 'dag-ring', cx, cy, r }));
          const lbl = svgEl('text', { class: 'dag-lane-label', x: cx + r + 4, y: cy - 4, 'font-size': 10 });
          lbl.textContent = `L${l}`;
          bgEls.push(lbl);
        }
        list.forEach((n, ni) => {
          const ang = (2 * Math.PI * ni) / Math.max(1, list.length) - Math.PI / 2 + li * 0.14;
          pos[n.id] = { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) };
        });
      });
      edgePath = (p1, p2) => {
        const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
        const qx = mx + (cx - mx) * 0.14, qy = my + (cy - my) * 0.14;
        return `M ${p1.x} ${p1.y} Q ${qx.toFixed(1)} ${qy.toFixed(1)}, ${p2.x} ${p2.y}`;
      };
    } else if (layoutId === 'books') {
      const lanes = new Map();
      nodes.forEach(n => {
        const isFound = (n.kind === 'postulate' || n.kind === 'common_notion' || n.kind === 'definition');
        const key = isFound ? 0 : n.book;
        if (!lanes.has(key)) lanes.set(key, []);
        lanes.get(key).push(n);
      });
      const laneKeys = [...lanes.keys()].sort((a, b) => a - b);
      const colStep = 90, laneH = 74, leftLabelW = 104, padX = 28, padY = 20;
      const maxCols = Math.max(...laneKeys.map(k => lanes.get(k).length), 1);
      svgW = Math.max(820, leftLabelW + maxCols * colStep + padX * 2);
      svgH = Math.max(400, laneKeys.length * laneH + padY * 2);
      const roms = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
      laneKeys.forEach((k, li) => {
        const yTop = padY + li * laneH;
        const yMid = yTop + laneH / 2;
        bgEls.push(svgEl('rect', { class: 'dag-lane-bg' + (li % 2 ? ' alt' : ''), x: 10, y: yTop + 4, width: svgW - 20, height: laneH - 8, rx: 6 }));
        const lbl = svgEl('text', { class: 'dag-lane-label', x: 22, y: yMid + 4 });
        lbl.textContent = k === 0 ? (state.uiLang === 'en' ? 'Foundations' : 'Základy') : `${state.uiLang === 'en' ? 'Book' : 'Kniha'} ${roms[k] || k}`;
        bgEls.push(lbl);
        const list = lanes.get(k).sort((a, b) => dagNodeSortKey(a) - dagNodeSortKey(b));
        list.forEach((n, ni) => { pos[n.id] = { x: leftLabelW + ni * colStep + nodeW / 2, y: yMid }; });
      });
      edgePath = (p1, p2) => {
        if (Math.abs(p1.y - p2.y) < 4) {
          const arcH = Math.min(34, Math.max(16, Math.abs(p2.x - p1.x) * 0.14));
          return `M ${p1.x} ${p1.y - nodeH / 2} Q ${(p1.x + p2.x) / 2} ${p1.y - nodeH / 2 - arcH}, ${p2.x} ${p2.y - nodeH / 2}`;
        }
        const my = (p1.y + p2.y) / 2;
        return `M ${p1.x} ${p1.y} C ${p1.x} ${my}, ${p2.x} ${my}, ${p2.x} ${p2.y}`;
      };
    } else if (layoutId === 'topdown') {
      const byLayer = new Map();
      nodes.forEach(n => { if (!byLayer.has(n.layer)) byLayer.set(n.layer, []); byLayer.get(n.layer).push(n); });
      const layers = [...byLayer.keys()].sort((a, b) => a - b);
      // 2-pass barycentric ordering to minimize edge crossings
      const orderIdx = {};
      const parents = new Map(), children = new Map();
      edges.forEach(e => {
        if (!parents.has(e.to)) parents.set(e.to, []);
        parents.get(e.to).push(e.from);
        if (!children.has(e.from)) children.set(e.from, []);
        children.get(e.from).push(e.to);
      });
      layers.forEach(l => {
        byLayer.get(l).sort((a, b) => dagNodeSortKey(a) - dagNodeSortKey(b));
        byLayer.get(l).forEach((n, i) => { orderIdx[n.id] = i; });
      });
      for (let pass = 0; pass < 2; pass++) {
        for (let li = 1; li < layers.length; li++) {
          const list = byLayer.get(layers[li]);
          list.sort((a, b) => {
            const pa = parents.get(a.id) || [], pb = parents.get(b.id) || [];
            const ba = pa.length ? pa.reduce((s, id) => s + (orderIdx[id] ?? 0), 0) / pa.length : orderIdx[a.id];
            const bb = pb.length ? pb.reduce((s, id) => s + (orderIdx[id] ?? 0), 0) / pb.length : orderIdx[b.id];
            return ba - bb;
          });
          list.forEach((n, i) => { orderIdx[n.id] = i; });
        }
        for (let li = layers.length - 2; li >= 0; li--) {
          const list = byLayer.get(layers[li]);
          list.sort((a, b) => {
            const ca = children.get(a.id) || [], cb = children.get(b.id) || [];
            const ba = ca.length ? ca.reduce((s, id) => s + (orderIdx[id] ?? 0), 0) / ca.length : orderIdx[a.id];
            const bb = cb.length ? cb.reduce((s, id) => s + (orderIdx[id] ?? 0), 0) / cb.length : orderIdx[b.id];
            return ba - bb;
          });
          list.forEach((n, i) => { orderIdx[n.id] = i; });
        }
      }
      const colW = 90, rowH = 68, padX = 28, padY = 24;
      const maxPerLayer = Math.max(...layers.map(l => byLayer.get(l).length), 1);
      svgW = Math.max(760, maxPerLayer * colW + padX * 2);
      svgH = Math.max(460, layers.length * rowH + padY * 2);
      layers.forEach((l, li) => {
        const list = byLayer.get(l);
        const startX = (svgW - list.length * colW) / 2 + colW / 2;
        list.forEach((n, ni) => { pos[n.id] = { x: startX + ni * colW, y: padY + li * rowH + nodeH / 2 }; });
      });
      edgePath = (p1, p2) => {
        const my = (p1.y + p2.y) / 2;
        return `M ${p1.x} ${p1.y + nodeH / 2} C ${p1.x} ${my}, ${p2.x} ${my}, ${p2.x} ${p2.y - nodeH / 2}`;
      };
    } else if (layoutId === 'force') {
      const N = Math.max(1, nodes.length);
      svgW = Math.max(960, Math.round(Math.sqrt(N) * 118));
      svgH = Math.max(680, Math.round(Math.sqrt(N) * 86));
      const cx = svgW / 2, cy = svgH / 2;
      const maxL = Math.max(1, ...nodes.map(n => n.layer));
      nodes.forEach((n, i) => {
        const ang = (i * 2.39996) + (n.book * 0.7);
        const rad = 60 + Math.sqrt(i + 1) * 26;
        pos[n.id] = {
          x: Math.max(60, Math.min(svgW - 60, cx + Math.cos(ang) * rad + ((n.layer / maxL) - 0.5) * 180)),
          y: Math.max(40, Math.min(svgH - 40, cy + Math.sin(ang) * rad * 0.8))
        };
      });
      edgePath = (p1, p2) => `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }

    return { pos, svgW, svgH, bgEls, edgePath };
  }

  function updateDagInspectorAndHighlights(dag, nodes, edges, dsvg) {
    const selId = nodes.some(n => n.id === state.dagSelectedId) ? state.dagSelectedId : null;
    const inSet = new Set(), outSet = new Set();
    if (selId) {
      edges.forEach(e => { if (e.to === selId) inSet.add(e.from); if (e.from === selId) outSet.add(e.to); });
    }

    if (dsvg) {
      dsvg.querySelectorAll('.dag-edge').forEach(el => {
        const fr = el.dataset.from, to = el.dataset.to;
        el.classList.remove('is-in', 'is-out', 'is-dimmed');
        if (selId) {
          if (to === selId) el.classList.add('is-in');
          else if (fr === selId) el.classList.add('is-out');
          else el.classList.add('is-dimmed');
        }
      });
      dsvg.querySelectorAll('.dag-node').forEach(g => {
        const nid = g.dataset.nodeId;
        const kind = g.dataset.nodeKind;
        const isSel = nid === selId;
        const isSrc = !isSel && inSet.has(nid);
        const isTgt = !isSel && outSet.has(nid);
        const isRelated = !selId || isSel || isSrc || isTgt;
        g.classList.toggle('is-selected', isSel);
        g.classList.toggle('is-source', isSrc);
        g.classList.toggle('is-target', isTgt);
        g.classList.toggle('is-dimmed', !isRelated);
        const rect = g.querySelector('rect');
        if (rect) {
          const fill = isSel ? '#B06A12'
            : (kind === 'postulate' || kind === 'common_notion') ? '#D4A042'
            : kind === 'definition' ? '#8E826E'
            : kind === 'construction' ? '#1B4F8C' : '#3A4654';
          const stroke = isSel ? '#1B1A17' : (isSrc ? '#1B4F8C' : (isTgt ? '#B06A12' : '#FDFBF4'));
          const sw = isSel ? 2.8 : ((isSrc || isTgt) ? 3.2 : 1.2);
          rect.setAttribute('fill', fill);
          rect.setAttribute('stroke', stroke);
          rect.setAttribute('stroke-width', sw);
        }
      });
    }

    const insp = document.getElementById('dag-inspector');
    const selNode = dag.nodes.find(n => n.id === selId);
    if (!selNode) {
      insp.innerHTML = `<p style="color:var(--ink-muted)">${T().dagHint}</p>`;
      return;
    }
    const prev = BUNDLE.svgPreviews[selNode.id];
    const title = state.uiLang === 'en' ? selNode.title_en : selNode.title_cs;
    const inChips = [...inSet].map(id => `<button class="dag-chip in" data-dag-pick="${id}">${id}</button>`).join('') || `<span style="color:var(--ink-muted)">${T().dagNone}</span>`;
    const outChips = [...outSet].map(id => `<button class="dag-chip out" data-dag-pick="${id}">${id}</button>`).join('') || `<span style="color:var(--ink-muted)">${T().dagNone}</span>`;
    const isAncActive = state.dagAncestorsOf === selNode.id;
    const hasAnc = inSet.size > 0 || isAncActive;
    const ancBtnHtml = hasAnc
      ? `<button class="btn${isAncActive ? ' active' : ''}" id="dag-anc-btn" style="width:100%;padding:6px;margin-bottom:10px">${isAncActive ? T().dagAncReset : T().dagAncBtn(selNode.short_id || selNode.id)}</button>`
      : '';
    insp.innerHTML =
      `<h3>${selNode.short_id || selNode.id}</h3>` +
      `<div class="dag-insp-title">${title}</div>` +
      (prev ? `<div class="dag-insp-svg">${prev.svg}</div>` : '') +
      `<button class="btn primary" id="dag-jump-btn" style="width:100%;padding:7px;margin-bottom:${hasAnc ? 6 : 12}px">${T().dagOpenBtn}</button>` +
      ancBtnHtml +
      `<div><strong>${T().dagDependsOn}</strong></div><div class="dag-chip-list">${inChips}</div>` +
      `<div><strong>${T().dagUsedBy}</strong></div><div class="dag-chip-list">${outChips}</div>`;

    insp.querySelectorAll('[data-dag-pick]').forEach(btn => {
      btn.onclick = () => {
        state.dagSelectedId = btn.dataset.dagPick;
        if (state.dagLayout === 'force' && dagForceState) updateDagInspectorAndHighlights(dag, nodes, edges, dsvg);
        else renderDagModal();
      };
    });
    const ancBtn = document.getElementById('dag-anc-btn');
    if (ancBtn) {
      ancBtn.onclick = () => {
        state.dagAncestorsOf = isAncActive ? null : selNode.id;
        renderDagModal();
      };
    }
    document.getElementById('dag-jump-btn').onclick = () => {
      stopDagForce();
      document.getElementById('dag-modal').classList.remove('visible');
      if (selNode.kind === 'construction' || selNode.kind === 'theorem') jumpToPropById(selNode.id);
      else jumpToFoundation(selNode.id);
    };
  }

  function startDagForceSimulation(nodes, edges, pos, svgW, svgH, nodeW, nodeH, nodeEls, edgeEls) {
    stopDagForce();
    const vel = {};
    nodes.forEach(n => { vel[n.id] = { vx: 0, vy: 0 }; });
    const sim = {
      nodes, edges, pos, vel, svgW, svgH, nodeW, nodeH, nodeEls, edgeEls,
      draggingId: null, active: true, steps: 0
    };
    dagForceState = sim;

    const kRep = 4200;
    const kSpring = 0.036;
    const restLen = nodes.length > 120 ? 112 : 128;
    const kGrav = 0.0065;
    const damping = 0.84;
    const cx = svgW / 2, cy = svgH / 2;

    function tick() {
      if (!sim.active || dagForceState !== sim) return;
      const N = nodes.length;
      // 1. Coulomb node-node repulsion
      for (let i = 0; i < N; i++) {
        const a = nodes[i], pa = pos[a.id], va = vel[a.id];
        for (let j = i + 1; j < N; j++) {
          const b = nodes[j], pb = pos[b.id], vb = vel[b.id];
          let dx = pb.x - pa.x, dy = pb.y - pa.y;
          let d2 = dx * dx + dy * dy;
          if (d2 < 1) { dx = (Math.random() - 0.5) * 4; dy = (Math.random() - 0.5) * 4; d2 = 16; }
          if (d2 > 160000) continue; // cutoff at 400px for speed
          const d = Math.sqrt(d2);
          const f = kRep / Math.max(900, d2);
          const fx = (dx / d) * f, fy = (dy / d) * f;
          va.vx -= fx; va.vy -= fy;
          vb.vx += fx; vb.vy += fy;
        }
      }
      // 2. Hooke springs along edges
      for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        const p1 = pos[e.from], p2 = pos[e.to];
        if (!p1 || !p2) continue;
        const dx = p2.x - p1.x, dy = p2.y - p1.y;
        const d = Math.hypot(dx, dy) || 1;
        const f = kSpring * (d - restLen);
        const fx = (dx / d) * f, fy = (dy / d) * f;
        vel[e.from].vx += fx; vel[e.from].vy += fy;
        vel[e.to].vx -= fx; vel[e.to].vy -= fy;
      }
      // 3. Center gravity + velocity damping + clamp
      let maxSpeed = 0;
      for (let i = 0; i < N; i++) {
        const id = nodes[i].id, p = pos[id], v = vel[id];
        if (sim.draggingId === id) { v.vx = 0; v.vy = 0; continue; }
        v.vx = (v.vx + (cx - p.x) * kGrav) * damping;
        v.vy = (v.vy + (cy - p.y) * kGrav) * damping;
        const spd = Math.hypot(v.vx, v.vy);
        if (spd > 24) { v.vx = (v.vx / spd) * 24; v.vy = (v.vy / spd) * 24; }
        p.x = Math.max(nodeW / 2 + 16, Math.min(svgW - nodeW / 2 - 16, p.x + v.vx));
        p.y = Math.max(nodeH / 2 + 16, Math.min(svgH - nodeH / 2 - 16, p.y + v.vy));
        if (spd > maxSpeed) maxSpeed = spd;
      }
      // 4. Update DOM transforms & edge paths
      for (let i = 0; i < N; i++) {
        const id = nodes[i].id, p = pos[id], g = nodeEls[id];
        if (g) g.setAttribute('transform', `translate(${(p.x - nodeW / 2).toFixed(1)}, ${(p.y - nodeH / 2).toFixed(1)})`);
      }
      for (let i = 0; i < edgeEls.length; i++) {
        const item = edgeEls[i];
        const p1 = pos[item.from], p2 = pos[item.to];
        if (p1 && p2) item.el.setAttribute('d', `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`);
      }
      sim.steps += 1;
      if (sim.draggingId || maxSpeed > 0.14 || sim.steps < 30) {
        dagForceRaf = requestAnimationFrame(tick);
      } else {
        dagForceRaf = null;
      }
    }

    sim.wake = () => {
      if (dagForceRaf === null && sim.active) dagForceRaf = requestAnimationFrame(tick);
    };
    sim.reheat = () => {
      nodes.forEach(n => {
        vel[n.id].vx += (Math.random() - 0.5) * 22;
        vel[n.id].vy += (Math.random() - 0.5) * 22;
      });
      sim.steps = 0;
      sim.wake();
    };
    dagForceRaf = requestAnimationFrame(tick);
  }

  function renderDagModal() {
    stopDagForce();
    const dag = BUNDLE.dag;
    if (!dag) return;
    const curProp = getProp();
    const curId = curProp ? curProp.id : 'I.47';
    if (!state.dagSelectedId) state.dagSelectedId = curId;

    document.getElementById('dag-title').textContent = T().dagTitle;
    document.getElementById('dag-close').textContent = T().dagClose;

    const filters = document.getElementById('dag-filters');
    filters.innerHTML = '';
    const loadedBooks = Object.keys(BUNDLE.books).map(Number).sort((a, b) => a - b);
    const maxBkNum = loadedBooks.length ? loadedBooks[loadedBooks.length - 1] : 1;
    const maxBkRom = BOOK_INT_TO_ROM[maxBkNum] || String(maxBkNum);

    const flbl = document.createElement('label');
    flbl.className = 'dag-filter-label';
    flbl.setAttribute('for', 'dag-scope-select');
    flbl.textContent = T().dagFilterLabel;
    filters.appendChild(flbl);

    const sel = document.createElement('select');
    sel.id = 'dag-scope-select';
    sel.className = 'dag-filter-select';
    const addOpt = (parent, val, txt) => {
      const o = document.createElement('option');
      o.value = val; o.textContent = txt;
      if (state.dagFilter === val) o.selected = true;
      parent.appendChild(o);
    };
    addOpt(sel, 'all', T().dagAll(maxBkRom));

    const grpEl = document.createElement('optgroup');
    grpEl.label = T().dagGrpLabel;
    if (loadedBooks.some(b => b >= 1 && b <= 4)) addOpt(grpEl, 'grp:1-4', T().dagGrp14);
    if (loadedBooks.some(b => b >= 5 && b <= 6)) addOpt(grpEl, 'grp:5-6', T().dagGrp56);
    if (loadedBooks.some(b => b >= 7 && b <= 9)) addOpt(grpEl, 'grp:7-9', T().dagGrp79);
    if (loadedBooks.some(b => b >= 10 && b <= 13)) addOpt(grpEl, 'grp:10-13', T().dagGrp1013);
    if (grpEl.children.length) sel.appendChild(grpEl);

    const bksEl = document.createElement('optgroup');
    bksEl.label = T().dagBooksLabel;
    loadedBooks.forEach(n => addOpt(bksEl, 'b' + n, T().bookLabel(n)));
    sel.appendChild(bksEl);

    sel.onchange = () => {
      state.dagFilter = sel.value;
      state.dagAncestorsOf = null;
      renderDagModal();
    };
    filters.appendChild(sel);

    if (state.dagAncestorsOf) {
      const pill = document.createElement('button');
      pill.className = 'btn active dag-anc-pill';
      pill.textContent = T().dagAncBadge(state.dagAncestorsOf);
      pill.onclick = () => { state.dagAncestorsOf = null; renderDagModal(); };
      filters.appendChild(pill);
    }

    // Layout switcher bar (6 layouts + Reheat button for Force layout)
    const layoutBar = document.getElementById('dag-layout-bar');
    if (layoutBar) {
      layoutBar.innerHTML = '';
      const lblSpan = document.createElement('span');
      lblSpan.className = 'dag-layout-label';
      lblSpan.textContent = T().dagLayoutLabel;
      layoutBar.appendChild(lblSpan);
      const layouts = T().dagLayouts || [];
      let activeDesc = '';
      layouts.forEach(lay => {
        const b = document.createElement('button');
        b.className = 'btn' + (state.dagLayout === lay.id ? ' active' : '');
        b.textContent = lay.label;
        b.title = lay.desc;
        if (state.dagLayout === lay.id) activeDesc = lay.desc;
        b.onclick = () => {
          state.dagLayout = lay.id;
          state.dagZoom = 1;
          renderDagModal();
        };
        layoutBar.appendChild(b);
      });
      if (state.dagLayout === 'force') {
        const reheatBtn = document.createElement('button');
        reheatBtn.className = 'btn';
        reheatBtn.id = 'dag-reheat-btn';
        reheatBtn.textContent = T().dagReheat;
        reheatBtn.onclick = () => { if (dagForceState) dagForceState.reheat(); };
        layoutBar.appendChild(reheatBtn);
      }
      if (activeDesc) {
        const descSpan = document.createElement('span');
        descSpan.className = 'dag-layout-desc';
        descSpan.textContent = activeDesc;
        layoutBar.appendChild(descSpan);
      }
    }

    document.getElementById('dag-legend').innerHTML =
      `<span class="dag-leg-item"><span class="dag-swatch" style="background:#D4A042"></span>${T().dagLegPost}</span>` +
      `<span class="dag-leg-item"><span class="dag-swatch" style="background:#8E826E"></span>${T().dagLegDef}</span>` +
      `<span class="dag-leg-item"><span class="dag-swatch" style="background:#1B4F8C"></span>${T().dagLegConstr}</span>` +
      `<span class="dag-leg-item"><span class="dag-swatch" style="background:#3A4654"></span>${T().dagLegThm}</span>` +
      `<span class="dag-leg-item"><span class="dag-swatch" style="background:#B06A12"></span>${T().dagLegSel}</span>` +
      `<span class="dag-leg-item"><span class="dag-swatch" style="background:#1B4F8C;height:4px"></span>${T().dagLegIn}</span>` +
      `<span class="dag-leg-item"><span class="dag-swatch" style="background:#B06A12;height:4px"></span>${T().dagLegOut}</span>`;

    let nodes = dag.nodes, edges = dag.edges;
    if (state.dagAncestorsOf) {
      const keep = new Set([state.dagAncestorsOf]);
      let changed = true;
      while (changed) { changed = false; edges.forEach(e => { if (keep.has(e.to) && !keep.has(e.from)) { keep.add(e.from); changed = true; } }); }
      nodes = nodes.filter(n => keep.has(n.id));
      edges = edges.filter(e => keep.has(e.from) && keep.has(e.to));
    } else if (state.dagFilter === 'b1') {
      const keep = new Set(nodes.filter(n => n.book === 1).map(n => n.id));
      nodes = nodes.filter(n => keep.has(n.id));
      edges = edges.filter(e => keep.has(e.from) && keep.has(e.to));
    } else if (/^b\d{1,2}$/.test(state.dagFilter)) {
      const targetBk = Number(state.dagFilter.slice(1));
      const keep = new Set(nodes.filter(n => n.book === targetBk).map(n => n.id));
      edges.forEach(e => { if (keep.has(e.to)) keep.add(e.from); });
      nodes = nodes.filter(n => keep.has(n.id));
      edges = edges.filter(e => keep.has(e.from) && keep.has(e.to));
    } else if (state.dagFilter.startsWith('grp:')) {
      const [lo, hi] = state.dagFilter.slice(4).split('-').map(Number);
      const keep = new Set(nodes.filter(n => n.book >= lo && n.book <= hi).map(n => n.id));
      edges.forEach(e => { if (keep.has(e.to)) keep.add(e.from); });
      nodes = nodes.filter(n => keep.has(n.id));
      edges = edges.filter(e => keep.has(e.from) && keep.has(e.to));
    }

    const nodeW = 76, nodeH = 28;
    const { pos, svgW, svgH, bgEls, edgePath } = computeDagLayout(state.dagLayout || 'layered', nodes, edges, nodeW, nodeH);

    const container = document.getElementById('dag-body');
    container.innerHTML = '';
    state.dagBaseSize = { w: svgW, h: svgH };
    const dsvg = svgEl('svg', {
      id: 'dag-svg',
      width: Math.round(svgW * state.dagZoom),
      height: Math.round(svgH * state.dagZoom),
      viewBox: `0 0 ${svgW} ${svgH}`
    });
    const dagResetBtn = document.getElementById('dag-zoom-reset');
    if (dagResetBtn) dagResetBtn.textContent = Math.round(state.dagZoom * 100) + '%';
    const gBg = svgEl('g'), gEdges = svgEl('g'), gNodes = svgEl('g');
    bgEls.forEach(el => gBg.appendChild(el));
    dsvg.appendChild(gBg); dsvg.appendChild(gEdges); dsvg.appendChild(gNodes);

    const edgeEls = [];
    edges.forEach(e => {
      const p1 = pos[e.from], p2 = pos[e.to];
      if (!p1 || !p2) return;
      const el = svgEl('path', { class: 'dag-edge', d: edgePath(p1, p2) });
      el.dataset.from = e.from; el.dataset.to = e.to;
      gEdges.appendChild(el);
      edgeEls.push({ from: e.from, to: e.to, el });
    });

    const nodeEls = {};
    const isForce = state.dagLayout === 'force';
    nodes.forEach(n => {
      const p = pos[n.id];
      const g = svgEl('g', {
        class: 'dag-node' + (isForce ? ' is-draggable' : ''),
        transform: `translate(${(p.x - nodeW / 2).toFixed(1)}, ${(p.y - nodeH / 2).toFixed(1)})`
      });
      g.dataset.nodeId = n.id;
      g.dataset.nodeKind = n.kind;
      g.appendChild(svgEl('rect', { width: nodeW, height: nodeH, rx: 5, fill: '#3A4654', stroke: '#FDFBF4', 'stroke-width': 1.2 }));
      const txt = svgEl('text', { x: nodeW / 2, y: nodeH / 2 + 4, 'text-anchor': 'middle', fill: '#FDFBF4', 'font-family': 'Inter, sans-serif', 'font-size': 11, 'font-weight': 700 });
      txt.textContent = n.short_id || n.id;
      g.appendChild(txt);
      let nodeDragged = false;
      if (isForce) {
        g.addEventListener('pointerdown', (ev) => {
          ev.stopPropagation();
          if (!dagForceState) return;
          nodeDragged = false;
          const sx = ev.clientX, sy = ev.clientY;
          const rect = dsvg.getBoundingClientRect();
          dagForceState.draggingId = n.id;
          g.classList.add('is-dragging');
          dagForceState.wake();
          const onMove = (mv) => {
            if (Math.hypot(mv.clientX - sx, mv.clientY - sy) > 4) nodeDragged = true;
            if (!dagForceState || dagForceState.draggingId !== n.id) return;
            const nx = ((mv.clientX - rect.left) / rect.width) * svgW;
            const ny = ((mv.clientY - rect.top) / rect.height) * svgH;
            pos[n.id].x = Math.max(nodeW / 2 + 12, Math.min(svgW - nodeW / 2 - 12, nx));
            pos[n.id].y = Math.max(nodeH / 2 + 12, Math.min(svgH - nodeH / 2 - 12, ny));
            dagForceState.wake();
          };
          const onUp = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            g.classList.remove('is-dragging');
            if (dagForceState && dagForceState.draggingId === n.id) dagForceState.draggingId = null;
          };
          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
        });
      }
      g.addEventListener('click', (ev) => {
        if (dagDidPan || nodeDragged) return;
        ev.stopPropagation();
        state.dagSelectedId = n.id;
        updateDagInspectorAndHighlights(dag, nodes, edges, dsvg);
      });
      gNodes.appendChild(g);
      nodeEls[n.id] = g;
    });
    container.appendChild(dsvg);

    updateDagInspectorAndHighlights(dag, nodes, edges, dsvg);
    if (isForce) {
      startDagForceSimulation(nodes, edges, pos, svgW, svgH, nodeW, nodeH, nodeEls, edgeEls);
    }
  }

  // Hover preview popup on text links
  const popup = document.getElementById('prop-preview-popup');
  function positionPopup(e) {
    const pad = 14, w = 296, h = 290;
    let x = e.clientX + 16, y = e.clientY + 16;
    if (x + w + pad > window.innerWidth) x = Math.max(pad, e.clientX - w - 16);
    if (y + h + pad > window.innerHeight) y = Math.max(pad, e.clientY - h - 16);
    popup.style.left = x + 'px'; popup.style.top = y + 'px';
  }
  function hidePreviewPopup() { popup.classList.remove('visible'); }
  function showPreviewPopup(id, kind, e) {
    if (kind === 'found') {
      const fid = canonFoundId(id);
      const it = fid ? FOUNDATION_MAP[fid] : null; if (!it) return;
      const prev = BUNDLE.svgPreviews[fid] || BUNDLE.svgPreviews[id];
      const body = state.uiLang === 'en' ? it.en : (it.cs_mod || it.cs);
      popup.innerHTML =
        `<div class="prop-preview-head"><span class="prop-preview-id found">${it.short_id || it.id}</span></div>` +
        (prev ? `<div class="prop-preview-svg" style="margin-bottom:6px">${prev.svg}</div>` : '') +
        `<div class="prop-preview-body">${body}</div>` +
        `<div class="prop-preview-foot">${T().popupJumpFound}</div>`;
    } else {
      const prev = BUNDLE.svgPreviews[id];
      const romBk = id.split('.')[0];
      const bkNum = romanToInt(romBk);
      const propObj = (BUNDLE.books[String(bkNum)]?.propositions || []).find(p => p.id === id);
      if (!prev && !propObj) return;
      const title = propObj ? (state.uiLang === 'en' ? propObj.title_en : propObj.title_cs) : prev.title_cs;
      const foot = bkNum === state.bookNum ? T().popupJumpHere : T().popupJumpBook(romBk);
      popup.innerHTML =
        `<div class="prop-preview-head"><span class="prop-preview-id">${id}</span><span class="prop-preview-title">${title}</span></div>` +
        (prev ? `<div class="prop-preview-svg">${prev.svg}</div>` : '') +
        `<div class="prop-preview-foot">${foot}</div>`;
    }
    positionPopup(e); popup.classList.add('visible');
  }

  document.addEventListener('click', (e) => {
    const lnk = e.target.closest('.prop-ref-link');
    if (!lnk) return;
    e.preventDefault(); e.stopPropagation(); hidePreviewPopup();
    if (lnk.dataset.foundJump) jumpToFoundation(lnk.dataset.foundJump);
    else if (lnk.dataset.propJump) jumpToPropById(lnk.dataset.propJump);
  });

  let activeHoverLink = null;
  document.addEventListener('mouseover', (e) => {
    const lnk = e.target.closest('.prop-ref-link');
    if (!lnk) return;
    activeHoverLink = lnk;
    if (lnk.dataset.foundJump) showPreviewPopup(lnk.dataset.foundJump, 'found', e);
    else if (lnk.dataset.propJump) showPreviewPopup(lnk.dataset.propJump, 'prop', e);
  });
  document.addEventListener('mousemove', (e) => { if (activeHoverLink && popup.classList.contains('visible')) positionPopup(e); });
  document.addEventListener('mouseout', (e) => { if (activeHoverLink && (!e.relatedTarget || !activeHoverLink.contains(e.relatedTarget))) { activeHoverLink = null; hidePreviewPopup(); } });

  // Events: book select, search form, carousel arrows + DnD drag-to-scroll, DAG drag-to-pan
  document.getElementById('book-select').addEventListener('change', (e) => {
    stopPlayback();
    state.searchMode = false;
    state.activeSection = 'all';
    state.bookNum = Number(e.target.value);
    state.propIdx = 0;
    state.step = state.bookNum === 0 ? 0 : maxStep(getProp());
    state.hoveredGeom = null; state.lockedGeom = null; state.hoveredAreaGroup = null;
    resetCanvasZoom();
    resetCam3D();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  document.getElementById('search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('search-input').value.trim();
    if (!q) { state.searchMode = false; renderAll(); return; }
    stopPlayback();
    state.searchMode = true;
    state.searchQuery = q;
    state.searchPreviewId = null;
    renderAll();
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  document.getElementById('carousel-left').onclick = () => { document.getElementById('chapter-carousel').scrollBy({ left: -280, behavior: 'smooth' }); };
  document.getElementById('carousel-right').onclick = () => { document.getElementById('chapter-carousel').scrollBy({ left: 280, behavior: 'smooth' }); };

  // DnD drag-to-scroll gesture on chapter carousel (6px threshold preserves normal button clicks!)
  (function initCarouselDnD() {
    const car = document.getElementById('chapter-carousel');
    let down = false, startX = 0, startLeft = 0, dragged = false;
    car.addEventListener('pointerdown', (e) => {
      down = true; dragged = false; startX = e.clientX; startLeft = car.scrollLeft;
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) {
        dragged = true;
        car.classList.add('is-dragging');
        car.scrollLeft = startLeft - dx;
      }
    });
    window.addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      car.classList.remove('is-dragging');
      if (dragged) {
        const blockClick = (ev) => { ev.preventDefault(); ev.stopPropagation(); };
        car.addEventListener('click', blockClick, { capture: true, once: true });
        setTimeout(() => car.removeEventListener('click', blockClick, { capture: true }), 50);
      }
    });
  })();

  // DnD drag-to-pan gesture on empty space inside DAG canvas (#dag-body)
  let dagDidPan = false;
  (function initDagPan() {
    const body = document.getElementById('dag-body');
    let down = false, sx = 0, sy = 0, sl = 0, st = 0;
    body.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.dag-node')) return; // pan only when dragging on empty canvas!
      down = true; dagDidPan = false;
      sx = e.clientX; sy = e.clientY; sl = body.scrollLeft; st = body.scrollTop;
      body.classList.add('is-panning');
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dagDidPan = true;
      body.scrollLeft = sl - dx;
      body.scrollTop = st - dy;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      body.classList.remove('is-panning');
      setTimeout(() => { dagDidPan = false; }, 30);
    });
  })();

  // Zoom & pan helpers for main geometry canvas (#geom-svg) and DAG modal (#dag-svg)
  const svg = document.getElementById('geom-svg');
  function applyCanvasViewBox() {
    const z = state.canvasZoom;
    svg.setAttribute('viewBox', `${z.x.toFixed(1)} ${z.y.toFixed(1)} ${z.w.toFixed(1)} ${z.h.toFixed(1)}`);
    const btn = document.getElementById('btn-zoom-reset');
    if (btn) btn.textContent = Math.round((560 / z.w) * 100) + '%';
  }
  function clampCanvasPan(z) {
    z.x = Math.max(-z.w * 0.55, Math.min(560 - z.w * 0.45, z.x));
    z.y = Math.max(-z.h * 0.55, Math.min(440 - z.h * 0.45, z.y));
  }
  function zoomCanvas(factor, pivotX, pivotY) {
    const z = state.canvasZoom;
    const curScale = 560 / z.w;
    const newScale = Math.max(0.45, Math.min(4.0, curScale * factor));
    const newW = 560 / newScale;
    const newH = 440 / newScale;
    const px = pivotX !== undefined ? pivotX : z.x + z.w / 2;
    const py = pivotY !== undefined ? pivotY : z.y + z.h / 2;
    const rx = (px - z.x) / z.w;
    const ry = (py - z.y) / z.h;
    z.w = newW; z.h = newH;
    z.x = px - rx * newW;
    z.y = py - ry * newH;
    clampCanvasPan(z);
    applyCanvasViewBox();
  }
  function resetCanvasZoom() {
    state.canvasZoom = { x: 0, y: 0, w: 560, h: 440 };
    applyCanvasViewBox();
  }
  function resetCam3D() {
    const def = (GEOM && GEOM.DEFAULT_CAM3D) ? GEOM.DEFAULT_CAM3D : { yaw: -0.48, pitch: 0.34 };
    state.cam3D = { yaw: def.yaw, pitch: def.pitch };
  }
  function nudgeCam3D(dYaw, dPitch) {
    state.cam3D.yaw += dYaw;
    state.cam3D.pitch = Math.max(-1.38, Math.min(1.38, state.cam3D.pitch + dPitch));
    renderGeometry();
  }

  function setDagZoom(newZoom, clientX, clientY) {
    const body = document.getElementById('dag-body');
    const dsvg = document.getElementById('dag-svg');
    if (!body || !dsvg) return;
    const oldZoom = state.dagZoom || 1;
    const clamped = Math.max(0.35, Math.min(3.0, newZoom));
    const rect = body.getBoundingClientRect();
    const ox = clientX !== undefined ? (clientX - rect.left) : rect.width / 2;
    const oy = clientY !== undefined ? (clientY - rect.top) : rect.height / 2;
    const contentX = (body.scrollLeft + ox) / oldZoom;
    const contentY = (body.scrollTop + oy) / oldZoom;
    state.dagZoom = clamped;
    dsvg.setAttribute('width', Math.round(state.dagBaseSize.w * clamped));
    dsvg.setAttribute('height', Math.round(state.dagBaseSize.h * clamped));
    body.scrollLeft = contentX * clamped - ox;
    body.scrollTop = contentY * clamped - oy;
    const btnR = document.getElementById('dag-zoom-reset');
    if (btnR) btnR.textContent = Math.round(clamped * 100) + '%';
  }

  // Wheel zoom & background drag-to-pan on main geometry SVG
  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = svg.getBoundingClientRect();
    const z = state.canvasZoom;
    const px = z.x + ((e.clientX - rect.left) / rect.width) * z.w;
    const py = z.y + ((e.clientY - rect.top) / rect.height) * z.h;
    zoomCanvas(e.deltaY < 0 ? 1.15 : 1 / 1.15, px, py);
  }, { passive: false });

  let canvasPan = null, canvasOrbit = null, canvasDidPan = false;
  svg.addEventListener('pointerdown', (e) => {
    if (state.dragging || e.target.closest('.g-pt-dot.draggable')) return;
    canvasDidPan = false;
    if (state.currentScene && state.currentScene.is3D && !e.shiftKey) {
      canvasOrbit = { sx: e.clientX, sy: e.clientY, yaw0: state.cam3D.yaw, pitch0: state.cam3D.pitch };
      svg.classList.add('is-panning');
      return;
    }
    canvasPan = { sx: e.clientX, sy: e.clientY, vx: state.canvasZoom.x, vy: state.canvasZoom.y };
    svg.classList.add('is-panning');
  });
  window.addEventListener('pointermove', (e) => {
    if (canvasOrbit) {
      const dx = e.clientX - canvasOrbit.sx, dy = e.clientY - canvasOrbit.sy;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) canvasDidPan = true;
      state.cam3D.yaw = canvasOrbit.yaw0 + dx * 0.011;
      state.cam3D.pitch = Math.max(-1.38, Math.min(1.38, canvasOrbit.pitch0 + dy * 0.011));
      renderGeometry();
      return;
    }
    if (!canvasPan) return;
    const dx = e.clientX - canvasPan.sx, dy = e.clientY - canvasPan.sy;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) canvasDidPan = true;
    const rect = svg.getBoundingClientRect();
    const z = state.canvasZoom;
    z.x = canvasPan.vx - dx * (z.w / rect.width);
    z.y = canvasPan.vy - dy * (z.h / rect.height);
    clampCanvasPan(z);
    applyCanvasViewBox();
  });
  window.addEventListener('pointerup', () => {
    if (canvasOrbit) {
      canvasOrbit = null;
      svg.classList.remove('is-panning');
      setTimeout(() => { canvasDidPan = false; }, 30);
    }
    if (canvasPan) {
      canvasPan = null;
      svg.classList.remove('is-panning');
      setTimeout(() => { canvasDidPan = false; }, 30);
    }
  });

  // Wheel zoom on Dependency DAG modal
  document.getElementById('dag-body').addEventListener('wheel', (e) => {
    e.preventDefault();
    setDagZoom((state.dagZoom || 1) * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY);
  }, { passive: false });
  document.getElementById('dag-zoom-in').onclick = () => setDagZoom((state.dagZoom || 1) * 1.25);
  document.getElementById('dag-zoom-out').onclick = () => setDagZoom((state.dagZoom || 1) / 1.25);
  document.getElementById('dag-zoom-reset').onclick = () => setDagZoom(1);

  document.getElementById('btn-zoom-in').onclick = () => zoomCanvas(1.25);
  document.getElementById('btn-zoom-out').onclick = () => zoomCanvas(1 / 1.25);
  document.getElementById('btn-zoom-reset').onclick = () => resetCanvasZoom();
  document.getElementById('btn-rot-left').onclick = () => nudgeCam3D(-0.35, 0);
  document.getElementById('btn-rot-right').onclick = () => nudgeCam3D(0.35, 0);
  document.getElementById('btn-rot-up').onclick = () => nudgeCam3D(0, 0.25);
  document.getElementById('btn-rot-down').onclick = () => nudgeCam3D(0, -0.25);
  document.getElementById('btn-3d-reset').onclick = () => { resetCam3D(); resetCanvasZoom(); renderGeometry(); };

  svg.addEventListener('pointermove', (e) => {
    if (!state.dragging) return;
    const rect = svg.getBoundingClientRect();
    const z = state.canvasZoom;
    const x = Math.max(25, Math.min(535, z.x + ((e.clientX - rect.left) / rect.width) * z.w));
    const y = Math.max(25, Math.min(415, z.y + ((e.clientY - rect.top) / rect.height) * z.h));
    const ctf = state.currentScene && state.currentScene._circleTf;
    if (state.dragging.mode === 'circle-center' && ctf) {
      const tf = state.circleTfs[state.dragging.propId] || (state.circleTfs[state.dragging.propId] = { dx: 0, dy: 0, scale: 1, handleAngle: -Math.PI / 6 });
      tf.dx = Math.max(-160, Math.min(160, x - ctf.cx0));
      tf.dy = Math.max(-130, Math.min(130, y - ctf.cy0));
      renderGeometry();
      return;
    }
    if (state.dragging.mode === 'circle-radius' && ctf) {
      const tf = state.circleTfs[state.dragging.propId] || (state.circleTfs[state.dragging.propId] = { dx: 0, dy: 0, scale: 1, handleAngle: -Math.PI / 6 });
      const cx = ctf.cx0 + tf.dx, cy = ctf.cy0 + tf.dy;
      const distR = Math.hypot(x - cx, y - cy);
      tf.scale = Math.max(0.45, Math.min(1.45, distR / (ctf.r0 || 100)));
      tf.handleAngle = Math.atan2(y - cy, x - cx);
      renderGeometry();
      return;
    }
    const fp = getFreePoints(state.dragging.propId);
    if (fp[state.dragging.key]) {
      if (ctf) {
        const tf = ctf.tf;
        fp[state.dragging.key] = {
          x: ctf.cx0 + (x - ctf.cx0 - tf.dx) / (tf.scale || 1),
          y: ctf.cy0 + (y - ctf.cy0 - tf.dy) / (tf.scale || 1)
        };
      } else {
        fp[state.dragging.key] = { x, y };
      }
      renderGeometry();
    }
  });
  window.addEventListener('pointerup', () => { state.dragging = null; });
  svg.addEventListener('click', () => { if (!canvasDidPan && state.lockedGeom) { state.lockedGeom = null; applyHighlights(); } });

  document.getElementById('ui-cs').onclick = () => { state.uiLang = 'cs'; document.getElementById('ui-cs').classList.add('active'); document.getElementById('ui-en').classList.remove('active'); renderAll(); };
  document.getElementById('ui-en').onclick = () => { state.uiLang = 'en'; document.getElementById('ui-en').classList.add('active'); document.getElementById('ui-cs').classList.remove('active'); renderAll(); };

  ['grc', 'grc_lat', 'en', 'cs', 'cs_mod'].forEach(lang => {
    const btn = document.getElementById('toggle-' + lang);
    btn.onclick = () => {
      if (state.langs[lang] && Object.values(state.langs).filter(Boolean).length === 1) return;
      state.langs[lang] = !state.langs[lang]; btn.classList.toggle('active', state.langs[lang]); renderText(); applyHighlights();
    };
  });

  document.getElementById('labels-lat').onclick = () => { state.labelScript = 'lat'; document.getElementById('labels-lat').classList.add('active'); document.getElementById('labels-grc').classList.remove('active'); renderGeometry(); };
  document.getElementById('labels-grc').onclick = () => { state.labelScript = 'grc'; document.getElementById('labels-grc').classList.add('active'); document.getElementById('labels-lat').classList.remove('active'); renderGeometry(); };

  document.getElementById('btn-play').onclick = () => {
    if (state.playTimer) { stopPlayback(); return; }
    const maxS = maxStep(getProp());
    if (state.step >= maxS) { state.step = maxS > 1 ? 1 : 0; renderAll(); scrollToActiveSegment(); }
    const bp = document.getElementById('btn-play'); bp.textContent = T().pauseBtn; bp.classList.add('active');
    state.playTimer = setInterval(() => {
      if (state.step >= maxStep(getProp())) { stopPlayback(); return; }
      state.step += 1; renderAll(); scrollToActiveSegment();
    }, 2400);
  };
  document.getElementById('btn-prev').onclick = () => { stopPlayback(); state.step = Math.max(0, state.step - 1); renderAll(); scrollToActiveSegment(); };
  document.getElementById('btn-next').onclick = () => { stopPlayback(); state.step = Math.min(maxStep(getProp()), state.step + 1); renderAll(); scrollToActiveSegment(); };
  document.getElementById('btn-all').onclick = () => { stopPlayback(); state.step = maxStep(getProp()); renderAll(); };
  document.getElementById('btn-areas').onclick = (e) => { state.showAreaColors = !state.showAreaColors; e.target.classList.toggle('active', state.showAreaColors); renderGeometry(); };
  document.getElementById('btn-reset').onclick = () => {
    resetCanvasZoom();
    resetCam3D();
    if (getProp()) { delete state.freePoints[getProp().id]; delete state.circleTfs[getProp().id]; renderGeometry(); }
  };

  // SVG & PNG Downloads via standalone `EuclidGeom` library!
  const exportBaseName = () => state.bookNum === 0
    ? `Euclid_${state.selectedFoundId.replace(/\./g, '_')}`
    : `Euclid_${getProp().id.replace('.', '_')}_step${state.step}`;
  document.getElementById('btn-dl-svg').onclick = () => GEOM.downloadSvg(svg, exportBaseName() + '.svg');
  document.getElementById('btn-dl-png').onclick = () => GEOM.downloadPng(svg, exportBaseName() + '.png', 2);

  document.getElementById('btn-dag').onclick = () => {
    state.dagSelectedId = getProp() ? getProp().id : state.selectedFoundId;
    document.getElementById('dag-modal').classList.add('visible');
    renderDagModal();
  };
  document.getElementById('dag-close').onclick = () => { stopDagForce(); document.getElementById('dag-modal').classList.remove('visible'); };
  document.getElementById('dag-modal').addEventListener('click', (e) => { if (e.target.id === 'dag-modal') { stopDagForce(); e.target.classList.remove('visible'); } });

  function renderAll() { renderHeader(); renderCarousel(); renderGeometry(); renderText(); applyHighlights(); }

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace(/^#/, '');
    if (FOUNDATION_MAP[h]) jumpToFoundation(h);
    else if (h) jumpToPropById(h);
  });

  const initHash = window.location.hash.replace(/^#/, '');
  if (FOUNDATION_MAP[initHash]) jumpToFoundation(initHash);
  else if (!initHash || !jumpToPropById(initHash)) { state.step = maxStep(getProp()); renderAll(); }
})();
