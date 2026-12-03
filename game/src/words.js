// The wordbook: every compound this game accepts, and the five rounds.
// A link is valid only when END + TILE is one of these compounds, so the
// game never calls a made-up word a compound and never rejects a real one
// it lists. Each round's hand was checked by hand: from any chain end, at
// most one tile in the hand completes a listed compound, and every valid
// pick still leaves a way to finish the round's five links.

/** Every compound the game accepts, as END + TILE. */
export const COMPOUNDS = new Set([
  'SUNLIGHT', 'LIGHTHOUSE', 'HOUSEBOAT', 'BOATYARD', 'YARDSALE',
  'BOOKWORM', 'WORMHOLE', 'HOLEPUNCH', 'PUNCHLINE', 'LINEUP',
  'STARFISH', 'FISHHOOK', 'HOOKUP', 'UPTOWN', 'TOWNHOUSE',
  'SNOWMAN', 'MANPOWER', 'POWERHOUSE', 'HOUSEFLY', 'FLYCATCHER',
  'MOONLIGHT',
]);

/** True when putting `tile` after `end` spells a compound in the wordbook. */
export function isCompound(end, tile) {
  return COMPOUNDS.has(end + tile);
}

/**
 * One round: the word the chain starts from, the tiles in the player's
 * hand (the five that complete the round, plus three that fit nowhere),
 * and the one line that says what the round is about.
 */
export const ROUNDS = [
  {
    start: 'SUN',
    tiles: ['LIGHT', 'HOUSE', 'BOAT', 'YARD', 'SALE', 'PIANO', 'CLOUD', 'FROG'],
    about: 'Morning words: grow a chain out of the sun.',
  },
  {
    start: 'BOOK',
    tiles: ['WORM', 'HOLE', 'PUNCH', 'LINE', 'UP', 'PIANO', 'CLOUD', 'FROG'],
    about: 'Book words: from a bookworm to a line-up.',
  },
  {
    start: 'STAR',
    tiles: ['FISH', 'HOOK', 'UP', 'TOWN', 'HOUSE', 'PIANO', 'CLOUD', 'FROG'],
    about: 'Night words: from a starfish to a townhouse.',
  },
  {
    start: 'SNOW',
    tiles: ['MAN', 'POWER', 'HOUSE', 'FLY', 'CATCHER', 'PIANO', 'CLOUD', 'FROG'],
    about: 'Winter words: from a snowman to a flycatcher.',
  },
  {
    start: 'MOON',
    tiles: ['LIGHT', 'HOUSE', 'BOAT', 'YARD', 'SALE', 'PIANO', 'CLOUD', 'FROG'],
    about: 'Moon words: the sun chain, rebuilt by moonlight.',
  },
];

/** How many links finish a round (five links make six chain words). */
export const LINKS_PER_ROUND = 5;
/** Mistakes a round allows before it ends. */
export const HEARTS_PER_ROUND = 3;
/** Points for a link, and the extra for each step of a no-mistake streak. */
export const LINK_POINTS = 100;
export const COMBO_BONUS = 25;
/** Points a hint costs. */
export const HINT_COST = 25;
/** Bonus for finishing a round with all hearts left. */
export const FLAWLESS_BONUS = 50;
