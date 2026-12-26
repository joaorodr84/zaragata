/* Writes every design to designs/svg/, one sheet of all of them to designs/cast.svg, and
   every fighter into the LOOK block of index.html.
   Run: node designs/build.js */
'use strict';
const fs = require('fs'), path = require('path'), {C, O, MOOD, figure, at, fist, boot, shaft, sole, INK, SETS} = require('./characters.js');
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
const rad = Math.PI / 180;
const I = [1, 0, 0, 1, 0, 0].join(), slim = a => Array.isArray(a) ? a.map(q => q[5].join() == I ? (q[4] == 1 ? q.slice(0, 4) : q.slice(0, 5)) : q) : a;
const look = C.map(d => { const c = {...O, ...d}, [lF, kF, lB, kB] = c.pose.slice(5), dep = (a, b) => Math.cos(a * rad) * 23 + Math.cos(b * rad) * 24;
  /* back and cover are drawn from the ground up; the game hangs everything from the hip */
  const hy = Math.max(dep(lF, kF), dep(lB, kB)) + 6 + (c.lift || 0), up = s => s ? at(0, hy, 0, s) : '', [h0, h1 = ''] = c.head.split(/<g class="f">.*?<\/g>/s), f = (c.head.match(/<g class="f">(.*?)<\/g>/s) || [])[1];
  const k = {id: c.id, name: c.name, pt: c.pt, en: c.en, set: c.set, bg: c.bg, tw: c.tw, skin: c.skin, top: c.sleeve == 'none' ? c.skin : c.top, body: c.top, leg: c.leg, 
    aw: c.aw, S: c.S, big: c.big, calf: c.calf, knee: c.knee, lift: c.lift && c.ghost ? c.lift : 0, long: c.long, roll: c.roll || c.sleeve == 'none' ? 1 : 0,
    back: c.id == 'nando' ? 0 : flat(up(c.back)), cover: flat(up(c.cover)), wing: flat(c.wing), puff: flat(c.puff), foot: flat(c.foot || (c.shoe == c.skin ? sole : boot)(c.shoe)), claw: c.foot ? 1 : 0, shaft: c.big && c.shoe != c.skin ? flat(shaft(c.shoe)) : 0, fist: c.wing ? 0 : flat(fist(c.hand || c.skin)), hb: flat(c.hb), hip: flat(c.hip), chest: flat(c.chest), prop: flat(c.hf && at(0, 0, -(c.tilt || 0), c.hf)), prop2: flat(c.hbk), h0: flat(h0), face: flat(f), h1: flat(h1), front: c.id == 'zeca' ? flat(c.front) : 0};
  if (c.mood) k.mood = {atk: slim(flat(c.mood.atk)), hurt: slim(flat(c.mood.hurt))};
  for (const q in k) if (!k[q] && q != 'set' || Array.isArray(k[q]) && !k[q].length || q == 'S' && k[q] == 1) delete k[q];
  return k; });
for (const k of look) for (const q in k) k[q] = slim(k[q]);
const mood = {atk: slim(flat(MOOD.atk)), hurt: slim(flat(MOOD.hurt))};
const page = path.join(__dirname, '..', 'index.html'), html = fs.readFileSync(page, 'utf8'), re = /(\/\* LOOK:start[^\n]*\n)[\s\S]*?(\/\* LOOK:end \*\/)/;
if (!re.test(html)) throw Error('index.html has no LOOK block');
fs.writeFileSync(page, html.replace(re, (_, a, z) => a + 'const LOOK=[\n' + look.map(k => JSON.stringify(k)).join(',\n') + '];\nconst MOOD=' + JSON.stringify(mood) + ';\n' + z));
console.log(C.length + ' designs');
