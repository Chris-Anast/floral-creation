// Botanical drawings, all original SVG. Each flower head is a <symbol> centred on 0,0 (about 100 units wide).
let seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const jit = a => (rnd() - .5) * 2 * a;
const f1 = x => (+x).toFixed(1);
const INK = { peony: '#c97c80', rose: '#8d3f49', tulip: '#c9803f', daisy: '#b9b59b', lily: '#8d9aa3', lavender: '#73669b' };
const grads = { peony: ['#fae5e1', '#ecb3b1', '#c97c80'], rose: ['#d58a8c', '#b65c66', '#8a3c48'], tulip: ['#fbd9a0', '#f0ae6a', '#d98a48'],
  daisy: ['#ffffff', '#fbfaf1', '#e2dfc9'], lily: ['#ffffff', '#eef2f3', '#bccbbd'], lavender: ['#c3b8df', '#9c8fc6', '#73669b'] };
const petal = (k, rot, L, W, notch = .05, pointed) => {
  const a = jit(.05), n = f1;
  const d = pointed
    ? `M0 0C${n(-W * .7)} ${n(-L * .25)} ${n(-W)} ${n(-L * .65)} 0 ${n(-L)}C${n(W)} ${n(-L * .65)} ${n(W * .7)} ${n(-L * .25)} 0 0Z`
    : `M0 0C${n(-W * .5)} ${n(-L * .15)} ${n(-W * 1.05)} ${n(-L * .6)} ${n(-W * .72)} ${n(-L * (.88 + a))}C${n(-W * .5)} ${n(-L * 1.04)} ${n(-W * .2)} ${n(-L * 1.03)} 0 ${n(-L * (1 - notch))}C${n(W * .2)} ${n(-L * 1.05)} ${n(W * .55)} ${n(-L * 1.02)} ${n(W * .74)} ${n(-L * (.86 - a))}C${n(W * 1.05)} ${n(-L * .58)} ${n(W * .5)} ${n(-L * .15)} 0 0Z`;
  return `<path transform="rotate(${n(rot)})" d="${d}" fill="url(#g-${k})" stroke="${INK[k]}" stroke-width=".7"/>`;
};
const ring = (k, c, L, W, notch, pointed, off = rnd() * 360) => Array.from({ length: c }, (_, i) => petal(k, off + i * 360 / c + jit(4), L * (1 + jit(.05)), W, notch, pointed)).join('');
const dots = (c, R, r, fill, stroke) => Array.from({ length: c }, (_, i) => { const t = i * 2.4, q = R * Math.sqrt(i / c); return `<circle cx="${f1(Math.cos(t) * q)}" cy="${f1(Math.sin(t) * q)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width=".4"/>`; }).join('');
const leafPath = (L, W) => `M0 0C${-W} ${-L * .3} ${-W * .8} ${-L * .7} 0 ${-L}C${W * .8} ${-L * .7} ${W} ${-L * .3} 0 0Z`;
const leaf = (x, y, r, L, W) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})"><path d="${leafPath(L, W)}" fill="url(#g-leaf)" stroke="#5c6833" stroke-width=".8"/><path d="M0 0V${-L * .92}" stroke="#5c6833" stroke-width=".8" fill="none"/></g>`;

const HEAD = {
  peony: () => ring('peony', 9, 49, 22) + ring('peony', 8, 41, 20) + ring('peony', 7, 33, 17) + ring('peony', 7, 25, 14) + ring('peony', 5, 17, 10) + dots(14, 6, 1.1, '#e3b65c', '#b98636'),
  rose: () => ring('rose', 5, 46, 31, .03) + ring('rose', 5, 37, 26, .03) + ring('rose', 4, 28, 21, .02) + ring('rose', 3, 20, 15, .02)
    + '<path d="M-9 1C-9-9 8-11 9 0C9 8-5 9-5 1C-5-5 4-5 4 0" fill="none" stroke="#6f2c38" stroke-width="1.6" stroke-linecap="round"/>',
  tulip: () => `<path d="M0 34C-30 32-34 2-27-32C-16-28-11-18-9-8C-6-24-3-32 0-40C3-32 6-24 9-8C11-18 16-28 27-32C34 2 30 32 0 34Z" fill="url(#g-tulip)" stroke="${INK.tulip}" stroke-width="1"/><path d="M0 34C-17 22-16-14 0-40C16-14 17 22 0 34Z" fill="#f8cf95" stroke="${INK.tulip}" stroke-width=".9"/><path d="M0 28V-24M-5 24C-9 8-7-6-4-16M5 24C9 8 7-6 4-16" stroke="${INK.tulip}" stroke-width=".6" fill="none" opacity=".6"/>`,
  daisy: () => ring('daisy', 17, 46, 8, .02) + ring('daisy', 14, 40, 7.5, .02) + '<circle r="12.5" fill="#d9a441"/>' + dots(34, 11.5, 1.3, '#edc265', '#b98636'),
  lily: () => ring('lily', 3, 50, 17, 0, true, 60) + ring('lily', 3, 49, 20, 0, true, 0)
    + [0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a})" d="M0-6V-38" stroke="#b7c6b2" stroke-width="1.4"/>`).join('') + '<circle r="7" fill="#cfdb9c"/>'
    + [20, 80, 145, 200, 265, 325].map(a => `<g transform="rotate(${a})"><path d="M0 0Q3-12 0-21" stroke="#a9b968" stroke-width="1.3" fill="none"/><ellipse cy="-22" rx="4" ry="1.9" fill="#8a4b2c"/></g>`).join(''),
  lavender: () => '<path d="M0 50V-40" stroke="#7d8a4b" stroke-width="2"/>' + Array.from({ length: 9 }, (_, i) => { const y = 12 - i * 7, w = 8 - i * .55; return [-1, 1].map(s => `<ellipse cx="${s * w * .7}" cy="${y}" rx="${f1(w * .62)}" ry="4.6" transform="rotate(${s * -28} ${s * w * .7} ${y})" fill="url(#g-lavender)" stroke="#73669b" stroke-width=".5"/>`).join(''); }).join('') + '<ellipse cy="-50" rx="3.2" ry="5" fill="#b3a7d6" stroke="#73669b" stroke-width=".5"/>',
  euca: () => '<path d="M0 50Q4 0 0-46" stroke="#7d8a63" stroke-width="2" fill="none"/>' + Array.from({ length: 7 }, (_, i) => { const y = 34 - i * 12, r = 11 - i * .9; return [-1, 1].map(s => `<ellipse cx="${s * (r + 1)}" cy="${y - 3}" rx="${f1(r)}" ry="${f1(r * .78)}" transform="rotate(${s * -24} ${s * r} ${y})" fill="${(i + s) % 2 ? '#a9bb9b' : '#93a886'}" stroke="#6f8463" stroke-width=".6"/>`).join(''); }).join('') + '<ellipse cy="-50" rx="5" ry="7" fill="#b5c5a8" stroke="#6f8463" stroke-width=".6"/>',
  gyps: () => { let o = ''; [[-24, -22], [-10, -38], [6, -30], [22, -36], [28, -14], [-30, -4], [12, -8], [-8, -14]].forEach(([x, y]) => { o += `<path d="M0 50Q${x * .2} 10 ${x} ${y}" stroke="#93a173" stroke-width=".9" fill="none"/>`; }); [[-24, -22], [-10, -38], [6, -30], [22, -36], [28, -14], [-30, -4], [12, -8], [-8, -14]].forEach(([x, y]) => { for (let i = 0; i < 5; i++) { const t = i * 1.257; o += `<circle cx="${f1(x + Math.cos(t) * 4)}" cy="${f1(y + Math.sin(t) * 4)}" r="3.3" fill="#fff" stroke="#c9c7b2" stroke-width=".5"/>`; } o += `<circle cx="${x}" cy="${y}" r="1.7" fill="#e6d48f"/>`; }); return o; }
};
const defs = () => '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
  + Object.entries(grads).map(([k, c]) => `<linearGradient id="g-${k}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${c[2]}"/><stop offset=".45" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[0]}"/></linearGradient>`).join('')
  + '<linearGradient id="g-leaf" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#66733a"/><stop offset="1" stop-color="#a0ab72"/></linearGradient>'
  + '<linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d5dfbf"/><stop offset="1" stop-color="#f6f5e2"/></linearGradient>'
  + '<linearGradient id="g-pot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfb9a6"/><stop offset=".45" stop-color="#d3a28d"/><stop offset="1" stop-color="#ad7765"/></linearGradient>'
  + Object.keys(HEAD).map((k, i) => { seed = 11 + i * 97; return `<symbol id="f-${k}" viewBox="-56 -62 112 124" overflow="visible">${HEAD[k]()}</symbol>`; }).join('') + '</defs></svg>';
