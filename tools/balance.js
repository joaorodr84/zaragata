/* Plays everybody against everybody, computer against computer, with the real rules
   from index.html (no drawing), and reports who wins.

   node tools/balance.js                 200 rounds a pair on Normal, prints a summary
   node tools/balance.js --rounds 400 --level 2
   node tools/balance.js --write         also writes BALANCE.md and balance/
   node tools/balance.js --json x.json   also saves the raw results
   node tools/balance.js --tune 12       adjusts damage given and taken in 12 passes and
                                         writes the numbers into index.html

   A round has no draw by time in the game; here it stops at three minutes. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), os = require('os'), {fork} = require('child_process');
const ROOT = path.join(__dirname, '..'), PAGE = path.join(ROOT, 'index.html');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : isNaN(process.argv[i + 1]) ? true : +process.argv[i + 1]; };

/* A page that answers anything and shows nothing */
function load(seed) {
  const html = fs.readFileSync(PAGE, 'utf8'), src = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));
  const any = new Proxy(function () {}, {get: (t, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? function* () {} : any, set: () => true, apply: () => any, construct: () => any});
  let s = seed >>> 0; /* mulberry32, so that the same seed gives the same fights */
  const M = Object.create(Math, Object.getOwnPropertyDescriptors(Math)); M.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const g = {Math: M, document: any, localStorage: {getItem: () => null, setItem() {}}, matchMedia: () => ({matches: false}), addEventListener() {}, requestAnimationFrame() {}, ResizeObserver: function () { return any; }, Path2D: class { addPath() {} }, AudioContext: function () {}, innerWidth: 1200, devicePixelRatio: 1, console};
  g.self = g; vm.createContext(g); vm.runInContext(src, g); return g.zaragata; }

function duel(z, a, b, rounds, level, out) {
  for (let r = 0; r < rounds; r++) { /* change sides every round */
    const swap = r % 2; z.set.who = swap ? [b, a] : [a, b]; z.match('demo'); z.G.lv = level; z.G.quiet = 1;
    const f = z.G.f; let n = 0;
    while (z.G.phase != 'ko' && n < 10800) { z.tickOnce(); n++;
      for (const i of [0, 1]) if (f[i].st == 'atk' && f[i].t == 1 && (f[i].mv == 's1' || f[i].mv == 's2')) out.sp[f[i].h == a ? 0 : 1][+f[i].mv[1] - 1]++; }
    const w = z.G.phase == 'ko' && z.G.win >= 0 ? (z.G.win ^ swap) : n >= 10800 && f[0].hp != f[1].hp ? ((f[0].hp > f[1].hp ? 0 : 1) ^ swap) : -1;
    if (w < 0) out.draw++; else { out.win[w]++; out.left[w] += Math.max(0, f[w ^ swap].hp); }
    if (n >= 10800) out.long++;
    out.time += n / 60; } }

if (process.argv[2] == '--worker') {
  process.on('message', ({pairs, rounds, level, seed, tune}) => { const z = load(seed); if (tune) tune.forEach(([p, d], i) => { z.HERO[i].pow = p; z.HERO[i].def = d; });
    for (const [a, b] of pairs) { const o = {a, b, win: [0, 0], draw: 0, long: 0, time: 0, left: [0, 0], sp: [[0, 0], [0, 0]]}; duel(z, a, b, rounds, level, o); process.send(o); }
    process.send('done', () => process.exit(0)); });
} else main();

function play(z, rounds, level, seed, tune) {
  const N = z.HERO.length, pairs = []; for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) pairs.push([a, b]);
  const k = Math.max(1, os.cpus().length), res = [];
  return new Promise((ok, no) => { let left = k;
    for (let i = 0; i < k; i++) { const w = fork(__filename, ['--worker']);
      w.on('message', m => { if (m == 'done') { if (!--left) ok(res); } else res.push(m); }); w.on('error', no); w.on('exit', c => c && no(Error('worker stopped')));
      w.send({pairs: pairs.filter((_, j) => j % k == i), rounds, level, seed: seed + i * 7919, tune}); } }); }

function table(N, res) {
  const T = Array.from({length: N}, (_, i) => ({i, w: 0, l: 0, d: 0, time: 0, left: 0, sp: [0, 0], vs: Array(N).fill(null)}));
  for (const r of res) for (const s of [0, 1]) { const me = T[[r.a, r.b][s]], ot = [r.b, r.a][s]; me.w += r.win[s]; me.l += r.win[1 - s]; me.d += r.draw; me.time += r.time; me.left += r.left[s]; me.sp[0] += r.sp[s][0]; me.sp[1] += r.sp[s][1]; me.vs[ot] = (r.win[s] + r.draw / 2) / (r.win[0] + r.win[1] + r.draw); }
  for (const t of T) { t.n = t.w + t.l + t.d; t.rate = (t.w + t.d / 2) / t.n; }
  return T; }
