const fs = require('fs'), path = require('path'), o = require('opentype.js');
const OUT = process.argv[2];
fs.mkdirSync(path.join(OUT, 'png'), { recursive: true });
const load = (w) => { const b = fs.readFileSync(path.join(__dirname, `outfit-${w}.ttf`)); return o.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const F = { 400: load(400), 600: load(600) };
const CAP = F[600].tables.os2.sCapHeight / 1000;
const r = (n) => Math.round(n * 100) / 100;
const C = { teal: '#0f6b74', ink: '#14232b', muted: '#5b6b73', cream: '#fbfaf7', mint: '#7fd0c8', white: '#ffffff', mist: '#b9c6cc' };

// text -> path d, returns {d, width}
function text(str, weight, size, x, y, tracking = 0) {
  const f = F[weight], s = size / f.unitsPerEm; let cx = x, d = '';
  const gs = f.stringToGlyphs(str);
  gs.forEach((g, i) => {
    d += g.getPath(cx, y, size).toPathData(2);
    cx += g.advanceWidth * s + tracking * size;
    if (gs[i + 1]) cx += f.getKerningValue(g, gs[i + 1]) * s;
  });
  return { d, width: cx - x - tracking * size };
}
const measure = (str, w, size, tr = 0) => text(str, w, size, 0, 0, tr).width;

// mark (viewBox 64)
const dome = (x, cy = 40) => cy - Math.sqrt(Math.max(0, 400 - (x - 32) ** 2));
const drop = (cx, cy, s) => `M${cx} ${r(cy - 5 * s)}C${cx} ${r(cy - 5 * s)} ${r(cx - 3.4 * s)} ${r(cy - 0.6 * s)} ${r(cx - 3.4 * s)} ${r(cy + 1.4 * s)}a${r(3.4 * s)} ${r(3.4 * s)} 0 0 0 ${r(6.8 * s)} 0C${r(cx + 3.4 * s)} ${r(cy - 0.6 * s)} ${cx} ${r(cy - 5 * s)} ${cx} ${r(cy - 5 * s)}Z`;
const markInner = (color) => {
  const bars = [...Array(11)].map((_, i) => 12 + i * 4).map((x) => `M${x} ${r(dome(x))}V55`).join('');
  return `<path d="${bars}" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round"/><path d="${drop(32, 12, 1)}" fill="${color}"/>`;
};
// simplified for 16-48 px: 7 bars, thicker
const favInner = (color) => {
  const bars = [...Array(7)].map((_, i) => 14 + i * 6).map((x) => `M${x} ${r(dome(x, 41))}V53`).join('');
  return `<path d="${bars}" fill="none" stroke="${color}" stroke-width="4.4" stroke-linecap="round"/><path d="${drop(32, 10.5, 1.25)}" fill="${color}"/>`;
};
const svgDoc = (w, h, body, vb = `0 0 ${w} ${h}`) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${body}</svg>\n`;
const files = {};

files['kawthar-mark.svg'] = svgDoc(512, 512, markInner(C.teal), '0 0 64 64');
files['kawthar-mark-mono.svg'] = svgDoc(512, 512, markInner('currentColor'), '0 0 64 64');
files['kawthar-mark-white.svg'] = svgDoc(512, 512, markInner(C.white), '0 0 64 64');
files['kawthar-favicon.svg'] = svgDoc(32, 32, `<rect width="64" height="64" rx="14" fill="${C.teal}"/><g transform="translate(5.12 6.5) scale(0.84)">${favInner(C.white)}</g>`, '0 0 64 64');
files['kawthar-avatar.svg'] = svgDoc(512, 512, `<circle cx="50" cy="50" r="50" fill="${C.teal}"/><g transform="translate(14.8 15.1) scale(1.1)">${markInner(C.white)}</g>`, '0 0 100 100');
files['kawthar-profile.svg'] = svgDoc(640, 640, `<rect width="100" height="100" fill="${C.teal}"/><g transform="translate(13.2 13.5) scale(1.15)">${markInner(C.white)}</g>`, '0 0 100 100');
files['kawthar-app-icon.svg'] = svgDoc(1024, 1024, `<rect width="100" height="100" fill="${C.teal}"/><g transform="translate(14 14.5) scale(1.125)">${markInner(C.white)}</g>`, '0 0 100 100');

// horizontal lockup: mark 84, gap 16, text 28 (scaled x4 for crisp numbers)
function lockup(markColor, c1, c2) {
  const S = 4, mark = 84 * S, gap = 20 * S, size = 28 * S, tr = -0.02; const ml = mark * 10.6 / 64 - 4, mw = mark * 42.8 / 64 + 4;
  const base = mark / 2 + (CAP * size) / 2;
  const k = text('Kawthar', 600, size, mw + gap, base, tr);
  const sp = measure(' ', 400, size);
  const st = text('Studio', 400, size, mw + gap + k.width + sp, base, tr);
  const w = Math.ceil(mw + gap + k.width + sp + st.width + 4);
  const body = `<g transform="translate(${-ml} 0) scale(${mark / 64})">${markInner(markColor)}</g><path d="${k.d}" fill="${c1}"/><path d="${st.d}" fill="${c2}"/>`;
  return { svg: svgDoc(w, mark, body), w, h: mark };
}
const L1 = lockup(C.teal, C.ink, C.muted), L2 = lockup(C.mint, C.white, C.mist);
files['kawthar-logo.svg'] = L1.svg;
files['kawthar-logo-dark.svg'] = L2.svg;

// stacked: mark 76, KAWTHAR 20 600 tracking .28, STUDIO 11 400 tracking .6
function stacked(markColor, c1, c2) {
  const S = 4, mark = 76 * S, s1 = 20 * S, s2 = 11 * S;
  const w1 = measure('KAWTHAR', 600, s1, 0.28), w2 = measure('STUDIO', 400, s2, 0.6);
  const W = Math.ceil(Math.max(mark, w1, w2) + 8);
  const y1 = mark + 12 * S + CAP * s1, y2 = y1 + 12 * S + CAP * s2;
  const t1 = text('KAWTHAR', 600, s1, (W - w1) / 2, y1, 0.28), t2 = text('STUDIO', 400, s2, (W - w2) / 2, y2, 0.6);
  const H = Math.ceil(y2 + 4);
  return svgDoc(W, H, `<g transform="translate(${(W - mark) / 2} 0) scale(${mark / 64})">${markInner(markColor)}</g><path d="${t1.d}" fill="${c1}"/><path d="${t2.d}" fill="${c2}"/>`);
}
files['kawthar-logo-stacked.svg'] = stacked(C.teal, C.ink, C.teal);
files['kawthar-logo-stacked-white.svg'] = stacked(C.white, C.white, '#bfe3df');

// cover 1640x624: ink ground, faint large dome lines on the right edge, content centred within ~1110
{
  const W = 1640, H = 624, mark = 150, size = 64, tr = -0.02;
  const k = measure('Kawthar', 600, size, tr), sp = measure(' ', 400, size), s = measure('Studio', 400, size, tr);
  const mw = mark * 42.8 / 64, ml = mark * 10.6 / 64, lw = mw + 40 + k + sp + s, x0 = (W - lw) / 2, cy = 270;
  const base = cy + (CAP * size) / 2;
  const tk = text('Kawthar', 600, size, x0 + mw + 40, base, tr), ts = text('Studio', 400, size, x0 + mw + 40 + k + sp, base, tr);
  const claim = 'Apps, Websites und digitale Medien', cs = 30, cw = measure(claim, 400, cs);
  const tc = text(claim, 400, cs, (W - cw) / 2, 420, 0);
  const url = 'kawtharstudio.com', us = 22, uw = measure(url, 600, us, 0.06);
  const tu = text(url, 600, us, (W - uw) / 2, 492, 0.06);
  const body = `<rect width="${W}" height="${H}" fill="${C.ink}"/>`
    + `<g transform="translate(${x0 - ml} ${cy - mark / 2}) scale(${mark / 64})">${markInner(C.mint)}</g>`
    + `<path d="${tk.d}" fill="${C.white}"/><path d="${ts.d}" fill="${C.mist}"/>`
    + `<rect x="${(W - 64) / 2}" y="356" width="64" height="2" rx="1" fill="${C.teal}"/>`
    + `<path d="${tc.d}" fill="#dbe4e7"/><path d="${tu.d}" fill="${C.mint}"/>`;
  files['kawthar-cover.svg'] = svgDoc(W, H, body);
}
for (const [n, c] of Object.entries(files)) fs.writeFileSync(path.join(OUT, n), c);
console.log(Object.keys(files).join('\n'), '\nlogo', L1.w, L1.h);
