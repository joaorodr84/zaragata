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

## Era 2: Thirty fighters, and nobody unbeatable

*In plain words: the whole cast entered the game with sixty specials, and a machine
played more than 130,000 rounds to make sure nobody beats everybody.*

- Specials are built from a few pieces (a strike, a thing in the arena, an effect), so a
  new fighter is mostly a line of numbers. Sixty separate functions were rejected.
- `tools/balance.js` runs the rules of `index.html` without drawing. A copy of the rules
  was rejected, because it would drift from the game.
- In the first tournament win rates went from 24% (Xavier) to 84% (Nando Pessoas).
- Tuning only on Normal gave 48% to 53% there, but on Hard Alma won 82% and Kiran 33%.
  Two rules changed: only plain hits give energy, since whoever shot most never ran out,
  and special strikes wear a guard down twice as fast, since Hard blocked them all.
- Tuned on both levels together: 43% to 57% on Normal, 43% to 56% on Hard. Closer on one
  level alone was possible, and turned down.
- The simulator also found a crash: a counter could knock down an attacker in the middle
  of their own move.
- Not yet checked: how it feels to play, the sound, and the touch controls on a
  real device.

## Era 3: Keys that anybody can change

*In plain words: every key in the game can now be chosen, for people who cannot
reach the old ones or who play with an assistive device.*

- The list of controls on the page is where keys are set: two for every action of each
  player, plus pause and start or rematch.
- The two specials can have a key of their own, unset by default, so block, direction,
  hit is no longer the only way on a keyboard.
- No key is kept back to cancel, so that Esc and Tab can be chosen too: clicking
  elsewhere gives up, and a button removes a key.
- Checked in headless Chrome with dispatched key events. Not yet tried on a physical
  keyboard or with an assistive device.

## Era 4: A rooster joins

*In plain words: the painted rooster of Barcelos became the thirty-first fighter, and the
first who is not a person.*

- The owner asked for him, with a crow as a shockwave and a second power out of the legend.
  Two were offered: rising from the roasting dish, or turning a hit back on whoever gave
  it. He chose the first; the other is kept in [CHARACTERS.md](CHARACTERS.md).
- Rising is part of a normal special and paid for with its energy, so whoever plays him
  chooses between using it and saving for it. Bastian also comes back, but has to prepare it.
- He kept the common skeleton: wings replace the forearms, claws replace the shoes, and a
  beak replaces the mouth when he attacks or is hurt. A separate body was not needed.
- At first he won 60.6% on Normal, so the crow went from 12 to 11 damage before everybody
  was tuned again: 43.0% to 55.5% on Normal, 43.5% to 57.4% on Hard, Galo at 53.5% on Normal.
- The simulator plays single rounds, and he rises once per match, so in a best of three he
  should be a little weaker than these numbers say.

## Era 5: A run that carries into the jump

*In plain words: a running jump now goes forward even if the direction is let go just
before jumping, which is the natural thing to do.*

- A running jump went straight up unless the direction was still held on the very frame
  of the jump. The run now carries into a jump for 15 frames: at full speed while still
  held that way, at a slower one when let go or reversed.
- Fighters can also turn in the air, which changes where they face and kick but not where
  they are going.
- In headless Chrome with two players, letting go before the jump moved 0 units before and
  152 now; holding moves about 310, and a standing jump stays in place.
- It changes a move everybody has, so all thirty-one were tuned again. Over 200 rounds a
  pair, Normal runs from 42.9% (Alma) to 56.7% (Kiran) and Hard from 42.9% to 58.8%. The
  worst pairing is 83%.

## Era 5: A face for the game

*In plain words: after four rounds of ideas, the game got its logo, a rooster in the
colours of the Portuguese flag.*

- The first round was turned down as childish and too complex. The next ones followed
  Little Fighter and Street Fighter: few shapes, few colours, slanted brush letters.
- The flag is only in the colours. Its shield, castles and halves were tried, and the
  owner took the rooster from the last of them.
- On light grounds a beige rooster needed an outline, which the owner did not like. A
  near-black body solved it without one, and is closer to the real Barcelos rooster.
- At 16 pixels the beak vanished, so the browser icon is a separate, simpler drawing.
- The logo sits on a dark panel at the top of the game, because the comb and the beak are
  lost on the blue of the page.

## Era 6: Out goes the cartoon page

*In plain words: the bright blue page with a game in the middle became two full screens, one
to choose the fighters and one for the fight, at night.*

- Four looks were drawn before touching the game: fight night, old poster, tile wall and
  village party. The owner took the first for choosing and for the life bars, and the last
  for the fight.
- The terrace is still painted by day and then darkened, so the drawing was not redone.
- The rules did not change: the same fights come out of the simulator before and after.
- Full screen would have shown more of the street on wide windows, and that changes who
  wins. The view kept its width; what changes with the window is how much sky there is.

## Era 7: The same people, better drawn

*In plain words: the fighters kept their round heads and big eyes, and got light, shadow, hands
and shoes.*

- Three other styles were drawn first: sharper faces, taller bodies, and shapes without
  outlines. The owner preferred the one the game already had, and asked for better quality.
- So nothing about who they are changed. The light is worked out from the shapes, so every
  outfit got it without being redrawn.