const head = (k, x, y, size, rot = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(size * 100 / 100) / 100})"><use href="#f-${k}" x="-56" y="-62" width="112" height="124"/></g>`;
const icon = k => `<svg viewBox="-60 -66 120 132" aria-hidden="true"><use href="#f-${k}" x="-56" y="-62" width="112" height="124"/></svg>`;

const FILL = { lavender: 1, euca: 1, gyps: 1 };
const PAPER = { olive: ['#8b9757', '#737f41', '#5f6a33'], krem: ['#f3ead9', '#e6d9c2', '#cdbd9f'], roz: ['#efcfc9', '#e0b2ad', '#c48f8c'], kraft: ['#d3ac82', '#bd9264', '#9a734b'] };
// stems: {peony: 3, euca: 2, ...}. Heads fill a dome from the centre out, greenery fans out behind them.
function bouquet(stems, paper = 'olive') {
  const main = [], fill = [], left = { ...stems };
  let more = true;
  while (more) { more = false; for (const k in left) if (left[k] > 0) { (FILL[k] ? fill : main).push(k); left[k]--; more = true; } }
  const n = main.length, R = Math.min(86, 22 + n * 6), size = n < 5 ? 92 : n < 9 ? 80 : n < 14 ? 68 : 58, c = PAPER[paper] || PAPER.olive;
  let o = '<svg viewBox="0 0 300 340" aria-hidden="true">';
  o += `<path d="M122 250L112 326M138 250L134 332M152 250L152 334M166 250L170 332M180 250L190 326" stroke="#7d8a4b" stroke-width="5" stroke-linecap="round"/>`;
  o += `<path d="M44 122C80 96 220 96 256 122L176 268H124Z" fill="${c[1]}"/>`;
  fill.forEach((k, i) => { const t = fill.length === 1 ? 26 : -66 + 132 * i / (fill.length - 1), a = t * Math.PI / 180; o += head(k, 150 + Math.sin(a) * (R + 26), 132 - Math.cos(a) * (R * .72 + 26), 88, t); });
  const pos = main.map((k, i) => { const r = n === 1 ? 0 : Math.sqrt((i + .3) / n) * R, t = i * 2.399 + .6; return { k, x: 150 + Math.cos(t) * r * 1.08, y: 124 + Math.sin(t) * r * .74, r }; }).sort((a, b) => b.r - a.r);
  pos.forEach((p, i) => { if (i % 2 === 0) o += leaf(p.x, p.y, (p.x - 150) * 1.1, size * .72, size * .17); });
  pos.forEach(p => { o += head(p.k, p.x, p.y, size, p.k === 'tulip' ? (p.x - 150) * .4 : (p.x * 7) % 60); });
  o += `<path d="M44 122C66 176 92 214 124 268H176C208 214 234 176 256 122C226 178 190 196 150 198C110 196 74 178 44 122Z" fill="${c[0]}"/><path d="M256 122C234 176 208 214 176 268H150C176 232 208 190 256 122Z" fill="${c[1]}"/><path d="M44 122C66 176 92 214 124 268L138 268C108 222 78 176 44 122Z" fill="${c[2]}" opacity=".35"/>`;
  o += '<path d="M120 258Q150 268 180 258L178 274Q150 283 122 274Z" fill="#a3525a"/><path d="M150 268C128 246 108 254 112 268C114 280 134 278 150 268C172 246 192 254 188 268C186 280 166 278 150 268Z" fill="#b9666d" stroke="#8d3f49" stroke-width="1"/><path d="M146 272L134 304L142 300L146 308L152 274M154 272L168 302L160 299L157 308L150 274" fill="#a3525a"/>';
  if (!n && !fill.length) o += '<path d="M60 118C96 100 204 100 240 118" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 7" opacity=".8"/>';
  return o + '</svg>';
}