/* Who is meant to be a little stronger: the bosses */
const AIM = {virato: .53, fonso: .53, nando: .52};
const pc = v => (v * 100).toFixed(1) + '%';

/* After every pass, so that stopping it early loses nothing */
function save(z, tune) {
  const txt = 'const TUNE={' + tune.map(([a, d], i) => `${z.HERO[i].id}:[${+a.toFixed(3)},${+d.toFixed(3)}]`).join(',').replace(/((?:[^\]]*\],){6})/g, '$1\n ') + '};';
    const html = fs.readFileSync(PAGE, 'utf8'); fs.writeFileSync(PAGE, html.replace(/(\/\* TUNE:start \*\/\n)[\s\S]*?(\n\/\* TUNE:end \*\/)/, (_, a, b) => a + txt + b));
}

async function main() {
  const rounds = arg('rounds', 200), level = arg('level', 1), seed = arg('seed', 1385), passes = arg('tune', 0), z = load(1), N = z.HERO.length;
  let tune = z.HERO.map(h => [h.pow, h.def]);
  for (let p = 0; p < passes; p++) {
    /* Normal and Hard count the same: a fighter can be fair on one and unbeatable on the other */
    const T = table(N, await play(z, arg('rounds', 40), 1, seed + p * 101, tune)), H = table(N, await play(z, arg('rounds', 40), 2, seed + p * 103, tune)); T.forEach((t, i) => { t.one = t.rate; t.two = H[i].rate; t.rate = (t.one + t.two) / 2; });
    const step = arg('step', .55) * Math.pow(.9, p);
    /* half of the correction goes to damage given, half to damage taken */
    tune = tune.map(([a, d], i) => { const e = T[i].rate - (AIM[z.HERO[i].id] || .5); return [a * Math.exp(-e * step), d * Math.exp(e * step)]; });
    const g = tune.reduce((s, t) => s + Math.log(t[0]) - Math.log(t[1]), 0) / N / 2; tune = tune.map(([a, d]) => [a * Math.exp(-g), d * Math.exp(g)]);
    const span = k => pc(Math.min(...T.map(t => t[k]))) + ' to ' + pc(Math.max(...T.map(t => t[k]))); console.log(`pass ${p + 1}: Normal ${span('one')}, Hard ${span('two')}`); save(z, tune); }
  if (passes) return;
  const t0 = Date.now(), res = await play(z, rounds, level, seed, tune), T = table(N, res), S = [...T].sort((a, b) => b.rate - a.rate), name = i => z.HERO[i].name;
  const best = t => t.vs.map((v, i) => [v, i]).filter(x => x[0] != null).sort((a, b) => b[0] - a[0]);
  for (const [k, t] of S.entries()) { const b = best(t); console.log(String(k + 1).padStart(2), name(t.i).padEnd(14), pc(t.rate).padStart(6), ` specials ${(t.sp[0] / t.n).toFixed(1)}/${(t.sp[1] / t.n).toFixed(1)}`, ` best ${name(b[0][1])} ${pc(b[0][0])}`, ` worst ${name(b[b.length - 1][1])} ${pc(b[b.length - 1][0])}`); }
  const all = res.map(r => Math.max(...r.win) / (r.win[0] + r.win[1])), tot = res.reduce((s, r) => s + r.win[0] + r.win[1] + r.draw, 0);
  const sum = {tot, draws: res.reduce((s, r) => s + r.draw, 0), long: res.reduce((s, r) => s + r.long, 0), sec: res.reduce((s, r) => s + r.time, 0) / tot, b55: all.filter(v => v <= .55).length, b60: all.filter(v => v <= .6).length, b65: all.filter(v => v <= .65).length, max: Math.max(...all), pairs: res.length};
  console.log(JSON.stringify(sum), ((Date.now() - t0) / 1000).toFixed(0) + ' s');
  if (process.argv.includes('--json')) fs.writeFileSync(process.argv[process.argv.indexOf('--json') + 1], JSON.stringify({T, sum, names: z.HERO.map(h => h.name)}));
  if (process.argv.includes('--write')) { const hr = arg('hard', 100), H = table(N, await play(z, hr, 2, seed + 5, tune)); report(z, S, T, H, sum, res, rounds, hr, best, name); console.log('Hard: ' + pc(Math.min(...H.map(t => t.rate))) + ' to ' + pc(Math.max(...H.map(t => t.rate)))); }
}

