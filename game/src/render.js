// The picture: every screen as plain DOM, painted from the round state.
// No rules here — chain.js owns those — only what the player sees.

import { HEARTS_PER_ROUND, LINKS_PER_ROUND } from './words.js';
import { chainEnd } from './chain.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

function heartsLine(hearts) {
  return '♥'.repeat(hearts) + '♡'.repeat(HEARTS_PER_ROUND - hearts);
}

function chainStrip(state) {
  const words = state.chain.map((word) => `<span class="link-word">${word}</span>`).join('<span class="link-plus">+</span>');
  const made = [];
  for (let i = 0; i + 1 < state.chain.length; i += 1) made.push(state.chain[i] + state.chain[i + 1]);
  const compounds = made.length > 0
    ? `<div class="compounds">Compounds made: ${made.map((word) => `<b>${word}</b>`).join(' · ')}</div>`
    : '<div class="compounds">No compounds yet — link your first word.</div>';
  return `<div class="chain">${words}</div>${compounds}`;
}

function handGrid(state, enabled) {
  return `<div class="hand">${state.hand.map((tile, at) => {
    const classes = ['tile'];
    if (tile.used) classes.push('used');
    if (state.hinted === tile.word) classes.push('hinted');
    return `<button type="button" class="${classes.join(' ')}" data-tile="${at}" ${enabled && !tile.used ? '' : 'disabled'}>
      <span class="tile-key">${at + 1}</span><span class="tile-word">${tile.word}</span>
    </button>`;
  }).join('')}</div>`;
}

function titleHtml(best) {
  return `<div class="screen title-screen">
    <h1>COMPOUND<br>CHAIN</h1>
    <p class="tagline">Link words into a chain of compounds.</p>
    <div class="rules">
      <h2>How to play</h2>
      <ol>
        <li><b>The twist:</b> every word you play must follow the chain's tail and spell a real compound word with it. SUN + LIGHT = SUNLIGHT. That is the whole game — five links make a chain.</li>
        <li><b>Play:</b> click a tile, or press its number key <b>1–8</b>. A tile that spells no compound costs one heart — you have three.</li>
        <li><b>Score:</b> each link is worth 100 points, plus 25 more for every link in a row without a mistake. Finish a round with all hearts for a +50 flawless bonus.</li>
        <li><b>Stuck?</b> press <b>H</b> for a hint (−25 points). <b>R</b> restarts the round.</li>
      </ol>
      <p class="twist">Five rounds, five chains — SUN to SALE, BOOK to UP, STAR to HOUSE, SNOW to CATCHER, MOON to SALE. No two rounds share a chain.</p>
    </div>
    <button type="button" class="big-button" data-action="start">▶ &nbsp;Start round 1</button>
    <p class="keys">Mouse or keyboard · 1–8 play a tile · H hint · R restart · Space starts</p>
    ${best > 0 ? `<p class="best">Best total score: <b>${best}</b></p>` : ''}
  </div>`;
}

function playHtml(state, total) {
  return `<div class="screen play-screen">
    <header class="topbar">
      <span>Round ${state.index + 1} of 5</span>
      <span class="hearts" title="Hearts left">${heartsLine(state.hearts)}</span>
      <span>Links ${state.links}/${LINKS_PER_ROUND}</span>
      <span>Score <b>${total}</b></span>
    </header>
    <p class="about">${state.about}</p>
    ${chainStrip(state)}
    <p class="feedback ${state.feedbackKind}">${state.feedback}</p>
    <p class="prompt">After <b>${chainEnd(state)}</b>, which tile links?</p>
    ${handGrid(state, true)}
    <div class="controls">
      <button type="button" data-action="hint">💡 Hint (−25)</button>
      <button type="button" data-action="restart">↺ Restart round (R)</button>
      <button type="button" data-action="title">☰ How to play</button>
    </div>
  </div>`;
}

function overHtml(state, total, best) {
  const title = state.won ? 'Chain complete!' : 'Chain broken';
  const chain = state.chain.join(' → ');
  return `<div class="screen over-screen">
    <h1>${title}</h1>
    <p class="chain-final">${chain}</p>
    <p class="result">${state.feedback}</p>
    <p class="score-line">Round score <b>${state.score}</b> · Total <b>${total}</b>${best > 0 ? ` · Best <b>${best}</b>` : ''}</p>
    ${state.won && state.index + 1 < 5
      ? '<button type="button" class="big-button" data-action="next">Next round ▶</button>'
      : '<button type="button" class="big-button" data-action="again">↺ Play again</button>'}
    <p class="keys">Space or Enter continues · R restarts this round</p>
  </div>`;
}

/** Paint `screen` for `state` into `root`, wiring clicks to `actions`. */
export function createRenderer(root) {
  function draw(state, screen, total, best, actions) {
    if (screen === SCREEN_TITLE) root.innerHTML = titleHtml(best);
    else if (screen === SCREEN_OVER) root.innerHTML = overHtml(state, total, best);
    else root.innerHTML = playHtml(state, total);
    root.querySelectorAll('[data-tile]').forEach((button) => {
      button.addEventListener('click', () => actions.onTile(Number(button.dataset.tile)));
    });
    root.querySelectorAll('[data-action]').forEach((button) => {
      button.addEventListener('click', () => actions.onAction(button.dataset.action));
    });
  }
  return { draw };
}
