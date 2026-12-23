# Building Zaragata

**Project report · 23 December 2026**

This is not [CHANGELOG.md](CHANGELOG.md): it is the engineering story, grouped
by era.

## Era 1: Two fighters and a terrace

*In plain words: the idea of a game like Little Fighter became a small fight that
can be played, to find out whether it is fun before spending time on art.*

- The game was built outside this repository, then imported whole in its first
  commit.
- Fighters are drawn from joint angles in code. Hand-drawn sprites were left out:
  each fighter would need dozens before the first punch could be tried.
- Online play was left out of the first version; two players share a keyboard.
- The fighters are two new characters. The Deficientezinho world comes later.
- The computer hardly ever used Brasa's uppercut (3 times in 60 rounds), because
  it always chose a punch at that distance. Giving it the choice raised that to
  42, and Brasa's wins to 45 of 60, so Brasa's power went from 1.08 to 0.96 and
  the ember from 10 to 9 damage. That left it at 36 to 24.
- The owner chose the direction: a Portuguese game, with traditional outfits, jobs
  and places. Twelve character ideas were written down before drawing any,
  then ten more: foreigners living in Portugal and Portuguese from abroad,
  and eight legends with names close to those of historical figures.
- All thirty were drawn as paths on the game's own joints instead of as separate
  pictures, so a drawing can move into the game without being redrawn.
- Dora and Vasco replaced Brasa and Maré. A script copies their drawings into the page,
  so the game is still one file. Their tools became real weapons: hits reach about 30
  further, and the computer was taught to keep that distance.
- Dora won 182 of the first 300 rounds, so her power went from 1 to 0.95: 301 to 298
  in 600.
- Not yet checked: how it feels to play, the sound, and the touch controls on a
  real device.
