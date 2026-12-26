/* The look of every fighter, as SVG path strings on the game's own skeleton (ZAR-11).
   The game can draw the same strings with `new Path2D(d)`, so a design moves into
   index.html without being redrawn. Units are the game's: a head is 18 in radius, feet
   stand on y = 0 and everybody faces right. Run `node designs/build.js` to see them. */
'use strict';
const INK = '#2b1720', rad = Math.PI / 180;

/* ---------- Drawing helpers ---------- */
const p = (d, f, w = 2.6) => `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const n = (d, f, o = 1) => `<path d="${d}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
const l = (d, c = INK, w = 2.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const at = (x, y, r, s, k = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})${k != 1 ? ` scale(${k})` : ''}">${s}</g>`;
const ci = (x, y, r) => `M${x - r},${y}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0Z`;
const el = (x, y, a, b) => `M${x - a},${y}a${a},${b} 0 1,0 ${2 * a},0a${a},${b} 0 1,0 ${-2 * a},0Z`;
const rc = (x, y, w, h) => `M${x},${y}h${w}v${h}h${-w}Z`;
const dots = (a, r, c) => a.map(([x, y]) => n(ci(x, y, r), c)).join('');
const lines = (a, c, w) => a.map(d => l(d, c, w)).join('');
const pole = (up, dn, w, c) => l(`M0,${dn}V${-up}`, INK, w + 5) + l(`M0,${dn}V${-up}`, c, w) + `<path d="M${w * .22},${dn - 1}V${1 - up}" fill="none" stroke="#fff1d0" stroke-width="${(w * .28).toFixed(1)}" stroke-linecap="round" opacity=".4"/>`;

/* ---------- Faces: eyes sit at x 3 and 13 ---------- */
const eye = (x, y, a, b, f, r) => n(el(x, y, a + .5, b + .5), INK, .75) + n(el(x, y, a, b), '#fff') + n(ci(x + f, y + .7, r), INK) + n(ci(x + f + .9, y - .5, r * .36), '#fff');
const EYE = {
  open: eye(3, 1, 4.2, 5.2, 1.4, 2.8) + eye(13, 1, 3.5, 5.2, 1, 2.6),
  soft: n(el(3, 1, 3.2, 4.6) + el(13, 1, 2.8, 4.6), INK) + n(ci(4.1, -.8, 1.3) + ci(14, -.8, 1.2), '#fff') + n(ci(2.2, 3, .8) + ci(12.3, 3, .7), '#fff', .55),
  half: n('M-1.2,1H7.2Q7,5.600 3,5.600Q-1,5.600 -1.200,1ZM9.700,1H16.700Q16.600,5.600 13.200,5.600Q9.800,5.600 9.700,1Z', '#fff') + n('M1.700,1H7Q6.800,4.700 4.400,4.700Q1.800,4.600 1.700,1ZM11.700,1H16.500Q16.300,4.700 14.100,4.700Q11.800,4.600 11.700,1Z', INK) + n(ci(5.4, 2.3, .9) + ci(15, 2.3, .8), '#fff') + l('M-2,.6H7.800M9,.6H17', INK, 2.6),
  shut: l('M-1,2Q3,5 7,2M10,2Q13,5 17,2'),
  happy: l('M-1,3Q3,-3 7,3M10,3Q13,-3 17,3'),
  none: ''};
const BROW = {cross: l('M-3,-7L7,-4.5M10,-4.5L17,-7'), up: l('M-2,-8Q3,-11 7,-8M10,-8Q14,-11 17,-8'), flat: l('M-3,-6.5H7M10,-6.5H17'), sad: l('M-2,-5L6,-8M11,-8L17,-5'), none: ''};
const MOUTH = {smile: l('M4,10Q9,14.5 14,9'), grin: p('M3,8.5H15Q14,15.5 9,15.5Q4,15.5 3,8.5Z', '#7a2230', 2) + n('M4,9.2H14.200Q14,11.800 9,12Q4.300,11.800 4,9.2Z', '#fff') + n(el(9.2, 14, 2.6, 1), '#e0606a'), grim: l('M5,12Q9,9.5 14,11.5'), open: p('M4.500,9.500Q9,7 14,9.200Q14.500,16.500 9.300,16.500Q4.200,16 4.500,9.500Z', '#7a2230', 2) + n('M5.500,9.700Q9,8 13.100,9.500L12.900,11Q9,10.300 5.700,11.200Z', '#fff') + n(el(9.4, 14.7, 2.6, 1.1), '#e0606a'), small: l('M7,11.5H12'), smirk: l('M5,11.5Q11,13 15,8.5'), none: ''};
/* Marked, so that build.js can cut the face out and the game can change it */
const face = (e = 'open', b = 'flat', m = 'smile', x = '') => `<g class="f">${EYE[e] + BROW[b] + MOUTH[m] + x}</g>`;
const wattle = p('M8,12Q3,24 9,26Q14,24 13,14Q19,25 21,18Q20,12 15,9Z', '#d9262e', 2.2);
const BEAK = {shut: wattle + p('M9,4Q22,0 36,9Q24,13 10,13Z', '#f0b429', 2.4) + l('M12,9.5Q22,10 32,9'), open: p('M10,6L30,8L22,20L10,16Z', '#7a2230', 2) + wattle + p('M9,3Q24,-8 38,-3Q26,3 12,10Z', '#f0b429', 2.4) + p('M10,14Q20,14 30,21Q18,24 9,18Z', '#f0b429', 2.4)};
const lash = l('M-1,-2L-4,-4M17,-2L19,-4', INK, 2), blush = n(ci(0, 8.5, 3) + ci(14, 8.5, 2.2), '#e8452c', .28);
const stache = (c, w = 1) => p(`M${9 - 9 * w},9Q4,4.5 9,7Q14,4.5 ${9 + 8 * w},8.5Q13,11.5 9,9.6Q4,12 ${9 - 9 * w},9Z`, c, 2);
const beard = (c, len = 24) => p(`M-13,2Q-14,${len * .8} 4,${len}Q18,${len - 2} 18,5Q14,9 9,7Q2,6 -4,8Q-9,6 -13,2Z`, c);
const skull = (c, bare) => p(ci(0, 0, 18), c) + (bare ? '' : p('M-7,-1Q-12,-4 -13,1.500Q-13,7 -8.500,7Q-6.500,6 -7,3', c, 1.8) + l('M-10.500,1.500Q-9.500,2.500 -10,4.500', INK, 1.2) + l('M8.300,5.800Q10.300,7.600 12,5.600', INK, 1.5));
const kerch = (c, knot = true) => (knot ? p('M-17,8L-30,12L-24,18L-28,26L-14,16Z', c) : '') + p('M18,-5Q15,-24 -3,-23Q-24,-21 -21,4Q-20,14 -13,18Q-13,4 -7,-5Q6,-8 18,-5Z', c);
const hair = {
  short: c => p('M18,-6Q16,-24 -3,-23Q-23,-21 -20,5L-14,6Q-13,-2 -9,-5Q4,-6 10,-11Q14,-7 18,-6Z', c),
  bun: c => p(ci(-20, -13, 8), c) + p('M18,-5Q16,-24 -3,-23Q-23,-21 -20,6L-14,8Q-13,0 -9,-5Q4,-6 9,-12Q12,-6 18,-5Z', c),
  long: c => p('M18,-5Q16,-24 -3,-23Q-24,-21 -23,8Q-25,26 -19,34Q-8,32 -9,18Q-13,4 -8,-5Q4,-6 9,-12Q12,-6 18,-5Z', c),
  bald: () => ''};
const cap = (c, c2) => p('M-18,-6Q-20,-25 0,-25Q17,-24 17,-8Z', c) + p('M8,-8Q22,-11 31,-4Q20,-1 8,-4Z', c2 || c);

/* ---------- Clothes, hanging from the hip at 0,0 ---------- */
const skirt = (c, len = 38, a = 13, b = 26) => p(`M${-a},-10Q0,-14 ${a},-10Q${a + 5},${len * .4} ${b},${len}Q0,${len + 7} ${-b},${len}Q${-a - 5},${len * .4} ${-a},-10Z`, c);
const folds = (len, b, c = INK, o = .2) => `<g opacity="${o}">${l(`M-6,0Q-9,${len * .5} ${-b * .45},${len - 1}M3,0Q4,${len * .5} ${b * .2},${len}M9,0Q13,${len * .5} ${b * .7},${len - 2}`, c, 2.4)}</g>`;
const apron = (c, len = 30, b = 14) => p(`M-3,-11H13L${b + 4},${len}Q6,${len + 5} -7,${len}Z`, c, 2.2);
const sash = c => p('M-14,-9Q0,-5 14,-10V-2Q0,3 -14,-1Z', c, 2.2);
/* On the chest, from the hip (0) up to the neck (-36) */
const vest = c => p('M-14,-31Q-10,-38 -4,-37L-1,-14L0,2L-13,1Z', c, 2.2) + p('M14,-31Q12,-37 8,-37L7,-14L7,2L13,1Z', c, 2.2);
const hivis = p('M-14,-31Q0,-40 14,-31L13,2H-13Z', '#ff8a1f', 2.2) + n(rc(-13, -11, 26, 5), '#e9f27a') + n('M-8,-35H-3V1H-8ZM6,-36H11V1H6Z', '#e9f27a');
const straps = c => l('M-7,-35L-9,0M9,-35L11,0', c, 4);

const GUARD = [7, 38, 128, 12, 118, 24, -2, -18, -30], HIP = [2, 52, 96, -52, 38, 14, 2, -12, -14], STAND = [0, 30, 78, -30, 10, 10, 2, -10, -10];
const O = {skin: '#f0c19b', leg: '#4b3a45', shoe: '#5a3a2a', pose: GUARD, tw: 1, S: 1};

/* ---------- The cast ----------
   dx: shift so that figure and props sit in the middle
   back: behind the body · hipB / hip: from the hip, behind and in front of the legs
   wing: in place of forearm and hand, pointing down from the elbow · foot: in place of the shoe
   puff: a full sleeve, over the shoulder
   mood: faces of their own when attacking and hurt, for who has no human mouth
   chest: on the torso · tilt: how far hf leans, so that the game can hold it upright · head · hb: behind the head · hf / hbk: held in front / back hand */