const BUD = { peony: ['#ecb3b1', '#c97c80'], rose: ['#b65c66', '#8a3c48'], tulip: ['#f0ae6a', '#d98a48'], daisy: ['#fffdf2', '#cfcaae'], lily: ['#f4f7f4', '#a9bba8'] };
// The avatar plant. p is every point ever earned: seed below 150, bud from 150, flower from 300.
function plant(p, kind) {
  const base = 330, g = Math.min(p, 300) / 300, H = p < 1 ? 0 : 16 + 172 * Math.pow(g, .85), top = base - H, sway = 10 * Math.sin(g * 5), cx = 195;
  const at = t => [cx + sway * Math.sin(t * Math.PI), base - H * t];
  let o = '';
  if (p < 20) o += `<g transform="translate(195 ${base - 3 + p * .4}) rotate(24)"><ellipse rx="13" ry="9" fill="#a97d4c" stroke="#6d4d2a" stroke-width="1.2"/><path d="M-9-2Q0-8 9-3" stroke="#d9b483" stroke-width="1.6" fill="none"/></g>`;
  if (H) {
    o += `<path d="M${cx} ${base + 6}Q${f1(cx + sway * 1.6)} ${f1(base - H / 2)} ${cx} ${f1(top)}" stroke="#66733a" stroke-width="${f1(3.5 + g * 3.5)}" fill="none" stroke-linecap="round"/>`;
    const L = Math.max(1, Math.floor(g * 8));
    for (let i = 0; i < L; i++) { const t = .12 + i * .1, q = Math.min(1, g * 8 - i + .25), [x, y] = at(t); if (t < .9) o += leaf(x, y, (i % 2 ? 1 : -1) * (66 - i * 3), (64 - i * 4) * q, (15 - i * .8) * q); }
    if (p < 150) o += leaf(cx, top + 3, -24, 13 + g * 22, 4 + g * 6) + leaf(cx, top + 3, 24, 13 + g * 22, 4 + g * 6);
    else if (p < 300) { const s = .8 + (p - 150) / 150 * .7, c = BUD[kind]; o += `<g transform="translate(${cx} ${f1(top + 6)}) scale(${f1(s)})"><path d="M0 0C-20-6-17-32 0-44C17-32 20-6 0 0Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="1.2"/><path d="M0-2C-7-14-5-30 0-44C6-30 7-14 0-2" fill="none" stroke="${c[1]}" stroke-width="1.1"/><path d="M0 4C-20 0-20-16-13-25C-9-14-4-10 0-9C4-10 9-14 13-25C20-16 20 0 0 4Z" fill="#7d8a4b" stroke="#5c6833" stroke-width="1"/></g>`; }
    else o += leaf(cx, top + 8, -78, 50, 12) + leaf(cx, top + 8, 78, 50, 12) + head(kind, cx, top - (kind === 'tulip' ? 28 : 6), kind === 'tulip' ? 112 : 146);
  }
  return o;
}
const monstera = (x, y, r, s, fill) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C-12-8-40-10-52-34L-30-34L-58-46C-62-62-54-78-48-84L-26-62L-42-92C-28-108-12-112 0-118C12-112 28-108 42-92L26-62L48-84C54-78 62-62 58-46L30-34L52-34C40-10 12-8 0 0Z" fill="${fill}"/>`;
function scene(inner) {
  return `<svg viewBox="0 0 390 430" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect x="-200" width="790" height="430" fill="url(#g-sky)"/>
  <circle cx="300" cy="92" r="46" fill="#fffbe6"/><g fill="none" stroke="#fffef8" stroke-width="5"><path d="M-200 190H590M35 430V190C35 60 355 60 355 190V430M115 430V108M195 430V92M275 430V108"/><path d="M-285 430V190C-285 60 35 60 35 190M355 190C355 60 675 60 675 190V430"/></g>
  ${monstera(26, 350, -18, 1.25, '#c0cca2')}${monstera(372, 344, 22, 1.35, '#c0cca2')}${monstera(-14, 372, 12, 1.15, '#a3b27c')}${monstera(402, 378, -14, 1.1, '#a3b27c')}
  <rect x="-200" y="384" width="790" height="46" fill="#e4d3bd"/><rect x="-200" y="384" width="790" height="5" fill="#f3e7d6"/>
  <ellipse cx="208" cy="396" rx="66" ry="7" fill="#b99f80" opacity=".55"/><ellipse cx="195" cy="334" rx="50" ry="10" fill="#5b4632"/>
  ${inner}<path d="M145 336Q195 352 245 336L234 394Q195 402 156 394Z" fill="url(#g-pot)"/><path d="M140 328Q195 350 250 328L248 344Q195 364 142 344Z" fill="url(#g-pot)" stroke="#a87462" stroke-width=".8"/></svg>`;
}
const potted = {
  orchid: '<path d="M60 92C58 60 66 34 92 24" stroke="#66733a" stroke-width="3" fill="none"/>' + leaf(60, 94, -62, 44, 10) + leaf(60, 94, 64, 44, 10) + [[92, 26], [76, 38], [66, 56]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-8" rx="6" ry="9" transform="rotate(${a})" fill="#fbeeee" stroke="#d9a4a8" stroke-width=".8"/>`).join('')}<circle r="3.4" fill="#b65c66"/></g>`).join(''),
  monstera: '<path d="M60 94C50 70 40 58 36 48M60 94C66 70 80 60 84 46M60 94V50" stroke="#66733a" stroke-width="3" fill="none"/>' + monstera(36, 60, -30, .36, '#7d8a4b') + monstera(86, 58, 30, .38, '#8b9757') + monstera(60, 56, 0, .42, '#66733a'),
  pothos: [[-70, 34], [-40, 42], [0, 46], [42, 42], [72, 34]].map(([r, l]) => leaf(60, 92, r, l, 13)).join('') + leaf(40, 96, -130, 30, 10) + leaf(82, 96, 132, 30, 10),
  cactus: '<rect x="46" y="34" width="28" height="62" rx="14" fill="#7d8a4b" stroke="#5c6833"/><path d="M74 70H86Q92 70 92 62V54M46 78H36Q29 78 29 70V62" stroke="#7d8a4b" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M53 42V92M60 38V94M67 42V92" stroke="#5c6833" stroke-width="1"/><circle cx="60" cy="33" r="6" fill="#d58a8c"/>'
};
const pot = k => `<svg viewBox="0 0 120 130" aria-hidden="true">${potted[k]}<path d="M36 92H84L79 124H41Z" fill="url(#g-pot)"/><path d="M33 88H87V97H33Z" fill="url(#g-pot)" stroke="#a87462" stroke-width=".6"/></svg>`;
