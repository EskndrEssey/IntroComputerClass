/* Computer Literacy - drawing kit (returns SVG strings) */
let MK = new Set();
function SVG(c, vb = '0 0 800 500'){
  const m = [...MK].map(col => `<marker id="ah${col.replace('#','')}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${col}"/></marker>`).join('');
  MK = new Set();
  return `<svg class="scene" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg"><defs>${m}</defs>${c}</svg>`;
}
/* placement + animation wrappers */
const T = (x, y, c, s = 1) => `<g transform="translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ''}">${c}</g>`;
const A = (cls, dl, c) => `<g class="${cls}" style="animation-delay:${dl}s">${c}</g>`;
const P = (x, y, s, cls, dl, c) => T(x, y, A(cls, dl, c), s);
/* text */
function tx(x, y, t, o = {}){
  const halo = o.halo ? ` paint-order="stroke" stroke="#fff" stroke-width="${o.halo}" stroke-linejoin="round"` : '';
  const cls = o.cls ? ` class="${o.cls}"` : '';
  const st = o.dl != null ? ` style="animation-delay:${o.dl}s"` : '';
  return `<text x="${x}" y="${y}" font-size="${o.fs || 22}" font-weight="${o.w || 800}" fill="${o.c || '#1d2140'}" text-anchor="${o.a || 'middle'}"${halo}${cls}${st}>${t}</text>`;
}
/* pill label */
function lab(x, y, t, col = '#1d2140', dl = 0, fs = 20){
  const w = t.length * fs * 0.56 + 26, h = fs + 18;
  return P(x, y, 1, 'pop', dl, `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${col}" stroke="#fff" stroke-width="3"/><text x="0" y="${fs*0.36}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${t}</text>`);
}
function arrow(x1, y1, x2, y2, col = '#1d2140', dl = 0, w = 5){
  MK.add(col);
  return A('fade', dl, `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" marker-end="url(#ah${col.replace('#','')})"/>`);
}
function curve(d, col = '#1d2140', dl = 0, w = 5){
  MK.add(col);
  return A('fade', dl, `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" marker-end="url(#ah${col.replace('#','')})"/>`);
}
/* something that travels along a path, forever */
function mover(d, dur, begin, c){
  return `<g opacity="0"><set attributeName="opacity" to="1" begin="${begin}s"/><animateMotion path="${d}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>${c}</g>`;
}
const dot = (col = '#ffb020', r = 8) => `<circle r="${r}" fill="${col}" stroke="#fff" stroke-width="3"/>`;
/* emoji bubble */
function bub(x, y, e, col, dl = 0, r = 38){
  return P(x, y, 1, 'pop', dl, A('float', -((x + y) % 30) / 10, `<circle r="${r}" fill="${col}" stroke="#fff" stroke-width="4"/><text dominant-baseline="central" text-anchor="middle" font-size="${r * 0.95}" y="2">${e}</text>`));
}
const emo = (x, y, e, fs = 40) => `<text x="${x}" y="${y}" dominant-baseline="central" text-anchor="middle" font-size="${fs}">${e}</text>`;
function rings(x, y, r, col, n = 3, w = 5, dur = 2.1){
  let s = '';
  for (let i = 0; i < n; i++) s += `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" class="wave" style="animation-delay:${(i * dur / n).toFixed(2)}s;animation-duration:${dur}s"/>`;
  return s;
}