const C = [
/* From here */
{id: 'dora', tilt: 8, set: 3, name: 'Dora', pt: 'Padeira', en: 'Baker', moves: ['Pão Quente', 'Fornada'], bg: '#f2a65a', tw: 1.22, pose: HIP, skin: '#f2bd94', top: '#fff6e4', roll: 1, shoe: '#3a2a2a', leg: '#e9d8bb',
 hip: skirt('#a83f2c', 36, 16, 30) + folds(36, 30) + apron('#fffaf0', 30, 16) + n(ci(3, 14, 5) + ci(12, 21, 3), '#ead9bb'),
 head: skull('#f2bd94') + blush + face('open', 'cross', 'smirk') + kerch('#d93a26') + dots([[-2, -16], [8, -13], [-13, -12], [-17, 0]], 2, '#ffe9c0'),
 hf: at(0, 0, 8, pole(66, 40, 5, '#c98b4a') + p('M-15,-68Q-20,-104 0,-108Q20,-104 15,-68Q0,-60 -15,-68Z', '#dba463') + p('M-13,-84Q-13,-97 0,-97Q13,-97 13,-84Q0,-78 -13,-84Z', '#c9762e') + l('M-6,-92L-3,-85M1,-93L4,-86', '#ffe0a0', 2.4))},
{id: 'vasco', tilt: 14, set: 0, name: 'Vasco', pt: 'Sargaceiro', en: 'Seaweed gatherer', moves: ['Mareada', 'Galhapão'], bg: '#4aa7a3', pose: HIP, skin: '#d99a6c', top: '#f3e8cf', leg: '#d99a6c', shoe: '#d99a6c', tw: 1.05,
 hip: p('M-14,-10H14Q20,4 27,20Q0,28 -26,20Q-19,4 -14,-10Z', '#f3e8cf') + folds(20, 24) + p('M-15,-11Q0,-7 15,-12V-3Q0,2 -15,-2Z', '#2f2630', 2.2) + p(rc(4, -10, 7, 7), '#d9b04a', 1.8),
 chest: dots([[6, -30], [6, -23], [6, -16]], 1.6, INK) + l('M-8,-26L-5,-20L-2,-26', '#1f6f78', 2),
 head: skull('#d99a6c') + p('M-15,3Q-13,16 4,18Q17,16 18,6Q12,10 9,9Q0,10 -5,5Z', '#4a3326') + face('open', 'flat', 'none', l('M6,12Q9,14 13,12', '#ffd9b8', 2.2)) + p('M-30,2Q-24,-6 -17,-9Q-13,-27 3,-26Q17,-24 18,-10Q25,-9 28,-5Q10,-4 -8,-2Q-18,6 -30,2Z', '#e8c65a') + l('M-17,-9Q0,-13 18,-10', INK, 2),
 hf: at(0, 0, 14, pole(58, 44, 5, '#a9763f') + p('M-20,-58H20Q26,-86 0,-108Q-26,-86 -20,-58Z', 'none') + lines(['M-20,-68Q0,-60 21,-68M-20,-80Q0,-72 20,-80M-14,-94Q0,-88 14,-94M-10,-60Q-16,-84 0,-106M10,-60Q16,-84 0,-106M0,-58V-106'], '#a8743a', 2) + n('M-16,-64Q-8,-84 2,-70Q10,-86 16,-64Q0,-56 -16,-64Z', '#4f7a3a') + l('M-10,-66Q-12,-50 -16,-46M6,-64Q8,-48 4,-42', '#4f7a3a', 4))},
{id: 'tino', set: 0, name: 'Tino', pt: 'Careto', en: 'Carnival masked man', moves: ['Chocalhada', 'Entrudo'], bg: '#7a4bb0', pose: [-8, 84, 128, -70, -30, 66, -20, -20, -64], lift: 16, skin: '#d99a6c', top: '#d93a26', leg: '#d93a26', shoe: '#3a2a2a', hand: '#3a2a2a', tw: 1.15,
 chest: [[-32, '#ffc93c'], [-25, '#2f8f4e'], [-18, '#d93a26'], [-11, '#ffc93c'], [-4, '#2f8f4e']].map(([y, c]) => p(`M-16,${y - 4}H16L17,${y + 5}L12,${y + 2}L9,${y + 7}L5,${y + 2}L1,${y + 7}L-3,${y + 2}L-7,${y + 7}L-11,${y + 2}L-16,${y + 6}Z`, c, 1.8)).join(''),
 hip: p('M-16,-6H16L20,12L14,7L10,14L5,8L0,15L-5,8L-10,14L-14,7L-20,12Z', '#ffc93c') + [-12, 0, 12].map(x => at(x, 0, x, p('M-4,0H4L6,11H-6Z', '#c99a3a', 2) + n(ci(0, 13, 2), INK))).join(''),
 head: p('M-20,16Q-28,-14 -10,-26L-22,-38L-4,-31L0,-44L7,-30L20,-36L15,-22Q24,-8 16,14Z', '#2f8f4e') + p('M-12,-14Q0,-22 14,-14Q18,2 11,16Q4,21 -4,17Q-14,6 -12,-14Z', '#d93a26') + p('M9,-4L36,4L10,9Z', '#b82a1c') + n(el(0, -3, 4.4, 3.4) + el(12, -5, 2.8, 3), INK) + n(ci(1, -3, 1.4) + ci(12.6, -5, 1.2), '#ffc93c') + l('M-3,12Q4,16 10,11') + l('M-8,4L-3,6', '#ffc93c', 2.4)},
{id: 'rita', set: 0, name: 'Rita', pt: 'Varina', en: 'Fishwife', moves: ['Sardinhada', 'Pregão'], bg: '#3f7fc4', pose: [2, 50, 100, -55, 40, 12, 2, -14, -16], skin: '#dba078', top: '#2c4f8f', roll: 1, leg: '#dba078', shoe: '#dba078',
 hip: skirt('#223a66', 30, 13, 25) + folds(30, 25, '#fff', .25) + apron('#f4d35e', 25, 12) + lines(['M-5,4H15M-6,12H16M-7,20H17'], '#d9762e', 2),
 chest: p('M-12,-32Q0,-40 12,-33L6,-14L0,-20L-6,-14Z', '#d93a4a', 2.2),
 head: skull('#dba078') + face('open', 'up', 'open', lash) + kerch('#d93a4a') + l(ci(-9, 14, 5), INK, 5) + l(ci(-9, 14, 5), '#ffc93c', 2.4) + p('M-26,-24Q0,-14 26,-25L31,-39Q0,-30 -31,-38Z', '#c98b4a') + l('M-28,-31Q0,-22 28,-32', '#8a5a2a', 2) + [[-18, -40, -28], [-4, -41, -8], [11, -40, 20], [22, -38, 40]].map(([x, y, r]) => at(x, y, r, p('M0,10Q-8,-4 0,-15Q8,-4 0,10ZM0,-13L-6,-21H6Z', '#a9c6d6', 2) + n(ci(0, 3, 1.5), INK))).join(''),
 hf: at(3, 0, 70, p('M-9,0Q-2,-10 14,0Q-2,10 -9,0ZM-7,0L-17,-7V7Z', '#a9c6d6', 2.2) + n(ci(8, -1.4, 1.6), INK) + l('M-2,-3Q2,0 -2,4', INK, 1.6))},
{id: 'bento', tilt: 10, set: 0, name: 'Bento', pt: 'Campino', en: 'Bull herder', moves: ['Pampilho', 'Largada'], bg: '#8cb84a', pose: HIP, skin: '#dba078', top: '#fffaf0', leg: '#263a66', calf: '#fffaf0', shoe: '#2f2630',
 chest: vest('#d9262e') + dots([[-4, -28], [-3, -20], [-2, -12]], 1.6, '#ffc93c'), hip: sash('#d9262e'),
 head: skull('#dba078') + face('open', 'flat', 'smirk') + p('M-11,-2L-9,8L-5,-1Z', '#3a2620', 2) + p('M17,-9Q14,-26 -4,-26Q-26,-26 -36,-6Q-40,6 -35,18L-28,17Q-28,2 -19,-4Z', '#2f8f4e') + p('M18,-6Q0,-13 -20,-1L-21,-7Q0,-20 18,-13Z', '#d9262e', 2.2) + p(ci(-32, 22, 5.5), '#d9262e', 2.2),
 hf: at(0, 0, 10, pole(100, 42, 4.5, '#b98548') + p('M-3.5,-98L0,-112L3.5,-98Z', '#c8ced6', 2.2))},
{id: 'zeca', dx: -20, set: 0, name: 'Zeca', pt: 'Carreiro', en: 'Basket sledge driver', moves: ['Sem Travões', 'Travagem'], bg: '#f08a6b', pose: [16, 56, 84, 30, 74, 34, -14, -26, -44], skin: '#c98a5c', top: '#ffffff', leg: '#ffffff', shoe: '#7a4a2a', big: 1,
 chest: l('M-10,-33L0,-22L10,-34', '#cfd6de', 2.4), hip: p('M-13,-7H13V-1H-13Z', '#2f2630', 2),
 head: skull('#c98a5c') + face('happy', 'up', 'grin') + p('M-15,-9Q-14,-26 1,-26Q16,-25 16,-10Z', '#f0d48a') + p('M-28,-6Q0,-18 30,-9Q8,-4 -28,-6Z', '#f0d48a') + l('M-14,-13Q0,-17 15,-14', '#2f2630', 5),
 front: at(38, 0, 0, p('M-14,-7H52Q60,-7 63,-15', 'none') + l('M-16,-4H48Q58,-4 62,-13', INK, 9) + l('M-16,-4H48Q58,-4 62,-13', '#9a6232', 4.5) + p('M-12,-12L-17,-50Q-6,-56 4,-46L8,-33H44Q52,-30 48,-12Z', '#d9a55c') + lines(['M-14,-24H49M-15,-36H7M-5,-51V-12M6,-34V-12M17,-32V-12M28,-32V-12M39,-32V-12'], '#8f5c2a', 2) + p('M8,-37H44Q50,-34 47,-28H8Z', '#d93a4a', 2.2))},
{id: 'mila', tilt: 24, set: 0, name: 'Mila', pt: 'Calceteira', en: 'Pavement layer', moves: ['Pedra Solta', 'Mar Largo'], bg: '#b9b4ad', pose: [2, 80, 132, 14, 70, 30, -8, -22, -36], skin: '#e6ae86', top: '#5f86b8', roll: 1, leg: '#43506b', shoe: '#8a5a34', knee: '#d9a03c',
 chest: straps('#43506b') + p(rc(-7, -22, 17, 15), '#43506b', 2), hip: p('M-20,-6L-9,-5L-8,9Q-16,13 -22,8Z', '#8a5a34') + p(rc(-19, -12, 7, 7), '#fff', 1.8) + p(rc(-13, -10, 6, 6), '#2f2630', 1.8),
 head: skull('#e6ae86') + face('open', 'cross', 'smirk', lash) + p('M-16,2Q-22,10 -19,20Q-14,14 -10,16Q-14,8 -8,-4Z', '#6b3a24') + p('M-20,-5Q-20,-24 0,-24Q18,-23 22,-10L30,-6Q20,-3 8,-6Q-6,-8 -20,-5Z', '#6f6a66') + l('M-12,-20L-4,-9M2,-23L6,-9', '#57524f', 2),
 hf: at(0, 0, 24, pole(26, 16, 5, '#c98b4a') + p('M-16,-38H12L20,-32L12,-26H-16Z', '#8b94a0')), hbk: at(4, 6, 12, p(rc(-9, -9, 18, 17), '#f4f1ea') + n(rc(-7, 2, 14, 4), '#cfc8bd'))},
{id: 'gaspar', dx: -12, set: 0, name: 'Gaspar', pt: 'Amolador', en: 'Knife sharpener', moves: ['Faísca', 'Vem Chuva'], bg: '#6b7f94', pose: [8, 70, 128, 20, 70, 20, 0, -16, -24], skin: '#e3a981', top: '#d8cdb8', roll: 1, leg: '#4a4440', shoe: '#2f2630',
 hip: apron('#8a5632', 26, 13), chest: p('M-7,-24H12L13,-6H-8Z', '#8a5632', 2.2) + l('M-7,-24L-3,-36M12,-24L7,-36', '#8a5632', 3),
 head: skull('#e3a981') + face('half', 'up', 'none') + p('M-13,3L-11,14L-6,4Z', '#a8a39c', 2) + stache('#a8a39c', 1.05) + p('M-21,-7Q-26,-20 -8,-25Q14,-28 20,-14Q18,-8 8,-8Z', '#2c3550') + l('M-4,-26V-31', INK, 4),
 hf: at(4, -5, -14, [0, 5, 10, 15, 20].map((x, i) => p(rc(x - 10, -4, 5, 17 - i * 2.4), '#d9a55c', 1.8)).join('') + l('M-11,1H14', '#8a5632', 3)),
 front: at(56, 0, 0, l(ci(0, -24, 22), INK, 7) + l(ci(0, -24, 22), '#c8ced6', 2.6) + lines(['M0,-46V-2M-22,-24H22M-15.5,-39.5L15.5,-8.5M-15.5,-8.5L15.5,-39.5'], '#c8ced6', 1.4) + l('M0,-24L-14,-66H8M-14,-66L-22,-74', INK, 8) + l('M0,-24L-14,-66H8M-14,-66L-22,-74', '#b8362a', 3.6) + p(ci(10, -72, 13), '#b8b2a8') + n(ci(10, -72, 4), INK) + lines(['M22,-78L34,-90M24,-72L40,-74M20,-83L26,-97'], '#ffd23c', 3))},
{id: 'hugo', tilt: -6, dx: -6, set: 0, name: 'Hugo', pt: 'Corticeiro', en: 'Cork harvester', moves: ['Prancha', 'Casca Grossa'], bg: '#c98a4e', pose: [2, 46, 92, -50, 30, 16, 4, -16, -16], skin: '#b97a50', top: '#c23a34', roll: 1, leg: '#5b5140', shoe: '#6b4526', big: 1, tw: 1.4, aw: 1.25, S: 1.05,
 chest: lines(['M-10,-34V2M0,-37V2M10,-34V2M-14,-26H14M-14,-16H14M-13,-6H13'], '#7d1f22', 2), hip: p('M-17,-8H17V-1H-17Z', '#3a2a22', 2) + at(-17, 4, 14, pole(6, 18, 4, '#c98b4a') + p('M-2,-8L-14,-12Q-18,-4 -13,3L-2,0Z', '#c8ced6', 2.2)),
 head: skull('#b97a50') + beard('#3a2620', 21) + face('open', 'flat', 'none', l('M5,13Q10,15.5 14,12', '#ffd9b8', 2.4)) + p('M-14,-9Q-13,-27 -3,-24Q2,-21 6,-24Q15,-26 15,-10Z', '#5b4a34') + p('M-31,-5Q0,-18 32,-8Q8,-2 -31,-5Z', '#5b4a34') + l('M-14,-12Q0,-16 15,-13', '#c9502f', 4),
 hf: at(8, 6, -6, p('M-13,-46Q-26,-6 -10,40Q4,46 18,38Q4,-4 14,-46Q0,-53 -13,-46Z', '#b97a45') + n('M-8,-42Q-20,-6 -5,36L0,37Q-14,-6 -3,-45Z', '#7a4d2a') + dots([[4, -30], [0, -12], [6, 10], [2, 24], [7, -4]], 1.8, '#7a4d2a'))},
{id: 'nuno', tilt: 62, set: 0, name: 'Nuno', pt: 'Pauliteiro', en: 'Stick dancer', moves: ['Paulitada', 'Volta'], bg: '#c2415a', pose: [-6, 84, 126, -92, -140, 60, -16, -14, -28], skin: '#e6ae86', top: '#fffaf0', leg: '#fffaf0', calf: '#7a4a34', shoe: '#2f2630',
 hip: skirt('#fffaf0', 20, 13, 27) + folds(20, 27) + lines(['M-25,17Q0,24 25,17'], '#d9262e', 2.4) + lines(['M-22,12Q0,18 22,12'], '#2f59b5', 1.8), chest: vest('#4a2f2a') + l('M-13,-30Q2,-22 10,-4', '#ffc93c', 5),
 head: skull('#e6ae86') + face('open', 'up', 'grin') + hair.short('#3a2620') + p('M-15,-12Q-15,-28 1,-28Q17,-27 16,-13Z', '#2f2630') + p('M-28,-9Q0,-20 30,-11Q8,-7 -28,-9Z', '#2f2630') + [['#d9262e', -26, -8], ['#ffc93c', -31, -10], ['#2f8f4e', -21, -9]].map(([c, x, y]) => l(`M-14,-14Q${x},${y} ${x - 2},16`, c, 3.4)).join('') + [[-9, -19, '#d9262e'], [0, -21, '#ffc93c'], [9, -19, '#ff7aa8']].map(([x, y, c]) => p(ci(x, y, 4.4), c, 1.8)).join(''),
 hf: at(0, 0, 62, pole(30, 12, 5.5, '#d9a55c')), hbk: at(0, 0, -58, pole(30, 12, 5.5, '#d9a55c'))},
{id: 'luz', set: 0, name: 'Luz', pt: 'Faroleira', en: 'Lighthouse keeper', moves: ['Nevoeiro', 'Capelinhos'], bg: '#2c3f63', pose: [0, 62, 92, 0, 30, 6, 0, -6, 0], skin: '#f0c9a8', top: '#24468f', leg: '#24468f', shoe: '#1c2338', long: 1,
 cover: p('M-16,-76Q-34,-40 -36,-2Q0,6 32,-2Q30,-40 15,-76Z', '#24468f') + lines(['M-14,-60Q-22,-30 -22,-2M0,-66Q-2,-30 0,1M12,-56Q18,-28 18,-2'], '#17306b', 2.6) + n('M12,-74Q28,-40 30,-3L20,-1Q22,-40 6,-74Z', '#5f8ae0', .4),
 head: p('M-30,22Q-46,-30 -8,-42Q34,-46 42,-6Q42,10 32,22Q20,10 4,14Q-14,16 -30,22Z', '#24468f') + p('M-2,14Q-14,-20 14,-26Q36,-24 35,-2Q34,10 28,14Q14,8 -2,14Z', '#141a30') + at(14, -2, 0, `<g opacity=".95">${n(el(3, 1, 3.2, 4.4) + el(13, 1, 2.8, 4.4), '#ffe08a')}</g>`) + l('M-30,-4Q-26,-32 0,-38', '#5f8ae0', 3),
 hf: at(4, 2, 0, l('M0,-6Q0,-16 0,-4', INK, 3) + n(ci(0, 14, 30), '#ffe08a', .25) + p('M-8,2H8L10,26H-10Z', '#ffe08a') + p('M-9,2L0,-7L9,2ZM-11,26H11V31H-11Z', '#5b4a34', 2.2) + n('M-3,22Q-6,14 0,7Q6,14 3,22Z', '#ff8a1f'))},
{id: 'alma', set: 3, name: 'Alma', pt: 'Fadista', en: 'Fado singer', moves: ['Saudade', 'Silêncio'], bg: '#8f2f4a', pose: [-7, 70, 92, -40, 20, 8, 0, -8, -4], skin: '#e3a981', top: '#1f1a26', leg: '#1f1a26', shoe: '#1f1a26',
 hip: skirt('#1f1a26', 45, 12, 27) + folds(45, 27, '#8f7aa8', .5),
 chest: p('M-19,-29Q0,-41 17,-32Q24,-14 20,2L13,-10L8,4L2,-9L-5,5L-10,-8L-19,5Q-24,-12 -19,-29Z', '#d9262e') + lines(['M-17,5L-19,13M-11,-4L-12,7M-4,5L-5,14M3,-5L3,6M9,4L10,13M16,-3L18,8M20,3L23,11'], '#ffc93c', 1.8) + dots([[-10, -22], [0, -27], [10, -22], [-3, -16], [13, -13]], 2.2, '#ffc93c'),
 head: skull('#e3a981') + face('shut', 'sad', 'open', lash) + hair.bun('#1f1a26') + p(ci(-13, -15, 5), '#fff', 1.8) + l(ci(-9, 12, 3), '#ffc93c', 2.4),
 front: lines(['M48,-104Q56,-112 64,-104T80,-104M52,-90Q59,-97 66,-90T80,-90'], '#ffd9b8', 3)},

{id: 'galo', set: 3, name: 'Galo', pt: 'Galo de Barcelos', en: 'Barcelos rooster', moves: ['Cocorocó', 'Milagre'], bg: '#e9c46a', skin: '#37303f', top: '#37303f', leg: '#37303f', calf: '#f0b429', shoe: '#f0b429', tw: 1.2, pose: [2, 50, 78, -36, -10, 20, 0, -18, -24],
 back: p('M-6,-50Q-34,-62 -40,-92Q-30,-84 -22,-84Q-14,-70 0,-66Z', '#d9262e') + p('M-4,-54Q-54,-60 -62,-100Q-58,-122 -40,-124Q-50,-106 -36,-92Q-24,-80 0,-74Z', '#37303f') + p('M-2,-60Q-40,-78 -40,-112Q-34,-134 -14,-130Q-28,-116 -20,-100Q-14,-86 2,-80Z', '#2f6fb5') + p('M-6,-46Q-46,-40 -64,-64Q-64,-80 -52,-86Q-52,-70 -36,-64Q-20,-58 0,-62Z', '#ffc93c') + dots([[-52, -98], [-48, -84], [-38, -74], [-26, -67]], 2.4, '#fff') + dots([[-31, -112], [-28, -98], [-20, -86]], 2.2, '#ffc93c') + dots([[-54, -66], [-42, -56], [-28, -53]], 2.2, '#d9262e'),
 hip: p('M-15,-8H15Q21,4 17,13L10,8L5,16L-1,9L-7,16L-11,8L-18,12Q-20,2 -15,-8Z', '#37303f') + dots([[-9, 2], [0, 3], [9, 2]], 1.8, '#fff'),
 chest: p('M-13,-33Q0,-42 14,-33L16,-26L10,-29L6,-25L1,-29L-4,-25L-8,-29L-15,-26Z', '#ffc93c', 2.2) + n('M3,-6Q-10,-13 -7,-21Q-3,-26 3,-20Q9,-26 12,-21Q14,-13 3,-6Z', '#d9262e') + dots([[3, -14], [-3, -19], [8, -19]], 1.5, '#fff'),
 wing: p('M-7,-5Q0,-10 7,-4Q11,16 5,38Q-1,36 -2,30Q-6,34 -11,31Q-10,25 -11,22Q-16,23 -19,18Q-13,8 -7,-5Z', '#37303f') + l('M3,4Q5,16 3,28M-3,6Q-3,16 -6,24', '#ffc93c', 2.4) + dots([[-7, 9], [-12, 16]], 1.6, '#fff'),
 foot: p('M-3,-5L4,-5L7,-1L18,2L17,6H-2L-13,1L-12,-3L-4,-1Z', '#f0b429', 2.2),
 head: p('M-15,-9Q-27,-18 -20,-31Q-13,-30 -10,-24Q-13,-40 -2,-44Q5,-39 4,-29Q9,-41 19,-37Q22,-27 15,-15Z', '#d9262e') + skull('#37303f', 1) + dots([[-11, -3], [-10, 5], [-5, 11]], 1.8, '#ffc93c') + `<g class="f">${EYE.open + l('M-3,-7L7,-4.5M10,-4.5L17,-7', '#ffc93c', 3) + BEAK.shut}</g>`,
 mood: {atk: EYE.open + l('M-3,-7L7,-4.5M10,-4.5L17,-7', '#ffc93c', 3) + BEAK.open, hurt: l('M0,-2L6,4M6,-2L0,4M10,-2L16,4M16,-2L10,4', '#fff', 2.6) + BEAK.open}},
/* Who arrived */
{id: 'iara', set: 1, name: 'Iara', pt: 'Mestra de capoeira', en: 'Capoeira teacher, Brazil', moves: ['Meia-Lua', 'Ginga'], bg: '#f7c93c', pose: [-34, 30, 60, -60, -90, 104, 96, -8, -14], skin: '#8a5434', top: '#1f8f5a', sleeve: 'none', leg: '#fffaf0', shoe: '#8a5434',
 hip: p('M-13,-9H13V-2H-13Z', '#2f59b5', 2) + l('M-8,-2Q-12,12 -8,20M-5,-2Q-6,10 -1,17', INK, 6) + l('M-8,-2Q-12,12 -8,20M-5,-2Q-6,10 -1,17', '#2f59b5', 3),
 hb: p('M-6,-20Q-32,-28 -40,-8Q-46,8 -34,18Q-30,10 -22,10Q-14,4 -10,-6Z', '#2a1a18'),
 head: skull('#8a5434') + face('open', 'up', 'grin', lash) + p('M18,-6Q16,-24 -2,-24Q-23,-22 -20,3L-14,3Q-12,-6 -4,-9Q8,-9 18,-6Z', '#2a1a18') + l('M-19,-8Q0,-19 17,-11', '#ff7a3c', 5) + p(ci(-10, 12, 3.4), '#ffc93c', 1.8)},
{id: 'jandira', tilt: 26, set: 1, name: 'Jandira', pt: 'Cozinheira', en: 'Cook, Cape Verde', moves: ['Cachupa', 'Funaná'], bg: '#2f8fa8', pose: [0, 82, 124, 22, 74, 14, 2, -14, -14], skin: '#6f4530', top: '#f4d35e', roll: 1, leg: '#6f4530', shoe: '#c23a34', tw: 1.15,
 hip: skirt('#1f3f8f', 33, 15, 27) + folds(33, 27, '#fff', .2) + p('M-16,-11H16Q20,0 21,9Q0,15 -20,9Q-19,0 -16,-11Z', '#fffaf0') + lines(['M-18,-2Q0,3 18,-2M-19,4Q0,9 19,4'], '#2b1720', 2.6), chest: p('M-6,-26H11L12,-9H-8Z', '#fffaf0', 2.2),
 head: skull('#6f4530') + face('happy', 'up', 'grin', blush) + p('M18,-6Q18,-14 10,-20Q14,-38 -4,-40Q-24,-40 -22,-22Q-24,-10 -19,3Q-10,-6 18,-6Z', '#e8452c') + lines(['M-20,-12Q-4,-20 13,-14M-20,-24Q-6,-30 9,-24'], '#ffc93c', 3) + p('M-2,-38Q6,-50 14,-42Q10,-34 2,-34Z', '#e8452c') + l(ci(-10, 13, 4.4), '#ffc93c', 2.6),
 hf: at(0, 0, 26, pole(34, 10, 4, '#c98b4a') + p('M-11,-47Q0,-43 11,-47Q11,-32 0,-31Q-11,-32 -11,-47Z', '#c98b4a')), hbk: at(12, 0, 0, p('M-22,2H22L18,26Q0,32 -18,26Z', '#4a4f5c') + p(el(0, 2, 22, 6), '#d98a2e') + dots([[-10, 1], [0, 3], [9, 1]], 2.6, '#ffe08a') + l('M-24,8H-29M24,8H29', INK, 5) + lines(['M-8,-10Q-12,-16 -8,-22M4,-10Q0,-17 5,-24'], '#fff', 2.6))},
{id: 'quinn', set: 1, name: 'Quinn', pt: 'Nómada digital', en: 'Digital nomad, USA', moves: ['Wi-Fi', 'Café Duplo'], bg: '#8fd0c0', pose: [2, 54, 100, 26, 92, 16, 2, -14, -16], skin: '#f6cfae', top: '#fffaf0', roll: 1, leg: '#c9a77a', shoe: '#fff',
 back: at(-20, -84, 18, p('M-6,-26Q0,-32 6,-26V34Q0,40 -6,34Z', '#a06bc9') + p(ci(0, -26, 6), '#c79be6', 2)), chest: l('M-3,-36L4,-24L9,-36', INK, 2) + l('M-12,-32Q-2,-14 12,-4', '#6b3a5a', 4),
 head: skull('#f6cfae') + face('open', 'up', 'smile', lash + n(ci(0, 7, .9) + ci(3, 8.5, .9) + ci(14, 8, .9), '#c9764a')) + hair.long('#d98a3c') + l('M-6,-20Q8,-30 14,-13', INK, 0) + l('M-14,-2Q-20,-28 2,-26', INK, 7) + l('M-14,-2Q-20,-28 2,-26', '#fff', 3) + p(el(-12, 1, 5.5, 8), '#e8452c'),
 hf: at(6, 2, 4, p('M-8,-16H9L6,12H-5Z', '#b9784a') + n('M-7.4,-10H8.4L7.6,-3H-6.7Z', '#e9d3b8') + p('M-10,-20H11V-15H-10Z', '#fff', 2) + l('M2,-20L6,-34', '#e8452c', 3.4)), hbk: at(12, 4, -8, p('M-18,4H16L20,9H-16Z', '#c8ced6') + p('M-18,4L-24,-20H9L16,4Z', '#5b6472') + n(ci(-4, -8, 3), '#fff'))},
{id: 'oleh', tilt: 18, set: 1, name: 'Oleh', pt: 'Engenheiro', en: 'Engineer, Ukraine', moves: ['Andaime', 'Nível'], bg: '#6a9bd8', pose: [0, 60, 108, -48, 34, 14, 4, -14, -14], skin: '#f4c8a6', top: '#fffaf0', leg: '#3c4a63', shoe: '#8a5a34', big: 1, tw: 1.32, aw: 1.2, S: 1.06, cuff: '#d9262e',
 chest: hivis + p('M-4,-38H7L5,-20H-1Z', '#fffaf0', 1.8) + lines(['M0,-35L3,-32L0,-29L3,-26L0,-23'], '#d9262e', 2), hip: p('M-16,-7H16V0H-16Z', '#5a3a2a', 2),
 head: skull('#f4c8a6') + face('open', 'flat', 'small', l('M10,2L8,6', '#c98a6a', 2)) + p('M-15,4Q-13,15 4,18Q17,16 18,5Q12,8 9,7Q0,8 -6,5Z', '#d9a55c', 2.2) + l('M6,12.5H12', INK, 2.4) + p('M-20,-6Q-20,-28 1,-28Q19,-27 20,-9Z', '#ffd23c') + p('M-23,-5Q0,-13 28,-8Q26,-3 18,-5Q0,-8 -23,-3Z', '#ffd23c') + l('M-6,-27Q-3,-18 -4,-9M7,-27Q9,-18 9,-10', '#d9a01c', 2.4),
 hf: at(0, 0, 18, p('M-6,-52H6V30H-6Z', '#ffd23c') + p('M-3.6,-20H3.6V-4H-3.6Z', '#bff08a', 1.8) + n(ci(0, -12, 2), '#fff') + n('M-4,-44H4V-40H-4ZM-4,18H4V22H-4Z', INK))},
{id: 'kiran', dx: 6, set: 1, name: 'Kiran', pt: 'Estafeta', en: 'Delivery rider, Nepal', moves: ['Entrega Rápida', 'Cinco Estrelas'], bg: '#ff9a76', pose: [18, 74, 108, -44, 20, 44, -10, -30, -70], skin: '#b97a50', top: '#2fa36b', leg: '#2f3550', shoe: '#fff',
 back: at(-24, -80, 14, p('M-22,-28Q-22,-32 -18,-32H12Q16,-32 16,-28V14Q16,18 12,18H-18Q-22,18 -22,14Z', '#2fd08a') + p('M-22,-22H16V-14H-22Z', '#1f8f5f', 2) + n('M-3,-9l3,6.5l7,.8l-5.200,4.800l1.500,7l-6.300,-3.600l-6.300,3.600l1.500,-7l-5.200,-4.800l7,-.8Z', '#fff')), chest: l('M4,-36V0', '#1f6f4a', 2.6) + l('M-12,-10H13', '#e9f27a', 4),
 head: skull('#b97a50') + face('open', 'flat', 'grin') + hair.short('#1f1a20') + p('M-22,-5Q-22,-29 0,-29Q22,-28 24,-9Q0,-14 -22,-5Z', '#e8452c') + lines(['M-15,-21Q0,-27 14,-23M-19,-13Q0,-20 20,-16'], '#8f2418', 3.4) + l('M-12,-6L-8,17L4,18', INK, 2.4),
 hf: at(6, -2, 0, p('M-7,-15H7Q9,-15 9,-13V13Q9,15 7,15H-7Q-9,15 -9,13V-13Q-9,-15 -7,-15Z', '#2b1720') + n(rc(-6, -11, 12, 21), '#bfe9ff') + l('M-3,5L1,-1L-2,-3L3,-8', '#e8452c', 2)), front: lines(['M-92,-58H-66M-96,-40H-74M-88,-22H-68'], '#fff', 3.6)},

/* Who left */
{id: 'fernanda', tilt: 12, set: 2, name: 'Fernanda', pt: 'Porteira', en: 'Caretaker, Paris', moves: ['Vassourada', 'Fora Daqui'], bg: '#9db7e0', pose: [2, 56, 92, -54, 38, 12, 2, -12, -12], skin: '#f2bd94', top: '#7fb8c9', roll: 1, leg: '#e6ae86', shoe: '#e05a8a', tw: 1.2,
 hip: p('M-15,-12H15Q20,8 23,25Q0,32 -23,25Q-20,8 -15,-12Z', '#7fb8c9') + dots([[-10, 2], [2, 8], [12, 0], [-14, 15], [-3, 20], [10, 17], [17, 9]], 3, '#e05a8a') + dots([[-10, 2], [2, 8], [12, 0], [-14, 15], [-3, 20], [10, 17], [17, 9]], 1.2, '#ffe08a') + l('M4,-12V27', INK, 2),
 chest: dots([[-8, -26], [10, -28], [-9, -12], [11, -14]], 3, '#e05a8a') + dots([[-8, -26], [10, -28], [-9, -12], [11, -14]], 1.2, '#ffe08a') + l('M4,-36V0', INK, 2),
 head: skull('#f2bd94') + face('half', 'cross', 'grim', blush) + p('M18,-5Q18,-22 6,-25Q-4,-31 -13,-25Q-26,-22 -24,-8Q-27,4 -18,10Q-12,8 -13,0Q-12,-6 -6,-7Q4,-6 9,-12Q13,-6 18,-5Z', '#5a3a4a') + [[-13, -18], [0, -22], [-20, -4]].map(([x, y]) => p(`M${x - 5},${y - 3}h10v7h-10Z`, '#ff9ac0', 1.8)).join(''),
 hf: at(0, 0, 12, pole(70, 26, 4.5, '#d93a4a') + p('M-9,26H9L15,46H-15Z', '#f0d48a') + lines(['M-6,31L-9,44M0,31V44M6,31L9,44'], '#b98a3a', 2)), hbk: at(0, 8, 0, l(ci(0, 4, 7), '#8b94a0', 2.6) + [-24, 0, 24].map(a => at(0, 10, a, p('M-1.600,0H1.600V14H5V18H-1.600Z', '#ffc93c', 1.4))).join(''))},
{id: 'sonia', set: 2, name: 'Sonia', pt: 'Governanta de hotel', en: 'Housekeeper, Switzerland', moves: ['Lençol', 'Hora Suíça'], bg: '#e0dcf0', pose: [-3, 70, 122, -46, 24, 8, 2, -8, -8], skin: '#f0c19b', top: '#2f3550', roll: 1, leg: '#e6b592', shoe: '#2f2630',
 hip: skirt('#2f3550', 27, 13, 20) + apron('#ffffff', 21, 11), chest: p('M-6,-26H11L12,-9H-8Z', '#fff', 2.2) + p('M-7,-37L2,-33L10,-37L9,-29L2,-32L-6,-29Z', '#d9262e', 2),
 head: skull('#f0c19b') + face('open', 'up', 'small', lash) + hair.bun('#3a2620') + p('M-14,-19Q-2,-30 9,-20L8,-14Q-2,-22 -13,-13Z', '#fff', 2),
 back: '', hf: at(-3, 13, -20, p('M-5,-5H6V6H-5Z', '#ffc93c', 2) + n(ci(.5, .5, 3.4), '#fff') + l('M.5,.5V-2M.5,.5H2.5', INK, 1.3)), hbk: at(-8, 2, 0, p('M-4,-4Q-26,2 -30,20Q-24,28 -32,44Q-16,50 -8,42Q-2,30 -8,20Q2,10 6,2Z', '#ffffff') + lines(['M-8,4Q-20,14 -20,42M-2,8Q-14,20 -14,40'], '#c9cbe0', 2.2))},
{id: 'xavier', tilt: 40, dx: -22, set: 2, name: 'Xavier', pt: 'Pedreiro', en: 'Bricklayer, Luxembourg', moves: ['Agosto', 'Casa de Sonho'], bg: '#e8c25a', pose: [-3, 52, 112, -50, 34, 16, 6, -16, -16], skin: '#d9976a', top: '#f4f1ea', roll: 1, leg: '#43608f', shoe: '#8a5a34', big: 1, tw: 1.45, aw: 1.2,
 chest: hivis + l('M-6,-35Q2,-20 9,-35', '#ffe36b', 3.4) + n(ci(2, -26, 2.6), '#ffe36b'),
 hip: p('M-17,-7H18V0H-17Z', '#5a3a2a', 2) + p(rc(3, -8, 8, 8), '#ffc93c', 1.8),
 head: skull('#d9976a') + face('none', 'up', 'none') + stache('#2b1a18', 1.2) + p('M18,-8Q14,-23 -3,-22Q-22,-20 -20,3L-14,3Q-13,-5 -8,-8Z', '#2b1a18') + p('M-4,-4H8Q9,5 3,6Q-4,6 -4,-4ZM9.500,-4H18Q19,4 14,5.500Q9,5 9.500,-4Z', '#1c1c2a', 2) + l('M-4,-2L-16,-4', INK, 2.6) + l('M-1,-1L2,2', '#8fb0ff', 1.8),
 hf: at(0, 0, 40, pole(6, 8, 6, '#c98b4a') + p('M-10,-10H10L0,-38Z', '#c8ced6')),
 front: [[0, 0], [24, 0], [12, -12], [36, -12], [48, 0], [24, -24]].map(([x, y]) => p(rc(36 + x, y - 12, 23, 11), '#c9502f', 2.2)).join('') + at(72, -37, 0, p('M-11,0V-7Q-9,-15 0,-15Q10,-14 11,-6V0Z', '#d8d2c6', 2.2) + p(ci(1, -20, 12), '#a8a196', 2.2) + lines(['M-7,-26L-4,-23M-9,-18H-6M-5,-11L-3,-14M9,-29L8,-26'], '#77716a', 2) + p(ci(4, -19, 7.5), '#d8d2c6', 2) + n(ci(3, -21, 1.3) + ci(8, -21, 1.3) + el(7, -17.5, 2, 1.4), INK))},
{id: 'eddie', tilt: 10, set: 2, name: 'Eddie', pt: 'Pescador', en: 'Fisherman, New Bedford', moves: ['Âncora', 'Bacalhau'], bg: '#4f6f9a', pose: [2, 60, 100, 28, 60, 18, 4, -18, -20], skin: '#e6a884', top: '#41516b', leg: '#ff8a1f', shoe: '#f4d35e', big: 1, tw: 1.3, aw: 1.15,
 chest: p('M-11,-24H13L14,2H-13Z', '#ff8a1f', 2.2) + l('M-10,-24L-8,-36M12,-24L8,-37', '#ff8a1f', 5) + n(rc(-10, -25, 4, 4) + rc(9, -25, 4, 4), '#ffe08a'),
 head: skull('#e6a884') + beard('#c9632e', 22) + face('open', 'flat', 'none', p('M4,11H14Q13,15.500 9,15.500Q5,15.500 4,11Z', '#fff', 1.8)) + cap('#1f3f7a', '#d9262e') + p(ci(3, -17, 5), '#fff', 1.6) + l('M1,-15L5,-19', '#d9262e', 2),
 hf: at(4, -2, 10, l('M0,-2V-58', INK, 9) + l('M0,-2V-58', '#8b94a0', 4) + l('M-13,-10H13', INK, 8) + l('M-13,-10H13', '#8b94a0', 3.4) + p('M-24,-40L-28,-52L-16,-49Q-12,-62 0,-62Q12,-62 16,-49L28,-52L24,-40Q18,-70 0,-70Q-18,-70 -24,-40Z', '#8b94a0') + l(ci(0, 3, 5), INK, 6) + l(ci(0, 3, 5), '#8b94a0', 2.4)),
 hbk: at(2, 6, 0, l('M0,-2Q-18,14 -8,30Q4,42 16,28', INK, 7) + `<path d="M0,-2Q-18,14 -8,30Q4,42 16,28" fill="none" stroke="#c8ced6" stroke-width="3.600" stroke-dasharray="5 3"/>`)},
{id: 'paco', set: 2, name: 'Paco', pt: 'Padeiro', en: 'Baker, Madeira and Caracas', moves: ['Arepa', 'Regresso'], bg: '#ffd76a', pose: [-4, 84, 116, 26, 80, 20, 0, -18, -26], skin: '#c98a5c', top: '#ffffff', roll: 1, leg: '#5f7f9f', shoe: '#e8452c', tw: 1.15,
 hip: apron('#e8452c', 24, 13), chest: p('M-7,-25H12L13,-6H-8Z', '#e8452c', 2.2) + l('M-7,-25L-3,-36M12,-25L7,-36', '#e8452c', 3),
 head: skull('#c98a5c') + face('happy', 'up', 'grin') + hair.short('#2b1a18') + stache('#2b1a18', .75) + cap('#2f59b5', '#ffc93c') + n('M-9,-14h10v3h-10Z', '#ffc93c'),
 hf: at(10, -4, -14, p(el(0, 0, 17, 8), '#f4d98a') + n(el(-4, -2, 5, 2) + el(6, 1, 4, 1.600), '#c98b3a') + lines(['M-6,-14Q-10,-20 -6,-26M4,-14Q0,-21 5,-28'], '#fff', 2.6)), hbk: at(10, 6, 0, p(el(0, 0, 24, 6), '#8b94a0') + [[-10, -4], [8, -4], [-1, -10]].map(([x, y]) => p(el(x, y, 11, 5.500), '#f4d98a', 2)).join(''))},

/* Legends: statues, so bronze or stone instead of skin */
{id: 'virato', tilt: 58, dx: -14, set: 3, name: 'Virato', pt: 'Guerreiro', en: 'Warrior', moves: ['Emboscada', 'Lusitânia'], bg: '#7f9a5a', pose: [4, 98, 116, 26, 86, 34, -6, -28, -34], skin: '#b98a4e', top: '#8a5a34', sleeve: 'none', leg: '#b98a4e', shoe: '#5a3a2a', tw: 1.3, aw: 1.2, big: 1,
 back: p('M-14,-88Q-44,-60 -48,-16L-38,-22L-32,-12L-24,-22L-14,-14L-4,-60Z', '#6f7f8a') + l('M-24,-66Q-36,-44 -36,-24', '#54626c', 3), hip: p('M-16,-9H16L20,14L12,10L6,17L0,11L-7,17L-12,10L-20,14Z', '#8a5a34') + p('M-17,-10H17V-3H-17Z', '#e0b45a', 2), chest: l('M-13,-31L12,-6', '#e0b45a', 4.500) + p(ci(-9, -29, 5.500), '#e0b45a', 2),
 head: p('M-4,-22Q-30,-18 -28,10Q-30,28 -20,36Q-8,30 -10,14Z', '#4a3220') + skull('#b98a4e') + beard('#4a3220', 23) + face('open', 'cross', 'none', l('M6,12H12', '#e8c48a', 2.4)) + hair.short('#4a3220') + l('M-19,-7Q0,-15 17,-9', '#e0b45a', 4.500),
 hf: at(0, 0, 58, pole(58, 48, 5, '#6b4526') + p('M-7,-56L0,-80L7,-56L0,-50Z', '#e0b45a')), hbk: at(8, 0, 0, p(ci(0, 0, 21), '#8a5a34') + l(ci(0, 0, 14), '#e0b45a', 3) + p(ci(0, 0, 6), '#e0b45a'))},
{id: 'nando', tilt: -8, dx: 12, set: 3, name: 'Nando Pessoas', pt: 'Poeta', en: 'Poet', moves: ['Outros Eus', 'Desassossego'], bg: '#b7a7c9', pose: [2, 44, 74, -24, 6, 12, 2, -12, -12], skin: '#c29a5e', top: '#4f4a52', leg: '#3a3640', shoe: '#2b2630', tw: .95,
 back: [[-46, .5], [-28, .75]].map(([x, o]) => `<g opacity="${o * .55}">${n(`M${x - 13},0L${x - 15},-60Q${x - 14},-84 ${x},-86Q${x + 14},-84 ${x + 15},-60L${x + 13},0Z`, '#5a4a70') + n(ci(x + 2, -101, 17), '#5a4a70') + n(`M${x - 26},-108Q${x},-120 ${x + 30},-111Q${x + 8},-104 ${x - 26},-108Z`, '#5a4a70') + n(`M${x - 13},-110V-130H${x + 17}V-111Z`, '#5a4a70')}</g>`).join(''),
 hip: p('M-14,-12H14L20,30Q4,35 -20,30Z', '#4f4a52') + l('M3,-10L4,32', INK, 2.2), chest: p('M-5,-37H9L4,-14Z', '#fff', 1.8) + p('M2,-33L-5,-37V-29ZM2,-33L9,-37V-29Z', '#2b2630', 1.6),
 head: skull('#c29a5e') + face('soft', 'sad', 'none') + p('M4,9.500Q9,6 14,9.500Q9,11.500 4,9.500Z', '#3a2a20', 1.6) + l(ci(3, 1, 6) + ci(14, 1, 5.200), INK, 2.2) + l('M-3,0L-15,-3', INK, 2.2) + p('M-14,2L-13,-8L-7,-8L-9,1Z', '#3a2a20', 2) + p('M-15,-11L-13,-32Q0,-27 15,-32L16,-12Z', '#2b2630') + p('M-28,-9Q0,-20 31,-11Q8,-6 -28,-9Z', '#2b2630') + l('M-14,-14Q0,-18 16,-15', '#6b5f7a', 4),
 hf: at(0, 0, -8, pole(8, 52, 3.400, '#2b2630') + p('M-5,2Q0,-2 5,2L2,46H-2Z', '#2b2630') + l('M0,-6Q0,-18 9,-15', INK, 6) + l('M0,-6Q0,-18 9,-15', '#c98b4a', 2.4)), hbk: at(-2, 12, 0, l('M-5,-4Q0,-12 5,-4', INK, 4) + p(rc(-17, -3, 34, 23), '#8a5632') + l('M-17,7H17', '#5f3a20', 2) + n(rc(-3, 4, 6, 6), '#ffc93c') + p('M-10,-3L-6,-14L4,-11L3,-3Z', '#fff', 1.8))},
{id: 'camos', tilt: 78, dx: -16, set: 3, name: 'Camos', pt: 'Poeta épico', en: 'Epic poet', moves: ['A Nado', 'Tormenta'], bg: '#d98a5a', pose: [-4, 92, 82, 34, 104, 34, 0, -26, -34], skin: '#b8bfb8', top: '#6f8a86', leg: '#a8b2ac', shoe: '#5a6a68',
 hip: p('M-14,-10H14Q23,-2 21,14Q11,18 4,10Q-4,20 -20,14Q-22,0 -14,-10Z', '#6f8a86') + lines(['M-14,-4Q-17,6 -13,14M-6,-6Q-9,6 -6,13M8,-6Q12,4 10,13'], '#dfe6df', 2.4), chest: lines(['M2,-32V-2'], '#dfe6df', 2.4) + dots([[2, -27], [2, -19], [2, -11]], 1.800, INK),
 hb: p('M-22,20Q-16,10 -6,14Q2,10 10,14Q20,11 24,20Q18,28 8,25Q0,30 -8,25Q-18,28 -22,20Z', '#f4f4ec') + lines(['M-14,14L-12,25M-4,14V26M6,14V26M15,14L14,25'], '#a8b2ac', 1.8),
 head: skull('#b8bfb8') + p('M-3,9Q0,24 11,25Q19,20 18,7Q12,9 9,8Q2,8 -3,9Z', '#6b7672') + face('none', 'flat', 'none', n(el(3, 1, 4, 5), '#fff') + n(ci(4.5, 1.6, 2.6), INK) + l('M10,1.500L17,2.500M12,-3L15,7', INK, 2.6) + stache('#6b7672', .9)) + p('M-9,-20Q-23,-18 -20,8L-13,8Q-13,-2 -7,-9Z', '#6b7672') + [[-19, -6, -60], [-16, -15, -35], [-8, -21, -10], [2, -22, 15], [11, -18, 45]].map(([x, y, r]) => at(x, y, r, p('M0,4Q-6,-4 0,-12Q6,-4 0,4Z', '#7fae5a', 1.8))).join(''),
 hf: at(0, 0, 78, p('M-2.500,-8H2.500L1.500,-70L0,-76L-1.500,-70Z', '#dfe6ea', 2.2) + p('M-10,-9Q0,-3 10,-9L9,-4Q0,2 -9,-4Z', '#e0b45a', 2) + l('M0,-3V8', '#5a3a2a', 5)), hbk: at(6, -2, -12, p('M-15,-20H13V18H-15Z', '#8f2f2f') + p('M-15,18H13V24H-13Q-18,22 -15,18Z', '#fff6e4', 2) + l('M-9,-20V18', '#e0b45a', 2.4) + n(ci(3, -2, 5), '#e0b45a'))},
{id: 'fonso', tilt: 30, dx: -12, set: 3, name: 'Fonso', pt: 'Rei', en: 'King', moves: ['Conquista', 'Desculpa, Mãe'], bg: '#5f7fae', pose: [2, 60, 70, 26, 84, 22, 4, -20, -20], skin: '#c9c2b4', top: '#8f8b86', leg: '#8f8b86', shoe: '#5f5b58', hand: '#6f6b68', big: 1, tw: 1.6, aw: 1.45, S: 1.16,
 back: p('M-16,-88Q-40,-50 -42,-6Q-24,-1 -6,-8L0,-80Z', '#2f4f9a'), hip: p('M-19,-9H19L23,22Q0,28 -23,22Z', '#fffaf0') + n('M-2,-9H6V25H-2ZM-21,5H21V12H-21Z', '#2f59b5') + p('M-19,-10H19V-3H-19Z', '#5a3a2a', 2), chest: p('M-15,-31Q0,-40 15,-31L14,-6H-14Z', '#fffaf0', 2.2) + n('M-2,-36H6V-6H-2ZM-14,-25H14V-17H-14Z', '#2f59b5'),
 head: skull('#c9c2b4') + p('M-15,2Q-18,34 6,38Q22,34 18,5Q13,9 9,7Q2,6 -4,8Z', '#77716a') + lines(['M-4,16Q-3,26 2,32M6,14Q7,26 8,34M13,14Q13,22 12,29'], '#5a5550', 2) + face('open', 'cross', 'none', l('M5,12Q9,10 13,12', '#e6dfd0', 2.6)) + p('M-19,3Q-24,-24 0,-28Q21,-26 20,-6L10,-9L8,3L4,-9Q-8,-8 -11,4Z', '#a8a49e') + p('M-19,-13Q0,-22 20,-13V-20L14,-25L9,-19L2,-27L-5,-19L-12,-25L-19,-19Z', '#ffc93c'),
 hf: at(0, 0, 30, p('M-8,-12H8V-92L0,-108L-8,-92Z', '#d8dee4') + l('M0,-16V-92', '#9aa4ae', 2.6) + p('M-22,-14H22V-6H-22Z', '#e0b45a') + pole(5, 14, 6, '#5a3a2a') + p(ci(0, 19, 6), '#e0b45a')), hbk: at(6, 4, 0, p('M-19,-22H19V4Q16,24 0,31Q-16,24 -19,4Z', '#fffaf0') + n('M-4,-21H4V29H-4ZM-18,-6H18V2H-18Z', '#2f59b5'))},
{id: 'bastian', tilt: 34, set: 3, name: 'Bastian', pt: 'Rei perdido', en: 'Lost king', moves: ['Carga', 'Manhã de Nevoeiro'], bg: '#a9b8bf', pose: [-2, 78, 92, -50, 36, 26, 0, -20, -28], skin: '#d8cdb8', top: '#b9c4cc', leg: '#b9c4cc', shoe: '#7f8c96', hand: '#7f8c96', tw: 1.1,
 chest: p('M-14,-31Q0,-41 14,-31Q17,-14 9,-2H-9Q-17,-14 -14,-31Z', '#d3dce2', 2.2) + l('M3,-36Q8,-18 2,-3', '#8f9ca6', 2.4) + n('M-10,-29Q-12,-16 -7,-8L-4,-9Q-8,-18 -6,-31Z', '#fff', .8) + n(ci(8, -10, 3) + ci(-3, -6, 2), '#b5713a', .8), hip: p('M-14,-6H14L19,11L10,14L0,11L-10,14L-19,11Z', '#b9c4cc') + lines(['M-7,-4L-10,12M7,-4L10,12'], '#7f8c96', 2.2),
 back: p('M-10,-86Q-36,-52 -40,-14Q-28,-20 -22,-12Q-14,-20 -4,-16Z', '#b23a4a'),
 hb: p('M-17,17Q-8,12 4,14Q14,12 20,17Q16,24 4,23Q-10,25 -17,17Z', '#fff'),
 head: skull('#d8cdb8') + face('open', 'up', 'smirk', blush) + p('M18,-6Q17,-24 0,-24Q-22,-22 -21,4L-14,8Q-12,-2 -6,-5Q0,-3 4,-8Q10,-3 18,-6Z', '#c9853a') + p('M-18,-15Q0,-23 17,-15L20,-27L11,-22L6,-31L0,-23L-8,-31L-11,-21L-21,-25Z', '#ffc93c') + dots([[-1, -19], [9, -18], [-11, -17]], 1.800, '#d9262e'),
 hf: at(0, 0, 34, pole(70, 34, 5, '#8f6a4a') + p('M-5,-68L0,-86L5,-68Z', '#d3dce2') + p('M-9,-8Q0,-2 9,-8L4,-20H-4Z', '#b9c4cc', 2.2) + p('M2,-64Q18,-70 28,-60Q18,-56 26,-46Q12,-50 2,-46Z', '#b23a4a', 2.2)),
 front: [[-52, -6, 26, 9], [-20, -2, 30, 8], [28, -5, 34, 10], [58, -2, 24, 7]].map(([x, y, a, b]) => n(el(x, y, a, b), '#fff', .75)).join('')},
{id: 'inez', set: 3, name: 'Inez', pt: 'Rainha', en: 'Queen', moves: ['Lágrimas', 'Tarde Demais'], bg: '#4a5a86', pose: [-3, 70, 88, -30, 20, 4, 0, -4, 0], lift: 14, skin: '#e3e6ee', top: '#c9d3ea', leg: '#c9d3ea', shoe: '#c9d3ea', ghost: 1,
 back: p('M-10,-116Q-46,-96 -44,-50Q-54,-24 -62,-4Q-40,-14 -30,-4Q-18,-40 -6,-70Z', '#eef2fb'),
 hip: p('M-12,-10Q0,-14 12,-10Q18,18 30,40Q22,38 20,48Q12,40 6,54Q0,42 -8,54Q-12,42 -20,48Q-22,38 -30,42Q-18,18 -12,-10Z', '#c9d3ea') + folds(40, 26, '#7f90c0', .7) + p('M-12,-11Q0,-7 12,-12V-6Q0,-1 -12,-5Z', '#e0b45a', 2), chest: p('M-8,-36Q2,-26 11,-36L9,-28Q2,-20 -6,-28Z', '#fff', 1.8) + n(ci(2, -23, 2.600), '#d9262e'),
 head: skull('#e3e6ee') + face('half', 'sad', 'small', lash + n('M1,6Q-2,11 1,12.500Q4,11 1,6Z', '#5f9ae0')) + p('M-2,-22Q-26,-20 -23,8Q-24,26 -17,32Q-8,28 -11,14Q-13,0 -8,-6Q2,-5 8,-11Q12,-6 18,-6Q16,-24 -2,-22Z', '#d9b87a') + at(2, -2, 9, p('M-17,-15Q0,-22 16,-15L20,-32L10,-25L5,-36L-1,-25L-9,-35L-12,-24L-22,-29Z', '#ffc93c') + dots([[-1, -20], [-10, -18], [9, -19]], 2, '#5f9ae0')),
 hf: at(4, 0, 60, '')},
{id: 'maria', tilt: 8, set: 3, name: 'Maria Fontes', pt: 'Rebelde', en: 'Rebel', moves: ['Tamanco', 'Revolta'], bg: '#d95f4a', pose: [2, 86, 132, 28, 78, 32, -4, -24, -34], skin: '#c08a52', top: '#fff6e4', roll: 1, leg: '#fff6e4', shoe: '#c98b4a', tw: 1.15,
 hip: skirt('#b8262e', 30, 14, 29) + folds(30, 29) + lines(['M-27,24Q0,32 27,24'], '#1f1a26', 3.400) + apron('#1f1a26', 21, 11) + lines(['M-5,12L0,7L5,12L10,7L15,12'], '#ffc93c', 2), chest: vest('#1f1a26') + l('M-4,-20L6,-17M-3,-12L6,-10', '#ffc93c', 2),
 head: skull('#c08a52') + face('open', 'cross', 'open', lash) + kerch('#ffc93c') + dots([[0, -16], [-12, -12], [9, -12], [-16, 1]], 2.400, '#b8262e') + l(ci(-9, 13, 4), '#e0b45a', 2.600),
 hf: at(0, 0, 8, pole(10, 10, 5.500, '#8a5a34') + p('M-3,-10Q-30,-28 -14,-52Q4,-66 24,-50Q6,-54 -4,-42Q-12,-26 4,-12Z', '#d8dee4')), hbk: at(8, -2, 16, p('M-14,0Q-14,-9 -4,-9H6Q18,-7 20,2Q18,8 8,8H-10Q-14,6 -14,0Z', '#c98b4a') + p('M-12,-4Q-8,-13 4,-9L2,-2Q-6,2 -12,-4Z', '#5a3a2a', 2))},
{id: 'zepovo', set: 3, name: 'Ze Povo', pt: 'Homem do povo', en: 'Common man', moves: ['Manguito', 'Paciência'], bg: '#c9d66a', pose: [-10, 72, 150, 62, 84, 14, 4, -14, -12], skin: '#d0996a', top: '#fffaf0', roll: 1, leg: '#6b5a48', shoe: '#4a3a30', tw: 1.4, aw: 1.1,
 hip: p('M-17,-8H17V0H-17Z', '#b8262e', 2) + p('M4,14L14,12L15,22L6,24Z', '#a88a5a', 1.8) + l('M6,12V15M10,11V14M8,23V26', INK, 1.6), chest: vest('#3f4a5a') + l('M-2,-14Q4,-9 9,-14', INK, 1.8),
 head: skull('#d0996a') + n('M-13,3Q-10,17 4,17.500Q17,15 17.500,4Q12,8 9,6Q0,7 -13,3Z', '#6b4a3a', .55) + face('happy', 'up', 'grin', blush) + hair.short('#4a2f22') + p('M-16,-12Q-15,-29 1,-29Q17,-28 17,-13Z', '#4a4038') + p('M-27,-13Q-25,-5 0,-11Q24,-14 28,-8Q29,-17 18,-16Q0,-18 -18,-15Q-26,-17 -27,-13Z', '#4a4038') + l('M-15,-16Q0,-20 17,-17', '#8a7a62', 3.400)},
{id: 'camila', tilt: 22, set: 3, name: 'Camila', pt: 'Estudante', en: 'Student', moves: ['Discreta', 'Tangente'], bg: '#c9b8d8', pose: [2, 56, 96, -40, 40, 12, 2, -12, -12], skin: '#f0c4a0', top: '#51486a', leg: '#2b2636', shoe: '#2b2636', cuff: '#fffaf0',
 puff: p('M-9,-7Q0,-13 9,-7Q12,1 6,8Q0,11 -6,8Q-12,1 -9,-7Z', '#51486a'),
 hip: skirt('#51486a', 45, 13, 25) + folds(45, 25, '#8d84a8', .55) + p('M-13.500,-11Q0,-7 13.500,-12V-6Q0,-1 -13.500,-5Z', '#6b5f86', 2), chest: l('M3,-29V-10', '#8d84a8', 1.6) + dots([[3, -27], [3, -20], [3, -13]], 1.7, '#fffaf0') + p('M-7,-40H11L15,-31L7,-29L3,-33L-3,-29L-9,-32Z', '#fffaf0', 2),
 head: skull('#f0c4a0') + face('open', 'up', 'smile', lash + blush) + hair.bun('#5a3626') + p('M-13,-17Q-13,-30 0,-31Q12,-31 13,-20Q0,-15 -13,-17Z', '#51486a') + p('M-23,-15Q-2,-23 23,-20Q25,-16 20,-14.500Q0,-17 -20,-10Q-25,-11 -23,-15Z', '#51486a', 2.4) + l('M-13,-20Q0,-24 13,-22', '#8d84a8', 3),
 hf: at(0, 0, 22, l('M-5,-4Q0,-14 5,-4', INK, 5) + l('M-5,-4Q0,-14 5,-4', '#c98b4a', 2.4) + p('M-13,-19H13V-10H-13Z', '#a8323a', 2.2) + n('M9,-17.500H12V-11.500H9Z', '#fff6e4') + p('M-11,-28H14V-19H-11Z', '#2f7a6a', 2.2) + n('M10,-26.500H13V-20.500H10Z', '#fff6e4') + p('M-13,-36H11V-28H-13Z', '#d9a03c', 2.2) + n('M7,-34.500H10V-29.500H7Z', '#fff6e4') + l('M-4,-36V-10M3,-36V-10', '#5a3626', 2.4))},
];

