/* Writes every design to designs/svg/ and one sheet of all of them to designs/cast.svg.
   Run: node designs/build.js */
'use strict';
const fs = require('fs'), path = require('path'), {C, figure, INK, SETS} = require('./characters.js');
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
console.log(C.length + ' designs');
