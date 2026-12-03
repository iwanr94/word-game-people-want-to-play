// Boot and the game flow: five rounds, a title screen before the first and
// an end screen after each. The round state lives in chain.js, the picture
// in render.js, the keys in input.js.
//
// ?seed=N fixes the hand shuffles. ?shot=howto|play|end (with &seed=N)
// stages that scene instead of running the game, paints it twice and sets
// window.__shotReady for a screenshot.

import { BEST_KEY } from './config.js';
import { createRandom } from './random.js';
import { createRound, playTile, useHint } from './chain.js';
import { createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const root = document.getElementById('app');
const status = document.getElementById('status');
const random = createRandom(seed);
const renderer = createRenderer(root);

let screen = SCREEN_TITLE;
let round = createRound(0, random);
let total = 0;
let best = readBest();

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function announce(message) {
  status.textContent = message;
}

/** Play hand tile `at`, then settle the round when it ends. */
function playTileAt(at) {
  if (screen !== SCREEN_PLAY) return;
  playTile(round, at);
  if (round.over) {
    total += round.score;
    if (total > best) {
      best = total;
      saveBest(best);
    }
    screen = SCREEN_OVER;
    announce(round.won ? `Round complete. Total ${total}.` : `Round over. Total ${total}.`);
  } else {
    announce(round.feedback);
  }
  draw();
}

/** Start the next round, or go back to the title when the run is over. */
function advance() {
  if (screen === SCREEN_TITLE) {
    screen = SCREEN_PLAY;
    announce(`Round ${round.index + 1}. ${round.about}`);
  } else if (screen === SCREEN_OVER) {
    if (round.won && round.index + 1 < 5) {
      round = createRound(round.index + 1, random);
      screen = SCREEN_PLAY;
      announce(`Round ${round.index + 1}. ${round.about}`);
    } else {
      round = createRound(0, random);
      total = 0;
      screen = SCREEN_TITLE;
      announce('Compound Chain. Press Space or click to start.');
    }
  }
  draw();
}

function doAction(action) {
  if (action === 'start' || action === 'next') {
    advance();
    return;
  }
  if (action === 'again') {
    round = createRound(0, random);
    total = 0;
    screen = SCREEN_TITLE;
    announce('Compound Chain. Press Space or click to start.');
    draw();
    return;
  }
  if (action === 'hint' && screen === SCREEN_PLAY) {
    if (useHint(round)) announce(round.feedback);
    draw();
    return;
  }
  if (action === 'restart' && screen === SCREEN_PLAY) {
    round = createRound(round.index, random);
    announce(`Round ${round.index + 1} restarted.`);
    draw();
    return;
  }
  if (action === 'title') {
    screen = SCREEN_TITLE;
    announce('Compound Chain. Press Space or click to start.');
    draw();
  }
}

function draw() {
  renderer.draw(round, screen, total, best, {
    onTile: (at) => playTileAt(at),
    onAction: (action) => doAction(action),
  });
}

function runShot(name) {
  const scene = stageShot(name, round);
  let painted = 0;
  function paint() {
    const shotTotal = name === 'howto' ? 0 : round.score;
    renderer.draw(round, scene.screen, shotTotal, best, { onTile: () => {}, onAction: () => {} });
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  createInput(document, (action) => {
    if (action.kind === 'tile') playTileAt(action.at);
    else doAction(action.kind);
  });
  announce('Compound Chain. Press Space or click to start.');
  draw();
}

if (shot) runShot(shot);
else runGame();
