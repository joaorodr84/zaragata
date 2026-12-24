/* Writes every version of the logo, and the browser icon and the logo of the page into the
   ICON and LOGO blocks of index.html. Run: node brand/build.js
   logo/: the rooster · wordmark/: the name · combined/: both · favicon/: small sizes
   The PNGs next to the SVGs are the same drawings, rendered by a browser. */
'use strict';
const fs = require('fs'), path = require('path');
const INK = '#15110f', SAND = '#ecdcbc', RED = '#d3261b', GREEN = '#1f8a55';
const COMB = 'M136,200L64,136L152,140L120,44L208,96L232,10L288,88L352,40L344,134L320,120H206Z';
const HEAD = 'M120,470L142,212L214,140H316L346,170V300L356,470L296,412L262,474L214,412ZM246,190L262,232L304,240L322,212Z';
const BEAK = 'M360,152L474,176L360,232ZM360,250L436,300L364,312Z';
/* The brush lettering: outlines of strokes painted by a script, kept as one path */
const WORD = fs.readFileSync(path.join(__dirname, 'wordmark.txt'), 'utf8').trim();

const p = (d, f, x = '') => `<path fill="${f}"${x} d="${d}"/>`;
const bird = body => p(HEAD, body, ' fill-rule="evenodd"') + p(COMB, RED) + p(BEAK, GREEN);
/* The drawing is 410 by 464. At .84 it stands in the middle of 512 by 512, with 61 free
   above and below and 84 at the sides. Every version has this same margin. */
const K = .84, place = s => `<g transform="translate(${(256 - 269 * K).toFixed(2)} ${(256 - 242 * K).toFixed(2)}) scale(${K})">${s}</g>`;
const NW = 1452, word = c => `<g transform="translate(507 176) scale(1.262)"><path fill="${c}" transform="skewX(-10)" d="${WORD}"/></g>`;
/* On its own the name is painted at twice its size: 1407 by 325, with 93.5 free on every side */
const WW = 1594, alone = c => `<g transform="translate(136.7 153.3) scale(2)"><path fill="${c}" transform="skewX(-10)" d="${WORD}"/></g>`;
/* Without a background there is still an empty rectangle of the full size, so that programs
   that trim or align by content keep the margin */
const ground = (w, c, r) => `<rect width="${w}" height="512"${r ? ` rx="${r}"` : ''} fill="${c || 'none'}"/>`;
const svg = (w, s) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 512" width="${w}" height="512" role="img" aria-label="Zaragata">${s}</svg>\n`;
for (const d of ['logo', 'wordmark', 'combined', 'favicon']) fs.mkdirSync(path.join(__dirname, d), {recursive: true});
const out = (f, s) => fs.writeFileSync(path.join(__dirname, f), s);
for (const [name, body, bg] of [['beige-on-dark', SAND, INK], ['dark-on-beige', INK, SAND], ['beige-transparent', SAND, 0], ['dark-transparent', INK, 0]]) {
  out(`logo/zaragata-logo-${name}.svg`, svg(512, ground(512, bg, bg ? 56 : 0) + place(bird(body))));
  out(`wordmark/zaragata-wordmark-${name}.svg`, svg(WW, ground(WW, bg) + alone(body)));
  out(`combined/zaragata-combined-${name}.svg`, svg(NW, ground(NW, bg) + place(bird(body)) + word(body))); }

/* Phones round the corners themselves, so this one is a full square */
out('favicon/touch.svg', svg(512, ground(512, INK) + place(bird(SAND))));
/* In a browser tab the beak and the eye vanished: here both are bigger and the margin is small */
const small = (body, bg, green) => svg(512, ground(512, bg, 80) + `<g transform="translate(-26 18)">` + p('M120,470L142,212L214,140H316L346,170V300L356,470L296,412L262,474L214,412ZM226,176L246,246L312,254L330,206Z', body, ' fill-rule="evenodd"') + p(COMB, RED) + p('M362,132L526,180L362,240ZM362,256L486,322L368,340Z', green) + '</g>');
const main = small(SAND, INK, '#27a566');
out('favicon/favicon.svg', main);
out('favicon/favicon-alternative.svg', small(INK, SAND, GREEN));

/* ---------- The page: everything inside it, since the game is one file ---------- */
const file = path.join(__dirname, '..', 'index.html'), png = f => 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, 'favicon', f), 'base64');
const uri = 'data:image/svg+xml,' + encodeURIComponent(main.trim()).replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%3A/g, ':').replace(/%2F/g, '/').replace(/%2C/g, ',').replace(/%22/g, "'");
let html = fs.readFileSync(file, 'utf8');
const block = (k, s) => { const re = new RegExp(`<!-- ${k}:start[\\s\\S]*?${k}:end -->`); if (!re.test(html)) throw Error('index.html has no ' + k + ' block'); html = html.replace(re, () => `<!-- ${k}:start, from brand/build.js -->${s}<!-- ${k}:end -->`); };
if (fs.existsSync(path.join(__dirname, 'favicon', 'favicon-32.png'))) block('ICON', `
<link rel="icon" type="image/png" sizes="32x32" href="${png('favicon-32.png')}">
<link rel="icon" type="image/svg+xml" sizes="any" href="${uri}">
<link rel="apple-touch-icon" href="${png('touch-180.png')}">
`);
block('LOGO', svg(NW, place(bird(SAND)) + word(SAND)).trim().replace(` width="${NW}" height="512"`, ''));
fs.writeFileSync(file, html);
