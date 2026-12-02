/* Saudi outfit designer: men, women (abaya), and folk dress. Layered SVG figure in a faceless fashion-illustration style. */
(() => {
const SKINS = { light: ['#E2BC98', '#C69A76'], medium: ['#C99A76', '#A57856'], deep: ['#9A6B4B', '#764E34'] };
const HAIR = '#22160F';
const S = {
  men: { skin: 'medium', beard: 'goatee', thobeCut: 'collar', thobe: '#F6F4EE', bishtOn: 'no', bisht: '#141112', bishtTrim: '#C9A45C', head: 'red', style: 'saifain', agal: 'black',
         cuff: 'silver', pen: 'black', watch: 'none', watchColor: '#5A3A22', misbaha: 'none', shoes: 'zubairi', shoeColor: '#5A3A22' },
  women: { skin: 'medium', abayaWear: 'shoulder', abaya: '#141214', trim: 'none', cover: 'hijab', coverColor: '#141214',
           shoes: 'heels', shoeColor: '#E6CDB4', bag: 'hand', bagColor: '#8A5A3B' },
  folk: { skin: 'medium', dress: 'nashal', main: '#2F5D50', embroidery: '#D8B25E', head: 'braids', hama: 'yes',
          bangles: 'many', necklace: 'murtaisha', belt: 'gold', rings: 'yes' },
  region: { skin: 'medium', beard: 'full', region: 'south', thobe: '#F6F4EE', accent: '#5B1F24', crown: 'yes', janbiya: 'yes', shawl: 'yes', mujanad: 'yes', turban: '#C9A45C' }
};
const S0 = JSON.parse(JSON.stringify(S));
let MODE = 'men';
try { const s = JSON.parse(localStorage.getItem('ms_outfit4') || 'null'); if (s) { for (const k of ['men', 'women', 'folk', 'region']) Object.assign(S[k], s[k]); MODE = s.mode || MODE; } } catch (e) {}
if (!['black', 'maraz', 'gold', 'none'].includes(S.men.agal)) S.men.agal = 'black';
S.men.bishtTrim = '#C9A45C';
if (['#141414','#141214','#1A1A1A','#111111'].includes(S.women.shoeColor)) S.women.shoeColor = '#E6CDB4';
if (S.folk.head === 'shayla') S.folk.head = 'braids';
S.men.style = {sadil: 'saifain', back: 'amaliya', shoulder: 'faris', marzam: 'saqr', litham: 'faris'}[S.men.style] || S.men.style;
if (!S.men.bishtOn) S.men.bishtOn = S.men.bisht && S.men.bisht !== 'none' ? 'yes' : 'no';
if (!['#141112','#3E2219','#6A3A22','#A8622A','#D9B49A','#EDE3D0','#F6F2E8'].includes(S.men.bisht)) S.men.bisht = '#141112';
const save = () => { try { localStorage.setItem('ms_outfit4', JSON.stringify({ ...S, mode: MODE })); } catch (e) {} };

/* ---------- shared pieces ---------- */
function defs(skin){
  const [s1, s2] = SKINS[skin] || SKINS.medium;
  return `<defs>
    <linearGradient id="shadeH" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".30"/><stop offset=".25" stop-color="#000" stop-opacity="0"/>
      <stop offset=".5" stop-color="#fff" stop-opacity=".10"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient>
    <linearGradient id="shadeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset="1" stop-color="#000" stop-opacity=".20"/></linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4DC92"/><stop offset=".45" stop-color="#C99A3E"/><stop offset=".7" stop-color="#F0D07A"/><stop offset="1" stop-color="#9A7128"/></linearGradient>
    <linearGradient id="silver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F6F8"/><stop offset=".5" stop-color="#A9AFB6"/><stop offset="1" stop-color="#E3E6EA"/></linearGradient>
    <linearGradient id="burqaG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#241E36"/><stop offset=".4" stop-color="#3E3450"/><stop offset=".55" stop-color="#7A6844"/><stop offset=".7" stop-color="#3A3048"/><stop offset="1" stop-color="#1E1A2C"/></linearGradient>
    <radialGradient id="faceSh" cx=".5" cy=".42" r=".66"><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></radialGradient>
    <linearGradient id="faceContour" x1="0" x2="1"><stop offset="0" stop-color="#5a2a18" stop-opacity=".34"/><stop offset=".22" stop-color="#5a2a18" stop-opacity="0"/><stop offset=".78" stop-color="#5a2a18" stop-opacity="0"/><stop offset="1" stop-color="#5a2a18" stop-opacity=".34"/></linearGradient>
    <radialGradient id="cheek" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#E07E70" stop-opacity=".42"/><stop offset="1" stop-color="#E07E70" stop-opacity="0"/></radialGradient>
    <radialGradient id="fIris" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#A0703E"/><stop offset=".6" stop-color="#5A3418"/><stop offset="1" stop-color="#2A160A"/></radialGradient>
    <radialGradient id="mIris" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#7a4e2c"/><stop offset=".6" stop-color="#3e2210"/><stop offset="1" stop-color="#1a0d05"/></radialGradient>
    <linearGradient id="lipG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9585F"/><stop offset="1" stop-color="#D47C80"/></linearGradient>
    <linearGradient id="beardG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c120c" stop-opacity=".55"/><stop offset=".35" stop-color="#1c120c" stop-opacity=".92"/><stop offset="1" stop-color="#140c08"/></linearGradient>
    <radialGradient id="skinG" cx=".45" cy=".38" r=".75"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></radialGradient>
    <pattern id="shmRed" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45) scale(.55)"><rect width="6" height="6" fill="#FAF7F1"/>
      <path d="M0 0h3v3H0z" fill="#B3202C"/><path d="M3 3h1.5v1.5H3z" fill="#B3202C" opacity=".75"/><path d="M1 1h1v1H1z" fill="#FAF7F1"/></pattern>
    <pattern id="shmBand" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#B3202C"/>
      <path d="M0 5h10M5 0v10" stroke="#FAF7F1" stroke-width="1.2"/><path d="M2 2h2v2H2zM6 6h2v2H6z" fill="#FAF7F1"/></pattern>
    <pattern id="tatreez" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="none"/>
      <path d="M6 1l5 5-5 5-5-5z" fill="none" stroke="#C9A45C" stroke-width="1.1"/><path d="M6 4l2 2-2 2-2-2z" fill="#B3202C"/><path d="M0 0l2 2M12 0l-2 2M0 12l2-2M12 12l-2-2" stroke="#2F6B4F" stroke-width="1.1"/></pattern>
    <pattern id="tatreezDk" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M6 1l5 5-5 5-5-5z" fill="none" stroke="#3a3536" stroke-width="1"/><path d="M6 4l2 2-2 2-2-2z" fill="#2c2829"/></pattern>
    <pattern id="shmWhite" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="6" height="6" fill="#FAF8F1"/><path d="M0 3h6" stroke="#E9E4D6" stroke-width=".5"/></pattern>
    <linearGradient id="clothSh" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
    <pattern id="wool" width="5" height="12" patternUnits="userSpaceOnUse"><path d="M2.5 0v12" stroke="#fff" stroke-opacity=".06" stroke-width="1"/></pattern>
    <pattern id="zari" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="url(#gold)"/>
      <path d="M7 1l5 6-5 6-5-6z" fill="none" stroke="#7d5a1c" stroke-width="1.2"/><circle cx="7" cy="7" r="1.6" fill="#7d5a1c"/></pattern>
    <pattern id="zariS" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="url(#silver)"/>
      <path d="M7 1l5 6-5 6-5-6z" fill="none" stroke="#6b7178" stroke-width="1.2"/><circle cx="7" cy="7" r="1.6" fill="#6b7178"/></pattern>
    <pattern id="sheer" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r=".9" fill="#fff" opacity=".35"/></pattern>
  </defs>`;
}
const hasB = o => o.bishtOn === 'yes' && o.bisht !== 'none';
const shade = d => `<path d="${d}" fill="url(#shadeH)"/><path d="${d}" fill="url(#shadeV)"/>`;
const fold = (x1, y1, x2, y2, o = .1) => `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + 4} ${(y1 + y2) / 2} ${x2} ${y2}" stroke="#000" stroke-opacity="${o}" stroke-width="2" fill="none"/>`;
const ground = `<ellipse cx="200" cy="730" rx="150" ry="12" fill="#000" opacity=".35"/>`;
const hand = (x, y, flip) => `<g transform="${flip ? `translate(${2 * x} 0) scale(-1 1)` : ''}"><path d="M${x - 11} ${y - 8} q-3 20 5 28 q9 8 16 -2 q4 -14 0 -28 z" fill="url(#skinG)"/>
  <path d="M${x + 9} ${y + 2} q4 6 2 12" stroke="#000" stroke-opacity=".15" fill="none"/></g>`;
const metal = m => m === 'silver' ? 'url(#silver)' : m === 'onyx' || m === 'black' ? '#151515' : m === 'pearl' ? '#F3EEE3' : 'url(#gold)';

/* ---------- faces ---------- */
// Faces are drawn on a 200x240 master grid (face centre 100,112) and mapped onto each figure.
// Built in layers like a painted portrait: base skin, soft contour shadow, cheek warmth, highlights,
// almond eyes with iris gradient, brows as filled strokes, sculpted nose, two-tone lips.
function face(cx, cy, rx, ry, o){
  const f = !!o.female, kx = rx / 40, ky = ry / 60;
  const T = `translate(${(cx - 100 * kx).toFixed(2)} ${(cy - 112 * ky).toFixed(2)}) scale(${kx.toFixed(4)} ${ky.toFixed(4)})`;
  const eye = (m) => { // m = 1 left, -1 right (mirrored around x=100)
    const X = v => (m === 1 ? v : 200 - v);
    if (f) return `<path d="M${X(71)} 103 C${X(76)} 96 ${X(88)} 95 ${X(94)} 102 C${X(88)} 106 ${X(77)} 107 ${X(71)} 103Z" fill="#FBF5EE"/>
      <circle cx="${X(83)}" cy="101.4" r="4.9" fill="url(#fIris)"/><circle cx="${X(83)}" cy="101.4" r="2.1" fill="#0d0705"/>
      <circle cx="${X(84.8)}" cy="99.6" r="1.3" fill="#fff"/><circle cx="${X(81.4)}" cy="103" r=".6" fill="#fff" opacity=".7"/>
      <path d="M${X(70)} 103.6 C${X(75)} 95 ${X(88)} 94 ${X(95.5)} 102.4" stroke="#120806" stroke-width="2.3" fill="none" stroke-linecap="round"/>
      <path d="M${X(70.5)} 103.2 L${X(66.6)} 100.6" stroke="#120806" stroke-width="1.6" stroke-linecap="round"/>
      ${[74, 79, 84, 89].map((x, i) => `<path d="M${X(x)} ${97.4 - (i === 1 || i === 2 ? 1 : 0)} l${m * -0.6} -2.4" stroke="#120806" stroke-width=".7" stroke-linecap="round" opacity=".75"/>`).join('')}
      <path d="M${X(72)} 96.6 C${X(78)} 91.6 ${X(88)} 91.6 ${X(93.5)} 96.6" stroke="#9a6a54" stroke-opacity=".38" stroke-width="1.1" fill="none"/>
      <path d="M${X(73)} 105.6 C${X(79)} 108.2 ${X(87)} 108.2 ${X(93)} 104.2" stroke="#7a4a38" stroke-opacity=".42" stroke-width=".8" fill="none"/>
      <path d="M${X(67)} 90 C${X(73)} 83.6 ${X(84)} 81.6 ${X(94)} 84.6 C${X(88)} 84.8 ${X(78)} 86 ${X(69.5)} 91.8Z" fill="#2a1810"/>`;
    return `<path d="M${X(72)} 99 C${X(77)} 94 ${X(87)} 93 ${X(93)} 98 C${X(88)} 102 ${X(78)} 103 ${X(72)} 99Z" fill="#F4ECE4"/>
      <circle cx="${X(83)}" cy="98" r="4.3" fill="url(#mIris)"/><circle cx="${X(83)}" cy="98" r="1.9" fill="#0a0503"/><circle cx="${X(84.6)}" cy="96.6" r="1.05" fill="#fff"/>
      <path d="M${X(71)} 99.5 C${X(76)} 93 ${X(87)} 92 ${X(94)} 98" stroke="#120806" stroke-width="1.7" fill="none" stroke-linecap="round"/>
      <path d="M${X(73)} 93 C${X(79)} 89 ${X(88)} 89 ${X(93)} 93" stroke="#6a3e2c" stroke-opacity=".42" fill="none"/>
      <path d="M${X(74)} 101.6 C${X(80)} 104.2 ${X(87)} 104.2 ${X(92)} 100.6" stroke="#5a3424" stroke-opacity=".42" stroke-width=".8" fill="none"/>
      <path d="M${X(67)} 86.4 C${X(75)} 79 ${X(86)} 78 ${X(94.5)} 82 L${X(93.5)} 86.4 C${X(86)} 83.2 ${X(77)} 84.2 ${X(68.5)} 89.6Z" fill="#1c100a"/>`; };
  const jaw = f ? 'M60 104 C60 66 78 48 100 48 C122 48 140 66 140 104 C140 132 130 154 116 166 C110 171 105 174 100 174 C95 174 90 171 84 166 C70 154 60 132 60 104Z'
                : 'M62 100 C62 64 80 46 100 46 C120 46 138 64 138 100 C138 130 133 150 121 164 C113 172 106 176 100 176 C94 176 87 172 79 164 C67 150 62 130 62 100Z';
  if (o.eyesOnly) return `<g transform="${T}"><path d="M64 88 C70 80 130 80 136 88 L136 112 C120 116 80 116 64 112Z" fill="url(#skinG)"/>${eye(1)}${eye(-1)}</g>`;
  let g = `<path d="${jaw}" fill="url(#skinG)"/><path d="${jaw}" fill="url(#faceContour)"/>
    <ellipse cx="100" cy="72" rx="26" ry="12" fill="#fff" opacity=".07"/>`;
  g += f ? `<ellipse cx="75" cy="125" rx="13" ry="8" fill="url(#cheek)"/><ellipse cx="125" cy="125" rx="13" ry="8" fill="url(#cheek)"/>`
         : `<ellipse cx="76" cy="122" rx="11" ry="7" fill="url(#cheek)" opacity=".5"/><ellipse cx="124" cy="122" rx="11" ry="7" fill="url(#cheek)" opacity=".5"/>`;
  g += eye(1) + eye(-1);
  // nose: side shadow, bridge highlight, tip and soft nostrils
  g += `<path d="M95.5 106 C94.6 116 93.4 122 94.4 127" stroke="#8a5240" stroke-opacity="${f ? .2 : .26}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M101.2 104 C102.2 114 102.4 120 101.4 125" stroke="#fff" stroke-opacity=".26" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="100.6" cy="127.4" rx="3.2" ry="2.2" fill="#fff" opacity=".12"/>
    <path d="M${f ? 93.4 : 91} 129 C96 ${f ? 132.4 : 133.4} 104 ${f ? 132.4 : 133.4} ${f ? 106.6 : 109} 129" stroke="#7a4434" stroke-opacity="${f ? .4 : .55}" stroke-width="${f ? 1 : 1.3}" fill="none" stroke-linecap="round"/>
    <ellipse cx="96" cy="130.4" rx="1.7" ry="1" fill="#5a2e20" opacity=".45"/><ellipse cx="104" cy="130.4" rx="1.7" ry="1" fill="#5a2e20" opacity=".45"/>`;
  if (f) g += `<path d="M87.6 145 C91.6 140.6 96 139.6 100 141.8 C104 139.6 108.4 140.6 112.4 145 C106 146.2 94 146.2 87.6 145Z" fill="#B24E58"/>
      <path d="M87.6 145 C93.6 153.4 106.4 153.4 112.4 145 C106 146.6 94 146.6 87.6 145Z" fill="url(#lipG)"/>
      <path d="M87.6 145 C94 146.5 106 146.5 112.4 145" stroke="#6e2a2e" stroke-width=".9" fill="none" stroke-linecap="round"/>
      <ellipse cx="102.4" cy="148.8" rx="4.2" ry="1.3" fill="#fff" opacity=".38"/><path d="M97 141.4 Q100 143 103 141.4" stroke="#fff" stroke-opacity=".25" fill="none"/>
      <path d="M94 162 Q100 165 106 162" stroke="#7a4a38" stroke-opacity=".18" fill="none"/>`;
  else g += `<path d="M90 146 C95 143 105 143 110 146 C105 147.6 95 147.6 90 146Z" fill="#94584a"/><path d="M91 146.4 C96 151.2 104 151.2 109 146.4Z" fill="#a8685a"/>
      <path d="M90 146 C95 147.4 105 147.4 110 146" stroke="#4a2418" stroke-opacity=".6" stroke-width=".9" fill="none"/>`;
  if (!f && o.beard && o.beard !== 'none') {
    if (o.beard === 'full') g += `<path d="M63 108 C63 140 76 168 100 180 C124 168 137 140 137 108 C133 126 127 140 119 147 C111 141 106 140 100 142 C94 140 89 141 81 147 C73 140 67 126 63 108Z" fill="url(#beardG)"/>
        <path d="M70 128 C74 146 86 162 100 168 C114 162 126 146 130 128" stroke="#000" stroke-opacity=".18" fill="none"/>`;
    if (o.beard === 'goatee') g += `<path d="M86 151 C86 163 92 174 100 176 C108 174 114 163 114 151 C109 156 104 157 100 157 C96 157 91 156 86 151Z" fill="url(#beardG)"/>
`;
    g += `<path d="M90 146 C95 143 105 143 110 146 C105 147.6 95 147.6 90 146Z" fill="#94584a"/><path d="M91 146.4 C96 151.2 104 151.2 109 146.4Z" fill="#a8685a"/>`;
    g += `<path d="M85.6 138.4 C91.6 133.4 97.6 134.4 100 136.4 C102.4 134.4 108.4 133.4 114.4 138.4 C108.4 137.4 104 138.4 100 140.2 C96 138.4 91.6 137.4 85.6 138.4Z" fill="#160d08"/>`;
  }
  return `<g transform="${T}">${g}</g>`;
}
function eyes(cx, ey, f){ return face(cx, ey + 3, 26, 34, {female: f, eyesOnly: true}); }

/* ---------- men ---------- */
function shoesMen(o){
  const c = o.shoeColor, k = o.shoes;
  return [172, 228].map((x, n) => {
    const dir = n ? 1 : -1, foot = `<path d="M${x - 15} 734 C${x - 17} 716 ${x - 9} 704 ${x} 704 C${x + 9} 704 ${x + 17} 716 ${x + 15} 734 Z" fill="url(#skinG)"/>`;
    const toes = [-9, -3, 3, 9].map(t => `<path d="M${x + t - 2.5} 733 q2.5 -5 5 0" stroke="#000" stroke-opacity=".18" fill="none"/>`).join('');
    const sole = (h = 6, col = '#3a2a1e') => `<path d="M${x - 20} ${738 - h} h40 q4 0 3 ${h} h-46 q-1 -${h} 3 -${h}z" fill="${col}"/>`;
    if (k === 'zubairi') return foot + toes + sole(6) + `<path d="M${x - 17} 718 C${x - 10} 708 ${x + 10} 708 ${x + 17} 718 L${x + 18} 728 C${x + 8} 722 ${x - 8} 722 ${x - 18} 728 Z" fill="${c}"/>
      <path d="M${x - 15} 720 C${x - 8} 712 ${x + 8} 712 ${x + 15} 720" stroke="#fff" stroke-opacity=".25" stroke-width="1.4" fill="none"/><path d="M${x - 16} 725 C${x - 8} 719 ${x + 8} 719 ${x + 16} 725" stroke="#000" stroke-opacity=".35" stroke-dasharray="2 2" fill="none"/>`;
    if (k === 'toe') return foot + toes + sole(5) + `<path d="M${x - 16} 716 L${x - 2 * dir} 726 L${x + 16} 716" stroke="${c}" stroke-width="6" fill="none" stroke-linejoin="round"/><circle cx="${x - 2 * dir}" cy="728" r="3.5" fill="none" stroke="${c}" stroke-width="3"/>`;
    const closed = `<path d="M${x - 20} 734 C${x - 21} 714 ${x - 12} 702 ${x} 702 C${x + 12} 702 ${x + 21} 714 ${x + 20} 734 Z" fill="${c}"/>
      <path d="M${x - 20} 734 C${x - 21} 714 ${x - 12} 702 ${x} 702 C${x + 12} 702 ${x + 21} 714 ${x + 20} 734 Z" fill="url(#shadeH)"/><ellipse cx="${x - 5}" cy="714" rx="6" ry="4" fill="#fff" opacity=".22"/>`;
    if (k === 'formal') return closed + sole(5, '#141010') + `<path d="M${x - 7} 708 l14 4 M${x - 7} 712 l14 4 M${x + 7} 708 l-14 4" stroke="#fff" stroke-opacity=".25"/>`;
    if (k === 'loafer') return closed + sole(5, '#2a1d15') + `<rect x="${x - 9}" y="713" width="18" height="5" rx="2" fill="url(#silver)"/>`;
    return closed + sole(9, '#F3F1EC') + `<path d="M${x - 8} 708 h16 M${x - 8} 713 h16 M${x - 8} 718 h16" stroke="#fff" stroke-opacity=".7" stroke-width="1.6"/>`;
  }).join('');
}
function thobeBody(o){
  const c = o.thobe, body = 'M142 196 C170 184 230 184 258 196 L268 430 L278 708 L122 708 L132 430 Z';
  const slL = 'M142 198 C124 202 116 214 112 240 L96 442 L132 448 L146 270 Z', slR = 'M258 198 C276 202 284 214 288 240 L304 442 L268 448 L254 270 Z';
  let g = `<path d="${slL}" fill="${c}"/><path d="${slR}" fill="${c}"/>${shade(slL)}${shade(slR)}
    <path d="${body}" fill="${c}"/>${shade(body)}${fold(172, 330, 162, 702, .05)}${fold(228, 330, 238, 702, .05)}`;
  g += `<path d="M180 166 Q200 174 220 166 L222 184 Q200 192 178 184 Z" fill="${c}" stroke="#000" stroke-opacity=".22"/><path d="M180 172 Q200 180 220 172" stroke="#000" stroke-opacity=".12" fill="none"/>
    <path d="M178 184 Q200 194 222 184 L224 190 Q200 200 176 190 Z" fill="#000" opacity=".06"/><path d="M200 192 V306" stroke="#000" stroke-opacity=".22" stroke-width="1.5"/>
    <path d="M226 236 h24 v26 q-12 4 -24 0 z" fill="none" stroke="#000" stroke-opacity=".12"/>
`;
  if (o.thobeCut === 'collar') g += `<path d="M193 192 h14 V306 h-14z" fill="#000" opacity=".04"/>${[214, 240, 266, 292].map(y => `<circle cx="200" cy="${y}" r="2.6" fill="#fff" stroke="#000" stroke-opacity=".3"/>`).join('')}`;
  else if (o.thobeCut === 'zip') g += `<path d="M197 192 V306" stroke="url(#silver)" stroke-width="2.5"/><rect x="195" y="300" width="10" height="7" rx="2" fill="url(#silver)"/>`;
  else g += `<path d="M188 192 v114 h24 v-114" fill="none" stroke="#000" stroke-opacity=".14"/>`;
  // breast pocket (close to the centre so the pen shows between the bisht edges)
  g += `<path d="M226 236 h24" stroke="#000" stroke-opacity=".3" stroke-width="2"/>`;
  if (o.pen !== 'none') { const pc = {silver: 'url(#silver)', black: '#151515', navy: '#1E2740', burgundy: '#5B1F24'}[o.pen];
    g += `<rect x="232" y="212" width="8" height="34" rx="3" fill="${pc}" stroke="#000" stroke-opacity=".45"/><rect x="238" y="216" width="3" height="24" rx="1.5" fill="url(#silver)"/><circle cx="236" cy="212" r="3.8" fill="${pc}" stroke="#000" stroke-opacity=".4"/>`; }
  return g;
}
function cuffsHands(o, bisht){
  const c = o.thobe, L = bisht ? [116, 452] : [114, 444], R = bisht ? [234, 500] : [286, 444];
  const arms = [L, R];
  // with a bisht both hands come out low like the photo: the left through the wide sleeve opening, the right under the gold band
  let pre = '';
  if (bisht) { const bc = o.bisht;
    pre = `<path d="M100 446 Q116 456 132 446" stroke="url(#gold)" stroke-width="2" fill="none"/>`; }
  let g = arms.map(([x, y]) => { const i = x > 200; return `<path d="M${x - 18} ${y - 10} L${x + 18} ${y - 4} L${x + 17} ${y + 12} L${x - 19} ${y + 6} Z" transform="${i ? `translate(${2 * x} 0) scale(-1 1)` : ''}" fill="${c}" stroke="#000" stroke-opacity=".18"/>`; }).join('');
  if (o.cuff !== 'none') { const cc = {silver: 'url(#silver)', onyx: '#151515', pearl: '#F3EEE3', sapphire: '#1F3E8A'}[o.cuff];
    g += arms.map(([x, y]) => `<rect x="${x - 6}" y="${y - 4}" width="12" height="10" rx="3" fill="${cc}" stroke="#000" stroke-opacity=".5"/><rect x="${x - 3}" y="${y - 2}" width="4" height="2.5" rx="1" fill="#fff" opacity=".6"/>`).join(''); }
  g = g + pre + hand(L[0], L[1] + 24) + hand(R[0], R[1] + 24, true);
  const W = bisht ? [R[0], R[1]] : (L || R);
  if (o.watch !== 'none') { const band = o.watch === 'leather' ? o.watchColor : o.watch === 'sport' ? '#1b1b1b' : 'url(#silver)', dial = o.watch === 'sport' ? '#2a2a2a' : '#F7F3EA';
    g += `<rect x="${W[0] - 13}" y="${W[1] + 10}" width="26" height="9" rx="3" fill="${band}" stroke="#000" stroke-opacity=".4"/><circle cx="${W[0]}" cy="${W[1] + 14}" r="7" fill="url(#silver)" stroke="#000" stroke-opacity=".5"/><circle cx="${W[0]}" cy="${W[1] + 14}" r="5" fill="${dial}"/>
      <path d="M${W[0]} ${W[1] + 14} v-3.5 M${W[0]} ${W[1] + 14} h2.6" stroke="${o.watch === 'sport' ? '#fff' : '#333'}" stroke-width="1"/>`; }
  if (o.misbaha !== 'none') { const mc = {amber: '#D9902A', black: '#1A1A1A', silver: '#C7CBD0', green: '#2F6B4F', red: '#8E1F28'}[o.misbaha];
    g += Array.from({length: 17}, (_, i) => { const a = i / 16 * Math.PI, x = R[0] + Math.cos(a) * 10 - 2, y = R[1] + 42 + Math.sin(a) * 30; return `<circle cx="${x}" cy="${y}" r="3.2" fill="${mc}" stroke="#000" stroke-opacity=".3"/>`; }).join('')
      + `<path d="M${R[0] - 2} ${R[1] + 72} v16" stroke="${mc}" stroke-width="2"/><path d="M${R[0] - 5} ${R[1] + 88} h6 l-3 9z" fill="${mc}"/>`; }
  return g;
}
function bishtLayer(o){
  if (!hasB(o)) return '';
  const c = o.bisht, z = 'url(#zari)', zc = 'url(#gold)';
  // worn like the reference photo: the left front laps diagonally across the body, the right front falls straight; arms inside
  const R = 'M216 172 C240 176 268 182 286 194 C302 204 308 226 310 256 L322 700 L230 700 L236 446 L244 200 C236 186 226 178 216 172 Z';
  const L = 'M184 172 C160 176 132 182 114 194 C98 204 92 226 90 256 L78 700 L236 700 L238 446 L156 198 C164 186 174 178 184 172 Z';
  const bandR = 'M216 170 C230 176 240 186 244 200 L248 440 L266 444 L262 202 C256 186 240 172 218 164 Z M248 438 L266 442 L266 460 L232 458 L232 442 Z';
  const bandL = 'M184 170 C170 176 160 186 156 198 L238 446 L222 456 L138 206 C144 186 162 172 182 164 Z';
  const edge = (d) => `<path d="${d}" fill="${z}" stroke="#6d4c18" stroke-width=".9"/>`;
  return `<g><path d="${R}" fill="${c}"/><path d="${R}" fill="url(#wool)"/>${shade(R)}
    ${fold(288, 260, 302, 694, .18)}${fold(266, 300, 276, 696, .14)}
    ${edge(bandR)}<path d="M254 202 L257 440" stroke="#8E2A1E" stroke-width="2.2" opacity=".6"/><path d="M244 200 L248 440" stroke="#000" stroke-opacity=".35" stroke-width="1.2"/>
    <path d="${L}" fill="${c}"/><path d="${L}" fill="url(#wool)"/>${shade(L)}
    ${fold(112, 260, 98, 694, .18)}${fold(136, 300, 126, 696, .14)}${fold(170, 380, 160, 698, .12)}${fold(210, 460, 214, 698, .14)}
    <path d="M90 256 L78 700 M310 256 L322 700 M78 700 H236 M230 700 H322" stroke="${zc}" stroke-width="2" fill="none" opacity=".9"/>
    <path d="M182 164 Q200 158 218 164" stroke="${z}" stroke-width="10" fill="none"/>
    ${edge(bandL)}<path d="M147 202 L230 451" stroke="#8E2A1E" stroke-width="2.2" opacity=".6"/><path d="M156 198 L238 446" stroke="#000" stroke-opacity=".35" stroke-width="1.2"/>
    <path d="M254 460 C256 484 254 504 256 528" stroke="${zc}" stroke-width="2.2" fill="none"/><circle cx="255" cy="494" r="3.5" fill="${zc}"/><circle cx="256" cy="530" r="5" fill="${zc}"/>
    <path d="M253 534 l-2 14 M256 535 v15 M259 534 l2 14" stroke="${zc}" stroke-width="1.6"/></g>`;
}
function headMen(o){
  const fc = face(200, 125, 30.5, 36, {female: false, beard: o.beard});
  const neck = `<rect x="189" y="150" width="22" height="30" fill="url(#skinG)"/><rect x="189" y="150" width="22" height="14" fill="#000" opacity=".15"/>`;
  const f = {red: 'url(#shmRed)', fringe: 'url(#shmRed)', white: 'url(#shmWhite)', winter: '#EDE6D6'}[o.head] || 'url(#shmRed)';
  const P = d => `<path d="${d}" fill="${f}"/><path d="${d}" fill="url(#clothSh)"/>`;
  // hadab: knotted red tassels along an edge
  const hadab = pts => { if (o.head !== 'fringe') return ''; let s = '';
    for (let k = 0; k < pts.length - 1; k++) { const [x1, y1] = pts[k], [x2, y2] = pts[k + 1], n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 5));
      for (let i = 0; i < n; i++) { const x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n; s += `<path d="M${x} ${y} l0 7" stroke="#A3202A" stroke-width="1.6"/><circle cx="${x}" cy="${y + 7.5}" r="1.4" fill="#A3202A"/>`; } }
    return s; };
  const sides = P('M163 108 C153 140 150 172 156 202 L180 204 C174 180 171 150 173 116 Z') + P('M237 108 C247 140 250 172 244 202 L220 204 C226 180 229 150 227 116 Z');
  const cobraSides = P('M164 100 C136 112 128 162 138 212 L182 192 C172 160 171 130 175 106 Z') + P('M236 100 C264 112 272 162 262 212 L218 192 C228 160 229 130 225 106 Z');
  const crown = P('M160 120 C155 82 176 58 200 56 C224 58 245 82 240 120 Q228 96 214 101 Q205 104 200 113 Q195 104 186 101 Q172 96 160 120 Z')
    + `<path d="M161 118 Q172 98 186 103 Q195 106 200 113 Q205 106 214 103 Q228 98 239 118" stroke="#000" stroke-opacity=".2" stroke-width="1.5" fill="none"/>`;
  // the hanging ends are the folded corners of the cloth, so they finish in a point
  const band = (d) => (o.head === 'red' || o.head === 'fringe') ? `<path d="${d}" fill="none" stroke="url(#shmBand)" stroke-width="6"/>` : '';
  const endL = P('M172 196 C168 240 168 292 172 334 L186 352 L198 334 C198 290 196 238 190 202 Z') + band('M174 318 L186 336 L196 320') + hadab([[172, 334], [186, 352], [198, 334]]);
  const endR = P('M228 196 C232 240 232 292 228 334 L214 352 L202 334 C202 290 204 238 210 202 Z') + band('M226 318 L214 336 L204 320') + hadab([[202, 334], [214, 352], [228, 334]]);
  const PO = d => P(d) + `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="1.3"/>`;
  const tucked = PO('M160 176 C140 144 142 96 170 68 L190 62 C172 96 168 134 178 170 Z') + PO('M240 176 C260 144 258 96 230 68 L210 62 C228 96 232 134 222 170 Z')
    + `<path d="M172 70 L188 66 M228 70 L212 66" stroke="#000" stroke-opacity=".18"/>` + hadab([[172, 70], [188, 66]]) + hadab([[212, 66], [228, 70]]);
  const crest = P('M186 108 L200 40 L214 108 Z') + `<path d="M200 42 V106" stroke="#000" stroke-opacity=".18"/>`;
  const backDrape = `<path d="M158 150 C148 180 142 204 134 228 L200 244 L266 228 C258 204 252 180 242 150 Z" fill="${f}"/>${hadab([[134, 228], [200, 244], [266, 228]])}`;
  // the seven Saudi ways of setting the shemagh
  const W = 'stroke="#F6F2EA" stroke-width="3" fill="none" stroke-linecap="round"';
  const tightL = P('M163 108 C155 132 156 160 168 180 L186 172 C176 156 172 134 174 116 Z'), tightR = P('M237 108 C245 132 244 160 232 180 L214 172 C224 156 228 134 226 116 Z');
  const longL = P('M156 190 C146 240 144 300 150 350 L170 366 L192 352 C194 300 192 240 184 200 Z') + `<path d="M156 192 C146 240 144 300 150 350" ${W}/>` + hadab([[150, 350], [170, 366], [192, 352]]);
  const longR = P('M244 190 C254 240 256 300 250 350 L230 366 L208 352 C206 300 208 240 216 200 Z') + `<path d="M244 192 C254 240 256 300 250 350" ${W}/>` + hadab([[208, 352], [230, 366], [250, 350]]);
  const capeL = P('M162 150 C146 178 118 196 104 226 L110 322 L150 296 C150 258 160 222 180 198 Z') + hadab([[110, 322], [150, 296]]);
  const capeR = P('M238 150 C254 178 282 196 296 226 L290 322 L250 296 C250 258 240 222 220 198 Z') + hadab([[250, 296], [290, 322]]);
  const chinWrap = P('M162 150 Q200 190 240 158 L244 184 Q200 214 158 178 Z') + `<path d="M160 164 Q200 200 242 170" stroke="#000" stroke-opacity=".15" fill="none"/>`;
  const sideEndR = P('M228 182 C240 236 244 296 240 352 L254 366 L266 344 C266 290 258 234 246 192 Z') + hadab([[240, 352], [254, 366], [266, 344]]);
  const chestBand = `<path d="M254 192 C232 228 192 250 144 264 L138 238 C178 228 212 212 236 184 Z" fill="#F4F0E8"/><path d="M254 192 C232 228 192 250 144 264" stroke="#B0222B" stroke-width="3" fill="none"/><path d="M236 184 C212 212 178 228 138 238" stroke="#000" stroke-opacity=".15" fill="none"/>`;
  const flipOver = P('M156 168 C140 120 150 66 196 50 C230 42 256 58 258 84 L250 92 C234 74 212 70 194 80 C174 92 166 126 176 164 Z')
    + `<path d="M156 168 C140 120 150 66 196 50 C230 42 256 58 258 84 L250 92 C234 74 212 70 194 80 C174 92 166 126 176 164" stroke="#000" stroke-opacity=".3" stroke-width="1.4" fill="none"/>` + hadab([[250, 92], [258, 84]]);
  let back = backDrape, front = neck;
  const st = o.style;
  if (st === 'cobra') front += tightL + tightR + fc + crown + `<path d="M163 110 C156 134 157 160 168 180 M237 110 C244 134 243 160 232 180" stroke="#000" stroke-opacity=".25" stroke-width="2" fill="none"/>`;
  else if (st === 'shiyookh') front += sides + fc + longL + chestBand + crown;
  else if (st === 'faris') front += tightL + sides.slice(sides.indexOf('<path d="M237')) + fc + chinWrap + sideEndR + crown;
  else if (st === 'amaliya') front += sides + fc + crown;
  else if (st === 'saqr') front += sides + fc + crown + flipOver;
  else if (st === 'malakiya') front += sides + fc + capeL + capeR + crown;
  else front += sides + fc + longL + longR + crown; // السيفين
  if (o.agal !== 'none') {
    const ac = '#121212', thick = o.agal === 'maraz' ? 3 : 0;
    // the agal: a thick black double ring resting on top of the head
    front += `<ellipse cx="200" cy="74" rx="${42 + thick}" ry="${11 + thick / 2}" fill="${ac}"/><ellipse cx="200" cy="72.5" rx="31" ry="5.6" fill="${f}"/><ellipse cx="200" cy="72.5" rx="31" ry="5.6" fill="#000" opacity=".15"/>
      <path d="M${158 - thick} 74 A${42 + thick} ${11 + thick / 2} 0 0 0 ${242 + thick} 74 L${242 + thick} ${88 + thick} A${42 + thick} ${11 + thick / 2} 0 0 1 ${158 - thick} ${88 + thick} Z" fill="${ac}"/>
      <path d="M${158 - thick} ${81 + thick / 2} A${42 + thick} 11 0 0 0 ${242 + thick} ${81 + thick / 2}" stroke="#fff" stroke-opacity=".2" stroke-width="1.2" fill="none"/>
      <path d="M168 78 A36 8 0 0 0 232 78" stroke="#fff" stroke-opacity=".16" stroke-width="2" fill="none"/><path d="M170 ${92 + thick} A34 7 0 0 0 230 ${92 + thick}" stroke="#fff" stroke-opacity=".12" stroke-width="2" fill="none"/>`;
    if (o.agal === 'maraz') front += Array.from({length: 26}, (_, k) => { const a = Math.PI * (k / 25), x = 200 - Math.cos(a) * 44, y = 82 + Math.sin(a) * 12; return `<circle cx="${x}" cy="${y}" r="2" fill="#2a2a2a"/>`; }).join('');
    if (o.agal === 'gold') front += [166, 183, 200, 217, 234].map(x => `<rect x="${x - 4}" y="76" width="8" height="15" rx="2" fill="url(#gold)" stroke="#7a5a20" stroke-width=".6"/>`).join('')
      + `<path d="M158 81 A42 11 0 0 0 242 81" stroke="url(#gold)" stroke-width="1.6" stroke-dasharray="3 3" fill="none"/>`;
  }
  return { back, front };
}
function menSVG(o){
  const h = headMen(o), b = hasB(o);
  return `${ground}${h.back}${thobeBody(o)}${bishtLayer(o)}${cuffsHands(o, b)}${shoesMen(o)}${h.front}`;
}

