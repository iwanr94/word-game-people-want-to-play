// The round itself: the chain, the hand, the score, and what each move does.
// No drawing here and no input here — this file only knows the rules.

import {
  COMBO_BONUS, FLAWLESS_BONUS, HEARTS_PER_ROUND, HINT_COST, LINK_POINTS,
  LINKS_PER_ROUND, ROUNDS, isCompound,
} from './words.js';

/** Shuffle a copy of `tiles` with the round's seeded random. */
function shuffledHand(tiles, random) {
  const hand = tiles.slice();
  for (let i = hand.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [hand[i], hand[j]] = [hand[j], hand[i]];
  }
  return hand.map((word) => ({ word, used: false, hinted: false }));
}

/** A fresh round state for round `index` (0-based), hand shuffled by `random`. */
export function createRound(index, random) {
  const round = ROUNDS[index % ROUNDS.length];
  return {
    index,
    about: round.about,
    chain: [round.start],
    hand: shuffledHand(round.tiles, random),
    links: 0,
    hearts: HEARTS_PER_ROUND,
    combo: 0,
    score: 0,
    hinted: null,
    feedback: `Link a word after ${round.start} to spell a compound.`,
    feedbackKind: 'info',
    over: false,
    won: false,
    flawless: true,
  };
}

/** The word at the chain's tail, the one the next tile must follow. */
export function chainEnd(state) {
  return state.chain[state.chain.length - 1];
}

/** The tiles the player may still pick. */
export function playableTiles(state) {
  return state.hand.filter((tile) => !tile.used);
}

/** The one tile that would link after the chain's end right now, if any. */
export function nextLink(state) {
  const end = chainEnd(state);
  return state.hand.find((tile) => !tile.used && isCompound(end, tile.word)) ?? null;
}

/**
 * Play the tile at hand position `at`. Returns nothing; the state carries
 * the result in its feedback, score, hearts and chain. A tile that spells
 * no compound with the chain's end costs a heart and breaks the streak.
 */
export function playTile(state, at) {
  if (state.over) return;
  const tile = state.hand[at];
  if (!tile || tile.used) return;
  const end = chainEnd(state);
  if (!isCompound(end, tile.word)) {
    state.hearts -= 1;
    state.combo = 0;
    state.flawless = false;
    state.feedback = `${end} + ${tile.word} is not a compound. Try another tile.`;
    state.feedbackKind = 'bad';
    if (state.hearts <= 0) {
      state.over = true;
      state.won = false;
      state.feedback = `Out of hearts. The chain stopped at ${state.links} of ${LINKS_PER_ROUND} links.`;
    }
    return;
  }
  tile.used = true;
  state.chain.push(tile.word);
  state.links += 1;
  state.combo += 1;
  const gained = LINK_POINTS + COMBO_BONUS * (state.combo - 1);
  state.score += gained;
  state.hinted = null;
  state.feedback = `${end} + ${tile.word} = ${end}${tile.word} ✓  +${gained} points`;
  state.feedbackKind = 'good';
  if (state.links >= LINKS_PER_ROUND) {
    state.over = true;
    state.won = true;
    if (state.flawless) state.score += FLAWLESS_BONUS;
    state.feedback = state.flawless
      ? `Chain complete — flawless! +${FLAWLESS_BONUS} bonus.`
      : 'Chain complete! Five links, one chain of compounds.';
  }
}

/** Spend points to light up one tile that links right now. */
export function useHint(state) {
  if (state.over || state.score < HINT_COST) return false;
  const tile = nextLink(state);
  if (!tile) return false;
  state.score -= HINT_COST;
  state.hinted = tile.word;
  state.feedback = `Hint (−${HINT_COST}): ${tile.word} links after ${chainEnd(state)}.`;
  state.feedbackKind = 'info';
  return true;
}