const D = {};
/* ---- screens (content drawn in a given rectangle) ---- */
D.land = (x = 10, y = 10, w = 200, h = 120) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8fd3ff"/><circle cx="${x + w * .8}" cy="${y + h * .27}" r="${h * .13}" fill="#ffd23f"/><path d="M${x} ${y + h * .75}Q${x + w * .3} ${y + h * .45} ${x + w * .55} ${y + h * .7}T${x + w} ${y + h * .62}V${y + h}H${x}z" fill="#5cc96b"/><path d="M${x} ${y + h * .87}Q${x + w * .5} ${y + h * .7} ${x + w} ${y + h * .9}V${y + h}H${x}z" fill="#3fae55"/>`;
D.desk = (x = 10, y = 10, w = 200, h = 120) => {
  const ic = Math.min(w, h) * .12;
  let s = D.land(x, y, w, h);
  ['#ffc94d', '#5d9bff', '#ff7a7a'].forEach((c, i) => { s += `<rect x="${x + w * .04}" y="${y + h * .07 + i * ic * 1.6}" width="${ic}" height="${ic}" rx="${ic * .2}" fill="${c}" stroke="#fff" stroke-width="${ic * .08}"/>`; });
  const tb = h * .13;
  s += `<rect x="${x}" y="${y + h - tb}" width="${w}" height="${tb}" fill="#1d2140" opacity=".88"/><circle cx="${x + tb * .8}" cy="${y + h - tb / 2}" r="${tb * .32}" fill="#5d9bff"/>`;
  return s;
};
D.letter = (x = 10, y = 10, w = 200, h = 120) => {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/><text x="${x + 18}" y="${y + 28}" font-size="16" font-weight="800" fill="#1d2140">Dear Sam,</text>`;
  for (let i = 0; i < 4; i++) s += `<rect x="${x + 18}" y="${y + 42 + i * 17}" width="${w - 36 - (i === 3 ? 70 : 0)}" height="7" rx="3.5" fill="#c9cfe2"/>`;
  return s + `<text x="${x + w - 20}" y="${y + h - 10}" font-size="18" text-anchor="end">❤️</text>`;
};
/* ---- devices (each drawn from its own top-left corner) ---- */
D.monitor = (scr = '', w = 220, h = 145) => `<rect width="${w}" height="${h}" rx="12" fill="#2d3250"/><rect x="10" y="10" width="${w - 20}" height="${h - 25}" rx="4" fill="#cfefff"/>${scr}<circle cx="${w - 16}" cy="${h - 7.5}" r="3.5" fill="#39e07a"/><path d="M${w / 2 - 15} ${h}h30l8 26h-46z" fill="#4a5070"/><rect x="${w / 2 - 48}" y="${h + 24}" width="96" height="10" rx="5" fill="#4a5070"/>`;
D.tower = (led = '#39e07a') => {
  let s = `<rect width="85" height="175" rx="10" fill="#3d4466"/><rect x="8" y="8" width="69" height="159" rx="6" fill="#4b5380"/><rect x="16" y="22" width="53" height="7" rx="3" fill="#2b3050"/><circle cx="42" cy="58" r="13" fill="#2b3050"/><path d="M36 53a8 8 0 1 0 12 0M42 48v8" fill="none" stroke="${led}" stroke-width="3" stroke-linecap="round"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="20" y="${100 + i * 9}" width="45" height="4" rx="2" fill="#2b3050"/>`;
  return s;
};
D.kb = (w = 260, h = 30) => {
  let s = `<rect width="${w}" height="${h}" rx="6" fill="#e8ebf5" stroke="#9aa0bb" stroke-width="2"/>`;
  const cols = 14, rows = 3, kw = (w - 12) / cols, kh = (h - 8) / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++){
    if (r === 2 && c > 3 && c < 10){ if (c === 4) s += `<rect x="${6 + 4 * kw + 1}" y="${4 + r * kh + .5}" width="${6 * kw - 2}" height="${kh - 1}" rx="2" fill="#fff" stroke="#c4c8da"/>`; continue; }
    s += `<rect x="${(6 + c * kw + 1).toFixed(1)}" y="${(4 + r * kh + .5).toFixed(1)}" width="${(kw - 2).toFixed(1)}" height="${(kh - 1).toFixed(1)}" rx="2" fill="#fff" stroke="#c4c8da"/>`;
  }
  return s;
};
D.mouse = (wheel = '#7c4dff') => `<path d="M25 0C10 0 0 12 0 30v22c0 16 11 28 25 28s25-12 25-28V30C50 12 40 0 25 0z" fill="#f4f5fb" stroke="#8a90b0" stroke-width="2.5"/><path d="M25 0v30M0 30h50" stroke="#8a90b0" stroke-width="2"/><rect x="21" y="8" width="8" height="15" rx="4" fill="${wheel}"/>`;
D.speaker = () => `<rect width="56" height="100" rx="10" fill="#3d4466"/><circle cx="28" cy="28" r="13" fill="#262b45"/><circle cx="28" cy="28" r="5" fill="#8a90b0"/><circle cx="28" cy="69" r="19" fill="#262b45"/><circle cx="28" cy="69" r="8" fill="#8a90b0"/>`;
D.laptop = (scr = '') => {
  let s = `<g class="lidg"><rect width="200" height="132" rx="10" fill="#2d3250"/><rect x="8" y="9" width="184" height="114" rx="3" fill="#cfefff"/>${scr}<circle cx="100" cy="4.5" r="2.2" fill="#8a90b0"/></g>`;
  s += `<path d="M0 132H200L224 172H-24z" fill="#d3d7e6" stroke="#aab0c6" stroke-width="1.5"/>`;
  for (let r = 0; r < 3; r++){
    const y = 135 + r * 6.5, x0 = -2 - r * 3.5, x1 = 202 + r * 3.5, n = 14, kw = (x1 - x0) / n;
    for (let c = 0; c < n; c++) s += `<rect x="${(x0 + c * kw + .8).toFixed(1)}" y="${y}" width="${(kw - 1.6).toFixed(1)}" height="5" rx="1" fill="#fff"/>`;
  }
  s += `<rect x="78" y="156" width="44" height="12" rx="2.5" fill="#bfc4d6" stroke="#9aa0bb"/><rect x="-24" y="172" width="248" height="7" rx="3.5" fill="#aab0c6"/>`;
  return s;
};
D.phone = (scr = '') => `<rect width="64" height="120" rx="12" fill="#2d3250"/><rect x="5" y="12" width="54" height="94" rx="3" fill="#cfefff"/>${scr}<circle cx="32" cy="113" r="3.5" fill="#555c80"/><rect x="24" y="5" width="16" height="3" rx="1.5" fill="#555c80"/>`;
D.tablet = (scr = '') => `<rect width="130" height="170" rx="14" fill="#2d3250"/><rect x="9" y="12" width="112" height="146" rx="4" fill="#cfefff"/>${scr}<circle cx="65" cy="6.5" r="2.2" fill="#8a90b0"/>`;
D.printer = () => `<rect x="18" y="0" width="84" height="30" fill="#fff" stroke="#aab0c6" stroke-width="2"/><rect y="22" width="120" height="58" rx="10" fill="#d9dcea" stroke="#8a90b0" stroke-width="2.5"/><rect x="16" y="58" width="88" height="7" rx="3.5" fill="#555c80"/><circle cx="102" cy="38" r="4" fill="#39e07a"/><circle cx="88" cy="38" r="4" fill="#ffb020"/>`;
D.webcam = () => `<circle cx="20" cy="18" r="18" fill="#2d3250"/><circle cx="20" cy="18" r="9" fill="#5d6bff"/><circle cx="20" cy="18" r="4" fill="#111"/><circle cx="34" cy="5" r="3.5" fill="#ff4d6d" class="blink"/><path d="M12 36h16l4 10H8z" fill="#2d3250"/>`;
D.headphones = () => `<path d="M12 62V48a38 38 0 0 1 76 0v14" fill="none" stroke="#3d4466" stroke-width="9" stroke-linecap="round"/><rect x="0" y="50" width="24" height="40" rx="10" fill="#ff7a59"/><rect x="76" y="50" width="24" height="40" rx="10" fill="#ff7a59"/>`;
D.mic = () => `<rect x="12" width="26" height="44" rx="13" fill="#3d4466"/><path d="M17 12h16M17 20h16M17 28h16" stroke="#8a90b0" stroke-width="2"/><path d="M4 28a21 21 0 0 0 42 0" fill="none" stroke="#3d4466" stroke-width="4"/><path d="M25 50v14M12 65h26" stroke="#3d4466" stroke-width="4" stroke-linecap="round"/>`;
D.usb = () => `<rect x="0" y="0" width="70" height="30" rx="6" fill="#ff8a00"/><rect x="70" y="5" width="26" height="20" fill="#c9cede" stroke="#8a90b0" stroke-width="1.5"/><rect x="78" y="10" width="5" height="4" fill="#555c80"/><rect x="86" y="10" width="5" height="4" fill="#555c80"/><circle cx="14" cy="15" r="5" fill="#fff" opacity=".6"/>`;
D.router = () => {
  let s = `<path d="M22 32L12 0M108 32l10-32" stroke="#3d4466" stroke-width="7" stroke-linecap="round"/><rect y="28" width="130" height="42" rx="11" fill="#3d4466"/>`;
  for (let i = 0; i < 4; i++) s += `<circle cx="${32 + i * 22}" cy="49" r="5" fill="${i === 3 ? '#ffb020' : '#39e07a'}" class="blink" style="animation-delay:${i * .23}s;animation-duration:${.7 + i * .2}s"/>`;
  return s;
};
D.table = (w = 600) => `<path d="M30 0H${w - 30}L${w} 50H0z" fill="#d9a06e"/><rect y="50" width="${w}" height="16" rx="3" fill="#a8703f"/><rect x="22" y="66" width="16" height="110" fill="#8f5f3a"/><rect x="${w - 38}" y="66" width="16" height="110" fill="#8f5f3a"/>`;
D.house = (roof = '#ff7a59') => `<path d="M-8 52L60 0l68 52z" fill="${roof}"/><rect x="10" y="50" width="100" height="72" fill="#ffe7c2"/><rect x="48" y="80" width="24" height="42" rx="3" fill="#a8703f"/><rect x="20" y="62" width="22" height="20" fill="#8fd3ff" stroke="#fff" stroke-width="2"/><rect x="78" y="62" width="22" height="20" fill="#8fd3ff" stroke="#fff" stroke-width="2"/>`;
D.rack = () => {
  let s = `<rect width="80" height="150" rx="6" fill="#2d3250"/>`;
  for (let i = 0; i < 6; i++){
    s += `<rect x="8" y="${10 + i * 23}" width="64" height="17" rx="3" fill="#4b5380"/>`;
    s += `<circle cx="18" cy="${18.5 + i * 23}" r="3" fill="${i % 3 ? '#39e07a' : '#5d9bff'}" class="blink" style="animation-delay:${(i * .31) % 1}s;animation-duration:${.6 + (i % 3) * .3}s"/>`;
    s += `<rect x="30" y="${16 + i * 23}" width="34" height="4" rx="2" fill="#2b3050"/>`;
  }
  return s;
};
D.cursor = (s = 1) => `<path transform="scale(${s})" d="M0 0V30L8 22.5L13.5 34L19 31.5L13.5 20.5H24z" fill="#fff" stroke="#1d2140" stroke-width="2.4" stroke-linejoin="round"/>`;
D.chip = (s = 120, label = 'CPU') => {
  const h = s / 2; let p = '';
  for (let i = 0; i < 6; i++){
    const o = -h + s * (i + .5) / 6;
    p += `<rect x="${o - 3}" y="${-h - 16}" width="6" height="16" fill="#c0c5d8"/><rect x="${o - 3}" y="${h}" width="6" height="16" fill="#c0c5d8"/><rect x="${-h - 16}" y="${o - 3}" width="16" height="6" fill="#c0c5d8"/><rect x="${h}" y="${o - 3}" width="16" height="6" fill="#c0c5d8"/>`;
  }
  return p + `<rect x="${-h}" y="${-h}" width="${s}" height="${s}" rx="12" fill="#2d3250"/><rect x="${-h * .62}" y="${-h * .62}" width="${s * .62}" height="${s * .62}" rx="8" fill="#ffc94d"/><text y="${s * .08}" text-anchor="middle" font-size="${s * .2}" font-weight="900" fill="#2d3250">${label}</text>`;
};
D.gear = (r = 40, n = 10, col = '#ffb020') => {
  let p = '';
  for (let i = 0; i < n * 2; i++){
    const a = Math.PI * i / n, rr = i % 2 ? r * .76 : r, d = Math.PI / n * .45;
    p += `${i ? 'L' : 'M'}${(rr * Math.cos(a - d)).toFixed(1)} ${(rr * Math.sin(a - d)).toFixed(1)}L${(rr * Math.cos(a + d)).toFixed(1)} ${(rr * Math.sin(a + d)).toFixed(1)}`;
  }
  return `<path d="${p}z" fill="${col}"/><circle r="${r * .3}" fill="#fff"/>`;
};
D.face = (o = {}) => {
  const skin = o.skin || '#f2c7a0', hair = o.hair || '#6b4a2f', shirt = o.shirt || '#5d9bff';
  let s = `<path d="M-50 72Q-50 20 0 20Q50 20 50 72z" fill="${shirt}"/><circle cy="-12" r="30" fill="${skin}"/><path d="M-31 -12Q-31 -46 0 -46Q31 -46 31 -12Q25 -33 0 -33Q-25 -33 -31 -12z" fill="${hair}"/><circle cx="-10" cy="-12" r="3.5" fill="#1d2140"/><circle cx="10" cy="-12" r="3.5" fill="#1d2140"/><path d="M-11 2Q0 12 11 2" stroke="#1d2140" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-19" cy="-2" r="4" fill="#ff9aa2" opacity=".6"/><circle cx="19" cy="-2" r="4" fill="#ff9aa2" opacity=".6"/>`;
  if (o.glasses) s += `<circle cx="-10" cy="-12" r="8" fill="none" stroke="#555c80" stroke-width="2.2"/><circle cx="10" cy="-12" r="8" fill="none" stroke="#555c80" stroke-width="2.2"/><path d="M-2 -12h4" stroke="#555c80" stroke-width="2.2"/>`;
  return s;
};
D.lock = (c = '#ffb020') => `<path class="shk" d="M-18 0v-16a18 18 0 0 1 36 0v16" fill="none" stroke="#5b6080" stroke-width="8"/><rect x="-28" y="-2" width="56" height="46" rx="9" fill="${c}"/><circle cy="16" r="6" fill="#1d2140"/><rect x="-2.5" y="18" width="5" height="12" rx="2" fill="#1d2140"/>`;
D.shield = (c = '#23a455') => `<path d="M0 -62L52 -42V0C52 36 26 56 0 66C-26 56 -52 36 -52 0V-42z" fill="${c}" stroke="#fff" stroke-width="5"/><path d="M-20 0L-5 15L22 -14" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
D.globe = (r = 110) => `<circle r="${r}" fill="#4aa8ff"/><g transform="scale(${r / 100})"><path d="M-70 -50Q-50 -75 -25 -60Q-20 -40 -35 -25Q-30 -5 -40 10Q-35 40 -45 60Q-60 40 -58 15Q-75 0 -70 -50z" fill="#5cc96b"/><path d="M5 -65Q30 -70 40 -55Q25 -45 30 -30Q50 -20 45 5Q40 35 25 55Q12 40 15 15Q0 0 5 -20Q-5 -40 5 -65z" fill="#5cc96b"/><path d="M50 -60Q80 -50 88 -25Q70 -20 60 -5Q50 -25 45 -40zM55 35Q75 30 80 45Q65 58 52 48z" fill="#5cc96b"/></g><ellipse rx="${r * .45}" ry="${r}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/><ellipse rx="${r}" ry="${r * .38}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/><path d="M${-r} 0H${r}M0 ${-r}V${r}" stroke="#fff" stroke-opacity=".45" stroke-width="2"/><circle r="${r}" fill="none" stroke="#2f80ed" stroke-width="5"/>`;
D.cloud = (c = '#fff') => `<path d="M-60 22Q-84 22 -84 0Q-84 -24 -57 -24Q-52 -50 -22 -47Q0 -68 26 -50Q58 -58 62 -26Q88 -23 86 2Q84 22 60 22z" fill="${c}" stroke="#9fb7ff" stroke-width="4"/>`;
D.env = (col = '#ff7a59', w = 60, h = 40) => `<rect width="${w}" height="${h}" rx="5" fill="#fff" stroke="${col}" stroke-width="3.5"/><path d="M2 3L${w / 2} ${h * .58}L${w - 2} 3" fill="none" stroke="${col}" stroke-width="3.5" stroke-linejoin="round"/>`;
D.wifi = (c = '#2f80ed', s = 1) => `<g transform="scale(${s})" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"><path d="M-30 -10a42 42 0 0 1 60 0"/><path d="M-19 1a27 27 0 0 1 38 0"/><path d="M-8 12a12 12 0 0 1 16 0"/></g><circle cy="${20 * s}" r="${4.5 * s}" fill="${c}"/>`;
D.folder = (c = '#ffc94d') => `<path d="M0 8Q0 0 8 0H34L42 10H82Q90 10 90 18V62Q90 70 82 70H8Q0 70 0 62z" fill="${c}"/><path d="M0 22H90V62Q90 70 82 70H8Q0 70 0 62z" fill="#ffd970"/>`;
D.doc = (c = '#5d9bff') => `<path d="M0 0H44L60 16V78H0z" fill="#fff" stroke="${c}" stroke-width="3"/><path d="M44 0V16H60" fill="none" stroke="${c}" stroke-width="3"/><path d="M10 30H50M10 42H50M10 54H38" stroke="#c9cfe2" stroke-width="5" stroke-linecap="round"/>`;
D.bulb = (i) => `<g class="bulb" data-i="${i}"><g class="rays"><path d="M0 -50V-62M-30 -38L-38 -46M30 -38L38 -46M-36 -8H-48M36 -8H48" stroke="#ffb020" stroke-width="5" stroke-linecap="round"/></g><circle class="glass" cy="-8" r="27" stroke="#9aa0bb" stroke-width="3"/><rect x="-13" y="17" width="26" height="20" rx="4" fill="#8a90b0"/><path d="M-13 23H13M-13 30H13" stroke="#5b6080" stroke-width="2"/></g>`;
D.trick = () => `<path d="M-30 90Q-34 20 0 18Q34 20 30 90z" fill="#3a3550"/><circle cy="-6" r="24" fill="#f2c7a0"/><path d="M-26 -14H26" stroke="#1d2140" stroke-width="5"/><path d="M-18 -40H18L22 -16H-22z" fill="#1d2140"/><path d="M-36 -16H36" stroke="#1d2140" stroke-width="5" stroke-linecap="round"/><path d="M-22 -8Q-11 -14 0 -8Q11 -14 22 -8L20 0Q11 -4 0 0Q-11 -4 -20 0z" fill="#1d2140"/><path d="M-8 10Q0 6 8 10" stroke="#1d2140" stroke-width="2.5" fill="none"/>`;
D.giftcard = () => `<rect width="120" height="76" rx="10" fill="#e53965"/><rect x="48" width="16" height="76" fill="#ffd23f"/><rect y="30" width="120" height="14" fill="#ffd23f"/><text x="100" y="66" font-size="16" font-weight="900" fill="#fff" text-anchor="middle">$</text>`;
D.no = (r = 40) => `<circle r="${r}" fill="none" stroke="#e0344f" stroke-width="${r * .18}"/><path d="M${-r * .7} ${-r * .7}L${r * .7} ${r * .7}" stroke="#e0344f" stroke-width="${r * .18}"/>`;
D.qwerty = () => {
  const rows = [[0, 'QWERTYUIOP'.split('').concat(['Back'])], [25, 'ASDFGHJKL'.split('').concat(['Enter'])], [0, ['Shift'].concat('ZXCVBNM'.split(''))]];
  const W = {Back:112, Enter:130, Shift:110}, nm = {Back:'⌫ Backspace', Enter:'Enter ↵', Shift:'⇧ Shift'};
  let s = `<rect x="-14" y="-14" width="720" height="262" rx="18" fill="#e8ebf5" stroke="#9aa0bb" stroke-width="3"/>`;
  rows.forEach(([x0, ks], r) => {
    let x = x0;
    ks.forEach(k => {
      const w = W[k] || 52;
      s += `<g data-k="${k}"><rect x="${x}" y="${r * 58}" width="${w}" height="52" rx="9" fill="#fff" stroke="#9aa0bb" stroke-width="2"/><text x="${x + w / 2}" y="${r * 58 + 34}" font-size="${w > 52 ? 17 : 24}" font-weight="800" text-anchor="middle" fill="#1d2140">${nm[k] || k}</text></g>`;
      x += w + 6;
    });
  });
  s += `<g data-k="Space"><rect x="175" y="174" width="340" height="52" rx="9" fill="#fff" stroke="#9aa0bb" stroke-width="2"/><text x="345" y="207" font-size="18" font-weight="800" text-anchor="middle" fill="#1d2140">Space bar</text></g>`;
  return s;
};
