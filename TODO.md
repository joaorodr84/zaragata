# zaragata TODO

The active backlog. Every item carries a `ZAR-<n>` ID registered in
[TASKS.md](TASKS.md), and leaves this file in the commit that closes it.
Priorities run from `[P1]` (do next) to `[P4]` (parked).

## [P1] ZAR-2: Tune how the hits feel and the computer's levels

Only a person can judge this. Play each level and two players, and note: do the
punches feel satisfying, are the specials easy to pull off, is Normal too easy or
too hard, and how do the sounds come across. The numbers are in `MV`, `LV` and
`hurt()` (the freeze and shake on impact).

## [P1] ZAR-8: Choose and build the first Portuguese fighters

Needs from the owner: who comes first, from [CHARACTERS.md](CHARACTERS.md). The
suggestion is Dora and Vasco in place of Brasa and Maré, since most of the moves
carry over, then Tino and Zeca, then Fernanda and Kiran,
with Virato as the first boss. More than two fighters also needs a choice of
opponent (see "Tuning" in [CLAUDE.md](CLAUDE.md)). The drawings are in
[designs/](designs) and use the same skeleton as the game: `body()` has to learn to
draw them, with `new Path2D(d)` for each path.

## [P2] ZAR-9: Portuguese arenas

Start with the home of each fighter built in ZAR-8. The list is in
[CHARACTERS.md](CHARACTERS.md). The terrace with the bridge is already one. Needs
`near`, `far` and `sky` to become a set per arena, and a way to choose.

## [P2] ZAR-10: Play in Portuguese or English

Every text in both languages, with a button to switch. Fighters' and moves' names
stay in Portuguese in both; jobs and the line under each move are translated.

## [P2] ZAR-3: Even out Brasa and Maré

In 60 rounds of computer against computer, Brasa won 36 and Maré 24, and 41 to 19
in a second run. If ZAR-8 replaces them first, do this for the new pair. Use a longer
run than 60, since results move by several wins each time, and what people find
in ZAR-2.

## [P2] ZAR-4: Check that the name Zaragata is free

Search the app stores, itch.io and the web for games with the same name before
the first release.

## [P2] ZAR-5: Check the touch controls on a real phone and tablet

So far only the layout was checked, on an emulated phone. Try the stick, running
at its edge, holding block, both special buttons, and the sound after the first
tap.

## [P3] ZAR-6: Fighters from the Deficientezinho world

The main cast is Portuguese (ZAR-8), so these would be guests. Needs
from the owner: who fights, and with which moves. In the code, it starts with
allowing more than two fighters and a choice of opponent (see "Tuning" in
[CLAUDE.md](CLAUDE.md)).
