# Zaragata

A 2.5D arena fighting game in the style of Little Fighter: two fighters, a floor
with depth, crates to throw and special moves from short key combos. One plain
HTML/CSS/JavaScript file: no framework, no build step. Open
[index.html](index.html) in a browser to play. See [README.md](README.md) for the
controls and moves.

## Branch before you work

Create the branch before the first edit, not after. When a request will change
files here (code, `TODO.md`, docs), the first action is `git checkout -b <name>`
off `develop`, checking out and pulling `develop` first if `HEAD` isn't already
there.

- `<name>` is a plain `kebab-case-summary` prefixed with the task ID:
  `zar-2-tune-hit-feel`.
- Already on a branch other than `develop` or `main`: stay on it.
- Skip branching for read-only work.
- Don't ask permission: this rule *is* the standing authorization.

`develop` and `main` are the two long-lived branches. `develop` is where
everything in progress lands; `main` only moves on a deliberate release. The
`commit` agent ([.claude/agents/commit.md](.claude/agents/commit.md)) picks up
from a feature branch: commit, land on `develop`, delete the branch.

## Releases

`main` does not exist yet: it is created by the first release. A release is a
fast-forward of `main` to `develop` and a push, and only happens when the owner
asks for it ("release", "ship", "publish"). If `main` can't fast-forward, stop
and ask.

## Hotfixes

An urgent fix to something already published: branch `hotfix-<name>` off `main`
and land it on both `main` and `develop`.

## Task completion workflow

1. Make the change and commit it, with the task ID in the subject.
2. In the same commit, move the task to Done in `TASKS.md` and delete its
   `TODO.md` entry.
3. Then give the summary.

## Task IDs

Every task carries an ID `ZAR-<n>`, registered in [TASKS.md](TASKS.md), which
holds the next free number. Claim the ID when the task is written down. Never
renumber or reuse one.

## Commit messages

[Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):
`<type>[optional scope][!]: <description> (ZAR-<n>)`. The body says what was
wrong or missing, why this approach, what was rejected and how it was verified.

## Versions

There is no `package.json` and no version number. Git history is the record.

## Original characters only

The genre and the feel come from Little Fighter; the fighters, names, moves and
art must be our own. Never copy its characters, sprites or sounds.

## A Portuguese game

The cast, outfits, jobs, arenas and move names are Portuguese. Fighters' names must
be easy to say in English, and names of fighters and moves are never translated:
the translation goes next to them. The rules and the ideas are in
[CHARACTERS.md](CHARACTERS.md). Check an outfit against photographs before drawing
it.

## Character designs

[designs/characters.js](designs/characters.js) is the source of how every fighter
looks: SVG path strings hung on the game's own joints, in the game's units.
`node designs/build.js` writes them to `designs/svg/` and to one sheet,
`designs/cast.svg`, and copies the fighters marked `game: 1` into the `LOOK` block of
`index.html`, so the game stays one file. Never edit any of those by hand. A fighter in
the game has a `head` that takes the face, because the face changes when they attack or
are hurt. In a pose, keep the front hand clear of
the face.

## The game loop

The rules run in fixed steps of 1/60 s (`step()`), apart from drawing (`draw()`),
so all times in the code are in frames and the game plays the same on any screen.
`G` holds the whole state of a match. `x` runs along the street, `z` is depth
(0 at the wall, `ZM` at the front) and `y` is height above the floor. A hit needs
all three to line up.

## Tuning

- `HERO`: the fighters. Speeds, power (`pow` multiplies damage), the names of their
  two special moves, and `mv` for moves that differ from the common ones.
- `NAME`: what a special is called on the screen.
- `MV`: every move. Length, the frames that can hit, reach, height, damage,
  push, energy cost.
- Projectiles have their own damage, in `shoot()`.
- `LV`: the computer's three levels (reaction time and how often it blocks, hits,
  dodges and uses specials).

A new fighter needs an entry in `HERO`, moves in `MV`, poses in `pose()` and a design
with `game: 1` (see "Character designs"), in the same order as `HERO`. Much of the code still assumes exactly two fighters (`f.h` is
0 or 1, and the opponent is `1 - hero`), so a third one starts with that.

## Drawing and sound

No image or sound files. Fighters are drawn from joint angles (`pose()`), and the
game eases from one pose to the next, so a new animation is a line of numbers.
The scenery is painted once into off-screen canvases. `SFX` synthesizes every
sound with the Web Audio API, and the context is created on a click because
browsers refuse audio before one. The font comes from Google Fonts, with a
fallback when offline.

Anything new that moves on its own must stand still when `calm` is on (the device
asks for reduced motion).

## Input

Keys are read by position (`event.code`), so they work on any keyboard layout. A
special is block, then a direction, then hit within 45 frames; holding block also
counts. The page and storage key are named `zaragata`, since the owner's games may
share one browser origin.

## Tests

No automated suite. Open `index.html` and play the change, against the computer
and with two players. `window.zaragata` exposes the game to the console. To check
balance after touching `HERO`, `MV`, `shoot()` or the computer, run this there: 60
rounds of computer against computer, printing wins as `[Dora, Vasco]`.

```js
{ const z = zaragata, w = [0, 0];
  for (let r = 0; r < 60; r++) { z.set.hero = r % 2; z.match('demo');
    while (z.G.phase != 'ko') z.tickOnce();
    if (z.G.win >= 0) w[z.G.f[z.G.win].h]++; }
  console.log(w); }
```

It only says how the computer does with each fighter, not how people do. Results
move by several wins from one run to the next, so use 600 rounds before changing a
number: at 600, Dora and Vasco were 301 to 298.

## Comments

Comments record *why* and the numbers behind a decision, not a restatement of
the line below.

## Where decisions live

Commit bodies and code comments. `TODO.md`, `TASKS.md`, `CHANGELOG.md` and
`HISTORY.md` are the exceptions.
