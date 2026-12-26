# Zaragata

A 2.5D arena fighting game in the style of Little Fighter: thirty-two fighters, a floor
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
and ask. Railway deploys from `main`, so a release is what publishes.

## Hosting

The same way as Sem Travões and FlipStack. Address:
https://jogar.deficientezinho.pt/zaragata/ (not live until ZAR-15 is done).

- A Railway service, in the same project as the other games, runs `server.js`. It serves
  only `index.html` and `favicon.ico`, and answers `/healthz`. It uses its generated `*.up.railway.app`
  domain, never a custom one.
- A Cloudflare Worker named `jogar` (in no repo, it serves all the games) forwards
  `/zaragata/` to that service and takes the prefix off. A game is a line in its `GAMES`
  list.
- Links in the page must stay relative. A new file that the page loads must also be added
  to `server.js`, or it answers 404 when hosted.
- To check it: `PORT=4123 node server.js` and open `localhost:4123`.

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

`package.json` is there only so that Railway knows how to start `server.js`: it has no
dependencies and no version number. Git history is the record.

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
`designs/cast.svg`, and copies all of them into the `LOOK` block of `index.html`, so the
game stays one file. Never edit any of those by hand. `face()` marks the face inside a
head, because the game changes it when they attack or are hurt; `mood` gives a fighter faces of
their own for that, and `wing` and `foot` replace the hand and the shoe (only Galo has them); `puff` is a full sleeve (Camila). In a pose, keep the front hand clear of
the face.

The owner likes this style: round heads, big eyes, short bodies, thick lines. Improve the
drawing, never the proportions; he turned down sharper faces, taller bodies and shapes without
outlines. Light comes by itself: every shape with an `INK` outline gets a shadow behind and a
lit edge in front, so do not paint them into a design. `light()` in the designs and `lit()` in
the game must do the same, and so must the two versions of `limb`. The game paints each piece
once and stamps it (`stamp()`); new pieces of a fighter must go through `piece()`.

## Logo

An angular rooster: beige or near-black body, red comb, green beak, with the name in brush
letters. `node brand/build.js` writes every version to `brand/` (`logo/` is the rooster,
`wordmark/` the name, `combined/` both, `favicon/` the small sizes) and copies the browser
icon and the logo of the page into the `ICON` and `LOGO` blocks of `index.html`; never edit
those by hand. The PNGs are the SVGs rendered
at twice their size.

- Beige rooster on dark is the main one; the dark rooster is for light grounds. Never an
  outline around it: the owner turned that down.
- The transparent versions keep the full size and margin of the ones with a background.
  Never crop them. Not on red, green or mid tones, where the comb or the beak is lost.
- `favicon` is a drawing of its own, with a bigger beak and eye, for 48 pixels and under. The page
  uses the beige one; `favicon-alternative`, with the dark rooster, is not connected.

## The game loop

The rules run in fixed steps of 1/60 s (`step()`), apart from drawing (`draw()`),
so all times in the code are in frames and the game plays the same on any screen.
`G` holds the whole state of a match. `x` runs along the street, `z` is depth
(0 at the wall, `ZM` at the front) and `y` is height above the floor. A hit needs
all three to line up.

## Tuning

- `KIT`: the fighters, by the `id` of their design. Style, walking and running speed and
  the two specials. The comment above it explains every field.
- `STYLE`: how a fighter hits (`pole`, `blade`, `fist`, `kick`, `heavy`), as changes to
  the common moves in `MV`.
- `put()`: anything that flies, waits or lies on the floor. `eff()`: what a fighter is
  under for a while (`slow`, `fast`, `rev`, `angry`, `arm`, `copy`, `hide`, `rage`, `roar`, `fog`, `roast`).
- `AN`: the pose of each kind of special. `ART`: the drawings of what is thrown.
- `LV`: the computer's three levels (reaction time and how often it blocks, hits, dodges
  and uses specials). `use`, `when` and `r` in each special tell it when to use them.
- `TUNE`: damage given and taken by each fighter. Never by hand: see "Balance".

A new fighter needs a design, an entry in `KIT` and, if the specials are of a new kind, a
pose in `AN` and a drawing in `ART`. The selection screen fills itself.

## Balance

Nobody may beat everybody. `node tools/balance.js` plays all the pairings with the rules
in `index.html` and no drawing. After any change to a fighter, a move or the computer:

1. `node tools/balance.js --rounds 20`, then the same with `--level 2` for Hard (a minute
   each). If someone is outside 40% to 60%, change the move first.
2. `node tools/balance.js --tune 7 --rounds 24` (some ten minutes) writes `TUNE`, counting
   Normal and Hard the same.
3. `node tools/balance.js --rounds 200 --write` (ten to fifteen minutes) writes
   [BALANCE.md](BALANCE.md) and `balance/`. Commit them with the change.

Aim for every fighter between 42% and 58% on both levels and, on Normal, no pairing
beyond about 80%. Tuning Normal alone is not enough: the first time, Alma was at 49% there
and won 82% on Hard.

## Drawing and sound

No image or sound files. Fighters are drawn from joint angles (`pose()`), and the
game eases from one pose to the next, so a new animation is a line of numbers.
The scenery is painted once into off-screen canvases, by day, and then darkened by `night()`,
which also adds the lights: another hour is another colour there. `SFX` synthesizes every
sound with the Web Audio API, and the context is created on a click because
browsers refuse audio before one. The font comes from Google Fonts, with a
fallback when offline.

Anything new that moves on its own must stand still when `calm` is on (the device
asks for reduced motion).

## Screens

`data-s` on the body says which of the two full screens shows: `menu` (choose the fighters)
or `fight`. Pause, the end of the match and the keys are `<dialog>` panels on top. In the
code the menu is the mode `demo`: nothing is fought or drawn there but the two fighters.

- Near-black, beige, red for the first side and green for the second, slanted edges, Barlow
  Condensed. No rounded corners, no bright backgrounds: the owner found that childish.
- The stage fills the window. The view is always 960 units wide (720 on an upright phone),
  because the width changes the balance: a taller window shows more sky, a wider one less.
- Look at a change at 1280×720, 1024×768, 1920×1080, and 390×844 and 844×390 with touch.

## Input

Keys are read by position (`event.code`), so they work on any keyboard layout. A
special is block, then a direction, then hit within 45 frames; holding block also
counts. The page and storage key are named `zaragata`, since the owner's games may
share one browser origin.

## Tests

No automated suite. Open `index.html` and play the change, against the computer
and with two players. `window.zaragata` exposes the game to the console. The simulator
in "Balance" also finds crashes, since it plays every special of every fighter.

## Comments

Comments record *why* and the numbers behind a decision, not a restatement of
the line below.

## Where decisions live

Commit bodies and code comments. `TODO.md`, `TASKS.md`, `CHANGELOG.md` and
`HISTORY.md` are the exceptions.
