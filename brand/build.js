/* Writes every version of the logo to brand/logo/ and brand/icon/, and the browser icon
   into the ICON block of index.html. Run: node brand/build.js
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
/* Without a background there is still an empty rectangle of the full size, so that programs
   that trim or align by content keep the margin */
const ground = (w, c, r) => `<rect width="${w}" height="512"${r ? ` rx="${r}"` : ''} fill="${c || 'none'}"/>`;
const svg = (w, s) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 512" width="${w}" height="512" role="img" aria-label="Zaragata">${s}</svg>\n`;
const out = (f, s) => fs.writeFileSync(path.join(__dirname, f), s);
for (const [name, body, bg] of [['beige-on-dark', SAND, INK], ['dark-on-beige', INK, SAND], ['beige-transparent', SAND, 0], ['dark-transparent', INK, 0]]) {
  out(`logo/zaragata-icon-${name}.svg`, svg(512, ground(512, bg, bg ? 56 : 0) + place(bird(body))));
  out(`logo/zaragata-name-${name}.svg`, svg(NW, ground(NW, bg) + place(bird(body)) + word(body))); }

/* Phones round the corners themselves, so this one is a full square */
out('icon/touch.svg', svg(512, ground(512, INK) + place(bird(SAND))));
/* In a browser tab the beak and the eye vanished: here both are bigger and the margin is small */
const small = svg(512, ground(512, INK, 80) + `<g transform="translate(-26 18)">` + p('M120,470L142,212L214,140H316L346,170V300L356,470L296,412L262,474L214,412ZM226,176L246,246L312,254L330,206Z', SAND, ' fill-rule="evenodd"') + p(COMB, RED) + p('M362,132L526,180L362,240ZM362,256L486,322L368,340Z', '#27a566') + '</g>');
out('icon/favicon.svg', small);
const page = path.join(__dirname, '..', 'index.html'), html = fs.readFileSync(page, 'utf8'), uri = 'data:image/svg+xml,' + encodeURIComponent(small.trim()).replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%3A/g, ':').replace(/%2F/g, '/').replace(/%2C/g, ',').replace(/%22/g, "'");
const png = path.join(__dirname, 'icon', 'touch-180.png'), touch = fs.existsSync(png) ? `\n<link rel="apple-touch-icon" href="data:image/png;base64,${fs.readFileSync(png, 'base64')}">` : '';
const tag = `<!-- ICON:start, from brand/build.js -->\n<link rel="icon" type="image/svg+xml" href="${uri}">${touch}\n<!-- ICON:end -->`;
const re = /<!-- ICON:start[\s\S]*?ICON:end -->/;
fs.writeFileSync(page, re.test(html) ? html.replace(re, () => tag) : html.replace('<title>Zaragata</title>\n', m => m + tag + '\n'));
