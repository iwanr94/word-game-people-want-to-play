// Input: number keys play tiles, H hints, R restarts, Space/Enter confirms.
// Clicks are wired by the renderer; this file only turns key presses into
// the same named actions, so keyboard and mouse can never disagree.

export const ACTION_TILE = 'tile';
export const ACTION_START = 'start';
export const ACTION_NEXT = 'next';
export const ACTION_AGAIN = 'again';
export const ACTION_HINT = 'hint';
export const ACTION_RESTART = 'restart';
export const ACTION_TITLE = 'title';

/** Turn a keydown event into an action, or null when the key does nothing. */
export function keyAction(event) {
  if (event.key >= '1' && event.key <= '8') {
    return { kind: ACTION_TILE, at: Number(event.key) - 1 };
  }
  if (event.key === 'h' || event.key === 'H') return { kind: ACTION_HINT };
  if (event.key === 'r' || event.key === 'R') return { kind: ACTION_RESTART };
  if (event.key === ' ' || event.key === 'Enter') return { kind: ACTION_START };
  if (event.key === 'Escape') return { kind: ACTION_TITLE };
  return null;
}

/** Listen for keys on `target` and hand each action to `onAction`. */
export function createInput(target, onAction) {
  target.addEventListener('keydown', (event) => {
    const action = keyAction(event);
    if (action) {
      event.preventDefault();
      onAction(action);
    }
  });
}