/* The selection screen follows this order: by category */
C.sort((a, b) => a.set - b.set);

/* Faces the game changes to, in place of the marked one */
const MOOD = {atk: face('open', 'cross', 'open'), hurt: l('M0,-2L6,4M6,-2L0,4M10,-2L16,4M16,-2L10,4', INK, 2.6) + MOUTH.open};

/* ---------- Light: every outlined shape gets a shadow behind and below and a lit edge in front and above ----------
   The game does the same in light(). `span` measures a path, `shift` moves it. */
const ARGS = {M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7, Z: 0};
function walk(d, dx = 0, dy = 0) {
  let x = 0, y = 0, sx = 0, sy = 0, out = '', b = [1e9, 1e9, -1e9, -1e9];
  const see = (u, v) => { b = [Math.min(b[0], u), Math.min(b[1], v), Math.max(b[2], u), Math.max(b[3], v)]; };
  for (const [, c, r] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const C = c.toUpperCase(), rel = c != C, v = (r.match(/-?\d*\.?\d+/g) || []).map(Number), k = ARGS[C];
    if (!k) { out += c; x = sx; y = sy; continue; }
    for (let i = 0; i < v.length; i += k) { const a = v.slice(i, i + k), ox = rel ? x : 0, oy = rel ? y : 0, mx = rel ? 0 : dx, my = rel ? 0 : dy;
      if (C == 'H') { x = ox + a[0]; a[0] += mx; } else if (C == 'V') { y = oy + a[0]; a[0] += my; }
      else if (C == 'A') { const px = x, py = y; x = ox + a[5]; y = oy + a[6]; see((px + x) / 2 - a[0], (py + y) / 2 - a[1]); see((px + x) / 2 + a[0], (py + y) / 2 + a[1]); a[5] += mx; a[6] += my; }
      else { for (let j = 0; j < k; j += 2) { see(ox + a[j], oy + a[j + 1]); if (j == k - 2) { x = ox + a[j]; y = oy + a[j + 1]; } a[j] += mx; a[j + 1] += my; } if (C == 'M' && !i) { sx = x; sy = y; } }
      see(x, y); out += c + a.map(q => +q.toFixed(2)).join(','); } }
  return {b, d: out}; }
