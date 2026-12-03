// The screenshot scenes behind ?shot=howto|play|end. Each one plays the
// real rules forward from a fresh round: the play scene links twice and
// leaves the feedback of the second link on screen, the end scene links
// all five, so every frame is what a short game really looks like and the
// same seed always gives the same frame.

import { nextLink, playTile } from './chain.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** Link the chain forward `count` times, always taking the tile that links. */
function linkForward(state, count) {
  for (let i = 0; i < count; i += 1) {
    const tile = nextLink(state);
    if (!tile) break;
    playTile(state, state.hand.indexOf(tile));
  }
}

/**
 * Stage the named scene in `state` (howto, play or end; any other name is
 * howto) and return the screen to draw over it.
 */
export function stageShot(name, state) {
  if (name === 'play') {
    linkForward(state, 2);
    return { screen: SCREEN_PLAY };
  }
  if (name === 'end') {
    linkForward(state, 5);
    return { screen: SCREEN_OVER };
  }
  return { screen: SCREEN_TITLE };
}
