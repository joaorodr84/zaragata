/* Writes every design to designs/svg/, one sheet of all of them to designs/cast.svg, and
   the fighters marked `game` into the LOOK block of index.html.
   Run: node designs/build.js */
'use strict';
const fs = require('fs'), path = require('path'), {C, O, MOOD, figure, INK, SETS} = require('./characters.js');
const out = path.join(__dirname, 'svg'), esc = s => s.replace(/&/g, '&amp;');
fs.mkdirSync(out, {recursive: true});
const VB = [-110, -194, 220, 212];
const shadow = '<ellipse cx="0" cy="3" rx="42" ry="8" fill="#2b1720" opacity=".25"/>';
for (const c of C) fs.writeFileSync(path.join(out, c.id + '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB.join(' ')}" width="880" height="848" role="img" aria-label="${esc(c.name)}">${shadow}${figure(c)}</svg>\n`);
const COLS = 6, W = 210, H = 250;
let y = 0, s = '';
SETS.forEach((t, i) => {
  const g = C.filter(c => c.set == i);
  s += `<text x="16" y="${y + 40}" font-size="28" font-weight="900" fill="${INK}">${t}</text>`; y += 56;
  g.forEach((c, k) => { const X = (k % COLS) * W, Y = y + (k / COLS | 0) * H;
    s += `<g transform="translate(${X} ${Y})"><rect x="6" y="0" width="${W - 12}" height="${H - 12}" rx="14" fill="${c.bg}"/><g transform="translate(${W / 2} 192) scale(.96)">${shadow}${figure(c)}</g><rect x="6" y="204" width="${W - 12}" height="34" fill="#fff"/><text x="${W / 2}" y="227" font-size="17" font-weight="900" text-anchor="middle" fill="${INK}">${esc(c.name)}</text></g>`; });
  y += Math.ceil(g.length / COLS) * H; });
fs.writeFileSync(path.join(__dirname, 'cast.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COLS * W} ${y + 10}" width="${COLS * W}" height="${y + 10}" font-family="Nunito Sans, Arial, sans-serif"><rect width="100%" height="100%" fill="#fff3dc"/>${s}</svg>\n`);

/* The game cannot read SVG markup, so each piece becomes a flat list of paths:
   [d, fill, line colour, line width, opacity, matrix], ready for new Path2D(d). */
const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
const OP = {translate: (x, y = 0) => [1, 0, 0, 1, x, y], scale: (x, y = x) => [x, 0, 0, y, 0, 0], rotate: a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return [c, s, -s, c, 0, 0]; }};
function flat(svg) {
  const st = [[[1, 0, 0, 1, 0, 0], 1]], res = [];
  for (const [t, close, tag, at] of (svg || '').matchAll(/<(\/?)(g|path)([^>]*)>/g)) {
    if (close) { if (tag == 'g') st.pop(); continue; }
    const a = k => (at.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')) || [])[1], [m0, o0] = st[st.length - 1];
    let m = m0; for (const [, f, v] of (a('transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) m = mul(m, OP[f](...v.trim().split(/[\s,]+/).map(Number)));
    const o = o0 * (a('opacity') || 1);
    if (tag == 'g') st.push([m, o]);
    else { const f = a('fill'), s = a('stroke'); if (f == 'none' && !s) continue; res.push([a('d'), f == 'none' ? 0 : f, s || 0, s ? +a('stroke-width') : 0, o, m.map(v => +v.toFixed(3))]); } }
  return res; }
const look = C.filter(c => c.game).map(d => { const c = {...O, ...d};
  return {id: c.id, tw: c.tw, aw: c.aw || 1, skin: c.skin, top: c.top, leg: c.leg, shoe: c.shoe, hand: c.hand || c.skin, roll: c.roll || 0, hip: flat(c.hip), chest: flat(c.chest), prop: flat(c.hf), head: {idle: flat(c.head()), atk: flat(c.head(MOOD.atk)), hurt: flat(c.head(MOOD.hurt))}}; });
const page = path.join(__dirname, '..', 'index.html'), html = fs.readFileSync(page, 'utf8'), re = /(\/\* LOOK:start[^\n]*\n)[\s\S]*?(\/\* LOOK:end \*\/)/;
if (!re.test(html)) throw Error('index.html has no LOOK block');
fs.writeFileSync(page, html.replace(re, (_, a, z) => a + 'const LOOK=[\n' + look.map(k => JSON.stringify(k)).join(',\n') + '];\n' + z));
console.log(C.length + ' designs, ' + look.length + ' in the game');