const depth = d => { const {b} = walk(d), m = Math.min(b[2] - b[0], b[3] - b[1]); return m < 6 ? 0 : Math.min(5, m * .15); };
const SKY = '#fff1d0', BIG = 'M-400,-400H400V400H-400Z';
let clips = 0;
const light = svg => svg.split(/(<g class="f">.*?<\/g>)/s).map((q, i) => i % 2 ? q : q.replace(/<path d="([^"]*)" fill="(#[^"]*)" stroke="([^"]*)" stroke-width="([^"]*)"[^>]*\/>/g, (all, d, f, s, w) => {
  const z = depth(d); if (!z || s != INK) return all;
  const id = 'c' + (++clips);
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${f}"/><g clip-path="url(#${id})"><path d="${BIG + walk(d, z, -z * .8).d}" fill="${INK}" fill-rule="evenodd" opacity=".24"/><path d="${BIG + walk(d, -z * .55 - w / 2, z * .5 + w / 2).d}" fill="${SKY}" fill-rule="evenodd" opacity=".3"/></g><path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`; })).join('');

/* ---------- Hands and feet, hanging from the wrist and the ankle ---------- */
const fist = c => p('M-5,-5.500Q0,-7.500 5,-5.500Q9,-2 8.500,3Q8,9 1,9.200Q-6.500,9.500 -7.800,3.500Q-8.500,-2 -5,-5.500Z', c, 2.4) + l('M-3.300,8.300L-3.600,4.500M.8,8.800L.6,4.800M4.700,7.800L4.500,4.600', INK, 1.4) + p('M7.500,-3.500Q1.500,-3 -1,.2Q-1.500,3.200 1.500,3Q5,1.500 8.500,2', c, 1.7);
const boot = c => p('M-6,-7Q0,-8.500 6,-7L6.800,-2Q15.500,-1.500 17,3.500V7H-7.500Q-8,-1 -6,-7Z', c, 2.4) + n('M-7.300,4.300H17L17,7H-7.500Z', INK, .55) + l('M7,-1.500Q8.500,.5 11.500,.8', INK, 1.3);
/* The upper part of high boots */
const shaft = c => p('M-8.500,-14.500Q0,-12.500 8.500,-14.500L7.500,0H-7.500Z', c, 2.4) + l('M-7.800,-10.500Q0,-8.500 7.800,-10.500', INK, 1.3);
const sole = c => p('M-5,-6Q0,-7 5,-6Q6,-1 11,0Q16.500,1 16,4.500Q15.500,7 12,7H-5Q-8,6 -7,1Z', c, 2.4) + l('M11.500,6.200V3.800M14,5.800V3.600', INK, 1.2);

/* ---------- One figure, as SVG standing on y = 0 ---------- */
const go = (x, y, a, L) => [x + Math.sin(a * rad) * L, y + Math.cos(a * rad) * L];
/* A limb is a row of joints [x, y, half width]; the lit part is the same shape, smaller and moved to the light */
const bone = (a, b, m = 1, k = 0) => {
  const [x, y, r] = [a[0] + k * a[2] * .6, a[1] - k * a[2] * .8, a[2] * m], [X, Y, R] = [b[0] + k * b[2] * .6, b[1] - k * b[2] * .8, b[2] * m], t = Math.atan2(Y - y, X - x), c = Math.cos(t), s = Math.sin(t), q = (u, v) => u.toFixed(1) + ',' + v.toFixed(1);
  return `M${q(x - s * r, y + c * r)}A${q(r, r)} 0 0 1 ${q(x + s * r, y - c * r)}L${q(X + s * R, Y - c * R)}A${q(R, R)} 0 0 1 ${q(X - s * R, Y + c * R)}Z`; };
const pairs = (a, f) => a.slice(1).map((b, i) => f(a[i], b)).join('');
const limb = (a, c) => pairs(a, (u, v) => `<path d="${bone(u, v)}" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="miter"/>`) + n(pairs(a, (u, v) => bone(u, v)), c) + n(pairs(a, (u, v) => bone(u, v)), INK, .24) + n(pairs(a, (u, v) => bone(u, v, .76, .24)), c);
/* A band round a limb: rolled sleeve, trouser hem */
const band = (q, a, w, c) => at(q[0], q[1], -a, p(`M${-w},-2.500H${w}V2.500H${-w}Z`, c, 2));
function figure(ch) {
  const c = {...O, ...ch}, [ln, aF, eF, aB, eB, lF, kF, lB, kB] = c.pose, W = c.tw, aw = (c.aw || 1), lw = c.big ? 1.2 : 1;
  const dep = (a, b) => Math.cos(a * rad) * 23 + Math.cos(b * rad) * 24, hy = -Math.max(dep(lF, kF), dep(lB, kB)) - 6 - (c.lift || 0);
  const nk = go(0, hy, 180 - ln, 36), hand = c.hand || c.skin, bare = c.shoe == c.skin;
  const leg = (a, b, x) => {
    const k = go(x, hy, a, 23), f = go(k[0], k[1], b, 24), H = [x, hy, 7.3 * lw], K = [...k, 6.3 * lw], A = [...f, 5 * lw];
    return (c.calf ? limb([K, A], c.calf) + limb([H, K], c.leg) : limb([H, K, A], c.leg)) + (c.knee ? p(ci(k[0] + 2, k[1], 7.5), c.knee, 2.2) : '') + (c.big && !bare ? at(f[0], f[1], -b, shaft(c.shoe)) : '') + at(f[0], f[1], c.foot ? 0 : -b * .4, c.foot || (bare ? sole : boot)(c.shoe), c.foot ? 1 : c.big ? 1.14 : 1); };
  const sh = [nk[0] - 1, nk[1] + 7], sx = 6 * (W - 1), up = c.sleeve == 'none' ? c.skin : c.top, roll = c.roll || c.sleeve == 'none';
  const arm = (a, e, d) => {
    const s = [sh[0] + d * sx, sh[1]], el2 = go(s[0], s[1], a, 18), h = go(el2[0], el2[1], e, 18), S = [...s, 6.6 * aw], E = [...el2, 5.6 * aw], N = [...h, 4.3 * aw];
    const fst = at(h[0], h[1], -e, fist(hand), Math.sqrt(aw));
    const puff = c.puff ? at(...go(s[0], s[1], a, 5), -a, c.puff, Math.sqrt(aw)) : '';
    return {h, s: (c.wing ? limb([S, E], up) + at(el2[0], el2[1], -e, c.wing) : roll && up != c.skin ? limb([[...el2, 4.900 * aw], N], c.skin) + fst + limb([S, E], up) + band(go(el2[0], el2[1], a, 2), a, 6.8 * aw, up)
      : limb([S, E, N], up) + (c.cuff ? band(go(el2[0], el2[1], e, 9), e, 6.4 * aw, c.cuff) : up != c.skin ? band(go(el2[0], el2[1], e, 12), e, 5.4 * aw, up) : '') + fst) + puff}; };
  const F = arm(aF, eF, 1), B = arm(aB, eB, -1), hipAt = s => s ? at(0, hy, 0, W != 1 ? `<g transform="scale(${W} 1)">${s}</g>` : s) : '';
  const torso = at(0, hy, ln, `<g transform="scale(${W} 1)">${p('M-13,-30Q-9,-39 0,-39Q9,-39 13,-30L13,2Q0,7 -13,2Z', c.top)}${c.chest || ''}</g>`);
  const hd = at(nk[0] + 3, nk[1] - 13, ln * .3, c.head), hb = c.hb ? at(nk[0] + 3, nk[1] - 13, ln * .3, c.hb) : '';
  const held = (h, s) => s ? at(h[0], h[1], 0, s) : '';
  return light(`<g transform="translate(${c.dx || 0} 0)">` + `<g transform="scale(${c.S})"${c.ghost ? ' opacity=".94"' : ''}>` + (c.back || '') + (c.long ? '' : B.s) + held(B.h, c.hbk) + leg(lB, kB, -4 * W) + leg(lF, kF, 4 * W) + (c.cover || torso + hipAt(c.hip)) + hb + hd + held(F.h, c.hf) + F.s + '</g>' + (c.front || '') + '</g>'); }

module.exports = {C, O, MOOD, figure, at, fist, boot, shaft, sole, INK, SETS: ['From here', 'Who arrived', 'Who left', 'Legends']};