function report(z, S, T, H, sum, res, rounds, hr, best, name) {
  const date = new Date().toLocaleDateString('pt-PT', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Lisbon'}), nf = v => v.toLocaleString('en-US'), dir = path.join(ROOT, 'balance');
  const margin = 1.96 * Math.sqrt(.25 / S[0].n), pm = 1.96 * Math.sqrt(.25 / rounds), G = ['From here', 'Who arrived', 'Who left', 'Legends'];
  const hard = res.map(r => { const a = r.win[0] >= r.win[1] ? 0 : 1; return {w: [r.a, r.b][a], l: [r.b, r.a][a], v: (r.win[a] + r.draw / 2) / (r.win[0] + r.win[1] + r.draw)}; }).sort((x, y) => y.v - x.v);
  const cnt = v => hard.filter(q => q.v <= v).length, share = n => `${n} (${(100 * n / hard.length).toFixed(0)}%)`;
  let m = `# Balance

Everybody against everybody, computer against computer, with the real rules of the game.
Written by \`node tools/balance.js --write\` on ${date}. Do not edit by hand.

- **Rounds:** ${nf(sum.tot)} on Normal (${rounds} for each of the ${res.length} pairings, half from each side), and ${nf(res.length * hr)} on Hard.
- **Win rates on Normal:** from ${pc(S[S.length - 1].rate)} (${name(S[S.length - 1].i)}) to ${pc(S[0].rate)} (${name(S[0].i)}). 50% is perfectly even.
- **Margin of error:** about ±${(margin * 100).toFixed(1)} points for a fighter and ±${(pm * 100).toFixed(0)} for a single pairing, so small differences mean nothing.
- **Average round:** ${sum.sec.toFixed(0)} seconds. Double knock-outs: ${sum.draws}. Rounds that hit the three minute limit: ${sum.long}.

This says how the computer does with each fighter, not how people do. Fighters whose
strength is timing, such as Iara's *Ginga*, may be stronger in good hands, and people
learn to avoid tricks that always work on the computer.

## Ranking

| # | Fighter | Group | Wins on Normal | Won-lost | Wins on Hard | Specials a round (first / second) | Life left when winning | Best against | Worst against |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
`;
  S.forEach((t, k) => { const b = best(t), w = b[b.length - 1]; m += `| ${k + 1} | **${name(t.i)}** | ${G[z.LOOK[t.i].set || 0]} | ${pc(t.rate)} | ${nf(t.w)}-${nf(t.l)} | ${pc(H[t.i].rate)} | ${(t.sp[0] / t.n).toFixed(1)} / ${(t.sp[1] / t.n).toFixed(1)} | ${(t.left / t.w).toFixed(0)}% | ${name(b[0][1])} ${(b[0][0] * 100).toFixed(0)}% | ${name(w[1])} ${(w[0] * 100).toFixed(0)}% |\n`; });
  m += `
## Pairings

How often the stronger of the two wins:

| The stronger one wins at most | Pairings |
| --- | --- |
| 55% (even) | ${share(cnt(.55))} |
| 60% | ${share(cnt(.6))} |
| 65% | ${share(cnt(.65))} |
| 70% | ${share(cnt(.7))} |
| ${(hard[0].v * 100).toFixed(0)}% (the worst) | ${share(hard.length)} |

The fifteen most lopsided:

| Winner | Loser | Wins |
| --- | --- | --- |
${hard.slice(0, 15).map(q => `| ${name(q.w)} | ${name(q.l)} | ${pc(q.v)} |`).join('\n')}

Every pairing is in [balance/matchups.csv](balance/matchups.csv): the row's win rate
against the column. The ranking is in [balance/fighters.csv](balance/fighters.csv).

## How it is kept even

Each fighter has two numbers in \`TUNE\`, in \`index.html\`: damage given and damage taken.
\`node tools/balance.js --tune 9 --rounds 24\` plays tournaments on Normal and Hard and
nudges both numbers until the average of the two meets. Moves that were too strong or too weak
were changed first, so the numbers stay between ${Math.min(...z.HERO.map(h => Math.min(h.pow, h.def))).toFixed(2)} and ${Math.max(...z.HERO.map(h => Math.max(h.pow, h.def))).toFixed(2)}. Fonso, Virato and Nando Pessoas are aimed slightly above
50% because they are bosses.
`;
  fs.mkdirSync(dir, {recursive: true}); fs.writeFileSync(path.join(ROOT, 'BALANCE.md'), m);
  fs.writeFileSync(path.join(dir, 'matchups.csv'), 'fighter,' + T.map(t => name(t.i)).join(',') + '\n' + T.map(t => name(t.i) + ',' + t.vs.map(v => v == null ? '' : v.toFixed(3)).join(',')).join('\n') + '\n');
  fs.writeFileSync(path.join(dir, 'fighters.csv'), 'rank,fighter,win_rate_normal,won,lost,double_ko,win_rate_hard,first_special_per_round,second_special_per_round,life_left_when_winning,average_seconds,damage_given,damage_taken\n' + S.map((t, k) => [k + 1, name(t.i), t.rate.toFixed(4), t.w, t.l, t.d, H[t.i].rate.toFixed(4), (t.sp[0] / t.n).toFixed(2), (t.sp[1] / t.n).toFixed(2), (t.left / t.w).toFixed(1), (t.time / t.n).toFixed(1), z.HERO[t.i].pow, z.HERO[t.i].def].join(',')).join('\n') + '\n');
}