/* ---------- women ---------- */
function shoesWomen(o){
  const c = o.shoeColor, k = o.shoes;
  return [178, 222].map((x, i) => {
    const d = i ? 1 : -1;
    if (k === 'heels') return `<path d="M${x - 9} 720 Q${x} 714 ${x + 9} 720 L${x + 8} 726 Q${x} 723 ${x - 8} 726 Z" fill="url(#skinG)"/>
      <path d="M${x - 13} 736 Q${x - 14} 724 ${x - 8} 722 Q${x} 727 ${x + 8} 722 Q${x + 14} 724 ${x + 13} 736 Q${x} 740 ${x - 13} 736 Z" fill="${c}"/>
      <path d="M${x - 8} 722 Q${x} 727 ${x + 8} 722" stroke="#000" stroke-opacity=".25" fill="none"/><ellipse cx="${x - 4}" cy="730" rx="4" ry="2" fill="#fff" opacity=".3"/>
      <path d="M${x + d * 11} 734 l${d * 1.5} 8" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`;
    if (k === 'sandal') return `<path d="M${x - 15} 722 C${x - 15} 714 ${x + 15} 714 ${x + 15} 722 L${x + 15} 732 L${x - 15} 732 Z" fill="url(#skinG)"/><rect x="${x - 17}" y="731" width="34" height="5" rx="2.5" fill="${c}"/>
      <path d="M${x - 13} 724 q13 -6 26 0 M${x - 10} 718 h20" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    if (k === 'flats') return `<path d="M${x - 17} 734 C${x - 18} 720 ${x - 8} 714 ${x} 714 C${x + 8} 714 ${x + 18} 720 ${x + 17} 734 Z" fill="${c}"/><path d="M${x - 6} 719 l6 4 l6 -4" stroke="url(#gold)" stroke-width="2.5" fill="none"/><ellipse cx="${x - 4}" cy="720" rx="6" ry="2.5" fill="#fff" opacity=".25"/>`;
    return `<path d="M${x - 18} 732 C${x - 19} 718 ${x - 8} 712 ${x} 712 C${x + 8} 712 ${x + 19} 718 ${x + 18} 732 Z" fill="${c}"/><rect x="${x - 19}" y="730" width="38" height="7" rx="3.5" fill="#F3F1EC"/><path d="M${x - 7} 717 h14 M${x - 7} 721 h14" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/>`;
  }).join('');
}
// bag first, then the hand closes over its handle
function bagW(o, hx, hy){
  const c = o.bagColor;
  const emb = (x, y, k = .55) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-1 -12 h2 v16 h-2z" fill="#D9B565"/><path d="M0 -12 q-7 -2 -10 2 q5 -1 10 0z M0 -12 q7 -2 10 2 q-5 -1 -10 0z M0 -12 q-4 -6 -9 -6 q5 3 9 6z M0 -12 q4 -6 9 -6 q-5 3 -9 6z" fill="#D9B565"/><path d="M-10 9 L10 -1 M10 9 L-10 -1" stroke="#D9B565" stroke-width="2"/></g>`;
  const trim = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#tatreez)"/>`;
  if (o.bag === 'hand') return `<path d="M${hx - 13} ${hy + 22} q13 -28 26 0" stroke="#2a1d12" stroke-width="5" fill="none"/><path d="M${hx - 13} ${hy + 22} q13 -28 26 0" stroke="url(#gold)" stroke-width="1.5" fill="none"/>
    <path d="M${hx - 30} ${hy + 22} h60 l-4 48 h-52z" fill="${c}"/><path d="M${hx - 30} ${hy + 22} h60 l-4 48 h-52z" fill="url(#shadeH)"/>
    ${trim(hx - 29, hy + 24, 58, 7)}${trim(hx - 27, hy + 62, 54, 6)}<path d="M${hx - 30} ${hy + 22} h60 l-4 48 h-52z" fill="none" stroke="url(#gold)" stroke-width="1"/>
    ${emb(hx, hy + 48)}<rect x="${hx - 5}" y="${hy + 30}" width="10" height="6" rx="1.5" fill="url(#gold)"/>`;
  if (o.bag === 'mini') return `<path d="M${hx - 9} ${hy + 16} q9 -16 18 0" stroke="url(#gold)" stroke-width="2.5" fill="none"/>
    <path d="M${hx - 18} ${hy + 18} h36 q2 0 2 3 l-3 24 q-1 4 -5 4 h-24 q-4 0 -5 -4 l-3 -24 q0 -3 2 -3z" fill="${c}"/><path d="M${hx - 18} ${hy + 18} h36 q2 0 2 3 l-3 24 q-1 4 -5 4 h-24 q-4 0 -5 -4 l-3 -24 q0 -3 2 -3z" fill="url(#shadeH)"/>
    <path d="M${hx - 18} ${hy + 24} q18 8 36 0" stroke="url(#gold)" stroke-width="1.5" fill="none"/>${emb(hx, hy + 38, .45)}
    <path d="M${hx + 14} ${hy + 22} v14" stroke="url(#gold)" stroke-width="1.2"/><path d="M${hx + 12} ${hy + 36} h4 l-2 8z" fill="url(#gold)"/>`;
  if (o.bag === 'clutch') return `<rect x="${hx - 34}" y="${hy - 4}" width="56" height="28" rx="4" fill="${c}"/><rect x="${hx - 34}" y="${hy - 4}" width="56" height="28" rx="4" fill="url(#shadeH)"/>
    ${trim(hx - 34, hy + 18, 56, 5)}<path d="M${hx - 34} ${hy - 4} h56 l-28 14z" fill="#000" opacity=".12"/><path d="M${hx - 34} ${hy - 4} l28 14 l28 -14" stroke="url(#gold)" stroke-width="1.2" fill="none"/>
    ${emb(hx - 6, hy + 14, .4)}<rect x="${hx - 34}" y="${hy - 4}" width="56" height="28" rx="4" fill="none" stroke="url(#gold)" stroke-width=".8"/>`;
  if (o.bag === 'shoulder') return `<path d="M244 200 L${hx + 6} ${hy - 30}" stroke="${c}" stroke-width="5"/><path d="M244 200 L${hx + 6} ${hy - 30}" stroke="url(#gold)" stroke-width="1.4" stroke-dasharray="3 3"/>
    <rect x="${hx - 22}" y="${hy - 32}" width="56" height="42" rx="8" fill="${c}"/><rect x="${hx - 22}" y="${hy - 32}" width="56" height="42" rx="8" fill="url(#shadeH)"/>
    <path d="M${hx - 22} ${hy - 26} h56 v14 q-28 10 -56 0z" fill="#000" opacity=".12"/>${trim(hx - 20, hy - 1, 52, 7)}
    <path d="M${hx - 22} ${hy - 12} q28 10 56 0" stroke="url(#gold)" stroke-width="1.2" fill="none"/>${emb(hx + 6, hy - 18, .45)}`;
  return '';
}
function shayla(o, col){
  // wrapped around the face, then falling softly over the chest, one end over the shoulder
  const wrap = 'M158 126 C154 84 176 62 200 60 C224 62 246 84 242 126 C244 156 240 178 232 196 L168 196 C160 178 156 156 158 126 Z';
  const drape = 'M158 184 C178 198 222 198 242 184 C252 206 254 230 246 254 C230 270 214 278 200 280 C186 278 170 270 154 254 C146 230 148 206 158 184 Z';
  const tail = 'M242 196 C262 246 268 330 262 424 L240 426 C244 344 242 272 230 212 Z';
  return `<path d="${wrap}" fill="${col}"/><path d="${wrap}" fill="url(#clothSh)"/>
    <path d="${drape}" fill="${col}"/><path d="${drape}" fill="url(#shadeH)"/><path d="${drape}" fill="url(#shadeV)"/>
    <path d="M168 214 Q200 232 232 214 M160 238 Q200 262 240 238" stroke="#000" stroke-opacity=".07" stroke-width="1.2" fill="none"/>
    <path d="${tail}" fill="${col}"/><path d="${tail}" fill="url(#shadeH)"/><path d="M248 230 C256 290 256 360 252 420" stroke="#000" stroke-opacity=".15" fill="none"/>`;
}
function faceCover(o, col){
  const F = {female: true};
  const under = `M168 150 C172 172 186 184 200 186 C214 184 228 172 232 150 L234 176 C224 194 212 200 200 200 C188 200 176 194 166 176 Z`;
  if (o.cover === 'hijab') return face(200, 124, 27, 35, F) + `<path d="M170 118 C172 92 186 82 200 81 C214 82 228 92 230 118 C218 106 208 102 200 102 C192 102 182 106 170 118 Z" fill="${col}"/>
    <path d="M170 118 C168 132 168 142 168 150 M230 118 C232 132 232 142 232 150" stroke="${col}" stroke-width="6" fill="none"/><path d="${under}" fill="${col}"/>`;
  if (o.cover === 'hairline') return face(200, 124, 27, 35, F)
    // an ordinary wrapped hijab set just a little back: only a soft band of the front hair shows, side-swept from a parting
    + `<path d="M171 121 C173 104 186 96.5 200 96.5 C214 96.5 227 104 229 121 C222 110 212 105.5 200 106.5 C192 105.5 182 108 176 114 C174 116 172.5 118.5 171 121 Z" fill="#3B2316"/>
       <path d="M194 97.5 C188 101 181 105 176 113 M197 97.5 C192 102 186 106 180 112 M203 97.5 C210 101 218 105 224 113" stroke="#5e3a24" stroke-width="1" fill="none" stroke-linecap="round" opacity=".9"/>
       <path d="M196 97 C190 103 184 107 176 114" stroke="#7a4e30" stroke-opacity=".6" stroke-width=".7" fill="none"/>
       <path d="M170 118 C172 90 186 79 200 78 C214 79 228 90 230 118 C227 104 216 96 200 96 C184 96 173 104 170 118 Z" fill="${col}"/>
       <path d="M174 100 C182 88 218 88 226 100" stroke="#fff" stroke-opacity=".07" stroke-width="1.4" fill="none"/>
       <path d="M170 118 C168 132 168 142 168 150 M230 118 C232 132 232 142 232 150" stroke="${col}" stroke-width="6" fill="none"/><path d="${under}" fill="${col}"/>`;
  if (o.cover === 'niqab') return face(200, 124, 26, 34, {female: true, eyesOnly: true}).replace('', `<path d="M174 108 C174 98 186 92 200 92 C214 92 226 98 226 108 L226 128 L174 128 Z" fill="url(#skinG)"/>`) +
    `<path d="M168 112 C170 88 184 78 200 77 C216 78 230 88 232 112 C220 106 210 105 200 105 C190 105 180 106 168 112 Z" fill="${col}"/>
     <path d="M168 128 Q200 122 232 128 L240 214 Q220 244 200 248 Q180 244 160 214 Z" fill="${col}"/><path d="M168 128 Q200 122 232 128 L240 214 Q220 244 200 248 Q180 244 160 214 Z" fill="url(#shadeH)"/>
     <path d="M170 129 Q200 123 230 129" stroke="#000" stroke-opacity=".35" fill="none"/>
     <path d="M168 112 C166 118 166 124 168 128 M232 112 C234 118 234 124 232 128" stroke="${col}" stroke-width="4" fill="none"/>`;
  // Saudi burqa (as in the reference): a stiff black band across the brow with a centre seam, the eyes left fully open,
  // and a black veil below that rises to a point between the eyes and falls over the nose, mouth and chest
  const band = 'M172 100 Q200 94 228 100 L229 113 Q214 110 200 113 Q186 110 171 113 Z';
  const veil = 'M170 124 Q186 120 196 125 L200 116 L204 125 Q214 120 230 124 L236 170 L242 224 Q222 250 200 254 Q178 250 158 224 L164 170 Z';
  return face(200, 124, 26, 34, F)
    + `<path d="M168 112 C170 88 184 78 200 77 C216 78 230 88 232 112 C220 102 210 98 200 98 C190 98 180 102 168 112 Z" fill="${col}"/>
       <path d="M168 112 C164 130 164 152 168 176 L174 172 C170 150 170 130 172 114 Z M232 112 C236 130 236 152 232 176 L226 172 C230 150 230 130 228 114 Z" fill="${col}"/>
       <path d="${band}" fill="#0c0b0d"/><path d="M200 95 V113" stroke="#2a282c" stroke-width="1.4"/><path d="M174 102 Q200 96 226 102" stroke="#fff" stroke-opacity=".08" fill="none"/>
       <path d="${veil}" fill="#141214"/><path d="${veil}" fill="url(#shadeH)"/><path d="M200 116 V250" stroke="#000" stroke-opacity=".5"/>
       <path d="M176 150 Q200 156 224 150 M170 190 Q200 198 230 190" stroke="#fff" stroke-opacity=".05" fill="none"/>`;
}
function womenSVG(o){
  const c = o.abaya, onHead = o.abayaWear === 'head', inner = '#000';
  const body = onHead
    ? 'M200 52 C240 54 254 88 254 128 C256 170 264 196 276 226 C292 286 300 366 304 440 L314 720 L86 720 L96 440 C100 366 108 286 124 226 C136 196 144 170 146 128 C146 88 160 54 200 52 Z'
    : 'M160 196 C180 188 220 188 240 196 C262 204 272 232 276 282 L300 720 L100 720 L124 282 C128 232 138 204 160 196 Z';
  const slL = 'M160 198 C140 206 130 232 126 282 L108 470 C122 480 146 480 156 470 L162 300 Z', slR = 'M240 198 C260 206 270 232 274 282 L292 470 C278 480 254 480 244 470 L238 300 Z';
  let g = `${ground}<path d="${body}" fill="${c}"/>${shade(body)}
    <path d="M200 ${onHead ? 236 : 200} L191 720 L209 720 Z" fill="${inner}" opacity=".16"/>
    <path d="${slL}" fill="${c}"/><path d="${slR}" fill="${c}"/>${shade(slL)}${shade(slR)}`;
  g += fold(150, 340, 126, 716, .16) + fold(250, 340, 274, 716, .16) + fold(178, 330, 168, 718, .1) + fold(222, 330, 232, 718, .1) + fold(136, 260, 118, 460, .14) + fold(264, 260, 282, 460, .14);
  if (o.trim !== 'none') { const t = o.trim;
    g += `<path d="M194 ${onHead ? 236 : 200} L191 720 M206 ${onHead ? 236 : 200} L209 720" stroke="${t}" stroke-width="3"/><path d="M108 470 C122 480 146 480 156 470 M244 470 C254 480 278 480 292 470" stroke="${t}" stroke-width="5" fill="none"/>
      <path d="M${onHead ? 86 : 100} 717 H${onHead ? 314 : 300}" stroke="${t}" stroke-width="4"/>`;
    if (onHead) g += `<path d="M146 128 C144 170 136 196 124 226 M254 128 C256 170 264 196 276 226" stroke="${t}" stroke-width="3" fill="none"/>`; }
  { const pat = o.trim === 'none' ? 'url(#tatreezDk)' : 'url(#tatreez)', y0 = onHead ? 240 : 204;
    g += `<path d="M186 ${y0} L180 716 L192 716 L196 ${y0} Z M214 ${y0} L220 716 L208 716 L204 ${y0} Z" fill="${pat}" opacity=".95"/>
      <path d="M108 458 C122 468 146 468 156 458 L156 446 C146 456 122 456 108 446 Z M292 458 C278 468 254 468 244 458 L244 446 C254 456 278 456 292 446 Z" fill="${pat}"/>
      <path d="M${onHead ? 88 : 102} 700 H${onHead ? 312 : 298} V712 H${onHead ? 88 : 102} Z" fill="${pat}" opacity=".9"/>`; }
  g += shoesWomen(o);
  const LH = [132, 486], RH = [268, 486];
  g += hand(LH[0], LH[1]);
  if (!onHead) g += `<rect x="190" y="160" width="20" height="34" fill="url(#skinG)"/>` + shayla(o, o.coverColor) + faceCover(o, o.coverColor);
  else g += `<path d="M164 128 C166 90 180 76 200 76 C220 76 234 90 236 128 C238 170 232 200 222 222 L178 222 C168 200 162 170 164 128 Z" fill="${o.coverColor}"/>` + faceCover(o, o.coverColor)
    + `<path d="M200 52 C240 54 254 88 254 128 C256 170 264 196 276 226 L256 232 C246 198 240 162 238 128 C236 92 222 78 200 78 C178 78 164 92 162 128 C160 162 154 198 144 232 L124 226 C136 196 144 170 146 128 C146 88 160 54 200 52Z" fill="${c}"/>
       <path d="M200 52 C240 54 254 88 254 128 C256 170 264 196 276 226 L256 232 C246 198 240 162 238 128 C236 92 222 78 200 78 C178 78 164 92 162 128 C160 162 154 198 144 232 L124 226 C136 196 144 170 146 128 C146 88 160 54 200 52Z" fill="url(#shadeH)"/>`;
  if (o.bag !== 'none') g += bagW(o, RH[0], RH[1]);
  g += hand(RH[0], RH[1], true);
  return g;
}

/* ---------- folk dress ---------- */
function folkSVG(o){
  const m = o.main, e = o.embroidery;
  let g = ground + [180, 220].map(x => `<path d="M${x - 14} 724 q14 -10 28 0 v6 h-28z" fill="#5A3A22"/>`).join('');
  let wr, beltY, beltX, beltW;
  const R = (n, f) => Array.from({length: n}, (_, i) => f(i)).join('');
  if (o.dress === 'nashal') { // Eastern: sheer, very wide nashal over a cream daraa, gold embroidery everywhere
    const daraa = 'M156 196 Q200 186 244 196 L258 430 L270 716 L130 716 L142 430 Z';
    g += `<path d="M156 198 L128 214 L112 452 L140 458 L156 268 Z M244 198 L272 214 L288 452 L260 458 L244 268 Z" fill="#EFE3C8"/>
      <path d="${daraa}" fill="#EFE3C8"/>${shade(daraa)}
      ${R(6, i => `<path d="M${150 + i * 20} 300 q4 8 0 16 q-4 8 0 16" stroke="${e}" stroke-opacity=".55" stroke-width="1.4" fill="none"/>`)}`;
    const over = 'M170 186 Q200 178 230 186 C280 200 330 228 352 262 L356 600 C330 640 300 690 292 724 L108 724 C100 690 70 640 44 600 L48 262 C70 228 120 200 170 186 Z';
    g += `<path d="${over}" fill="${m}" opacity=".62"/><path d="${over}" fill="url(#sheer)"/>
      <path d="M48 262 L44 600 C70 640 100 690 108 724 M352 262 L356 600 C330 640 300 690 292 724" stroke="${e}" stroke-width="3" fill="none"/>
      <path d="M176 196 L172 720 M224 196 L228 720" stroke="${e}" stroke-width="2.2"/>
      ${R(34, i => `<path d="M${176 + (i % 2 ? 0 : 3)} ${206 + i * 15} h48" stroke="${e}" stroke-width="${i % 2 ? 1.2 : 2.4}" stroke-opacity=".85"/>`)}
      ${R(17, i => `<path d="M200 ${214 + i * 30} l6 8 l-6 8 l-6 -8z" fill="${e}"/>`)}
      ${R(22, i => { const x = 70 + (i * 53) % 260, y = 290 + ((i * 97) % 400); return (x > 165 && x < 235) ? '' : `<path d="M${x} ${y} c4 -6 10 -6 12 0 c-4 4 -8 4 -12 0z M${x + 6} ${y} v8" stroke="${e}" stroke-width="1.3" fill="none" opacity=".9"/>`; })}
      <path d="M108 718 Q200 730 292 718" stroke="${e}" stroke-width="4" fill="none"/>`;
    wr = [[136, 470], [264, 470]]; beltY = 410; beltX = 156; beltW = 88;
  } else if (o.dress === 'asiri') { // Southern: dark mujannab with vertical gold lines, embroidered chest, colored cuffs, silver belt
    const body = 'M150 196 Q200 184 250 196 L262 420 L288 720 L112 720 L138 420 Z';
    const pal = ['#C8323C', '#E8B33A', '#2F7A4F', '#3B6FB6'];
    g += `<path d="M150 198 L124 212 L104 456 L136 462 L152 262 Z M250 198 L276 212 L296 456 L264 462 L248 262 Z" fill="${m}"/>
      <path d="${body}" fill="${m}"/>${shade(body)}
      ${R(9, i => { const x = 128 + i * 18; return `<path d="M${200 + (x - 200) * .6} 330 L${x} 718" stroke="${e}" stroke-width="1.6" stroke-opacity=".9"/>`; })}
      <path d="M176 196 h48 v118 l-24 18 l-24 -18 z" fill="#1a1012"/>
      ${R(5, r => R(4, c => `<rect x="${180 + c * 10.5}" y="${204 + r * 20}" width="8" height="12" fill="${pal[(r + c) % 4]}"/>`))}
      <path d="M176 196 h48 v118 l-24 18 l-24 -18 z" fill="none" stroke="${e}" stroke-width="2.5"/>
      ${R(4, k => `<path d="M${104 + k} ${430 + k * 7} l${32 - k * 1.5} 5 M${296 - k} ${430 + k * 7} l${-32 + k * 1.5} 5" stroke="${pal[k]}" stroke-width="5"/>`)}
      ${R(3, k => `<path d="M${114 + k * 2} ${700 - k * 8} H${286 - k * 2}" stroke="${pal[k]}" stroke-width="3"/>`)}`;
    wr = [[118, 476], [282, 476]]; beltY = 392; beltX = 138; beltW = 124;
  } else if (o.dress === 'zaboun') { // Western: zaboun under a flowing sheer white mahrama scattered with gold
    const body = 'M152 196 Q200 184 248 196 L262 420 L280 718 L120 718 L138 420 Z';
    g += `<path d="M150 198 L124 212 L104 452 L136 458 L152 262 Z M250 198 L276 212 L296 452 L264 458 L248 262 Z" fill="${m}"/>
      <path d="${body}" fill="${m}"/>${shade(body)}
      <path d="M200 192 L178 268 L178 718 M200 192 L222 268 L222 718" stroke="${e}" stroke-width="6" fill="none"/>
      ${R(10, k => `<circle cx="200" cy="${350 + k * 36}" r="3.6" fill="${e}"/>`)}
      <path d="M104 444 L136 450 M296 444 L264 450" stroke="${e}" stroke-width="8"/>`;
    const veil = 'M200 70 C150 70 132 110 128 170 C110 260 70 420 52 600 C46 660 40 700 36 730 L364 730 C360 700 354 660 348 600 C330 420 290 260 272 170 C268 110 250 70 200 70 Z';
    g += `<path d="${veil}" fill="#FFFFFF" opacity=".6"/><path d="${veil}" fill="url(#sheer)"/>
      <path d="M36 730 C46 660 70 420 128 170 M364 730 C354 660 330 420 272 170" stroke="${e}" stroke-width="1.8" fill="none" opacity=".9"/>
      ${R(34, i => { const rx = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, ry = Math.abs(Math.sin(i * 78.233) * 12345.678) % 1; const y = 230 + ry * 480, half = 50 + (y - 170) * .24, x = 200 + (rx * 2 - 1) * half; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l4 -6 l4 6 l-4 6z" fill="${e}"/><circle cx="${(x + 10).toFixed(1)}" cy="${(y + 8).toFixed(1)}" r="1.6" fill="${e}"/>`; })}`;
    wr = [[118, 470], [282, 470]]; beltY = 392; beltX = 138; beltW = 124;
  } else { // Northern: black muhawthal with long pointed bell sleeves, red cuffs, embroidered chest and colored hem bands
    const body = 'M148 196 Q200 184 252 196 C268 260 274 330 272 420 L296 716 L104 716 L128 420 C126 330 132 260 148 196 Z';
    g += `<path d="M150 200 C120 230 96 330 80 430 L62 560 L104 500 L140 470 L156 280 Z M250 200 C280 230 304 330 320 430 L338 560 L296 500 L260 470 L244 280 Z" fill="${m}"/>
      <path d="M80 430 L62 560 L104 500 M320 430 L338 560 L296 500" stroke="${e}" stroke-width="1.6" fill="none" opacity=".8"/>
      <path d="${body}" fill="${m}"/>${shade(body)}
      <path d="M186 214 L214 214 L200 250 Z" fill="${e}"/><path d="M190 218 L210 218 L200 242 Z" fill="#C8323C"/>
      ${R(5, k => `<circle cx="${188 + k * 6}" cy="258" r="1.8" fill="${e}"/>`)}
      <path d="M106 672 H294" stroke="#2B4FA8" stroke-width="10"/><path d="M104 686 H296" stroke="#C8323C" stroke-width="5"/><path d="M104 698 H296" stroke="#2B4FA8" stroke-width="7"/><path d="M104 710 H296" stroke="${e}" stroke-width="3"/>
      ${R(16, i => `<path d="M${110 + i * 12} 662 l6 -8 l6 8z" fill="${e}" opacity=".9"/>`)}`;
    wr = [[132, 486], [268, 486]]; beltY = 400; beltX = 132; beltW = 136;
    g += `<path d="M122 478 l22 0 l-2 12 l-20 0z M278 478 l-22 0 l2 12 l20 0z" fill="#C8323C"/>`;
  }
  g += hand(wr[0][0], wr[0][1]) + hand(wr[1][0], wr[1][1], true);
  if (o.rings === 'yes') g += wr.map(([x, y]) => `<rect x="${x - 6}" y="${y + 8}" width="5" height="3" rx="1" fill="url(#gold)"/><rect x="${x + 1}" y="${y + 11}" width="5" height="3" rx="1" fill="url(#gold)"/>`).join('');
  // head
  const faceF = `<rect x="188" y="156" width="24" height="34" fill="url(#skinG)"/>` + face(200, 124, 28, 36, {female: true});
  const hairBack = `<path d="M160 118 C156 76 176 60 200 60 C224 60 244 76 240 118 C242 150 240 180 234 204 L166 204 C160 180 158 150 160 118 Z" fill="${HAIR}"/>`;
  const hairFront = `<path d="M172 112 C172 92 186 84 200 84 C214 84 228 92 228 112 C220 98 210 94 200 98 C190 94 180 98 172 112 Z" fill="${HAIR}"/><path d="M200 86 V98" stroke="#3a2618" stroke-width="1.2"/>`;
  const braids = [164, 236].map(x => Array.from({length: 7}, (_, k) => `<ellipse cx="${x + (k % 2 ? 1.5 : -1.5)}" cy="${200 + k * 14}" rx="5.5" ry="7.5" fill="${HAIR}" stroke="#3a2618" stroke-width=".8"/>`).join('') + `<path d="M${x - 4} 296 l4 10 l4 -10z" fill="url(#gold)"/>`).join('');
  g += hairBack + faceF + hairFront;
  if (o.head === 'braids') g += braids;
  else if (o.head === 'masfa') g += `<path d="M160 104 C160 76 178 62 200 62 C222 62 240 76 240 104 C232 92 216 86 200 86 C184 86 168 92 160 104 Z" fill="${e}"/>
    <path d="M160 104 C150 150 146 200 140 250 L172 236 C168 190 168 140 172 110 Z M240 104 C250 150 254 200 260 250 L228 236 C232 190 232 140 228 110 Z" fill="${m}" opacity=".75"/><path d="M160 104 C150 150 146 200 140 250 L172 236 C168 190 168 140 172 110 Z M240 104 C250 150 254 200 260 250 L228 236 C232 190 232 140 228 110 Z" fill="url(#sheer)"/>
    ${Array.from({length: 9}, (_, k) => `<circle cx="${166 + k * 8.5}" cy="${98 - Math.sin(k / 8 * Math.PI) * 14}" r="2.6" fill="${m}"/>`).join('')}`;
  else g += `<path d="M164 98 Q200 74 236 98" stroke="#2F7A4F" stroke-width="9" fill="none" stroke-linecap="round"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const x = 168 + k * 9.2, y = 96 - Math.sin(k / 7 * Math.PI) * 17;
      return `<circle cx="${x}" cy="${y}" r="5.6" fill="${['#F2E6C8', '#E8B33A', '#F6F3EA', '#C8323C'][k % 4]}"/><circle cx="${x}" cy="${y}" r="1.8" fill="#E8B33A"/>`; }).join('')}` + braids;
  if (o.hama === 'yes') g += `<path d="M186 80 h28 l-4 10 h-20z" fill="url(#gold)" stroke="#8a6a2a"/><circle cx="200" cy="85" r="2.6" fill="#C8323C"/>
    ${[0, 1, 2, 3, 4].map(k => `<path d="M${191 + k * 4.5} 90 v4" stroke="url(#gold)" stroke-width="1.2"/><circle cx="${191 + k * 4.5}" cy="95.5" r="1.4" fill="url(#gold)"/>`).join('')}`;
  // earrings (tarachi) hang below the head cloth
  g += `<path d="M172 150 v18 M228 150 v18" stroke="url(#gold)" stroke-width="1.5"/><path d="M168 168 h8 l-4 12z M224 168 h8 l-4 12z" fill="url(#gold)"/>`;
  if (o.belt !== 'none') { const bm = 'url(#gold)';
    g += `<rect x="${beltX}" y="${beltY}" width="${beltW}" height="16" rx="4" fill="${bm}" stroke="#7a5a20" stroke-opacity=".7"/>
      ${Array.from({length: 6}, (_, k) => `<circle cx="${beltX + 10 + k * (beltW - 20) / 5}" cy="${beltY + 8}" r="3.4" fill="#C8323C"/>`).join('')}
      ${Array.from({length: 10}, (_, k) => `<path d="M${beltX + 6 + k * (beltW - 12) / 9} ${beltY + 16} v8" stroke="${bm}" stroke-width="1.6"/><circle cx="${beltX + 6 + k * (beltW - 12) / 9}" cy="${beltY + 26}" r="2" fill="${bm}"/>`).join('')}`; }
  if (o.necklace === 'murtaisha') g += `<path d="M176 192 Q200 236 224 192" stroke="url(#gold)" stroke-width="4" fill="none"/>${[0, 1, 2, 3, 4, 5, 6].map(k => { const t = k / 6, x = 178 + t * 44, y = 194 + Math.sin(t * Math.PI) * 38;
    return `<path d="M${x} ${y} v12" stroke="url(#gold)" stroke-width="2"/><circle cx="${x}" cy="${y + 15}" r="3.4" fill="url(#gold)"/>`; }).join('')}<circle cx="200" cy="246" r="8" fill="url(#gold)" stroke="#8a6a2a"/><circle cx="200" cy="246" r="3" fill="#C8323C"/>`;
  if (o.necklace === 'kursi') { // Kursi Jaber: a collar of hinged gold plaques with hanging drops
    g += `<path d="M174 184 Q200 214 226 184" stroke="url(#gold)" stroke-width="3" fill="none"/>`;
    for (let k = 0; k < 7; k++) { const t = k / 6, x = 176 + t * 48, y = 190 + Math.sin(t * Math.PI) * 22, w = k === 3 ? 13 : 9, h = k === 3 ? 16 : 12;
      g += `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="url(#gold)" stroke="#8a6a2a" stroke-width=".8"/><circle cx="${x}" cy="${y + h / 2}" r="${k === 3 ? 3 : 1.8}" fill="${k % 2 ? '#2F7A4F' : '#C8323C'}"/>`
        + [-.3, 0, .3].map(d => `<path d="M${x + d * w} ${y + h} v7" stroke="url(#gold)" stroke-width="1.2"/><circle cx="${x + d * w}" cy="${y + h + 8.5}" r="1.6" fill="url(#gold)"/>`).join(''); } }
  if (o.necklace === 'mariya') { // Mariya: layered gold chains with a large central disc and side coins
    g += [0, 1, 2].map(r => `<path d="M${177 - r * 2} ${186 + r * 2} Q200 ${232 + r * 16} ${223 + r * 2} ${186 + r * 2}" stroke="url(#gold)" stroke-width="2" fill="none"/>`).join('')
      + [0.22, 0.4, 0.6, 0.78].map(t => { const x = 175 + t * 50, y = 190 + Math.sin(t * Math.PI) * 58; return `<circle cx="${x}" cy="${y}" r="4.2" fill="url(#gold)" stroke="#8a6a2a" stroke-width=".7"/>`; }).join('')
      + `<circle cx="200" cy="262" r="12" fill="url(#gold)" stroke="#8a6a2a"/><circle cx="200" cy="262" r="7" fill="none" stroke="#8a6a2a" stroke-width=".8"/><circle cx="200" cy="262" r="3" fill="#C8323C"/>`
      + [-8, 0, 8].map(d => `<path d="M${200 + d} 274 v8" stroke="url(#gold)" stroke-width="1.3"/><circle cx="${200 + d}" cy="284" r="2" fill="url(#gold)"/>`).join(''); }
  // bangles (ghawayesh)
  if (o.bangles === 'many' || o.bangles === 'few' || o.bangles === 'rope') { const n = o.bangles === 'many' ? 6 : o.bangles === 'rope' ? 3 : 2;
    wr.forEach(([x, y]) => { for (let k = 0; k < n; k++) g += `<ellipse cx="${x}" cy="${y - 6 - k * 5}" rx="14" ry="4" fill="none" stroke="url(#gold)" stroke-width="${o.bangles === 'rope' ? 4.5 : 3}" ${o.bangles === 'rope' ? 'stroke-dasharray="3 2"' : ''}/>`; }); }
  if (o.bangles === 'wide') wr.forEach(([x, y]) => { g += `<rect x="${x - 15}" y="${y - 26}" width="30" height="20" rx="6" fill="url(#gold)" stroke="#8a6a2a"/>${[0, 1, 2].map(k => `<circle cx="${x - 8 + k * 8}" cy="${y - 16}" r="2.8" fill="#C8323C"/>`).join('')}`; });
  return g;
}


/* ---------- regional men's dress ---------- */
function regionSVG(o){
  const R = o.region, base = {thobe: o.thobe, thobeCut: R === 'hijaz' ? 'hidden' : 'collar', pen: 'none', cuff: 'none', watch: 'none', misbaha: R === 'east' ? 'amber' : 'none'};
  const neck = `<rect x="188" y="148" width="24" height="30" fill="url(#skinG)"/>`, fc = face(200, 123, 31, 37, {beard: o.beard});
  const a = o.accent;
  let g = ground, head = '';
  if (R === 'east') {
    const h = headMen({head: 'white', style: 'amaliya', agal: 'black', beard: o.beard});
    g += h.back + thobeBody(base) + bishtLayer({bishtOn: 'yes', bisht: '#C9B48E', bishtTrim: '#C9A45C'}) + cuffsHands(base, true) + shoesMen({shoes: 'zubairi', shoeColor: '#5A3A22'});
    return g + h.front;
  }
  if (R === 'najd') {
    const h = headMen({head: 'red', style: 'saifain', agal: 'black', beard: o.beard});
    g += h.back + thobeBody(base);
    const L = 'M190 184 C162 186 144 192 136 202 L128 430 L118 722 L178 722 L182 430 C184 330 186 250 190 184 Z', Rr = 'M210 184 C238 186 256 192 264 202 L272 430 L282 722 L222 722 L218 430 C216 330 214 250 210 184 Z';
    const sl = 'M142 198 C124 202 116 214 112 240 L98 438 L132 444 L146 270 Z', sr = 'M258 198 C276 202 284 214 288 240 L302 438 L268 444 L254 270 Z';
    g += `<path d="${sl}" fill="${a}"/><path d="${sr}" fill="${a}"/>${shade(sl)}${shade(sr)}<path d="${L}" fill="${a}"/><path d="${Rr}" fill="${a}"/>${shade(L)}${shade(Rr)}
      <path d="M190 184 C186 250 184 330 182 430 L178 722 M210 184 C214 250 216 330 218 430 L222 722" stroke="url(#gold)" stroke-width="5" fill="none"/>
      <path d="M98 438 L132 444 M302 438 L268 444" stroke="url(#gold)" stroke-width="5"/>
      ${[230, 270, 310, 350].map(y => `<path d="M${186 - (y - 184) * .02} ${y} h-10 M${214 + (y - 184) * .02} ${y} h10" stroke="url(#gold)" stroke-width="2"/>`).join('')}
      <rect x="130" y="404" width="140" height="18" rx="3" fill="#4A2E1C"/><rect x="192" y="402" width="16" height="22" rx="3" fill="url(#silver)"/>`;
    if (o.mujanad === 'yes') g += `<path d="M148 196 L262 414" stroke="#5A3A22" stroke-width="16"/><path d="M148 196 L262 414" stroke="#000" stroke-opacity=".25" stroke-width="16" stroke-dasharray="1 9"/>
      ${Array.from({length: 11}, (_, k) => { const t = .08 + k * .08, x = 148 + 114 * t, y = 196 + 218 * t; return `<rect x="${x - 3}" y="${y - 7}" width="6" height="9" rx="2" fill="url(#gold)" transform="rotate(28 ${x} ${y})"/>`; }).join('')}`;
    g += cuffsHands(base, true) + shoesMen({shoes: 'zubairi', shoeColor: '#4A2E1C'});
    return g + h.front;
  }
  // south and hijaz share a bare-head base
  g += thobeBody(base);
  if (R === 'south') {
    if (o.shawl === 'yes') g += `<path d="M150 196 C176 214 196 236 210 268 L196 280 C184 250 164 226 140 210 Z" fill="${a}"/><path d="M250 196 C228 240 222 300 226 360 L208 362 C204 300 214 236 236 198 Z" fill="${a}"/>
      <path d="M226 360 l-4 10 M218 361 l-2 10 M210 362 l0 10" stroke="${a}" stroke-width="2"/>`;
    g += `<rect x="134" y="386" width="132" height="28" rx="5" fill="#3B2416"/><rect x="134" y="386" width="132" height="28" rx="5" fill="url(#shadeV)"/>
      ${Array.from({length: 9}, (_, k) => `<circle cx="${142 + k * 14.5}" cy="400" r="3.2" fill="url(#silver)"/>`).join('')}`;
    if (o.janbiya === 'yes') g += `<path d="M192 352 h16 l-2 34 h-12z" fill="#5A3A22"/><rect x="189" y="346" width="22" height="8" rx="3" fill="url(#silver)"/><rect x="190" y="382" width="20" height="6" rx="2" fill="url(#silver)"/>
      <path d="M188 388 h24 C216 420 222 446 244 462 C232 474 210 464 198 444 C190 426 188 404 188 388 Z" fill="url(#silver)" stroke="#555" stroke-opacity=".5"/>
      <path d="M194 400 C198 424 206 444 228 458" stroke="#8a6a2a" stroke-width="2" fill="none"/>`;
    g += cuffsHands(base, false) + shoesMen({shoes: 'toe', shoeColor: '#5A3A22'});
    head = neck + `<path d="M168 108 C158 140 160 176 168 200 L232 200 C240 176 242 140 232 108 Z" fill="${HAIR}"/>` + fc +
      `<path d="M170 106 C172 78 186 66 200 66 C214 66 228 78 230 106 C220 94 180 94 170 106 Z" fill="${HAIR}"/>`;
    if (o.crown === 'yes') head += `<path d="M166 96 Q200 74 234 96" stroke="#2F6B3A" stroke-width="9" fill="none" stroke-linecap="round"/>` +
      Array.from({length: 11}, (_, k) => { const t = k / 10, x = 168 + t * 64, y = 95 - Math.sin(t * Math.PI) * 13; const c = ['#F6F3EA', '#E8B33A', '#F2E6C8', '#C8323C'][k % 4];
        return `<path d="M${x} ${y} l-5 -6 M${x} ${y} l5 -6" stroke="#3E8A4A" stroke-width="2"/><circle cx="${x}" cy="${y - 2}" r="5" fill="${c}"/><circle cx="${x}" cy="${y - 2}" r="1.8" fill="#E8B33A"/>`; }).join('');
    return g + head;
  }
  // hijaz: embroidered vest (sideri), sash and turban (imama)
  const vl = 'M150 196 C166 190 182 190 192 194 L190 420 L140 420 C136 340 136 250 150 196 Z', vr = 'M250 196 C234 190 218 190 208 194 L210 420 L260 420 C264 340 264 250 250 196 Z';
  g += `<path d="${vl}" fill="${a}"/><path d="${vr}" fill="${a}"/>${shade(vl)}${shade(vr)}
    <path d="M192 194 L190 420 M208 194 L210 420 M140 420 H190 M210 420 H260" stroke="url(#gold)" stroke-width="3.5"/>
    <path d="M150 196 C136 250 136 340 140 420 M250 196 C264 250 264 340 260 420" stroke="url(#gold)" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
    ${[232, 262, 292, 322].map(y => `<circle cx="186" cy="${y}" r="3" fill="url(#gold)"/>`).join('')}
    <path d="M160 260 q10 12 20 0 q-10 -10 -20 0z M220 260 q10 12 20 0 q-10 -10 -20 0z" fill="none" stroke="url(#gold)" stroke-width="1.5"/>
    <rect x="132" y="426" width="136" height="20" rx="4" fill="${o.turban}"/><path d="M132 432 h136 M132 440 h136" stroke="#fff" stroke-opacity=".35"/>
    <path d="M236 444 l6 46 l12 -2 l-6 -44z" fill="${o.turban}"/>`;
  g += cuffsHands(base, false) + shoesMen({shoes: 'formal', shoeColor: '#141414'});
  const t = o.turban;
  head = neck + fc + `<path d="M162 104 C160 72 180 58 200 58 C220 58 240 72 238 104 C238 112 232 116 200 116 C168 116 162 112 162 104 Z" fill="${t}"/>
    <path d="M162 104 C160 72 180 58 200 58 C220 58 240 72 238 104 C238 112 232 116 200 116 C168 116 162 112 162 104 Z" fill="url(#shadeH)"/>
    ${[0, 1, 2, 3].map(k => `<path d="M${164 + k * 2} ${100 - k * 9} Q200 ${84 - k * 12} ${236 - k * 2} ${100 - k * 9}" stroke="#000" stroke-opacity=".18" stroke-width="2" fill="none"/><path d="M${166 + k * 2} ${104 - k * 9} Q200 ${88 - k * 12} ${234 - k * 2} ${104 - k * 9}" stroke="#fff" stroke-opacity=".25" fill="none"/>`).join('')}
    <path d="M226 104 C240 120 244 150 238 180 L228 176 C232 150 228 124 218 110 Z" fill="${t}"/>`;
  return g + head;
}

/* ---------- know the piece ---------- */
const INFO = {
  shemagh: ['الشماغ', 'قماش قطني مربع بنقوش حمراء وبيضاء يُطوى مثلثًا ويُلبس فوق الطاقية. انتشر في المملكة منذ منتصف القرن العشرين، وطريقة لفّه «النسفة» تعبّر عن ذوق لابسه.'],
  ghutra: ['الغترة', 'غطاء رأس أبيض خفيف من القطن، أقدم حضورًا من الشماغ ويكثر لبسه في الصيف وفي المناسبات الرسمية.'],
  agal: ['العقال', 'حبل أسود مبروم من صوف الماعز أو الوبر، يُقال إنه كان يُستعمل لعقل الإبل، ثم صار جزءًا ثابتًا من الزي يثبّت الشماغ.'],
  bisht: ['البشت', 'عباءة رجالية من الوبر أو الصوف تُطرّز حوافها بخيوط الزري الذهبية أو الفضية، ويُلبس في الأعياد والأعراس والمناسبات الرسمية. اشتهرت الأحساء بحياكته يدويًا.'],
  thobe: ['الثوب', 'لباس الرجل اليومي: قطعة واحدة طويلة بأكمام، تختلف ياقته وأزراره وقماشه بين الصيف والشتاء وبين المناطق.'],
  zubairi: ['الحذاء الشرقي', 'نعال جلدية مفتوحة تُخاط يدويًا، ويُنسب أشهرها إلى مدينة الزبير فسُمّي «الزبيري».'],
  pen: ['القلم', 'يوضع في جيب الثوب العلوي، وصار جزءًا من أناقة الرجل في العمل والمجالس.'],
  watch: ['الساعة', 'لمسة أناقة على المعصم الأيسر، والسير الجلدي هو الأكثر انسجامًا مع الثوب.'],
  misbaha: ['المسبحة', 'تُحمل باليد للذكر وللأُنس، وأغلاها ما صُنع من الكهرمان.'],
  cuff: ['الكبك', 'أزرار معدنية أو حجرية تُغلق كم الثوب الفرنسي، وتظهر من تحت البشت عند السلام.'],
  abaya: ['العباءة', 'رداء فضفاض تلبسه المرأة فوق ملابسها. كانت تُلبس على الرأس قديمًا، واليوم تأتي على الكتف بقصّات وألوان وتطريزات متعددة.'],
  hijab: ['الحجاب والشيلة', 'الشيلة قطعة قماش طويلة تُلف حول الرأس وتُغطّي الشعر، ويُسدل طرفها على الكتف.'],
  niqab: ['النقاب', 'غطاء للوجه يُربط على الرأس ويترك فتحة للعينين، ويُلبس مع العباءة.'],
  burqa: ['البرقع', 'غطاء وجه تقليدي من قماش لامع بفتحتين للعينين وخط يمرّ فوق الأنف، عُرف في المنطقة الشرقية والبادية والخليج.'],
  bag: ['الشنطة', 'إكسسوار يكمّل العباءة، ويُختار لونها عادة بتناسق مع الحذاء.'],
  nashal: ['ثوب النشل', 'ثوب نجدي نسائي واسع من قماش شفاف يُطرّز بالزري، يُلبس فوق ثوب آخر في الأعراس والمناسبات، ويُرفع طرفاه عند الرقص.'],
  asiri: ['الثوب العسيري', 'ثوب نسائي من عسير يتميّز بتطريز ملوّن كثيف على الصدر والأكمام والحواف.'],
  zaboun: ['الزبون الحجازي', 'ثوب نسائي حجازي مفتوح من الأمام يُلبس فوق ثوب داخلي، وتزيّنه أزرار وتطريزات.'],
  north: ['الثوب الشمالي', 'ثوب نسائي من شمال المملكة بتطريز هندسي ملوّن يحاكي نقوش السدو.'],
  masfa: ['المسفع', 'غطاء رأس نسائي مطرّز يُلبس في المناسبات، وتتدلّى منه أحيانًا حليّ صغيرة.'],
  hama: ['الهامة', 'حلية ذهبية تُزيّن أعلى الجبين وتتدلّى منها سلاسل صغيرة، وتلبسها العروس والنساء في الأفراح.'],
  bangles: ['الغوايش', 'أساور ذهبية تُلبس بأعداد كبيرة في المعصمين، ويرتبط رنينها بالفرح والزينة.'],
  necklace: ['القلادة', 'من أشهر القلائد الذهبية «المرتعشة» النجدية التي سُمّيت لاهتزاز قطعها المتدلية مع الحركة، و«كرسي جابر» بصفائحه الذهبية المتصلة حول العنق، و«المرية» بسلاسلها وقرصها الكبير في المنتصف.'],
  belt: ['الحزام الذهبي', 'حزام من الذهب تتدلّى منه حبّات صغيرة، يحدد الخصر فوق الثوب الشعبي.'],
  janbiya: ['الجنبية', 'خنجر معقوف في غمد مزخرف يُثبَّت في منتصف حزام عريض، ومن رموز الزي الرجالي في جنوب المملكة.'],
  crown: ['إكليل الورد', 'طوق من الريحان والكادي والفل والبعيثران يزيّن رؤوس رجال تهامة وعسير وجازان، ولُقّبوا لذلك «رجال الزهور».'],
  southbelt: ['الحزام الجنوبي', 'حزام جلدي عريض مزخرف بمسامير فضية يُشدّ على الخصر وتُعلّق فيه الجنبية.'],
  imama: ['العمامة الحجازية', 'قماش ملوّن أو مقلّم يُلف حول الطاقية بطبقات متتالية، ومنها «الغبانة» المعروفة في مكة والمدينة وجدة.'],
  sideri: ['الصديري', 'سترة بلا أكمام تُلبس فوق الثوب، تُطرّز حوافها وتُزيّن بأزرار، وهي من أبرز ملامح الزي الحجازي.'],
  daglah: ['الدقلة', 'ثوب طويل مفتوح من الأمام يُلبس فوق الثوب وتطرّز حوافه بالزري، ارتبط بالزي النجدي ويكثر لبسه في يوم التأسيس.'],
  mujanad: ['المجند', 'حزام جلدي للذخيرة يُلبس مائلًا على الكتف ضمن زي العرضة السعودية.'],
  hasawi: ['البشت الحساوي', 'بشت خفيف من الأحساء تُحاك حواشيه يدويًا بالزري، ويلبسه أهل الشرقية في الصيف والمناسبات.']
};
function spots(){
  const o = S[MODE], r = (x, y, w, h, k) => `<rect class="spot" x="${x}" y="${y}" width="${w}" height="${h}" data-info="${k}"/>`;
  if (MODE === 'men') return r(130, 190, 140, 500, 'thobe') + (hasB(o) ? r(80, 220, 50, 480, 'bisht') + r(270, 220, 50, 480, 'bisht') : '') +
    r(160, 56, 80, 30, o.head === 'white' || o.head === 'winter' ? 'ghutra' : 'shemagh') + r(140, 140, 30, 140, o.head === 'white' || o.head === 'winter' ? 'ghutra' : 'shemagh') +
    (o.agal !== 'none' ? r(160, 86, 80, 28, 'agal') : '') + r(130, 706, 140, 36, 'zubairi') + (o.pen !== 'none' ? r(228, 206, 18, 44, 'pen') : '') +
    (o.watch !== 'none' ? (hasB(o) ? r(158, 456, 36, 26, 'watch') : r(96, 450, 36, 26, 'watch')) : '') + (o.cuff !== 'none' ? (hasB(o) ? r(208, 434, 36, 24, 'cuff') : r(268, 430, 36, 24, 'cuff')) : '') + (o.misbaha !== 'none' ? (hasB(o) ? r(212, 476, 30, 70, 'misbaha') : r(272, 470, 30, 70, 'misbaha')) : '');
  if (MODE === 'women') return r(70, 240, 260, 490, 'abaya') + r(160, 60, 80, 140, o.cover === 'niqab' ? 'niqab' : o.cover === 'burqa' ? 'burqa' : 'hijab') + (o.bag !== 'none' ? r(226, 450, 84, 100, 'bag') : '');
  if (MODE === 'folk') return r(70, 200, 260, 510, o.dress) + r(150, 56, 100, 34, o.head === 'masfa' ? 'masfa' : 'hijab') + (o.hama === 'yes' ? r(180, 90, 40, 30, 'hama') : '') +
    (o.necklace !== 'none' ? r(172, 180, 56, 80, 'necklace') : '') + (o.belt !== 'none' ? r(130, 386, 140, 44, 'belt') : '') + (o.bangles !== 'none' ? r(80, 440, 60, 100, 'bangles') + r(260, 440, 60, 100, 'bangles') : '');
  const R = o.region;
  if (R === 'south') return r(130, 190, 140, 500, 'thobe') + r(134, 384, 50, 32, 'southbelt') + r(216, 384, 50, 32, 'southbelt') + (o.janbiya === 'yes' ? r(186, 344, 60, 124, 'janbiya') : '') + (o.crown === 'yes' ? r(160, 70, 80, 34, 'crown') : '');
  if (R === 'hijaz') return r(130, 190, 140, 500, 'thobe') + r(136, 196, 128, 226, 'sideri') + r(160, 56, 80, 62, 'imama');
  if (R === 'najd') return r(110, 190, 180, 530, 'daglah') + r(160, 56, 80, 30, 'shemagh') + r(160, 86, 80, 28, 'agal') + (o.mujanad === 'yes' ? r(150, 200, 110, 210, 'mujanad') : '');
  return r(130, 190, 140, 500, 'thobe') + r(80, 220, 50, 480, 'hasawi') + r(270, 220, 50, 480, 'hasawi') + r(160, 56, 80, 30, 'ghutra') + r(160, 86, 80, 28, 'agal') + r(130, 706, 140, 36, 'zubairi');
}


/* ---------- controls ---------- */
const C = {
  skin: [['light', '#E2BC98', 'فاتحة'], ['medium', '#C99A76', 'حنطية'], ['deep', '#9A6B4B', 'سمراء']],
  thobe: [['#F6F4EE', 'أبيض'], ['#ECE5D6', 'سكري'], ['#CFC6B4', 'بيج'], ['#A9A6A0', 'رمادي'], ['#5D6B7A', 'رصاصي'], ['#25304A', 'كحلي'], ['#5A3D2B', 'بني'], ['#1A1A1A', 'أسود']],
  bisht: [['#141112', 'أسود'], ['#3E2219', 'بني غامق'], ['#6A3A22', 'بني محروق'], ['#A8622A', 'عسلي'], ['#D9B49A', 'وردي فاتح'], ['#EDE3D0', 'بيج'], ['#F6F2E8', 'أبيض عاجي']],
  trimB: [['#C9A45C', 'زري ذهبي'], ['#BFC3C8', 'زري فضي'], ['#121012', 'أسود']],
  shoeM: [['#5A3A22', 'بني'], ['#141414', 'أسود'], ['#C9A06A', 'جملي'], ['#F2EFE8', 'أبيض'], ['#1E2740', 'كحلي'], ['#5B1F24', 'عنابي'], ['#3E4632', 'زيتي'], ['#7A7A7A', 'رمادي']],
  shoeW: [['#141414', 'أسود'], ['#E6CDB4', 'نود'], ['#C9A06A', 'جملي'], ['#F2EFE8', 'أبيض'], ['#5B1F24', 'عنابي'], ['#D7B060', 'ذهبي'], ['#C0C4C9', 'فضي'], ['#1E2740', 'كحلي'], ['#3E4632', 'زيتي']],
  abaya: [['#141214', 'أسود'], ['#1E2740', 'كحلي'], ['#4A3020', 'بني'], ['#B9A588', 'بيج'], ['#3E4632', 'زيتي'], ['#5B1F24', 'عنابي'], ['#5F6168', 'رمادي']],
  trimW: [['none', 'بدون'], ['#C9A45C', 'ذهبي'], ['#BFC3C8', 'فضي'], ['#F2EFE8', 'أبيض'], ['#8F2E3A', 'عنابي']],
  cover: [['#141214', 'أسود'], ['#1E2740', 'كحلي'], ['#B9A588', 'بيج'], ['#5B1F24', 'عنابي'], ['#E9E3D6', 'سكري']],
  bag: [['#8A5A3B', 'جملي'], ['#141414', 'أسود'], ['#E9E3D6', 'سكري'], ['#5B1F24', 'عنابي'], ['#C9A45C', 'ذهبي'], ['#1E2740', 'كحلي'], ['#E6CDB4', 'نود']],
  folkMain: [['#2F5D50', 'أخضر'], ['#5B1F24', 'عنابي'], ['#1E2740', 'كحلي'], ['#141214', 'أسود'], ['#7A2E6A', 'بنفسجي'], ['#B23A2E', 'أحمر'], ['#C08A2E', 'خردلي']],
  folkEmb: [['#D8B25E', 'ذهبي'], ['#C0C4C9', 'فضي'], ['#C8323C', 'أحمر'], ['#E8B33A', 'أصفر'], ['#F3EBDD', 'سكري']]
};
const GROUPS = {
  men: [
    ['skin', 'skin', 'لون البشرة', C.skin],
    ['pick', 'beard', 'اللحية', [['goatee', 'سكسوكة'], ['full', 'لحية كاملة'], ['mustache', 'شنب'], ['none', 'بدون']]],
    ['pick', 'thobeCut', 'الثوب', [['collar', 'ثوب بياقة وأزرار'], ['hidden', 'ثوب بأزرار مخفية'], ['zip', 'ثوب بسحاب']]],
    ['sw', 'thobe', 'لون الثوب', C.thobe],
    ['pick', 'bishtOn', 'البشت', [['no', 'بدون بشت'], ['yes', 'مع بشت']]],
    ['sw', 'bisht', 'لون البشت', C.bisht, o => o.bishtOn === 'yes'],
    ['pick', 'head', 'الشماغ', [['red', 'شماغ أحمر'], ['fringe', 'شماغ أحمر بهدب'], ['white', 'غترة بيضاء'], ['winter', 'غترة شتوية']]],
    ['pick', 'style', 'نسفة الشماغ', [['saifain', 'السيفين'], ['cobra', 'الكوبرا'], ['shiyookh', 'الشيوخ'], ['faris', 'الفارس'], ['amaliya', 'العملية'], ['saqr', 'الصقر'], ['malakiya', 'الملكية']]],
    ['pick', 'agal', 'العقال', [['black', 'عقال أسود'], ['maraz', 'عقال مرعز'], ['gold', 'عقال مقصّب'], ['none', 'بدون عقال']]],
    ['pick', 'cuff', 'الكبك', [['silver', 'فضي'], ['onyx', 'أسود'], ['pearl', 'لؤلؤي'], ['sapphire', 'أزرق'], ['none', 'بدون']]],
    ['pick', 'pen', 'القلم', [['black', 'أسود'], ['silver', 'فضي'], ['navy', 'كحلي'], ['burgundy', 'عنابي'], ['none', 'بدون']]],
    ['pick', 'watch', 'الساعة', [['leather', 'جلد'], ['silver', 'فضية'], ['sport', 'رياضية'], ['none', 'بدون']]],
    ['sw', 'watchColor', 'لون سير الساعة', [['#5A3A22', 'بني'], ['#141414', 'أسود'], ['#C9A06A', 'جملي'], ['#1E2740', 'كحلي'], ['#5B1F24', 'عنابي']], o => o.watch === 'leather'],
    ['pick', 'misbaha', 'المسبحة', [['amber', 'كهرمان'], ['black', 'سوداء'], ['silver', 'فضية'], ['green', 'خضراء'], ['red', 'حمراء'], ['none', 'بدون']]],
    ['pick', 'shoes', 'الحذاء', [['zubairi', 'شرقي زبيري'], ['toe', 'شرقي بإصبع'], ['formal', 'رسمي'], ['loafer', 'لوفر'], ['sneaker', 'رياضي']]],
    ['sw', 'shoeColor', 'لون الحذاء', C.shoeM]
  ],
  women: [
    ['skin', 'skin', 'لون البشرة', C.skin],
    ['pick', 'abayaWear', 'طريقة لبس العباءة', [['shoulder', 'على الكتف'], ['head', 'على الرأس']]],
    ['sw', 'abaya', 'لون العباءة', C.abaya],
    ['sw', 'trim', 'تطريز الأطراف', C.trimW],
    ['pick', 'cover', 'غطاء الوجه والرأس', [['hijab', 'الحجاب الأول'], ['hairline', 'الحجاب الثاني'], ['niqab', 'نقاب'], ['burqa', 'برقع']]],
    ['sw', 'coverColor', 'لون الحجاب', C.cover],
    ['pick', 'shoes', 'الحذاء', [['heels', 'كعب عالي'], ['sandal', 'صندل'], ['flats', 'فلات'], ['sneaker', 'رياضي']]],
    ['sw', 'shoeColor', 'لون الحذاء', C.shoeW],
    ['pick', 'bag', 'الشنطة', [['hand', 'شنطة يد'], ['shoulder', 'شنطة كتف'], ['mini', 'شنطة صغيرة'], ['clutch', 'كلتش'], ['none', 'بدون']]],
    ['sw', 'bagColor', 'لون الشنطة', C.bag, o => o.bag !== 'none']
  ],
  region: [
    ['pick', 'region', 'المنطقة', [['south', 'جنوبي'], ['hijaz', 'حجازي'], ['east', 'شرقي (حساوي)'], ['najd', 'نجدي — الدقلة']]],
    ['skin', 'skin', 'لون البشرة', C.skin],
    ['pick', 'beard', 'اللحية', [['full', 'لحية كاملة'], ['goatee', 'سكسوكة'], ['mustache', 'شنب'], ['none', 'بدون']]],
    ['sw', 'thobe', 'لون الثوب', C.thobe],
    ['pick', 'crown', 'إكليل الورد', [['yes', 'مع إكليل'], ['no', 'بدون']], o => o.region === 'south'],
    ['pick', 'janbiya', 'الجنبية', [['yes', 'مع جنبية'], ['no', 'بدون']], o => o.region === 'south'],
    ['pick', 'shawl', 'الشال على الكتف', [['yes', 'مع شال'], ['no', 'بدون']], o => o.region === 'south'],
    ['sw', 'accent', 'لون الشال', [['#5B1F24', 'عنابي'], ['#2F5D50', 'أخضر'], ['#C08A2E', 'خردلي'], ['#1E2740', 'كحلي'], ['#E9DFC8', 'سكري']], o => o.region === 'south' && o.shawl === 'yes'],
    ['sw', 'accent', 'لون الصديري', [['#5B1F24', 'عنابي'], ['#1E2740', 'كحلي'], ['#2F5D50', 'أخضر'], ['#141214', 'أسود'], ['#6E6A62', 'رمادي']], o => o.region === 'hijaz'],
    ['sw', 'turban', 'لون العمامة والحزام', [['#C9A45C', 'ذهبي'], ['#F2EFE8', 'أبيض'], ['#B23A2E', 'أحمر'], ['#2F5D50', 'أخضر'], ['#E8B33A', 'أصفر']], o => o.region === 'hijaz'],
    ['sw', 'accent', 'لون الدقلة', [['#5B1F24', 'عنابي'], ['#1E2740', 'كحلي'], ['#2F5D50', 'أخضر'], ['#141214', 'أسود'], ['#4A3020', 'بني']], o => o.region === 'najd'],
    ['pick', 'mujanad', 'المجند', [['yes', 'مع مجند'], ['no', 'بدون']], o => o.region === 'najd']
  ],
  folk: [
    ['skin', 'skin', 'لون البشرة', C.skin],
    ['pick', 'dress', 'الزي', [['nashal', 'ثوب النشل النجدي'], ['asiri', 'الثوب العسيري'], ['zaboun', 'الزبون الحجازي'], ['north', 'الثوب الشمالي المطرّز']]],
    ['sw', 'main', 'لون الثوب', C.folkMain],
    ['sw', 'embroidery', 'لون التطريز', C.folkEmb],
    ['pick', 'head', 'الرأس', [['braids', 'شعر مضفور'], ['masfa', 'مسفع مطرّز'], ['flowers', 'إكليل ورد']]],
    ['pick', 'hama', 'الهامة الذهبية', [['yes', 'مع هامة'], ['no', 'بدون']]],
    ['pick', 'bangles', 'الغوايش', [['many', 'غوايش كثيرة'], ['few', 'غويشتين'], ['rope', 'غوايش مبرومة'], ['wide', 'معضد عريض'], ['none', 'بدون']]],
    ['pick', 'necklace', 'القلادة', [['murtaisha', 'مرتعشة'], ['kursi', 'كرسي جابر'], ['mariya', 'المرية'], ['none', 'بدون']]],
    ['pick', 'belt', 'الحزام', [['gold', 'حزام ذهبي'], ['none', 'بدون']]],
    ['pick', 'rings', 'الخواتم', [['yes', 'مع خواتم'], ['no', 'بدون']]]
  ]
};
function svg(live){
  const o = S[MODE], body = MODE === 'men' ? menSVG(o) : MODE === 'women' ? womenSVG(o) : MODE === 'region' ? regionSVG(o) : folkSVG(o);
  return `<svg viewBox="30 36 340 712" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="تصميمك">${defs(o.skin)}${body}${live ? spots() : ''}</svg>`;
}
function controls(){
  const o = S[MODE];
  return GROUPS[MODE].filter(g => !g[4] || g[4](o)).map(([kind, key, label, opts]) => `<label class="lb">${label}</label>` + (kind === 'pick'
    ? `<div class="pick">${opts.map(([v, t]) => `<button class="${o[key] === v ? 'on' : ''}" data-k="${key}" data-v="${v}">${t}</button>`).join('')}</div>`
    : kind === 'skin' ? `<div class="sw">${opts.map(([v, c, t]) => `<button style="background:${c}" class="${o[key] === v ? 'on' : ''}" data-k="${key}" data-v="${v}" aria-label="${t}" title="${t}"></button>`).join('')}</div>`
    : `<div class="sw">${opts.map(([v, t]) => v === 'none' ? `<button class="none ${o[key] === v ? 'on' : ''}" data-k="${key}" data-v="none" aria-label="${t}" title="${t}">✕</button>`
        : `<button style="background:${v}" class="${o[key] === v ? 'on' : ''}" data-k="${key}" data-v="${v}" aria-label="${t}" title="${t}"></button>`).join('')}</div>`)).join('');
}
const SEX = {men: [['men', 'الزي الرجالي'], ['region', 'أزياء المناطق']], women: [['women', 'العباءة'], ['folk', 'الزي الشعبي']]};
const sexOf = m => (m === 'women' || m === 'folk') ? 'women' : 'men';
const modesHtml = () => `<div class="pick modes sexes">${[['men', 'الرجال'], ['women', 'النساء']].map(([k, t]) => `<button data-sex="${k}" class="${sexOf(MODE) === k ? 'on' : ''}">${t}</button>`).join('')}</div>
  <div class="pick modes sub">${SEX[sexOf(MODE)].map(([k, t]) => `<button data-mode="${k}" class="${MODE === k ? 'on' : ''}">${t}</button>`).join('')}</div>`;
// accept only values the controls offer, so shared designs can never inject markup
function clean(mode, o){
  const out = {...S0[mode]}; if (!o || typeof o !== 'object') return out;
  for (const g of GROUPS[mode]) { const key = g[1], ok = (g[3] || []).map(x => x[0]); if (ok.includes(o[key])) out[key] = o[key]; }
  return out;
}
function render(mode, o){
  if (!GROUPS[mode]) return '';
  const st = clean(mode, o), body = mode === 'men' ? menSVG(st) : mode === 'women' ? womenSVG(st) : mode === 'region' ? regionSVG(st) : folkSVG(st);
  return `<svg viewBox="30 36 340 712" xmlns="http://www.w3.org/2000/svg">${defs(st.skin)}${body}</svg>`;
}
window.MS_OUTFIT = {
  render, MODE_NAMES: {men: 'الزي الرجالي', region: 'أزياء المناطق', women: 'العباءة', folk: 'الزي الشعبي'},
  html(){
    return `<div id="ofModes">${modesHtml()}</div>
      <div class="ofwrap"><div class="outfit"><div id="fig">${svg(true)}</div><p class="ofhint">اضغط على أي قطعة في الزي لتعرف قصتها</p><div class="ofinfo" id="ofInfo" hidden></div></div><div class="ofctl" id="ofCtl">${controls()}<div class="row"><button class="btn primary" id="saveFit">احفظ تصميمي صورة</button></div></div></div>
      <div class="ofshare"><label class="lb">اعرض تصميمك للآخرين</label><div class="row"><input class="tx" id="ofName" maxlength="24" placeholder="اكتب اسمك"><button class="btn primary" id="ofPub">انشر تصميمي</button></div><p class="muted" id="ofSt" aria-live="polite"></p>
      <label class="lb">تصاميم الزوار</label><div class="ofgal" id="ofGal"><p class="muted">جارٍ التحميل…</p></div></div>`;
  },
  bind(root, onSave, api){
    const info = root.querySelector('#ofInfo');
    const redraw = () => { root.querySelector('#fig').innerHTML = svg(true); info.hidden = true; root.querySelector('#ofModes').innerHTML = modesHtml();
      root.querySelector('#ofCtl').innerHTML = controls() + '<div class="row"><button class="btn primary" id="saveFit">احفظ تصميمي صورة</button></div>';
      root.querySelector('#saveFit').onclick = () => onSave(svg(), MODE); save(); };
    root.addEventListener('click', e => {
      const sp = e.target.closest('[data-info]'); if (sp) { const [t, d] = INFO[sp.dataset.info] || []; if (t) { info.innerHTML = `<b>${t}</b><span>${d}</span>`; info.hidden = false; } return; }
      const sx = e.target.closest('[data-sex]'); if (sx) { if (sexOf(MODE) !== sx.dataset.sex) { MODE = SEX[sx.dataset.sex][0][0]; redraw(); } return; }
      const m = e.target.closest('[data-mode]'); if (m) { MODE = m.dataset.mode; redraw(); return; }
      const b = e.target.closest('[data-k]'); if (b && root.contains(b)) { S[MODE][b.dataset.k] = b.dataset.v; redraw(); }
    });
    root.querySelector('#saveFit').onclick = () => onSave(svg(), MODE);
    const st = root.querySelector('#ofSt');
    root.querySelector('#ofPub').onclick = async () => {
      const name = root.querySelector('#ofName').value.trim().slice(0, 24);
      if (!name) { st.textContent = 'اكتب اسمك أولًا.'; return; }
      if (!api) { st.textContent = 'النشر غير متاح هنا.'; return; }
      st.textContent = 'جارٍ النشر…';
      try { await api.share(name, MODE, clean(MODE, S[MODE])); st.textContent = 'نُشر تصميمك، ويظهر الآن في تصاميم الزوار.'; }
      catch (e) { st.textContent = 'تعذّر النشر الآن.'; }
    };
    if (api) api.watch(root.querySelector('#ofGal')); else root.querySelector('#ofGal').innerHTML = '<p class="muted">تصاميم الزوار غير متاحة في هذه النسخة.</p>';
  }
};
})();
