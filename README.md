# Compound Chain

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=badge&utm_campaign=word-game-people-want-to-play)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/iwanr94/word-game-people-want-to-play/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=badge&utm_campaign=word-game-people-want-to-play)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/iwanr94/word-game-people-want-to-play/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=badge&utm_campaign=word-game-people-want-to-play)

Link words into a chain of compounds. A small, complete word game for the
make.fun bounty **Build a Word Game People Want to Play** ($100, top 10).

## The twist

Every word you play must follow the chain's tail and spell a real compound
word with it: SUN + LIGHT = SUNLIGHT, LIGHT + HOUSE = LIGHTHOUSE,
HOUSE + BOAT = HOUSEBOAT. Five links make a chain of six words — and a tile
that spells no compound costs a heart.

## How to play

- **Play:** click a tile, or press its number key **1–8**.
- **Score:** each link is 100 points, plus 25 more for every link in a row
  without a mistake. Finish a round with all three hearts for a +50
  flawless bonus.
- **Stuck?** press **H** for a hint (−25 points). **R** restarts the round.
- **Rounds:** five chains — SUN to SALE, BOOK to UP, STAR to HOUSE, SNOW to
  CATCHER, MOON to SALE. No two rounds share a chain.

## Play it

Serve `game/` with any static server and open `game/index.html` in desktop
Chrome — no install, no network. For local play:

```
node serve.ts        # serves game/ on http://localhost:8080
```

Or open the folder with any static server, for example
`python3 -m http.server` inside `game/`.

## Files

- `game/index.html` — the page shell
- `game/style.css` — the paper-and-ink look
- `game/src/main.js` — boot and the five-round flow
- `game/src/words.js` — the compound wordbook and the five rounds
- `game/src/chain.js` — the round rules: links, hearts, combo, score
- `game/src/render.js` — the title, play and end screens as DOM
- `game/src/input.js` — keyboard: 1–8 play, H hint, R restart
- `game/src/shots.js` — the `?shot=` scenes for screenshots
- `game/src/random.js` — the seeded shuffle behind `?seed=`
- `game/src/config.js` — tuning numbers and colours
- `main.ts` — the hand-in program: copies `game/` + `screenshots/` to
  `/output` and writes `dossier.json` with the vendored make.fun library
- `vendor/makefun-game.ts` — make.fun's dossier library, unchanged from the kit
- `screenshots/` — three real renders of the game in a browser
