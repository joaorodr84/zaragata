# zaragata TODO

The active backlog. Every item carries a `ZAR-<n>` ID registered in
[TASKS.md](TASKS.md), and leaves this file in the commit that closes it.
Priorities run from `[P1]` (do next) to `[P4]` (parked).

## [P1] ZAR-25: The final cast

The owner is choosing. Out so far: Tino, Zeca, Gaspar, Luz, Eddie, Paco, Fonso, Bastian, Inez,
Maria Fontes, Ze Povo. Keep their designs and moves somewhere, in case they come back. Women
offered for the legends: Lou (first woman pilot), Rosa Barro (potter), Bianca (chemist), Carola
(surgeon). Then balance everybody once and take ZAR-23 to `develop` with it.

## [P1] ZAR-23: Camila and the legends

Done and playable. **Left:** the full balance, together with ZAR-25. On her own she wins 46% on
Normal and Hard.

## [P2] ZAR-24: Legends without stone or bronze

The owner does not like the statue idea. Camos (and Fonso, Bastian and Inez, if they come back)
need normal skin and clothes.

## [P1] ZAR-15: Put the game online

At https://jogar.deficientezinho.pt/zaragata/. The server is ready in the repository.
**Left:**

- The first release, which creates `main`.
- Owner: a new service on Railway from this repository, branch `main`, with a generated
  domain.
- Owner: a `zaragata` line with that domain in the `GAMES` list of the `jogar` Worker.
- Check the address, with and without the final slash, on a computer and a phone.
- Afterwards: the address in [README.md](README.md), and the game on the website.

## [P1] ZAR-2: Tune how the hits feel and the computer's levels

Only a person can judge this. Play each level and two players, and note: do the
punches feel satisfying, are the specials easy to pull off, is Normal too easy or
too hard, and how do the sounds come across. The numbers are in `MV`, `LV` and
`hurt()` (the freeze and shake on impact). With thirty-one fighters, note also who is boring,
who is confusing and whose specials feel unfair: the simulator cannot say.

## [P2] ZAR-9: Portuguese arenas

Start with the home of each fighter in the game: Apúlia beach and the village oven. The list is in
[CHARACTERS.md](CHARACTERS.md). The terrace with the bridge is already one. Needs
`near`, `far` and `sky` to become a set per arena, and a way to choose.

## [P2] ZAR-10: Play in Portuguese or English

Every text in both languages, with a button to switch. Fighters' and moves' names
stay in Portuguese in both; jobs and the line under each move are translated.

## [P2] ZAR-4: Check that the name Zaragata is free

Search the app stores, itch.io and the web for games with the same name before
the first release.

## [P2] ZAR-5: Check the touch controls on a real phone and tablet

So far only the layout was checked, on an emulated phone. Try the stick, running
at its edge, holding block, both special buttons, and the sound after the first
tap.

## [P3] ZAR-6: Fighters from the Deficientezinho world

The main cast is Portuguese (ZAR-7), so these would be guests. Needs
from the owner: who fights, and with which moves. How to add a fighter is in
"Tuning" in [CLAUDE.md](CLAUDE.md).

## [P4] ZAR-14: Make the legends bosses to unlock

Now anybody can choose them. The idea in [CHARACTERS.md](CHARACTERS.md) is that they are
statues who climb down, met as bosses and unlocked by beating them. Needs a mode with a
sequence of opponents, and progress saved in the browser.
