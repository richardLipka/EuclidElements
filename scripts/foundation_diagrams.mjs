/**
 * Bespoke, clear Euclidean SVG illustrations for ALL 53 Foundations across Books I–IV:
 *   - Book I:   5 Postulates (I.Post.1–5), 5 Common Notions (I.C.N.1,2,3,7,8), 23 Definitions (I.Def.1–23)
 *   - Book II:  2 Definitions (II.Def.1–2)
 *   - Book III: 11 Definitions (Def.III.1–11)
 *   - Book IV:  7 Definitions (Def.IV.1–7)
 */
const wrap = (inner) =>
  `<svg viewBox="0 0 560 440" xmlns="http://www.w3.org/2000/svg"><rect width="560" height="440" fill="#FDFBF4"/>${inner}</svg>`;

const pt = (x, y, lbl = '', dx = 0, dy = -14, color = '#1B4F8C') =>
  `<circle cx="${x}" cy="${y}" r="5.5" fill="${color}" stroke="#FDFBF4" stroke-width="2"/>` +
  (lbl ? `<text x="${x + dx}" y="${y + dy}" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="700" fill="#1B1A17">${lbl}</text>` : '');

const ln = (x1, y1, x2, y2, color = '#1B1A17', sw = 2.6, dash = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

const lbl = (x, y, text, color = '#4A4338', size = 15, weight = 600) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-size="${size}" font-weight="${weight}" fill="${color}">${text}</text>`;

const circ = (cx, cy, r, stroke = '#1B4F8C', sw = 2.6, fill = 'none', dash = '') =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

const poly = (pts, fill = 'rgba(27,79,140,0.12)', stroke = '#1B1A17', sw = 2.4) =>
  `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;

export function buildAllFoundationPreviews() {
  return {
    // === BOOK I · POSTULATES (1–5) ===
    'I.Post.1': {
      title_cs: 'Postulát 1 · Spojení dvou bodů přímkou',
      svg: wrap(ln(120, 260, 440, 180, '#1B4F8C', 3.2) + pt(120, 260, 'A', -14, 24) + pt(440, 180, 'B', 14, -14))
    },
    'I.Post.2': {
      title_cs: 'Postulát 2 · Prodloužení úsečky v přímém směru',
      svg: wrap(
        ln(65, 220, 495, 220, '#8E826E', 2.2, '8 6') +
        ln(175, 220, 385, 220, '#1B1A17', 3.6) +
        `<polygon points="55,220 75,212 75,228" fill="#1B4F8C"/><polygon points="505,220 485,212 485,228" fill="#1B4F8C"/>` +
        pt(175, 220, 'A', 0, 28) + pt(385, 220, 'B', 0, 28)
      )
    },
    'I.Post.3': {
      title_cs: 'Postulát 3 · Kružnice ze středu a poloměru',
      svg: wrap(
        circ(280, 220, 130, '#1B4F8C', 2.8, 'rgba(27,79,140,0.05)') +
        ln(280, 220, 392, 155, '#0D7A56', 2.6, '6 4') +
        pt(280, 220, 'O', -16, 18) + pt(392, 155, 'A', 16, -8, '#0D7A56') + lbl(342, 174, 'r', '#0D7A56', 17, 700)
      )
    },
    'I.Post.4': {
      title_cs: 'Postulát 4 · Všechny pravé úhly jsou si rovny',
      svg: wrap(
        ln(90, 280, 230, 280, '#1B1A17', 2.8) + ln(140, 280, 140, 140, '#1B1A17', 2.8) +
        `<rect x="140" y="246" width="34" height="34" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2"/>` +
        lbl(170, 325, '90°', '#1B4F8C', 18, 700) +
        lbl(280, 225, '=', '#1B4F8C', 30, 700) +
        ln(330, 230, 450, 160, '#1B1A17', 2.8) + ln(375, 204, 445, 324, '#1B1A17', 2.8) +
        `<polygon points="375,204 404,187 421,216 392,233" fill="rgba(13,122,86,0.16)" stroke="#0D7A56" stroke-width="2"/>` +
        lbl(415, 355, '90°', '#0D7A56', 18, 700)
      )
    },
    'I.Post.5': {
      title_cs: 'Postulát 5 · Rovnoběžky a průsečík při α + β < 2R',
      svg: wrap(
        ln(70, 145, 480, 225, '#1B1A17', 2.6) + ln(70, 305, 480, 225, '#1B1A17', 2.6) +
        ln(175, 90, 175, 360, '#1B4F8C', 2.6) +
        `<path d="M175,165 L210,172 A36,36 0 0,1 175,201 Z" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="1.6"/>` +
        `<path d="M175,285 L175,249 A36,36 0 0,1 210,278 Z" fill="rgba(13,122,86,0.18)" stroke="#0D7A56" stroke-width="1.6"/>` +
        lbl(224, 198, 'α', '#1B4F8C', 18, 700) + lbl(224, 265, 'β', '#0D7A56', 18, 700) +
        pt(480, 225, 'P', 16, 6, '#B06A12') + lbl(330, 375, 'α + β < 2R  ⇒  protínají se v P', '#4A4338', 16, 600)
      )
    },

    // === BOOK I · COMMON NOTIONS (1, 2, 3, 7, 8) ===
    'I.C.N.1': {
      title_cs: 'Obecný pojem 1 · Tranzitivita rovnosti (A = C, B = C ⇒ A = B)',
      svg: wrap(
        `<rect x="85" y="135" width="120" height="44" rx="5" fill="rgba(27,79,140,0.15)" stroke="#1B4F8C" stroke-width="2.2"/>` + lbl(145, 163, 'A', '#1B4F8C', 20, 700) +
        `<rect x="355" y="135" width="120" height="44" rx="5" fill="rgba(27,79,140,0.15)" stroke="#1B4F8C" stroke-width="2.2"/>` + lbl(415, 163, 'B', '#1B4F8C', 20, 700) +
        `<rect x="220" y="265" width="120" height="44" rx="5" fill="rgba(13,122,86,0.18)" stroke="#0D7A56" stroke-width="2.2"/>` + lbl(280, 293, 'C', '#0D7A56', 20, 700) +
        ln(170, 182, 250, 262, '#4A4338', 2, '5 4') + ln(390, 182, 310, 262, '#4A4338', 2, '5 4') +
        lbl(280, 163, '⇒  A = B', '#B06A12', 20, 700)
      )
    },
    'I.C.N.2': {
      title_cs: 'Obecný pojem 2 · Přičtení rovného k rovnému (A + C = B + D)',
      svg: wrap(
        `<rect x="90" y="140" width="150" height="42" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2"/>` +
        `<rect x="240" y="140" width="90" height="42" fill="rgba(13,122,86,0.22)" stroke="#0D7A56" stroke-width="2"/>` +
        lbl(165, 167, 'A', '#1B4F8C', 18, 700) + lbl(285, 167, '+ C', '#0D7A56', 18, 700) +
        `<rect x="90" y="235" width="150" height="42" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2"/>` +
        `<rect x="240" y="235" width="90" height="42" fill="rgba(13,122,86,0.22)" stroke="#0D7A56" stroke-width="2"/>` +
        lbl(165, 262, 'B', '#1B4F8C', 18, 700) + lbl(285, 262, '+ D', '#0D7A56', 18, 700) +
        lbl(425, 212, 'A = B, C = D', '#4A4338', 15, 600) + lbl(425, 240, '⇒ A+C = B+D', '#1B4F8C', 17, 700)
      )
    },
    'I.C.N.3': {
      title_cs: 'Obecný pojem 3 · Odečtení rovného od rovného (A − C = B − D)',
      svg: wrap(
        `<rect x="90" y="140" width="150" height="42" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2"/>` +
        `<rect x="240" y="140" width="90" height="42" fill="rgba(176,106,18,0.12)" stroke="#B06A12" stroke-width="2" stroke-dasharray="5 4"/>` +
        lbl(165, 167, 'A − C', '#1B4F8C', 17, 700) + lbl(285, 167, '−C', '#B06A12', 16, 700) +
        `<rect x="90" y="235" width="150" height="42" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2"/>` +
        `<rect x="240" y="235" width="90" height="42" fill="rgba(176,106,18,0.12)" stroke="#B06A12" stroke-width="2" stroke-dasharray="5 4"/>` +
        lbl(165, 262, 'B − D', '#1B4F8C', 17, 700) + lbl(285, 262, '−D', '#B06A12', 16, 700) +
        lbl(430, 215, '⇒ zbytky rovny', '#0D7A56', 16, 700)
      )
    },
    'I.C.N.7': {
      title_cs: 'Obecný pojem 7 · Přiložení (superpozice) ⇒ shodnost',
      svg: wrap(
        poly([[115, 290], [210, 130], [275, 290]], 'rgba(27,79,140,0.14)', '#1B4F8C', 2.4) +
        poly([[295, 290], [390, 130], [455, 290]], 'rgba(13,122,86,0.16)', '#0D7A56', 2.4) +
        ln(235, 210, 325, 210, '#B06A12', 2.4, '5 4') + `<polygon points="335,210 318,203 318,217" fill="#B06A12"/>` +
        lbl(280, 350, 'Útvary, které se přesně kryjí, jsou shodné', '#4A4338', 15, 600)
      )
    },
    'I.C.N.8': {
      title_cs: 'Obecný pojem 8 · Celek je větší než jeho část',
      svg: wrap(
        `<rect x="115" y="130" width="330" height="170" fill="rgba(27,79,140,0.10)" stroke="#1B4F8C" stroke-width="2.6"/>` +
        `<rect x="115" y="130" width="155" height="170" fill="rgba(13,122,86,0.22)" stroke="#0D7A56" stroke-width="2.6"/>` +
        lbl(192, 220, 'Část', '#0D7A56', 20, 700) + lbl(360, 220, 'Zbytek', '#1B4F8C', 18, 600) +
        lbl(280, 345, 'Celek  >  Část', '#1B1A17', 20, 700)
      )
    },

    // === BOOK I · DEFINITIONS (1–23) ===
    'I.Def.1': {
      title_cs: 'Definice I.1 · Bod (nemá žádné části)',
      svg: wrap(
        circ(280, 215, 32, 'rgba(27,79,140,0.2)', 1.5, 'none', '4 4') +
        pt(280, 215, 'A', 0, -22, '#1B4F8C') +
        lbl(280, 310, 'Bod — bez délky, šířky i hloubky', '#4A4338', 15)
      )
    },
    'I.Def.2': {
      title_cs: 'Definice I.2 · Čára (délka bez šířky)',
      svg: wrap(
        `<path d="M95,255 Q210,120 300,220 T470,175" fill="none" stroke="#1B4F8C" stroke-width="3.2" stroke-linecap="round"/>` +
        lbl(280, 325, 'Čára — délka bez šířky (křivka i přímka)', '#4A4338', 15)
      )
    },
    'I.Def.3': {
      title_cs: 'Definice I.3 · Krajními prvky čáry jsou body',
      svg: wrap(
        `<path d="M115,245 Q280,125 445,235" fill="none" stroke="#1B1A17" stroke-width="2.8"/>` +
        pt(115, 245, 'A', -16, 22, '#0D7A56') + pt(445, 235, 'B', 16, 22, '#0D7A56') +
        lbl(280, 330, 'Krajní body A, B ohraničují čáru', '#4A4338', 15)
      )
    },
    'I.Def.4': {
      title_cs: 'Definice I.4 · Přímka',
      svg: wrap(
        ln(85, 220, 475, 220, '#1B4F8C', 3.4) +
        pt(140, 220, 'A', 0, -16) + pt(280, 220, 'B', 0, -16) + pt(420, 220, 'C', 0, -16) +
        lbl(280, 295, 'Přímka leží rovnoměrně ke všem svým bodům', '#4A4338', 15)
      )
    },
    'I.Def.5': {
      title_cs: 'Definice I.5 · Plocha (délka a šířka)',
      svg: wrap(
        poly([[125, 285], [205, 145], [445, 145], [365, 285]], 'rgba(27,79,140,0.16)', '#1B4F8C', 2.6) +
        lbl(285, 222, 'Plocha (délka × šířka)', '#1B4F8C', 17, 700)
      )
    },
    'I.Def.6': {
      title_cs: 'Definice I.6 · Hranicemi plochy jsou čáry',
      svg: wrap(
        poly([[140, 290], [185, 135], [415, 155], [390, 295]], 'rgba(27,79,140,0.08)', '#0D7A56', 3.4) +
        lbl(280, 225, 'Plocha', '#4A4338', 16) + lbl(280, 345, 'Hranicemi plochy jsou hraniční čáry (zeleně)', '#0D7A56', 15, 600)
      )
    },
    'I.Def.7': {
      title_cs: 'Definice I.7 · Rovina',
      svg: wrap(
        poly([[95, 295], [175, 130], [465, 130], [385, 295]], 'rgba(27,79,140,0.10)', '#1B4F8C', 2.2) +
        ln(145, 240, 415, 185, '#0D7A56', 2.4) + ln(185, 165, 365, 265, '#B06A12', 2.4) +
        lbl(280, 345, 'Rovina obsahuje každou přímku svých dvou bodů', '#4A4338', 15)
      )
    },
    'I.Def.8': {
      title_cs: 'Definice I.8 · Rovinný úhel (sklon dvou čar)',
      svg: wrap(
        `<path d="M150,295 Q270,275 420,290" fill="none" stroke="#1B1A17" stroke-width="2.8"/>` +
        `<path d="M150,295 Q250,200 365,125" fill="none" stroke="#1B1A17" stroke-width="2.8"/>` +
        `<path d="M150,295 L215,288 A65,65 0 0,0 198,248 Z" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="1.8"/>` +
        pt(150, 295, 'A', -18, 12) + lbl(235, 268, '∠', '#1B4F8C', 20, 700)
      )
    },
    'I.Def.9': {
      title_cs: 'Definice I.9 · Přímkový úhel',
      svg: wrap(
        ln(140, 290, 430, 290, '#1B1A17', 3) + ln(140, 290, 380, 130, '#1B1A17', 3) +
        `<path d="M140,290 L210,290 A70,70 0 0,0 198,251 Z" fill="rgba(13,122,86,0.20)" stroke="#0D7A56" stroke-width="2"/>` +
        pt(140, 290, 'B', -16, 16) + pt(380, 130, 'A', 12, -10) + pt(430, 290, 'C', 14, 10) +
        lbl(232, 272, '∠ABC', '#0D7A56', 16, 700)
      )
    },
    'I.Def.10': {
      title_cs: 'Definice I.10 · Pravý úhel a kolmice',
      svg: wrap(
        ln(95, 290, 465, 290, '#1B1A17', 3) + ln(280, 290, 280, 110, '#1B4F8C', 3) +
        `<rect x="280" y="252" width="38" height="38" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2"/>` +
        `<rect x="242" y="252" width="38" height="38" fill="rgba(13,122,86,0.16)" stroke="#0D7A56" stroke-width="2"/>` +
        pt(280, 290, 'C', 0, 26) + lbl(225, 238, '90°', '#0D7A56', 16, 700) + lbl(335, 238, '90°', '#1B4F8C', 16, 700)
      )
    },
    'I.Def.11': {
      title_cs: 'Definice I.11 · Tupý úhel (> 90°)',
      svg: wrap(
        ln(260, 295, 455, 295, '#1B1A17', 3) + ln(260, 295, 135, 155, '#1B1A17', 3) +
        ln(260, 295, 260, 130, '#8E826E', 1.8, '6 5') +
        `<path d="M260,295 L325,295 A65,65 0 0,0 216,246 Z" fill="rgba(176,106,18,0.22)" stroke="#B06A12" stroke-width="2"/>` +
        pt(260, 295, 'B', 0, 26) + lbl(295, 222, 'α > 90°', '#B06A12', 18, 700)
      )
    },
    'I.Def.12': {
      title_cs: 'Definice I.12 · Ostrý úhel (< 90°)',
      svg: wrap(
        ln(155, 295, 425, 295, '#1B1A17', 3) + ln(155, 295, 335, 135, '#1B1A17', 3) +
        ln(155, 295, 155, 130, '#8E826E', 1.8, '6 5') +
        `<path d="M155,295 L230,295 A75,75 0 0,0 211,245 Z" fill="rgba(13,122,86,0.22)" stroke="#0D7A56" stroke-width="2"/>` +
        pt(155, 295, 'B', -14, 24) + lbl(265, 265, 'α < 90°', '#0D7A56', 18, 700)
      )
    },
    'I.Def.13': {
      title_cs: 'Definice I.13 · Hranice (zakončení útvaru)',
      svg: wrap(
        circ(280, 215, 115, '#B06A12', 4, 'rgba(27,79,140,0.06)') +
        lbl(280, 220, 'Vnitřek', '#4A4338', 16) + lbl(280, 365, 'Hranice (obvod) uzavírá útvar', '#B06A12', 15, 700)
      )
    },
    'I.Def.14': {
      title_cs: 'Definice I.14 · Útvar ohraničený hranicemi',
      svg: wrap(
        circ(180, 220, 82, '#1B4F8C', 2.6, 'rgba(27,79,140,0.12)') +
        poly([[310, 295], [345, 145], [465, 175], [440, 295]], 'rgba(13,122,86,0.14)', '#0D7A56', 2.6) +
        lbl(180, 335, '1 hranice', '#1B4F8C', 15, 600) + lbl(390, 335, 'více hranic', '#0D7A56', 15, 600)
      )
    },
    'I.Def.15': {
      title_cs: 'Definice I.15 · Kruh a rovnost poloměrů',
      svg: wrap(
        circ(280, 215, 125, '#1B4F8C', 2.8, 'rgba(27,79,140,0.06)') +
        ln(280, 215, 388, 152, '#0D7A56', 2.4) + ln(280, 215, 172, 152, '#0D7A56', 2.4) + ln(280, 215, 280, 340, '#0D7A56', 2.4) +
        pt(280, 215, 'O', 0, -14) + pt(388, 152, 'A', 14, -6, '#0D7A56') + pt(172, 152, 'B', -14, -6, '#0D7A56') + pt(280, 340, 'C', 0, 22, '#0D7A56') +
        lbl(340, 172, 'r', '#0D7A56', 16, 700) + lbl(220, 172, 'r', '#0D7A56', 16, 700)
      )
    },
    'I.Def.16': {
      title_cs: 'Definice I.16 · Střed kružnice',
      svg: wrap(
        circ(280, 215, 125, '#8E826E', 2.2, 'rgba(27,79,140,0.04)') +
        circ(280, 215, 16, '#B06A12', 1.8, 'rgba(176,106,18,0.16)') +
        pt(280, 215, 'O (střed)', 0, -24, '#B06A12')
      )
    },
    'I.Def.17': {
      title_cs: 'Definice I.17 · Průměr kružnice (půlí kruh)',
      svg: wrap(
        circ(280, 215, 125, '#1B4F8C', 2.6, 'rgba(27,79,140,0.05)') +
        ln(155, 215, 405, 215, '#0D7A56', 3.4) +
        pt(155, 215, 'A', -18, 6, '#0D7A56') + pt(280, 215, 'O', 0, -14) + pt(405, 215, 'B', 18, 6, '#0D7A56') +
        lbl(280, 250, 'Průměr AB = 2r', '#0D7A56', 16, 700)
      )
    },
    'I.Def.18': {
      title_cs: 'Definice I.18 · Půlkruh',
      svg: wrap(
        `<path d="M145,265 A135,135 0 0,1 415,265 Z" fill="rgba(27,79,140,0.15)" stroke="#1B4F8C" stroke-width="2.8"/>` +
        pt(145, 265, 'A', -16, 8) + pt(280, 265, 'O', 0, 24) + pt(415, 265, 'B', 16, 8) +
        lbl(280, 200, 'Půlkruh', '#1B4F8C', 18, 700)
      )
    },
    'I.Def.19': {
      title_cs: 'Definice I.19 · Trojúhelník, čtyřúhelník a mnohoúhelník',
      svg: wrap(
        poly([[65, 285], [125, 155], [185, 285]], 'rgba(27,79,140,0.14)', '#1B4F8C', 2.4) +
        poly([[220, 285], [235, 155], [335, 170], [320, 285]], 'rgba(13,122,86,0.14)', '#0D7A56', 2.4) +
        poly([[435, 150], [495, 195], [472, 280], [398, 280], [375, 195]], 'rgba(176,106,18,0.14)', '#B06A12', 2.4) +
        lbl(125, 325, '3-úhelník', '#1B4F8C', 14, 700) + lbl(278, 325, '4-úhelník', '#0D7A56', 14, 700) + lbl(435, 325, 'mnohoúhelník', '#B06A12', 14, 700)
      )
    },
    'I.Def.20': {
      title_cs: 'Definice I.20 · Rovnostranný, rovnoramenný a různoramenný △',
      svg: wrap(
        poly([[60, 285], [120, 181], [180, 285]], 'rgba(27,79,140,0.14)', '#1B4F8C', 2.4) +
        poly([[230, 285], [280, 145], [330, 285]], 'rgba(13,122,86,0.14)', '#0D7A56', 2.4) +
        poly([[375, 285], [420, 165], [510, 285]], 'rgba(176,106,18,0.14)', '#B06A12', 2.4) +
        lbl(120, 322, 'Rovnostranný', '#1B4F8C', 13, 700) + lbl(280, 322, 'Rovnoramenný', '#0D7A56', 13, 700) + lbl(442, 322, 'Různoramenný', '#B06A12', 13, 700)
      )
    },
    'I.Def.21': {
      title_cs: 'Definice I.21 · Pravoúhlý, tupoúhlý a ostroúhlý △',
      svg: wrap(
        poly([[65, 285], [65, 165], [175, 285]], 'rgba(27,79,140,0.14)', '#1B4F8C', 2.4) +
        `<rect x="65" y="263" width="22" height="22" fill="none" stroke="#1B4F8C" stroke-width="1.8"/>` +
        poly([[215, 285], [250, 285], [340, 285], [200, 175]].slice(0, 0), 'none', 'none', 0) +
        poly([[215, 285], [345, 285], [195, 175]], 'rgba(176,106,18,0.14)', '#B06A12', 2.4) +
        poly([[390, 285], [450, 160], [505, 285]], 'rgba(13,122,86,0.14)', '#0D7A56', 2.4) +
        lbl(115, 322, 'Pravoúhlý', '#1B4F8C', 13, 700) + lbl(275, 322, 'Tupoúhlý', '#B06A12', 13, 700) + lbl(448, 322, 'Ostroúhlý', '#0D7A56', 13, 700)
      )
    },
    'I.Def.22': {
      title_cs: 'Definice I.22 · Čtverec, obdélník, kosočtverec a kosodélník',
      svg: wrap(
        poly([[65, 145], [155, 145], [155, 235], [65, 235]], 'rgba(27,79,140,0.15)', '#1B4F8C', 2.4) + lbl(110, 265, 'Čtverec', '#1B4F8C', 13, 700) +
        poly([[195, 155], [315, 155], [315, 235], [195, 235]], 'rgba(13,122,86,0.15)', '#0D7A56', 2.4) + lbl(255, 265, 'Obdélník', '#0D7A56', 13, 700) +
        poly([[395, 135], [445, 190], [395, 245], [345, 190]], 'rgba(176,106,18,0.15)', '#B06A12', 2.4) + lbl(395, 272, 'Kosočtverec', '#B06A12', 13, 700) +
        poly([[175, 365], [205, 305], [345, 305], [315, 365]], 'rgba(91,107,124,0.15)', '#5B6B7C', 2.4) + lbl(260, 395, 'Kosodélník (rovnoběžník)', '#5B6B7C', 13, 700)
      )
    },
    'I.Def.23': {
      title_cs: 'Definice I.23 · Rovnoběžky',
      svg: wrap(
        ln(85, 175, 475, 175, '#1B4F8C', 3.2) + ln(85, 265, 475, 265, '#0D7A56', 3.2) +
        lbl(280, 155, 'p', '#1B4F8C', 18, 700) + lbl(280, 298, 'q   (p ∥ q — neprotnou se)', '#0D7A56', 16, 700)
      )
    },

    // === BOOK II · DEFINITIONS (1–2) ===
    'II.Def.1': {
      title_cs: 'Definice II.1 · Obdélník sevřený dvěma stranami (a · b)',
      svg: wrap(
        poly([[140, 130], [420, 130], [420, 300], [140, 300]], 'rgba(27,79,140,0.14)', '#1B4F8C', 2.8) +
        `<rect x="140" y="274" width="26" height="26" fill="none" stroke="#0D7A56" stroke-width="2"/>` +
        lbl(280, 330, 'a', '#1B4F8C', 19, 700) + lbl(118, 220, 'b', '#0D7A56', 19, 700) + lbl(280, 222, 'a · b', '#1B1A17', 22, 700)
      )
    },
    'II.Def.2': {
      title_cs: 'Definice II.2 · Gnómon (soudélník)',
      svg: wrap(
        poly([[150, 95], [410, 95], [410, 355], [150, 355]], 'rgba(176,106,18,0.18)', '#B06A12', 2.4) +
        poly([[150, 95], [310, 95], [310, 255], [150, 255]], '#FDFBF4', '#1B4F8C', 2.4) +
        ln(150, 95, 410, 355, '#8E826E', 1.8, '6 4') +
        lbl(230, 180, 'Vyňatý čtverec', '#1B4F8C', 14, 600) + lbl(295, 315, 'Gnómon (tvar L)', '#B06A12', 17, 700)
      )
    },

    // === BOOK III · DEFINITIONS (1–11) ===
    'Def.III.1': {
      title_cs: 'Definice III.1 · Shodné kružnice (stejné poloměry)',
      svg: wrap(
        circ(170, 220, 95, '#1B4F8C', 2.6, 'rgba(27,79,140,0.06)') + ln(170, 220, 265, 220, '#0D7A56', 2.4) + pt(170, 220, 'O₁', 0, -14) + lbl(218, 210, 'r', '#0D7A56', 16, 700) +
        circ(390, 220, 95, '#1B4F8C', 2.6, 'rgba(27,79,140,0.06)') + ln(390, 220, 485, 220, '#0D7A56', 2.4) + pt(390, 220, 'O₂', 0, -14) + lbl(438, 210, 'r', '#0D7A56', 16, 700) +
        lbl(280, 360, 'r₁ = r₂  ⇒  shodné kružnice', '#4A4338', 15, 600)
      )
    },
    'Def.III.2': {
      title_cs: 'Definice III.2 · Tečna ke kružnici',
      svg: wrap(
        circ(280, 240, 110, '#1B4F8C', 2.6, 'rgba(27,79,140,0.05)') +
        ln(95, 130, 465, 130, '#0D7A56', 3.2) +
        ln(280, 240, 280, 130, '#8E826E', 2, '5 4') +
        pt(280, 240, 'O', 0, 24) + pt(280, 130, 'T', 0, -14, '#0D7A56') +
        lbl(405, 118, 'tečna', '#0D7A56', 15, 700)
      )
    },
    'Def.III.3': {
      title_cs: 'Definice III.3 · Dotýkající se kružnice (vnitřní i vnější dotyk)',
      svg: wrap(
        circ(150, 220, 88, '#1B4F8C', 2.4, 'rgba(27,79,140,0.05)') + circ(122, 220, 60, '#0D7A56', 2.4) + pt(62, 220, 'T₁', -14, 18, '#B06A12') +
        circ(350, 220, 68, '#1B4F8C', 2.4, 'rgba(27,79,140,0.05)') + circ(468, 220, 50, '#0D7A56', 2.4) + pt(418, 220, 'T₂', 0, -14, '#B06A12') +
        lbl(150, 345, 'Vnitřní dotyk', '#4A4338', 14, 600) + lbl(410, 345, 'Vnější dotyk', '#4A4338', 14, 600)
      )
    },
    'Def.III.4': {
      title_cs: 'Definice III.4 · Tětivy stejně vzdálené od středu',
      svg: wrap(
        circ(280, 220, 125, '#1B4F8C', 2.4, 'rgba(27,79,140,0.04)') +
        ln(210, 117, 210, 323, '#1B1A17', 2.8) + ln(350, 117, 350, 323, '#1B1A17', 2.8) +
        ln(280, 220, 210, 220, '#0D7A56', 2.4) + ln(280, 220, 350, 220, '#0D7A56', 2.4) +
        pt(280, 220, 'O', 0, -14) + lbl(245, 210, 'd', '#0D7A56', 16, 700) + lbl(315, 210, 'd', '#0D7A56', 16, 700)
      )
    },
    'Def.III.5': {
      title_cs: 'Definice III.5 · Vzdálenější tětiva (delší kolmice)',
      svg: wrap(
        circ(280, 220, 125, '#1B4F8C', 2.4, 'rgba(27,79,140,0.04)') +
        ln(235, 103, 235, 337, '#0D7A56', 2.8) + ln(375, 139, 375, 301, '#B06A12', 2.8) +
        ln(280, 220, 235, 220, '#0D7A56', 2.2, '5 3') + ln(280, 220, 375, 220, '#B06A12', 2.2, '5 3') +
        pt(280, 220, 'O', 0, -14) + lbl(258, 244, 'd₁', '#0D7A56', 15, 700) + lbl(328, 244, 'd₂ > d₁', '#B06A12', 15, 700)
      )
    },
    'Def.III.6': {
      title_cs: 'Definice III.6 · Kruhová úseč',
      svg: wrap(
        circ(280, 225, 125, '#8E826E', 1.8, 'none', '5 4') +
        `<path d="M178,154 A125,125 0 0,1 382,154 Z" fill="rgba(13,122,86,0.22)" stroke="#0D7A56" stroke-width="2.8"/>` +
        pt(178, 154, 'A', -16, 4, '#0D7A56') + pt(382, 154, 'B', 16, 4, '#0D7A56') +
        lbl(280, 134, 'Kruhová úseč', '#0D7A56', 16, 700)
      )
    },
    'Def.III.7': {
      title_cs: 'Definice III.7 · Úhel úseče (tětiva a oblouk)',
      svg: wrap(
        circ(280, 230, 120, '#1B4F8C', 2.4, 'rgba(27,79,140,0.04)') +
        ln(175, 172, 385, 172, '#1B1A17', 2.8) +
        `<path d="M175,172 L222,172 A47,47 0 0,0 198,132 Z" fill="rgba(176,106,18,0.28)" stroke="#B06A12" stroke-width="1.8"/>` +
        pt(175, 172, 'A', -16, 8) + pt(385, 172, 'B', 16, 8) + lbl(255, 146, 'smíšený úhel', '#B06A12', 14, 700)
      )
    },
    'Def.III.8': {
      title_cs: 'Definice III.8 · Obvodový úhel v úseči',
      svg: wrap(
        circ(280, 225, 125, '#1B4F8C', 2.4, 'rgba(27,79,140,0.04)') +
        ln(178, 296, 382, 296, '#8E826E', 2, '5 4') +
        ln(245, 105, 178, 296, '#0D7A56', 2.8) + ln(245, 105, 382, 296, '#0D7A56', 2.8) +
        `<path d="M245,105 L233,139 A36,36 0 0,0 266,134 Z" fill="rgba(13,122,86,0.22)" stroke="#0D7A56" stroke-width="1.8"/>` +
        pt(245, 105, 'C', 0, -14, '#0D7A56') + pt(178, 296, 'A', -16, 12) + pt(382, 296, 'B', 16, 12)
      )
    },
    'Def.III.9': {
      title_cs: 'Definice III.9 · Úhel stojící na oblouku',
      svg: wrap(
        circ(280, 225, 125, '#8E826E', 1.8) +
        `<path d="M192,313 A125,125 0 0,0 368,313" fill="none" stroke="#B06A12" stroke-width="5" stroke-linecap="round"/>` +
        ln(280, 100, 192, 313, '#1B4F8C', 2.6) + ln(280, 100, 368, 313, '#1B4F8C', 2.6) +
        pt(280, 100, 'A', 0, -14) + pt(192, 313, 'B', -16, 14, '#B06A12') + pt(368, 313, 'C', 16, 14, '#B06A12') +
        lbl(280, 378, 'úhel ∠BAC stojí na oblouku BC', '#B06A12', 15, 700)
      )
    },
    'Def.III.10': {
      title_cs: 'Definice III.10 · Kruhová výseč',
      svg: wrap(
        circ(280, 225, 125, '#8E826E', 1.8, 'none', '5 4') +
        `<path d="M280,225 L368,137 A125,125 0 0,1 398,266 Z" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2.8"/>` +
        pt(280, 225, 'O', -16, 10) + pt(368, 137, 'A', 14, -8) + pt(398, 266, 'B', 16, 10) +
        lbl(348, 222, 'Výseč', '#1B4F8C', 15, 700)
      )
    },
    'Def.III.11': {
      title_cs: 'Definice III.11 · Podobné kruhové úseče (shodné obvodové úhly)',
      svg: wrap(
        `<path d="M85,260 A95,95 0 0,1 245,260 Z" fill="rgba(27,79,140,0.12)" stroke="#1B4F8C" stroke-width="2.4"/>` +
        ln(165, 165, 85, 260, '#0D7A56', 2.2) + ln(165, 165, 245, 260, '#0D7A56', 2.2) + lbl(165, 205, 'α', '#0D7A56', 17, 700) +
        `<path d="M310,275 A125,125 0 0,1 515,275 Z" fill="rgba(27,79,140,0.12)" stroke="#1B4F8C" stroke-width="2.4"/>` +
        ln(412, 150, 310, 275, '#0D7A56', 2.2) + ln(412, 150, 515, 275, '#0D7A56', 2.2) + lbl(412, 198, 'α', '#0D7A56', 17, 700) +
        lbl(280, 345, 'Stejný obvodový úhel α  ⇒  podobné úseče', '#4A4338', 15, 600)
      )
    },

    // === BOOK IV · DEFINITIONS (1–7) ===
    'Def.IV.1': {
      title_cs: 'Definice IV.1 · Mnohoúhelník vepsaný do mnohoúhelníku',
      svg: wrap(
        poly([[140, 100], [420, 100], [420, 340], [140, 340]], 'rgba(27,79,140,0.06)', '#1B1A17', 2.4) +
        poly([[280, 100], [420, 220], [280, 340], [140, 220]], 'rgba(13,122,86,0.18)', '#0D7A56', 2.8) +
        pt(280, 100, '', 0, 0, '#0D7A56') + pt(420, 220, '', 0, 0, '#0D7A56') + pt(280, 340, '', 0, 0, '#0D7A56') + pt(140, 220, '', 0, 0, '#0D7A56') +
        lbl(280, 385, 'Vrcholy vnitřního leží na stranách vnějšího', '#0D7A56', 14, 600)
      )
    },
    'Def.IV.2': {
      title_cs: 'Definice IV.2 · Mnohoúhelník opsaný kolem mnohoúhelníku',
      svg: wrap(
        poly([[140, 100], [420, 100], [420, 340], [140, 340]], 'rgba(176,106,18,0.10)', '#B06A12', 3.0) +
        poly([[280, 100], [420, 220], [280, 340], [140, 220]], 'rgba(27,79,140,0.10)', '#1B4F8C', 2.2) +
        lbl(280, 385, 'Strany vnějšího procházejí vrcholy vnitřního', '#B06A12', 14, 600)
      )
    },
    'Def.IV.3': {
      title_cs: 'Definice IV.3 · Mnohoúhelník vepsaný do kružnice',
      svg: wrap(
        circ(280, 215, 125, '#1B4F8C', 2.4, 'rgba(27,79,140,0.04)') +
        poly([[280, 90], [399, 176], [353, 316], [207, 316], [161, 176]], 'rgba(13,122,86,0.15)', '#0D7A56', 2.8) +
        pt(280, 90, 'A', 0, -12, '#0D7A56') + pt(399, 176, 'B', 14, 4, '#0D7A56') + pt(353, 316, 'C', 12, 16, '#0D7A56') + pt(207, 316, 'D', -12, 16, '#0D7A56') + pt(161, 176, 'E', -14, 4, '#0D7A56')
      )
    },
    'Def.IV.4': {
      title_cs: 'Definice IV.4 · Mnohoúhelník opsaný kolem kružnice',
      svg: wrap(
        poly([[170, 105], [390, 105], [390, 325], [170, 325]], 'rgba(176,106,18,0.10)', '#B06A12', 2.8) +
        circ(280, 215, 110, '#1B4F8C', 2.4, 'rgba(27,79,140,0.06)') +
        pt(280, 105, '', 0, 0, '#0D7A56') + pt(390, 215, '', 0, 0, '#0D7A56') + pt(280, 325, '', 0, 0, '#0D7A56') + pt(170, 215, '', 0, 0, '#0D7A56') +
        lbl(280, 370, 'Každá strana mnohoúhelníku je tečnou kružnice', '#B06A12', 14, 600)
      )
    },
    'Def.IV.5': {
      title_cs: 'Definice IV.5 · Kružnice vepsaná do mnohoúhelníku',
      svg: wrap(
        poly([[280, 80], [135, 325], [425, 325]], 'rgba(27,79,140,0.06)', '#1B1A17', 2.4) +
        circ(280, 248, 77, '#0D7A56', 3.0, 'rgba(13,122,86,0.14)') +
        pt(280, 248, 'I', 0, -10, '#0D7A56') + lbl(280, 370, 'Vepsaná kružnice se dotýká všech stran', '#0D7A56', 14, 600)
      )
    },
    'Def.IV.6': {
      title_cs: 'Definice IV.6 · Kružnice opsaná kolem mnohoúhelníku',
      svg: wrap(
        circ(280, 215, 125, '#1B4F8C', 3.0, 'rgba(27,79,140,0.08)') +
        poly([[280, 90], [172, 278], [388, 278]], 'rgba(176,106,18,0.10)', '#1B1A17', 2.4) +
        pt(280, 90, 'A', 0, -12) + pt(172, 278, 'B', -16, 12) + pt(388, 278, 'C', 16, 12) +
        lbl(280, 375, 'Opsaná kružnice prochází všemi vrcholy', '#1B4F8C', 14, 600)
      )
    },
    'Def.IV.7': {
      title_cs: 'Definice IV.7 · Úsečka zapuštěná do kružnice (tětiva)',
      svg: wrap(
        circ(280, 215, 125, '#1B4F8C', 2.4, 'rgba(27,79,140,0.04)') +
        ln(178, 144, 392, 270, '#0D7A56', 3.4) +
        pt(178, 144, 'A', -16, -6, '#0D7A56') + pt(392, 270, 'B', 16, 12, '#0D7A56') +
        lbl(280, 375, 'Oba krajní body A, B leží na kružnici', '#0D7A56', 15, 600)
      )
    },

    // ---- BOOK V DEFINITIONS (Def.V.1–18: Eudoxus' Theory of Proportions) ----
    'Def.V.1': {
      title_cs: 'Definice V.1 · Díl (dělitel) větší veličiny',
      svg: wrap(
        `<rect x="85" y="135" width="110" height="24" rx="3" fill="rgba(13,122,86,0.22)" stroke="#0D7A56" stroke-width="2.2"/>` +
        lbl(140, 124, 'díl a', '#0D7A56', 15, 700) +
        `<rect x="85" y="215" width="330" height="24" rx="3" fill="rgba(27,79,140,0.14)" stroke="#1B4F8C" stroke-width="2.2"/>` +
        ln(195, 212, 195, 242, '#0D7A56', 2, '4,3') + ln(305, 212, 305, 242, '#0D7A56', 2, '4,3') +
        lbl(250, 275, 'veličina A = 3·a (a měří A beze zbytku)', '#1B4F8C', 15, 600)
      )
    },
    'Def.V.2': {
      title_cs: 'Definice V.2 · Násobek menší veličiny',
      svg: wrap(
        `<rect x="85" y="135" width="360" height="26" rx="3" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2.4"/>` +
        ln(175, 132, 175, 164, '#1B4F8C', 1.8, '4,3') + ln(265, 132, 265, 164, '#1B4F8C', 1.8, '4,3') + ln(355, 132, 355, 164, '#1B4F8C', 1.8, '4,3') +
        lbl(265, 122, 'násobek M = 4·u', '#1B4F8C', 16, 700) +
        `<rect x="85" y="235" width="90" height="24" rx="3" fill="rgba(176,106,18,0.22)" stroke="#B06A12" stroke-width="2.2"/>` +
        lbl(130, 285, 'jednotka u', '#B06A12', 15, 700)
      )
    },
    'Def.V.3': {
      title_cs: 'Definice V.3 · Poměr dvou stejnorodých veličin',
      svg: wrap(
        `<rect x="90" y="135" width="240" height="24" rx="3" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2.2"/>` +
        lbl(355, 152, 'A', '#1B4F8C', 18, 700) +
        `<rect x="90" y="195" width="160" height="24" rx="3" fill="rgba(13,122,86,0.20)" stroke="#0D7A56" stroke-width="2.2"/>` +
        lbl(275, 212, 'B', '#0D7A56', 18, 700) +
        lbl(280, 295, 'Poměr A : B (vztah velikosti stejnorodých veličin)', '#1B1A17', 15, 600)
      )
    },
    'Def.V.4': {
      title_cs: 'Definice V.4 · Archimedův axiom',
      svg: wrap(
        `<rect x="75" y="120" width="46" height="22" rx="3" fill="rgba(13,122,86,0.24)" stroke="#0D7A56" stroke-width="2.2"/>` +
        lbl(145, 136, 'a (malá)', '#0D7A56', 14, 700) +
        `<rect x="75" y="185" width="290" height="22" rx="3" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2.2"/>` +
        lbl(390, 201, 'B', '#1B4F8C', 16, 700) +
        `<rect x="75" y="250" width="322" height="22" rx="3" fill="rgba(176,106,18,0.22)" stroke="#B06A12" stroke-width="2.4"/>` +
        lbl(435, 266, '7·a > B', '#B06A12', 16, 700) +
        lbl(280, 330, 'Existuje přirozené n takové, že n·a > B', '#1B1A17', 15, 600)
      )
    },
    'Def.V.5': {
      title_cs: 'Definice V.5 · Eudoxovo kritérium stejného poměru',
      svg: wrap(
        `<rect x="70" y="95" width="150" height="20" rx="3" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(245, 110, 'm·A', '#1B4F8C', 14, 700) +
        `<rect x="70" y="130" width="120" height="20" rx="3" fill="rgba(13,122,86,0.20)" stroke="#0D7A56" stroke-width="2"/>` + lbl(215, 145, 'n·B', '#0D7A56', 14, 700) +
        `<rect x="70" y="205" width="225" height="20" rx="3" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(320, 220, 'm·C', '#1B4F8C', 14, 700) +
        `<rect x="70" y="240" width="180" height="20" rx="3" fill="rgba(13,122,86,0.20)" stroke="#0D7A56" stroke-width="2"/>` + lbl(275, 255, 'n·D', '#0D7A56', 14, 700) +
        lbl(280, 325, '∀m,n ∈ ℕ :  m·A ⋚ n·B  ⇔  m·C ⋚ n·D', '#B06A12', 16, 700) +
        lbl(280, 355, '⇒  A : B = C : D', '#1B4F8C', 16, 700)
      )
    },
    'Def.V.6': {
      title_cs: 'Definice V.6 · Úměrné veličiny (úměra)',
      svg: wrap(
        `<rect x="80" y="130" width="140" height="22" rx="3" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(150, 120, 'A', '#1B4F8C', 15, 700) +
        `<rect x="80" y="170" width="90" height="22" rx="3" fill="rgba(13,122,86,0.20)" stroke="#0D7A56" stroke-width="2"/>` + lbl(125, 212, 'B', '#0D7A56', 15, 700) +
        lbl(265, 165, '=', '#B06A12', 26, 700) +
        `<rect x="310" y="130" width="210" height="22" rx="3" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(415, 120, 'C', '#1B4F8C', 15, 700) +
        `<rect x="310" y="170" width="135" height="22" rx="3" fill="rgba(13,122,86,0.20)" stroke="#0D7A56" stroke-width="2"/>` + lbl(377, 212, 'D', '#0D7A56', 15, 700) +
        lbl(280, 300, 'A : B = C : D  (úměrné veličiny)', '#1B1A17', 16, 700)
      )
    },
    'Def.V.7': {
      title_cs: 'Definice V.7 · Větší poměr',
      svg: wrap(
        `<rect x="75" y="105" width="215" height="22" rx="3" fill="rgba(176,106,18,0.24)" stroke="#B06A12" stroke-width="2.2"/>` + lbl(320, 121, 'm·A > n·B', '#B06A12', 14, 700) +
        `<rect x="75" y="140" width="180" height="22" rx="3" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(280, 156, 'n·B', '#1B4F8C', 14, 700) +
        `<rect x="75" y="215" width="165" height="22" rx="3" fill="rgba(13,122,86,0.20)" stroke="#0D7A56" stroke-width="2"/>` + lbl(275, 231, 'm·C ≤ n·D', '#0D7A56', 14, 700) +
        `<rect x="75" y="250" width="205" height="22" rx="3" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(305, 266, 'n·D', '#1B4F8C', 14, 700) +
        lbl(280, 335, '∃m,n : m·A > n·B ∧ m·C ≤ n·D  ⇒  A : B > C : D', '#B06A12', 15, 700)
      )
    },
    'Def.V.8': {
      title_cs: 'Definice V.8 · Nejmenší úměra (3 členy)',
      svg: wrap(
        `<rect x="90" y="110" width="270" height="22" rx="3" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(385, 126, 'A (9)', '#1B4F8C', 15, 700) +
        `<rect x="90" y="175" width="180" height="22" rx="3" fill="rgba(176,106,18,0.24)" stroke="#B06A12" stroke-width="2.4"/>` + lbl(295, 191, 'B (6)', '#B06A12', 15, 700) +
        `<rect x="90" y="240" width="120" height="22" rx="3" fill="rgba(13,122,86,0.20)" stroke="#0D7A56" stroke-width="2"/>` + lbl(235, 256, 'C (4)', '#0D7A56', 15, 700) +
        lbl(280, 325, 'Spojitá úměra o 3 členech: A : B = B : C', '#1B1A17', 15, 700)
      )
    },
    'Def.V.9': {
      title_cs: 'Definice V.9 · Dvojnásobný (kvadratický) poměr',
      svg: wrap(
        `<rect x="90" y="105" width="320" height="22" rx="3" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(435, 121, 'A', '#1B4F8C', 15, 700) +
        `<rect x="90" y="165" width="160" height="22" rx="3" fill="rgba(176,106,18,0.20)" stroke="#B06A12" stroke-width="2"/>` + lbl(275, 181, 'B', '#B06A12', 15, 700) +
        `<rect x="90" y="225" width="80" height="22" rx="3" fill="rgba(13,122,86,0.20)" stroke="#0D7A56" stroke-width="2"/>` + lbl(195, 241, 'C', '#0D7A56', 15, 700) +
        lbl(280, 315, 'A : B = B : C  ⇒  A : C = (A : B)² = A² : B²', '#1B4F8C', 16, 700)
      )
    },
    'Def.V.10': {
      title_cs: 'Definice V.10 · Trojnásobný (kubický) poměr',
      svg: wrap(
        `<rect x="85" y="95" width="360" height="20" rx="3" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(465, 110, 'A', '#1B4F8C', 14, 700) +
        `<rect x="85" y="145" width="180" height="20" rx="3" fill="rgba(27,79,140,0.14)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(285, 160, 'B', '#1B4F8C', 14, 700) +
        `<rect x="85" y="195" width="90" height="20" rx="3" fill="rgba(13,122,86,0.18)" stroke="#0D7A56" stroke-width="2"/>` + lbl(195, 210, 'C', '#0D7A56', 14, 700) +
        `<rect x="85" y="245" width="45" height="20" rx="3" fill="rgba(176,106,18,0.22)" stroke="#B06A12" stroke-width="2"/>` + lbl(150, 260, 'D', '#B06A12', 14, 700) +
        lbl(280, 330, 'A : B = B : C = C : D  ⇒  A : D = (A : B)³', '#B06A12', 16, 700)
      )
    },
    'Def.V.11': {
      title_cs: 'Definice V.11 · Souhlasné (odpovídající) členy',
      svg: wrap(
        lbl(150, 175, 'A', '#1B4F8C', 28, 700) + lbl(205, 175, ':', '#4A4338', 24) + lbl(255, 175, 'B', '#0D7A56', 28, 700) +
        lbl(305, 175, '=', '#4A4338', 24) +
        lbl(355, 175, 'C', '#1B4F8C', 28, 700) + lbl(405, 175, ':', '#4A4338', 24) + lbl(455, 175, 'D', '#0D7A56', 28, 700) +
        `<path d="M150,138 Q252,85 355,138" fill="none" stroke="#1B4F8C" stroke-width="2.4"/>` +
        lbl(252, 98, 'přední členy (antecedenty)', '#1B4F8C', 14, 700) +
        `<path d="M255,195 Q355,250 455,195" fill="none" stroke="#0D7A56" stroke-width="2.4"/>` +
        lbl(355, 252, 'zadní členy (konsekventy)', '#0D7A56', 14, 700)
      )
    },
    'Def.V.12': {
      title_cs: 'Definice V.12 · Střídavý poměr (alternando)',
      svg: wrap(
        lbl(280, 140, 'A : B  =  C : D', '#1B4F8C', 24, 700) +
        lbl(280, 210, '↓  střídavě (alternando)', '#B06A12', 16, 700) +
        lbl(280, 280, 'A : C  =  B : D', '#0D7A56', 26, 700)
      )
    },
    'Def.V.13': {
      title_cs: 'Definice V.13 · Obrácený poměr (invertendo)',
      svg: wrap(
        lbl(280, 140, 'A : B  =  C : D', '#1B4F8C', 24, 700) +
        lbl(280, 210, '↓  obráceně (invertendo)', '#B06A12', 16, 700) +
        lbl(280, 280, 'B : A  =  D : C', '#0D7A56', 26, 700)
      )
    },
    'Def.V.14': {
      title_cs: 'Definice V.14 · Součtový poměr (componendo)',
      svg: wrap(
        `<rect x="90" y="110" width="150" height="22" rx="2" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2"/>` +
        `<rect x="240" y="110" width="90" height="22" rx="2" fill="rgba(13,122,86,0.22)" stroke="#0D7A56" stroke-width="2"/>` +
        lbl(165, 100, 'A', '#1B4F8C', 14, 700) + lbl(285, 100, 'B', '#0D7A56', 14, 700) +
        lbl(280, 210, 'A : B = C : D  ⇒  (A + B) : B = (C + D) : D', '#B06A12', 17, 700) +
        lbl(280, 255, 'součtový poměr (componendo)', '#4A4338', 14)
      )
    },
    'Def.V.15': {
      title_cs: 'Definice V.15 · Rozdílový poměr (separando)',
      svg: wrap(
        `<rect x="90" y="110" width="150" height="22" rx="2" fill="rgba(176,106,18,0.22)" stroke="#B06A12" stroke-width="2"/>` +
        `<rect x="240" y="110" width="90" height="22" rx="2" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2"/>` +
        lbl(165, 100, 'A − B', '#B06A12', 14, 700) + lbl(285, 100, 'B', '#1B4F8C', 14, 700) +
        lbl(280, 210, 'A : B = C : D  ⇒  (A − B) : B = (C − D) : D', '#0D7A56', 17, 700) +
        lbl(280, 255, 'rozdílový poměr (separando)', '#4A4338', 14)
      )
    },
    'Def.V.16': {
      title_cs: 'Definice V.16 · Zvratný poměr (convertendo)',
      svg: wrap(
        `<rect x="90" y="110" width="240" height="22" rx="2" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2"/>` +
        `<rect x="90" y="148" width="150" height="22" rx="2" fill="rgba(176,106,18,0.22)" stroke="#B06A12" stroke-width="2"/>` +
        lbl(350, 126, 'A', '#1B4F8C', 15, 700) + lbl(275, 164, 'A − B', '#B06A12', 15, 700) +
        lbl(280, 240, 'A : B = C : D  ⇒  A : (A − B) = C : (C − D)', '#0D7A56', 17, 700) +
        lbl(280, 280, 'zvratný poměr (convertendo)', '#4A4338', 14)
      )
    },
    'Def.V.17': {
      title_cs: 'Definice V.17 · Stejnořadný poměr (ex aequali)',
      svg: wrap(
        lbl(280, 120, 'A : B = D : E   a   B : C = E : F', '#1B4F8C', 19, 700) +
        lbl(280, 195, '↓  vynechání středních členů (ex aequali)', '#B06A12', 15, 700) +
        lbl(280, 265, 'A : C  =  D : F', '#0D7A56', 25, 700)
      )
    },
    'Def.V.18': {
      title_cs: 'Definice V.18 · Překřížená (nestejnořadná) úměra',
      svg: wrap(
        lbl(280, 120, 'A : B = E : F   a   B : C = D : E', '#1B4F8C', 19, 700) +
        lbl(280, 195, '↓  překřížená úměra (V.21, V.23)', '#B06A12', 15, 700) +
        lbl(280, 265, 'A : C  =  D : F', '#0D7A56', 25, 700)
      )
    },

    // === BOOK VI · DEFINITIONS (1–4) ===
    'Def.VI.1': {
      title_cs: 'Definice VI.1 · Podobné přímočaré obrazce',
      svg: wrap(
        poly([[70, 315], [245, 315], [215, 130], [115, 165]], 'rgba(27,79,140,0.14)', '#1B4F8C', 2.5) +
        poly([[335, 315], [458, 315], [437, 185], [367, 210]], 'rgba(13,122,86,0.16)', '#0D7A56', 2.5) +
        lbl(160, 250, 'F₁', '#1B4F8C', 20, 700) + lbl(402, 265, 'F₂', '#0D7A56', 20, 700) +
        lbl(285, 240, '~', '#B06A12', 30, 700) +
        lbl(280, 375, 'shodné odpovídající úhly  a  a₁:a₂ = b₁:b₂ = c₁:c₂ = d₁:d₂', '#4A4338', 14, 600)
      )
    },
    'Def.VI.2': {
      title_cs: 'Definice VI.2 · Nepřímo (recipročně) úměrné obrazce',
      svg: wrap(
        `<rect x="70" y="135" width="165" height="90" fill="rgba(27,79,140,0.15)" stroke="#1B4F8C" stroke-width="2.4"/>` +
        `<rect x="335" y="105" width="110" height="135" fill="rgba(13,122,86,0.16)" stroke="#0D7A56" stroke-width="2.4"/>` +
        lbl(152, 122, 'a₁', '#1B4F8C', 16, 700) + lbl(52, 185, 'b₁', '#1B4F8C', 16, 700) +
        lbl(390, 92, 'a₂', '#0D7A56', 16, 700) + lbl(465, 178, 'b₂', '#0D7A56', 16, 700) +
        lbl(280, 305, 'a₁ : a₂  =  b₂ : b₁   ⇔   a₁·b₁ = a₂·b₂', '#B06A12', 18, 700) +
        lbl(280, 345, 'předchůdce a následník v opačném pořadí (VI.14–15)', '#4A4338', 14)
      )
    },
    'Def.VI.3': {
      title_cs: 'Definice VI.3 · Dělení vnějším a středním poměrem (zlatý řez)',
      svg: wrap(
        ln(85, 210, 475, 210, '#1B1A17', 4) +
        ln(85, 210, 326, 210, '#1B4F8C', 5) +
        ln(326, 210, 475, 210, '#0D7A56', 5) +
        pt(85, 210, 'A', 0, 30) + pt(326, 210, 'E', 0, 30, '#B06A12') + pt(475, 210, 'B', 0, 30) +
        lbl(205, 185, 'AE ≈ 0,618·AB', '#1B4F8C', 15, 700) +
        lbl(400, 185, 'EB ≈ 0,382·AB', '#0D7A56', 15, 700) +
        lbl(280, 300, 'AB : AE  =  AE : EB  =  φ ≈ 1,6180', '#B06A12', 20, 700) +
        lbl(280, 340, 'zlatý řez (II.11, VI.30)', '#4A4338', 14)
      )
    },
    'Def.VI.4': {
      title_cs: 'Definice VI.4 · Výška obrazce',
      svg: wrap(
        poly([[115, 320], [455, 320], [235, 115]], 'rgba(27,79,140,0.12)', '#1B1A17', 2.4) +
        ln(235, 115, 235, 320, '#B06A12', 3, '7 4') +
        `<rect x="235" y="296" width="24" height="24" fill="rgba(176,106,18,0.16)" stroke="#B06A12" stroke-width="1.8"/>` +
        pt(235, 115, 'A', 0, -14) + pt(115, 320, 'B', -14, 18) + pt(455, 320, 'C', 14, 18) + pt(235, 320, 'D', 0, 26, '#B06A12') +
        lbl(215, 225, 'h', '#B06A12', 20, 700) +
        lbl(280, 382, 'kolmice spuštěná z vrcholu na přímku základny', '#4A4338', 14, 600)
      )
    },

    // === BOOK VII · DEFINITIONS (1–22) ===
    'Def.VII.1': {
      title_cs: 'Definice VII.1 · Jednotka (monas)',
      svg: wrap(
        `<rect x="240" y="175" width="80" height="50" rx="6" fill="rgba(176,106,18,0.22)" stroke="#B06A12" stroke-width="2.6"/>` +
        lbl(280, 208, '1', '#B06A12', 28, 700) +
        lbl(280, 275, 'jednotka (μονάς) — základ měření všech čísel', '#4A4338', 15, 600)
      )
    },
    'Def.VII.2': {
      title_cs: 'Definice VII.2 · Číslo (množství složené z jednotek)',
      svg: wrap(
        [0, 1, 2, 3, 4].map(i => `<rect x="${105 + i * 72}" y="175" width="64" height="46" rx="4" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2.2"/>` + lbl(137 + i * 72, 205, '1', '#1B4F8C', 18, 700)).join('') +
        lbl(280, 278, 'n = 1 + 1 + 1 + 1 + 1 = 5  (množství z jednotek)', '#1B4F8C', 17, 700)
      )
    },
    'Def.VII.3': {
      title_cs: 'Definice VII.3 · Díl (dělitel d ∣ n)',
      svg: wrap(
        `<rect x="85" y="125" width="95" height="32" rx="3" fill="rgba(13,122,86,0.22)" stroke="#0D7A56" stroke-width="2.2"/>` + lbl(132, 147, 'd = 3', '#0D7A56', 15, 700) +
        [0, 1, 2, 3].map(i => `<rect x="${85 + i * 95}" y="205" width="95" height="32" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2"/>`).join('') +
        lbl(275, 275, 'n = 12 = 4 × 3  ⇒  3 je díl (¼) čísla 12', '#1B4F8C', 17, 700)
      )
    },
    'Def.VII.4': {
      title_cs: 'Definice VII.4 · Díly (zlomek k/n)',
      svg: wrap(
        [0, 1, 2].map(i => `<rect x="${95 + i * 74}" y="130" width="74" height="32" fill="rgba(176,106,18,0.22)" stroke="#B06A12" stroke-width="2"/>`).join('') +
        [0, 1, 2, 3, 4].map(i => `<rect x="${95 + i * 74}" y="210" width="74" height="32" fill="rgba(27,79,140,0.15)" stroke="#1B4F8C" stroke-width="2"/>`).join('') +
        lbl(280, 290, '6 jsou díly (⅗) čísla 10 — nedělí jej beze zbytku', '#B06A12', 16, 700)
      )
    },
    'Def.VII.5': {
      title_cs: 'Definice VII.5 · Násobek',
      svg: wrap(
        `<rect x="85" y="130" width="95" height="30" fill="rgba(27,79,140,0.2)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(132, 151, 'a', '#1B4F8C', 16, 700) +
        [0, 1, 2, 3].map(i => `<rect x="${85 + i * 95}" y="205" width="95" height="32" fill="rgba(13,122,86,0.18)" stroke="#0D7A56" stroke-width="2"/>` + lbl(132 + i * 95, 227, 'a', '#0D7A56', 15, 700)).join('') +
        lbl(280, 285, 'b = 4·a je násobkem čísla a', '#0D7A56', 17, 700)
      )
    },
    'Def.VII.6': {
      title_cs: 'Definice VII.6 · Sudé číslo (2k)',
      svg: wrap(
        `<rect x="90" y="170" width="185" height="40" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2.2"/>` +
        `<rect x="285" y="170" width="185" height="40" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2.2"/>` +
        lbl(182, 196, 'k = 4', '#1B4F8C', 17, 700) + lbl(377, 196, 'k = 4', '#1B4F8C', 17, 700) +
        lbl(280, 265, '8 = 4 + 4  (půlí se na dvě stejná čísla)', '#4A4338', 16, 600)
      )
    },
    'Def.VII.7': {
      title_cs: 'Definice VII.7 · Liché číslo (2k + 1)',
      svg: wrap(
        `<rect x="80" y="170" width="160" height="40" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2.2"/>` +
        `<rect x="250" y="170" width="60" height="40" fill="rgba(176,106,18,0.26)" stroke="#B06A12" stroke-width="2.4"/>` +
        `<rect x="320" y="170" width="160" height="40" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2.2"/>` +
        lbl(160, 196, 'k = 4', '#1B4F8C', 16, 700) + lbl(280, 196, '+ 1', '#B06A12', 17, 700) + lbl(400, 196, 'k = 4', '#1B4F8C', 16, 700) +
        lbl(280, 265, '9 = 4 + 1 + 4  (liší se o jednotku od sudého)', '#4A4338', 16, 600)
      )
    },
    'Def.VII.8': {
      title_cs: 'Definice VII.8 · Sudosudé číslo (sudé × sudé)',
      svg: wrap(
        [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => `<rect x="${180 + c * 50}" y="${95 + r * 44}" width="44" height="38" rx="3" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="1.8"/>`).join('')).join('') +
        lbl(280, 315, '16 = 4 × 4  (sudý počet sudých částí)', '#1B4F8C', 17, 700)
      )
    },
    'Def.VII.9': {
      title_cs: 'Definice VII.9 · Sudoliché číslo (sudé × liché)',
      svg: wrap(
        [0, 1].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${145 + c * 54}" y="${135 + r * 52}" width="48" height="44" rx="3" fill="rgba(13,122,86,0.18)" stroke="#0D7A56" stroke-width="1.8"/>`).join('')).join('') +
        lbl(280, 285, '10 = 2 × 5  (sudé číslo × liché číslo)', '#0D7A56', 17, 700)
      )
    },
    'Def.VII.10': {
      title_cs: 'Definice VII.10 · Licholiché číslo (liché × liché)',
      svg: wrap(
        [0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${145 + c * 54}" y="${110 + r * 50}" width="48" height="42" rx="3" fill="rgba(176,106,18,0.20)" stroke="#B06A12" stroke-width="1.8"/>`).join('')).join('') +
        lbl(280, 305, '15 = 3 × 5  (lichý počet lichých částí)', '#B06A12', 17, 700)
      )
    },
    'Def.VII.11': {
      title_cs: 'Definice VII.11 · Prvočíslo (kmenné číslo)',
      svg: wrap(
        [0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${75 + i * 58}" y="165" width="52" height="42" rx="4" fill="rgba(176,106,18,0.22)" stroke="#B06A12" stroke-width="2"/>` + lbl(101 + i * 58, 192, '1', '#B06A12', 15, 700)).join('') +
        lbl(280, 265, 'p = 7 : jediný menší dělitel je jednotka 1', '#B06A12', 17, 700) +
        lbl(280, 300, '2, 3, 5, 7, 11, 13, 17, 19, …', '#4A4338', 15)
      )
    },
    'Def.VII.12': {
      title_cs: 'Definice VII.12 · Nesoudělná čísla (NSD = 1)',
      svg: wrap(
        `<rect x="85" y="125" width="240" height="30" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2.2"/>` + lbl(345, 146, '8', '#1B4F8C', 17, 700) +
        `<rect x="85" y="185" width="270" height="30" fill="rgba(13,122,86,0.18)" stroke="#0D7A56" stroke-width="2.2"/>` + lbl(375, 206, '9', '#0D7A56', 17, 700) +
        `<rect x="85" y="250" width="30" height="30" fill="rgba(176,106,18,0.26)" stroke="#B06A12" stroke-width="2.2"/>` + lbl(195, 271, 'společná míra = 1', '#B06A12', 16, 700) +
        lbl(280, 330, 'NSD(8, 9) = 1  (navzájem kmenná)', '#4A4338', 16, 600)
      )
    },
    'Def.VII.13': {
      title_cs: 'Definice VII.13 · Složené číslo',
      svg: wrap(
        [0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${170 + c * 56}" y="${115 + r * 48}" width="50" height="42" rx="3" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2"/>`).join('')).join('') +
        lbl(280, 305, '12 = 3 × 4  (má vlastního dělitele > 1)', '#1B4F8C', 17, 700)
      )
    },
    'Def.VII.14': {
      title_cs: 'Definice VII.14 · Soudělná čísla (NSD > 1)',
      svg: wrap(
        [0, 1, 2].map(i => `<rect x="${85 + i * 90}" y="120" width="90" height="30" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2"/>`).join('') + lbl(385, 141, '12', '#1B4F8C', 16, 700) +
        [0, 1, 2, 3].map(i => `<rect x="${85 + i * 90}" y="180" width="90" height="30" fill="rgba(13,122,86,0.18)" stroke="#0D7A56" stroke-width="2"/>`).join('') + lbl(470, 201, '16', '#0D7A56', 16, 700) +
        `<rect x="85" y="250" width="90" height="30" fill="rgba(176,106,18,0.26)" stroke="#B06A12" stroke-width="2.2"/>` + lbl(265, 271, 'společná míra d = 4', '#B06A12', 16, 700)
      )
    },
    'Def.VII.15': {
      title_cs: 'Definice VII.15 · Násobení přirozených čísel',
      svg: wrap(
        [0, 1, 2].map(i => `<rect x="${85 + i * 130}" y="165" width="124" height="38" rx="3" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(147 + i * 130, 190, 'b = 5', '#1B4F8C', 16, 700)).join('') +
        lbl(280, 258, 'a · b = b + b + b = 3 × 5 = 15', '#B06A12', 18, 700)
      )
    },
    'Def.VII.16': {
      title_cs: 'Definice VII.16 · Rovinné číslo (a × b)',
      svg: wrap(
        [0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${145 + c * 54}" y="${110 + r * 50}" width="48" height="44" rx="3" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="1.8"/>`).join('')).join('') +
        lbl(115, 190, 'a = 3', '#B06A12', 16, 700) + lbl(280, 95, 'b = 5', '#0D7A56', 16, 700) +
        lbl(280, 305, 'rovinné číslo = 3 × 5 = 15 (strany 3 a 5)', '#1B4F8C', 16, 700)
      )
    },
    'Def.VII.17': {
      title_cs: 'Definice VII.17 · Prostorové (tělesové) číslo (a × b × c)',
      svg: wrap(
        poly([[165, 175], [335, 175], [335, 295], [165, 295]], 'rgba(27,79,140,0.16)', '#1B4F8C', 2.2) +
        poly([[165, 175], [230, 125], [400, 125], [335, 175]], 'rgba(13,122,86,0.16)', '#0D7A56', 2.2) +
        poly([[335, 175], [400, 125], [400, 245], [335, 295]], 'rgba(176,106,18,0.18)', '#B06A12', 2.2) +
        lbl(250, 322, 'a = 4', '#1B4F8C', 15, 700) + lbl(138, 240, 'b = 3', '#1B4F8C', 15, 700) + lbl(388, 285, 'c = 2', '#B06A12', 15, 700) +
        lbl(280, 370, 'tělesové číslo = 4 × 3 × 2 = 24', '#4A4338', 16, 700)
      )
    },
    'Def.VII.18': {
      title_cs: 'Definice VII.18 · Čtvercové číslo (a²)',
      svg: wrap(
        [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => `<rect x="${185 + c * 48}" y="${95 + r * 48}" width="42" height="42" rx="3" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2"/>`).join('')).join('') +
        lbl(280, 325, '4² = 4 × 4 = 16  (součin dvou stejných čísel)', '#1B4F8C', 17, 700)
      )
    },
    'Def.VII.19': {
      title_cs: 'Definice VII.19 · Krychlové číslo (a³)',
      svg: wrap(
        poly([[185, 170], [325, 170], [325, 310], [185, 310]], 'rgba(27,79,140,0.18)', '#1B4F8C', 2.4) +
        poly([[185, 170], [245, 120], [385, 120], [325, 170]], 'rgba(13,122,86,0.18)', '#0D7A56', 2.4) +
        poly([[325, 170], [385, 120], [385, 260], [325, 310]], 'rgba(176,106,18,0.20)', '#B06A12', 2.4) +
        lbl(280, 365, '3³ = 3 × 3 × 3 = 27  (součin tří stejných čísel)', '#1B4F8C', 17, 700)
      )
    },
    'Def.VII.20': {
      title_cs: 'Definice VII.20 · Úměrná čísla (A : B = C : D)',
      svg: wrap(
        `<rect x="80" y="110" width="120" height="28" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(225, 130, '4', '#1B4F8C', 16, 700) +
        `<rect x="80" y="152" width="180" height="28" fill="rgba(13,122,86,0.18)" stroke="#0D7A56" stroke-width="2"/>` + lbl(285, 172, '6', '#0D7A56', 16, 700) +
        `<rect x="80" y="215" width="180" height="28" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(285, 235, '6', '#1B4F8C', 16, 700) +
        `<rect x="80" y="257" width="270" height="28" fill="rgba(13,122,86,0.18)" stroke="#0D7A56" stroke-width="2"/>` + lbl(375, 277, '9', '#0D7A56', 16, 700) +
        lbl(280, 340, '4 : 6  =  6 : 9  =  ⅔  (stejný díl / díly / násobek)', '#B06A12', 17, 700)
      )
    },
    'Def.VII.21': {
      title_cs: 'Definice VII.21 · Podobná rovinná a prostorová čísla',
      svg: wrap(
        `<rect x="85" y="165" width="120" height="80" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2.2"/>` + lbl(145, 210, '2×3 = 6', '#1B4F8C', 16, 700) +
        `<rect x="275" y="125" width="180" height="120" fill="rgba(13,122,86,0.16)" stroke="#0D7A56" stroke-width="2.2"/>` + lbl(365, 190, '4×6 = 24', '#0D7A56', 17, 700) +
        lbl(280, 310, 'úměrné strany: 2 : 3 = 4 : 6  (podobná rovinná čísla)', '#4A4338', 16, 600)
      )
    },
    'Def.VII.22': {
      title_cs: 'Definice VII.22 · Dokonalé (plné) číslo',
      svg: wrap(
        `<rect x="85" y="125" width="390" height="36" rx="4" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2.4"/>` + lbl(280, 149, '6  (dokonalé číslo)', '#1B4F8C', 17, 700) +
        `<rect x="85" y="195" width="65" height="36" fill="rgba(176,106,18,0.24)" stroke="#B06A12" stroke-width="2"/>` + lbl(117, 219, '1', '#B06A12', 16, 700) +
        `<rect x="150" y="195" width="130" height="36" fill="rgba(13,122,86,0.20)" stroke="#0D7A56" stroke-width="2"/>` + lbl(215, 219, '+ 2', '#0D7A56', 16, 700) +
        `<rect x="280" y="195" width="195" height="36" fill="rgba(27,79,140,0.22)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(377, 219, '+ 3', '#1B4F8C', 16, 700) +
        lbl(280, 290, '6 = 1 + 2 + 3   |   28 = 1 + 2 + 4 + 7 + 14', '#B06A12', 18, 700) +
        lbl(280, 325, 'součet všech vlastních dělitelů se rovná samotnému číslu', '#4A4338', 14)
      )
    },

    // === BOOK X · DEFINITIONS (I.1–4, II.1–6, III.1–6) ===
    'Def.X.1': {
      title_cs: 'Definice X.I.1 · Souměřitelné a nesouměřitelné veličiny',
      svg: wrap(
        [0, 1, 2].map(i => `<rect x="${80 + i * 75}" y="110" width="75" height="28" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2"/>`).join('') + lbl(325, 130, 'A = 3·u', '#1B4F8C', 15, 700) +
        [0, 1, 2, 3, 4].map(i => `<rect x="${80 + i * 75}" y="155" width="75" height="28" fill="rgba(13,122,86,0.18)" stroke="#0D7A56" stroke-width="2"/>`).join('') + lbl(480, 175, 'B = 5·u', '#0D7A56', 15, 700) +
        `<rect x="80" y="235" width="120" height="28" fill="rgba(27,79,140,0.12)" stroke="#1B4F8C" stroke-width="2"/>` + lbl(225, 255, '1', '#1B4F8C', 15, 700) +
        `<rect x="80" y="280" width="170" height="28" fill="rgba(176,106,18,0.22)" stroke="#B06A12" stroke-width="2" stroke-dasharray="5 3"/>` + lbl(290, 300, '√2 (nesouměřitelné)', '#B06A12', 15, 700) +
        lbl(280, 360, 'souměřitelné: mají společnou míru u  |  nesouměřitelné: žádná společná míra', '#4A4338', 13, 600)
      )
    },
    'Def.X.2': {
      title_cs: 'Definice X.I.2 · Úsečky souměřitelné ve čtverci',
      svg: wrap(
        `<rect x="105" y="140" width="105" height="105" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2.4"/>` + lbl(157, 198, 'a² = 1', '#1B4F8C', 17, 700) +
        `<rect x="270" y="96" width="149" height="149" fill="rgba(176,106,18,0.18)" stroke="#B06A12" stroke-width="2.4"/>` + lbl(344, 176, 'b² = 2', '#B06A12', 17, 700) +
        lbl(280, 300, 'a = 1, b = √2 : nesouměřitelné v délce, ale souměřitelné ve čtverci!', '#1B4F8C', 15, 700) +
        lbl(280, 335, 'čtverce a² a b² mají společnou plošnou míru (poměr 1 : 2)', '#4A4338', 14)
      )
    },
    'Def.X.3': {
      title_cs: 'Definice X.I.3 · Racionální (změrná) a iracionální (nezměrná) úsečka',
      svg: wrap(
        `<rect x="75" y="105" width="140" height="26" rx="3" fill="rgba(27,79,140,0.22)" stroke="#1B4F8C" stroke-width="2.4"/>` + lbl(285, 124, 'zvolená racionální ρ', '#1B4F8C', 15, 700) +
        `<rect x="75" y="165" width="198" height="26" rx="3" fill="rgba(13,122,86,0.20)" stroke="#0D7A56" stroke-width="2.2"/>` + lbl(375, 184, 'ρ√2 (racionální ve čtverci!)', '#0D7A56', 14, 700) +
        `<rect x="75" y="235" width="235" height="26" rx="3" fill="rgba(176,106,18,0.22)" stroke="#B06A12" stroke-width="2.2" stroke-dasharray="5 3"/>` + lbl(415, 254, 'ρ∜2 (iracionální!)', '#B06A12', 15, 700) +
        lbl(280, 325, 'U Eukleida je racionální každá úsečka souměřitelná s ρ v délce NEBO ve čtverci', '#4A4338', 13, 600)
      )
    },
    'Def.X.4': {
      title_cs: 'Definice X.I.4 · Racionální a iracionální plocha',
      svg: wrap(
        `<rect x="85" y="120" width="120" height="120" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2.4"/>` + lbl(145, 186, 'ρ² (racion.)', '#1B4F8C', 15, 700) +
        `<rect x="260" y="120" width="170" height="120" fill="rgba(176,106,18,0.20)" stroke="#B06A12" stroke-width="2.4" stroke-dasharray="5 3"/>` + lbl(345, 186, 'ρ²√2 (iracion.)', '#B06A12', 15, 700) +
        lbl(280, 305, 'plocha souměřitelná s ρ² = racionální  |  nesouměřitelná = iracionální', '#4A4338', 14, 600) +
        lbl(280, 338, 'strana čtverce rovného iracionální ploše je iracionální úsečka', '#1B4F8C', 14, 700)
      )
    },
    'Def.X.5': {
      title_cs: 'Definice X.II.1 · První dvojčlenka (1. binomická úsečka)',
      svg: wrap(
        `<rect x="75" y="155" width="240" height="34" fill="rgba(27,79,140,0.22)" stroke="#1B4F8C" stroke-width="2.4"/>` + lbl(195, 178, 'x (souměř. s ρ)', '#1B4F8C', 15, 700) +
        `<rect x="315" y="155" width="170" height="34" fill="rgba(13,122,86,0.20)" stroke="#0D7A56" stroke-width="2.4"/>` + lbl(400, 178, '+ y', '#0D7A56', 15, 700) +
        lbl(280, 255, '1. dvojčlenka: x + y  (např. 3 + √5)', '#B06A12', 18, 700) +
        lbl(280, 295, '√(x² − y²) souměřitelné s x   ∧   větší člen x souměřitelný s ρ', '#4A4338', 14, 600)
      )
    },
    'Def.X.6': {
      title_cs: 'Definice X.II.2 · Druhá dvojčlenka (2. binomická úsečka)',
      svg: wrap(
        `<rect x="75" y="155" width="240" height="34" fill="rgba(13,122,86,0.18)" stroke="#0D7A56" stroke-width="2.4"/>` + lbl(195, 178, 'x', '#0D7A56', 16, 700) +
        `<rect x="315" y="155" width="170" height="34" fill="rgba(27,79,140,0.22)" stroke="#1B4F8C" stroke-width="2.4"/>` + lbl(400, 178, '+ y (souměř. s ρ)', '#1B4F8C', 14, 700) +
        lbl(280, 255, '2. dvojčlenka: x + y  (např. √18 + 4)', '#B06A12', 18, 700) +
        lbl(280, 295, '√(x² − y²) souměřitelné s x   ∧   menší člen y souměřitelný s ρ', '#4A4338', 14, 600)
      )
    },
    'Def.X.7': {
      title_cs: 'Definice X.II.3 · Třetí dvojčlenka (3. binomická úsečka)',
      svg: wrap(
        `<rect x="75" y="155" width="240" height="34" fill="rgba(176,106,18,0.20)" stroke="#B06A12" stroke-width="2.4"/>` + lbl(195, 178, 'x (nesouměř. s ρ)', '#B06A12', 14, 700) +
        `<rect x="315" y="155" width="170" height="34" fill="rgba(176,106,18,0.14)" stroke="#B06A12" stroke-width="2.4"/>` + lbl(400, 178, '+ y (nesouměř.)', '#B06A12', 13, 700) +
        lbl(280, 255, '3. dvojčlenka: x + y  (např. √24 + √18)', '#B06A12', 18, 700) +
        lbl(280, 295, '√(x² − y²) souměřitelné s x   ∧   ani x, ani y souměřitelné s ρ', '#4A4338', 14, 600)
      )
    },
    'Def.X.8': {
      title_cs: 'Definice X.II.4 · Čtvrtá dvojčlenka (4. binomická úsečka)',
      svg: wrap(
        `<rect x="75" y="155" width="240" height="34" fill="rgba(27,79,140,0.22)" stroke="#1B4F8C" stroke-width="2.4"/>` + lbl(195, 178, 'x (souměř. s ρ)', '#1B4F8C', 15, 700) +
        `<rect x="315" y="155" width="170" height="34" fill="rgba(158,68,42,0.18)" stroke="#9E442A" stroke-width="2.2" stroke-dasharray="5 3"/>` + lbl(400, 178, '+ y', '#9E442A', 15, 700) +
        lbl(280, 255, '4. dvojčlenka: x + y  (např. 3 + √3)', '#9E442A', 18, 700) +
        lbl(280, 295, '√(x² − y²) NESOUMĚŘITELNÉ s x   ∧   větší x souměřitelné s ρ', '#4A4338', 14, 600)
      )
    },
    'Def.X.9': {
      title_cs: 'Definice X.II.5 · Pátá dvojčlenka (5. binomická úsečka)',
      svg: wrap(
        `<rect x="75" y="155" width="240" height="34" fill="rgba(158,68,42,0.18)" stroke="#9E442A" stroke-width="2.2" stroke-dasharray="5 3"/>` + lbl(195, 178, 'x', '#9E442A', 16, 700) +
        `<rect x="315" y="155" width="170" height="34" fill="rgba(27,79,140,0.22)" stroke="#1B4F8C" stroke-width="2.4"/>` + lbl(400, 178, '+ y (souměř. s ρ)', '#1B4F8C', 14, 700) +
        lbl(280, 255, '5. dvojčlenka: x + y  (např. √6 + 2)', '#9E442A', 18, 700) +
        lbl(280, 295, '√(x² − y²) NESOUMĚŘITELNÉ s x   ∧   menší y souměřitelné s ρ', '#4A4338', 14, 600)
      )
    },
    'Def.X.10': {
      title_cs: 'Definice X.II.6 · Šestá dvojčlenka (6. binomická úsečka)',
      svg: wrap(
        `<rect x="75" y="155" width="240" height="34" fill="rgba(158,68,42,0.18)" stroke="#9E442A" stroke-width="2.2" stroke-dasharray="5 3"/>` + lbl(195, 178, 'x (nesouměř.)', '#9E442A', 14, 700) +
        `<rect x="315" y="155" width="170" height="34" fill="rgba(158,68,42,0.12)" stroke="#9E442A" stroke-width="2.2" stroke-dasharray="5 3"/>` + lbl(400, 178, '+ y (nesouměř.)', '#9E442A', 13, 700) +
        lbl(280, 255, '6. dvojčlenka: x + y  (např. √6 + √2)', '#9E442A', 18, 700) +
        lbl(280, 295, '√(x² − y²) NESOUMĚŘITELNÉ s x   ∧   ani x, ani y souměřitelné s ρ', '#4A4338', 14, 600)
      )
    },
    'Def.X.11': {
      title_cs: 'Definice X.III.1 · První úsečnice (1. apotoma)',
      svg: wrap(
        `<rect x="75" y="155" width="230" height="34" fill="rgba(27,79,140,0.22)" stroke="#1B4F8C" stroke-width="2.4"/>` + lbl(190, 178, 'x − y (apotoma)', '#1B4F8C', 15, 700) +
        `<rect x="305" y="155" width="175" height="34" fill="rgba(13,122,86,0.14)" stroke="#0D7A56" stroke-width="2" stroke-dasharray="4 3"/>` + lbl(392, 178, 'přídavek y', '#0D7A56', 14, 700) +
        lbl(280, 255, '1. úsečnice: x − y  (např. 3 − √5)', '#1B4F8C', 18, 700) +
        lbl(280, 295, '√(x² − y²) souměřitelné s x   ∧   celá x souměřitelná s ρ', '#4A4338', 14, 600)
      )
    },
    'Def.X.12': {
      title_cs: 'Definice X.III.2 · Druhá úsečnice (2. apotoma)',
      svg: wrap(
        `<rect x="75" y="155" width="230" height="34" fill="rgba(13,122,86,0.18)" stroke="#0D7A56" stroke-width="2.4"/>` + lbl(190, 178, 'x − y', '#0D7A56', 16, 700) +
        `<rect x="305" y="155" width="175" height="34" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2" stroke-dasharray="4 3"/>` + lbl(392, 178, 'y (souměř. s ρ)', '#1B4F8C', 14, 700) +
        lbl(280, 255, '2. úsečnice: x − y  (např. √18 − 4)', '#1B4F8C', 18, 700) +
        lbl(280, 295, '√(x² − y²) souměřitelné s x   ∧   přídavek y souměřitelný s ρ', '#4A4338', 14, 600)
      )
    },
    'Def.X.13': {
      title_cs: 'Definice X.III.3 · Třetí úsečnice (3. apotoma)',
      svg: wrap(
        `<rect x="75" y="155" width="230" height="34" fill="rgba(176,106,18,0.20)" stroke="#B06A12" stroke-width="2.4"/>` + lbl(190, 178, 'x − y', '#B06A12', 16, 700) +
        `<rect x="305" y="155" width="175" height="34" fill="rgba(176,106,18,0.12)" stroke="#B06A12" stroke-width="2" stroke-dasharray="4 3"/>` + lbl(392, 178, 'přídavek y', '#B06A12', 14, 700) +
        lbl(280, 255, '3. úsečnice: x − y  (např. √24 − √18)', '#B06A12', 18, 700) +
        lbl(280, 295, '√(x² − y²) souměřitelné s x   ∧   ani x, ani y souměřitelné s ρ', '#4A4338', 14, 600)
      )
    },
    'Def.X.14': {
      title_cs: 'Definice X.III.4 · Čtvrtá úsečnice (4. apotoma)',
      svg: wrap(
        `<rect x="75" y="155" width="230" height="34" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2.4"/>` + lbl(190, 178, 'x − y (x ∥ ρ)', '#1B4F8C', 15, 700) +
        `<rect x="305" y="155" width="175" height="34" fill="rgba(158,68,42,0.16)" stroke="#9E442A" stroke-width="2" stroke-dasharray="4 3"/>` + lbl(392, 178, 'přídavek y', '#9E442A', 14, 700) +
        lbl(280, 255, '4. úsečnice: x − y  (např. 3 − √3)', '#9E442A', 18, 700) +
        lbl(280, 295, '√(x² − y²) NESOUMĚŘITELNÉ s x   ∧   celá x souměřitelná s ρ', '#4A4338', 14, 600)
      )
    },
    'Def.X.15': {
      title_cs: 'Definice X.III.5 · Pátá úsečnice (5. apotoma)',
      svg: wrap(
        `<rect x="75" y="155" width="230" height="34" fill="rgba(158,68,42,0.18)" stroke="#9E442A" stroke-width="2.2" stroke-dasharray="5 3"/>` + lbl(190, 178, 'x − y', '#9E442A', 16, 700) +
        `<rect x="305" y="155" width="175" height="34" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2" stroke-dasharray="4 3"/>` + lbl(392, 178, 'y (souměř. s ρ)', '#1B4F8C', 14, 700) +
        lbl(280, 255, '5. úsečnice: x − y  (např. √6 − 2)', '#9E442A', 18, 700) +
        lbl(280, 295, '√(x² − y²) NESOUMĚŘITELNÉ s x   ∧   přídavek y souměřitelný s ρ', '#4A4338', 14, 600)
      )
    },
    'Def.X.16': {
      title_cs: 'Definice X.III.6 · Šestá úsečnice (6. apotoma)',
      svg: wrap(
        `<rect x="75" y="155" width="230" height="34" fill="rgba(158,68,42,0.18)" stroke="#9E442A" stroke-width="2.2" stroke-dasharray="5 3"/>` + lbl(190, 178, 'x − y', '#9E442A', 16, 700) +
        `<rect x="305" y="155" width="175" height="34" fill="rgba(158,68,42,0.12)" stroke="#9E442A" stroke-width="2" stroke-dasharray="4 3"/>` + lbl(392, 178, 'přídavek y', '#9E442A', 14, 700) +
        lbl(280, 255, '6. úsečnice: x − y  (např. √6 − √2)', '#9E442A', 18, 700) +
        lbl(280, 295, '√(x² − y²) NESOUMĚŘITELNÉ s x   ∧   ani x, ani y souměřitelné s ρ', '#4A4338', 14, 600)
      )
    },

    // === BOOK XI · DEFINITIONS (1–28 · 3D Solid Geometry) ===
    'Def.XI.1': {
      title_cs: 'Definice XI.1 · Těleso (délka, šířka, výška)',
      svg: wrap(
        poly([[140, 175], [340, 175], [340, 305], [140, 305]], 'rgba(27,79,140,0.16)', '#1B4F8C', 2.4) +
        poly([[140, 175], [215, 115], [415, 115], [340, 175]], 'rgba(13,122,86,0.16)', '#0D7A56', 2.4) +
        poly([[340, 175], [415, 115], [415, 245], [340, 305]], 'rgba(176,106,18,0.18)', '#B06A12', 2.4) +
        lbl(240, 332, 'délka (a)', '#1B4F8C', 15, 700) + lbl(395, 285, 'šířka (b)', '#B06A12', 15, 700) + lbl(110, 245, 'výška (c)', '#0D7A56', 15, 700)
      )
    },
    'Def.XI.2': {
      title_cs: 'Definice XI.2 · Hranice tělesa je plocha',
      svg: wrap(
        poly([[145, 175], [335, 175], [335, 300], [145, 300]], 'rgba(27,79,140,0.08)', '#8E826E', 1.8) +
        poly([[145, 175], [220, 115], [410, 115], [335, 175]], 'rgba(176,106,18,0.28)', '#B06A12', 2.8) +
        poly([[335, 175], [410, 115], [410, 240], [335, 300]], 'rgba(27,79,140,0.10)', '#8E826E', 1.8) +
        lbl(280, 355, 'hranice 3D tělesa je 2D plocha (stěna)', '#B06A12', 16, 700)
      )
    },
    'Def.XI.3': {
      title_cs: 'Definice XI.3 · Přímka kolmá k rovině',
      svg: wrap(
        poly([[75, 310], [175, 225], [485, 225], [385, 310]], 'rgba(27,79,140,0.12)', '#1B4F8C', 2.2) +
        ln(280, 270, 280, 95, '#B06A12', 3.4) +
        ln(175, 270, 385, 270, '#0D7A56', 2) + ln(215, 298, 345, 242, '#0D7A56', 2) +
        `<rect x="280" y="246" width="24" height="24" fill="rgba(176,106,18,0.2)" stroke="#B06A12" stroke-width="1.8"/>` +
        lbl(280, 360, 'p ⊥ π  ⇔  p svírá pravý úhel se všemi přímkami v π procházejícími patou', '#4A4338', 13, 600)
      )
    },
    'Def.XI.4': {
      title_cs: 'Definice XI.4 · Rovina kolmá k rovině',
      svg: wrap(
        poly([[70, 315], [165, 235], [490, 235], [395, 315]], 'rgba(27,79,140,0.14)', '#1B4F8C', 2.2) +
        poly([[175, 275], [240, 220], [240, 95], [175, 150]], 'rgba(13,122,86,0.20)', '#0D7A56', 2.4) +
        ln(208, 247, 208, 122, '#B06A12', 3) + ln(208, 247, 330, 247, '#B06A12', 2.6) +
        `<rect x="208" y="223" width="24" height="24" fill="rgba(176,106,18,0.22)" stroke="#B06A12" stroke-width="1.8"/>` +
        lbl(280, 365, 'σ ⊥ π  ⇔  kolmice v σ na průsečnici je kolmá k rovině π', '#1B4F8C', 15, 700)
      )
    },
    'Def.XI.5': {
      title_cs: 'Definice XI.5 · Odchylka (sklon) přímky od roviny',
      svg: wrap(
        poly([[70, 315], [165, 230], [490, 230], [395, 315]], 'rgba(27,79,140,0.12)', '#1B4F8C', 2.2) +
        ln(170, 285, 355, 120, '#B06A12', 3.2) +
        ln(355, 120, 355, 285, '#8E826E', 2, '6 4') +
        ln(170, 285, 355, 285, '#0D7A56', 2.8) +
        `<path d="M235,285 A65,65 0 0,0 218,242" fill="none" stroke="#B06A12" stroke-width="2.6"/>` +
        lbl(252, 268, 'φ', '#B06A12', 19, 700) +
        lbl(280, 365, 'úhel φ mezi přímkou a jejím kolmým průmětem do roviny', '#4A4338', 14, 600)
      )
    },
    'Def.XI.6': {
      title_cs: 'Definice XI.6 · Odchylka (sklon) dvou rovin',
      svg: wrap(
        poly([[75, 310], [165, 235], [485, 235], [395, 310]], 'rgba(27,79,140,0.14)', '#1B4F8C', 2.2) +
        poly([[150, 275], [220, 215], [390, 115], [320, 175]], 'rgba(13,122,86,0.20)', '#0D7A56', 2.2) +
        ln(185, 245, 330, 245, '#B06A12', 2.8) + ln(185, 245, 305, 175, '#B06A12', 2.8) +
        lbl(270, 226, 'α', '#B06A12', 20, 700) +
        lbl(280, 360, 'úhel kolmic vedených v obou rovinách k témuž bodu průsečnice', '#4A4338', 14, 600)
      )
    },
    'Def.XI.7': {
      title_cs: 'Definice XI.7 · Stejný sklon dvou dvojic rovin',
      svg: wrap(
        poly([[65, 275], [235, 275], [205, 165]], 'rgba(27,79,140,0.16)', '#1B4F8C', 2.2) +
        poly([[315, 275], [485, 275], [455, 165]], 'rgba(13,122,86,0.16)', '#0D7A56', 2.2) +
        lbl(150, 255, 'α', '#1B4F8C', 20, 700) + lbl(400, 255, 'α', '#0D7A56', 20, 700) +
        lbl(280, 340, 'dvojice rovin jsou stejně skloněné, jsou-li úhly sklonu shodné', '#4A4338', 14, 600)
      )
    },
    'Def.XI.8': {
      title_cs: 'Definice XI.8 · Rovnoběžné roviny (π ∥ σ)',
      svg: wrap(
        poly([[95, 175], [185, 115], [465, 115], [375, 175]], 'rgba(27,79,140,0.16)', '#1B4F8C', 2.4) +
        poly([[95, 295], [185, 235], [465, 235], [375, 295]], 'rgba(13,122,86,0.16)', '#0D7A56', 2.4) +
        lbl(280, 215, 'π ∥ σ  (neprotínají se)', '#B06A12', 18, 700)
      )
    },
    'Def.XI.9': {
      title_cs: 'Definice XI.9 · Podobná tělesa',
      svg: wrap(
        poly([[75, 200], [210, 200], [210, 315], [75, 315]], 'rgba(27,79,140,0.16)', '#1B4F8C', 2.2) +
        poly([[75, 200], [125, 160], [260, 160], [210, 200]], 'rgba(27,79,140,0.10)', '#1B4F8C', 2) +
        poly([[210, 200], [260, 160], [260, 275], [210, 315]], 'rgba(27,79,140,0.22)', '#1B4F8C', 2) +
        poly([[340, 235], [430, 235], [430, 312], [340, 312]], 'rgba(13,122,86,0.16)', '#0D7A56', 2.2) +
        poly([[340, 235], [373, 208], [463, 208], [430, 235]], 'rgba(13,122,86,0.10)', '#0D7A56', 2) +
        poly([[430, 235], [463, 208], [463, 285], [430, 312]], 'rgba(13,122,86,0.22)', '#0D7A56', 2) +
        lbl(280, 370, 'omezena stejným počtem podobných rovinných stěn', '#4A4338', 14, 600)
      )
    },
    'Def.XI.10': {
      title_cs: 'Definice XI.10 · Shodná a podobná tělesa',
      svg: wrap(
        poly([[95, 185], [215, 185], [215, 295], [95, 295]], 'rgba(27,79,140,0.18)', '#1B4F8C', 2.2) +
        poly([[335, 185], [455, 185], [455, 295], [335, 295]], 'rgba(13,122,86,0.18)', '#0D7A56', 2.2) +
        lbl(275, 248, '≅', '#B06A12', 30, 700) +
        lbl(280, 355, 'omezena stejným počtem shodných podobných rovin', '#4A4338', 14, 600)
      )
    },
    'Def.XI.11': {
      title_cs: 'Definice XI.11 · Prostorový (mnohostěnný) úhel',
      svg: wrap(
        poly([[280, 85], [140, 295], [280, 330]], 'rgba(27,79,140,0.18)', '#1B4F8C', 2.2) +
        poly([[280, 85], [280, 330], [425, 290]], 'rgba(13,122,86,0.18)', '#0D7A56', 2.2) +
        ln(140, 295, 425, 290, '#8E826E', 1.6, '5 4') +
        pt(280, 85, 'V', 0, -14, '#B06A12') +
        lbl(280, 375, 'sklon více než dvou nekomplanárních přímek sbíhajících se ve vrcholu V', '#4A4338', 13, 600)
      )
    },
    'Def.XI.12': {
      title_cs: 'Definice XI.12 · Jehlan (pyramida)',
      svg: wrap(
        poly([[280, 85], [135, 295], [295, 330]], 'rgba(27,79,140,0.18)', '#1B4F8C', 2.2) +
        poly([[280, 85], [295, 330], [430, 285]], 'rgba(13,122,86,0.18)', '#0D7A56', 2.2) +
        ln(135, 295, 430, 285, '#8E826E', 1.8, '5 4') +
        pt(280, 85, 'V', 0, -14, '#B06A12') +
        lbl(280, 375, 'těleso omezené základnou a trojúhelníkovými stěnami sbíhajícími se ve vrcholu', '#4A4338', 13, 600)
      )
    },
    'Def.XI.13': {
      title_cs: 'Definice XI.13 · Hranol (prizma)',
      svg: wrap(
        poly([[140, 285], [305, 285], [225, 210]], 'rgba(27,79,140,0.12)', '#8E826E', 1.8) +
        poly([[140, 155], [305, 155], [225, 85]], 'rgba(13,122,86,0.22)', '#0D7A56', 2.4) +
        ln(140, 155, 140, 285, '#1B4F8C', 2.4) + ln(305, 155, 305, 285, '#1B4F8C', 2.4) + ln(225, 85, 225, 210, '#8E826E', 1.8, '5 4') +
        lbl(280, 345, 'dvě shodné rovnoběžné podstavy + rovnoběžníkové boční stěny', '#1B4F8C', 14, 700)
      )
    },
    'Def.XI.14': {
      title_cs: 'Definice XI.14 · Koule (rotace půlkruhu kolem průměru)',
      svg: wrap(
        `<circle cx="280" cy="205" r="120" fill="rgba(27,79,140,0.12)" stroke="#1B4F8C" stroke-width="2.6"/>` +
        `<ellipse cx="280" cy="205" rx="120" ry="36" fill="none" stroke="#0D7A56" stroke-width="2" stroke-dasharray="5 4"/>` +
        ln(280, 85, 280, 325, '#B06A12', 2.4) +
        pt(280, 205, 'O', 14, -6, '#B06A12') +
        lbl(280, 368, 'těleso vytvořené otočením půlkruhu kolem pevného průměru', '#4A4338', 14, 600)
      )
    },
    'Def.XI.15': {
      title_cs: 'Definice XI.15 · Osa koule',
      svg: wrap(
        `<circle cx="280" cy="205" r="115" fill="rgba(27,79,140,0.08)" stroke="#8E826E" stroke-width="2"/>` +
        ln(280, 65, 280, 345, '#B06A12', 3.4) +
        lbl(335, 145, 'osa otáčení', '#B06A12', 16, 700)
      )
    },
    'Def.XI.16': {
      title_cs: 'Definice XI.16 · Střed koule',
      svg: wrap(
        `<circle cx="280" cy="205" r="115" fill="rgba(27,79,140,0.10)" stroke="#1B4F8C" stroke-width="2.4"/>` +
        ln(280, 205, 395, 205, '#B06A12', 2.2) + ln(280, 205, 200, 122, '#B06A12', 2.2) +
        pt(280, 205, 'O (střed)', 14, 18, '#B06A12')
      )
    },
    'Def.XI.17': {
      title_cs: 'Definice XI.17 · Průměr koule',
      svg: wrap(
        `<circle cx="280" cy="205" r="115" fill="rgba(27,79,140,0.10)" stroke="#1B4F8C" stroke-width="2.2"/>` +
        ln(165, 205, 395, 205, '#B06A12', 3.4) +
        pt(280, 205, 'O', 0, -14, '#1B4F8C') +
        lbl(280, 360, 'úsečka procházející středem koule a omezená jejím povrchem', '#4A4338', 14, 600)
      )
    },
    'Def.XI.18': {
      title_cs: 'Definice XI.18 · Kužel (rotace pravoúhlého trojúhelníku)',
      svg: wrap(
        `<ellipse cx="280" cy="300" rx="115" ry="34" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2.2"/>` +
        ln(280, 95, 165, 300, '#1B4F8C', 2.6) + ln(280, 95, 395, 300, '#1B4F8C', 2.6) +
        ln(280, 95, 280, 300, '#B06A12', 2.4, '6 4') +
        lbl(280, 375, 'pravoúhlý, tupoúhlý nebo ostroúhlý rotační kužel', '#4A4338', 14, 600)
      )
    },
    'Def.XI.19': {
      title_cs: 'Definice XI.19 · Osa kužele',
      svg: wrap(
        `<ellipse cx="280" cy="300" rx="110" ry="30" fill="rgba(27,79,140,0.08)" stroke="#8E826E" stroke-width="1.8"/>` +
        ln(280, 95, 170, 300, '#8E826E', 1.8) + ln(280, 95, 390, 300, '#8E826E', 1.8) +
        ln(280, 80, 280, 315, '#B06A12', 3.4) + lbl(335, 200, 'osa kužele', '#B06A12', 16, 700)
      )
    },
    'Def.XI.20': {
      title_cs: 'Definice XI.20 · Podstava kužele',
      svg: wrap(
        `<ellipse cx="280" cy="295" rx="120" ry="36" fill="rgba(13,122,86,0.26)" stroke="#0D7A56" stroke-width="2.8"/>` +
        ln(280, 95, 160, 295, '#8E826E', 1.8) + ln(280, 95, 400, 295, '#8E826E', 1.8) +
        lbl(280, 300, 'kruhová podstava', '#0D7A56', 16, 700)
      )
    },
    'Def.XI.21': {
      title_cs: 'Definice XI.21 · Válec (rotace obdélníku)',
      svg: wrap(
        `<ellipse cx="280" cy="300" rx="105" ry="30" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2.2"/>` +
        `<ellipse cx="280" cy="120" rx="105" ry="30" fill="rgba(13,122,86,0.16)" stroke="#0D7A56" stroke-width="2.2"/>` +
        ln(175, 120, 175, 300, '#1B4F8C', 2.4) + ln(385, 120, 385, 300, '#1B4F8C', 2.4) +
        ln(280, 120, 280, 300, '#B06A12', 2.2, '6 4') +
        lbl(280, 370, 'těleso vytvořené otočením obdélníku kolem pevné strany', '#4A4338', 14, 600)
      )
    },
    'Def.XI.22': {
      title_cs: 'Definice XI.22 · Osa válce',
      svg: wrap(
        `<ellipse cx="280" cy="300" rx="95" ry="26" fill="none" stroke="#8E826E" stroke-width="1.8"/>` +
        `<ellipse cx="280" cy="120" rx="95" ry="26" fill="none" stroke="#8E826E" stroke-width="1.8"/>` +
        ln(185, 120, 185, 300, '#8E826E', 1.8) + ln(375, 120, 375, 300, '#8E826E', 1.8) +
        ln(280, 95, 280, 325, '#B06A12', 3.4) + lbl(335, 215, 'osa válce', '#B06A12', 16, 700)
      )
    },
    'Def.XI.23': {
      title_cs: 'Definice XI.23 · Podstavy válce',
      svg: wrap(
        `<ellipse cx="280" cy="295" rx="105" ry="28" fill="rgba(13,122,86,0.24)" stroke="#0D7A56" stroke-width="2.6"/>` +
        `<ellipse cx="280" cy="125" rx="105" ry="28" fill="rgba(13,122,86,0.24)" stroke="#0D7A56" stroke-width="2.6"/>` +
        ln(175, 125, 175, 295, '#8E826E', 1.8) + ln(385, 125, 385, 295, '#8E826E', 1.8) +
        lbl(280, 215, 'dva shodné rovnoběžné kruhy', '#0D7A56', 16, 700)
      )
    },
    'Def.XI.24': {
      title_cs: 'Definice XI.24 · Podobné kužele a válce',
      svg: wrap(
        `<ellipse cx="165" cy="295" rx="75" ry="22" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2"/>` +
        ln(165, 120, 90, 295, '#1B4F8C', 2.2) + ln(165, 120, 240, 295, '#1B4F8C', 2.2) +
        `<ellipse cx="395" cy="295" rx="50" ry="15" fill="rgba(13,122,86,0.18)" stroke="#0D7A56" stroke-width="2"/>` +
        ln(395, 178, 345, 295, '#0D7A56', 2.2) + ln(395, 178, 445, 295, '#0D7A56', 2.2) +
        lbl(280, 360, 'osy a průměry podstav jsou úměrné: h₁ : h₂ = d₁ : d₂', '#B06A12', 16, 700)
      )
    },
    'Def.XI.25': {
      title_cs: 'Definice XI.25 · Krychle (pravidelný šestistěn)',
      svg: wrap(
        poly([[175, 165], [325, 165], [325, 315], [175, 315]], 'rgba(27,79,140,0.18)', '#1B4F8C', 2.4) +
        poly([[175, 165], [235, 115], [385, 115], [325, 165]], 'rgba(13,122,86,0.18)', '#0D7A56', 2.4) +
        poly([[325, 165], [385, 115], [385, 265], [325, 315]], 'rgba(176,106,18,0.20)', '#B06A12', 2.4) +
        lbl(280, 368, '6 shodných čtverců (Platónské těleso)', '#1B4F8C', 16, 700)
      )
    },
    'Def.XI.26': {
      title_cs: 'Definice XI.26 · Pravidelný osmistěn (oktaedr)',
      svg: wrap(
        poly([[280, 75], [160, 215], [280, 250]], 'rgba(27,79,140,0.18)', '#1B4F8C', 2.2) +
        poly([[280, 75], [280, 250], [400, 215]], 'rgba(13,122,86,0.18)', '#0D7A56', 2.2) +
        poly([[280, 355], [160, 215], [280, 250]], 'rgba(176,106,18,0.18)', '#B06A12', 2.2) +
        poly([[280, 355], [280, 250], [400, 215]], 'rgba(27,79,140,0.12)', '#1B4F8C', 2.2) +
        lbl(280, 400, '8 shodných rovnostranných trojúhelníků', '#4A4338', 15, 700)
      )
    },
    'Def.XI.27': {
      title_cs: 'Definice XI.27 · Pravidelný dvacetistěn (ikosaedr)',
      svg: wrap(
        poly([[280, 75], [175, 155], [225, 220], [335, 220], [385, 155]], 'rgba(27,79,140,0.16)', '#1B4F8C', 2.2) +
        poly([[175, 155], [225, 220], [185, 285]], 'rgba(13,122,86,0.18)', '#0D7A56', 2) +
        poly([[385, 155], [335, 220], [375, 285]], 'rgba(13,122,86,0.18)', '#0D7A56', 2) +
        poly([[225, 220], [335, 220], [280, 345]], 'rgba(176,106,18,0.20)', '#B06A12', 2.2) +
        ln(185, 285, 280, 345, '#1B4F8C', 2) + ln(375, 285, 280, 345, '#1B4F8C', 2) +
        lbl(280, 395, '20 shodných rovnostranných trojúhelníků (XIII.16)', '#1B4F8C', 15, 700)
      )
    },
    'Def.XI.28': {
      title_cs: 'Definice XI.28 · Pravidelný dvanáctistěn (dodekaedr)',
      svg: wrap(
        poly([[280, 95], [370, 160], [335, 265], [225, 265], [190, 160]], 'rgba(27,79,140,0.20)', '#1B4F8C', 2.4) +
        poly([[280, 95], [370, 160], [420, 130], [345, 65], [280, 95]], 'rgba(13,122,86,0.14)', '#0D7A56', 1.8) +
        poly([[225, 265], [335, 265], [360, 330], [280, 360], [200, 330]], 'rgba(176,106,18,0.18)', '#B06A12', 2) +
        lbl(280, 402, '12 shodných pravidelných pětiúhelníků (XIII.17)', '#B06A12', 15, 700)
      )
    },
  };
}
