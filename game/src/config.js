// Every tuning number and colour in one place. The page is a fixed
// 1280x720 board, scaled to the window, so no rule below depends on the
// screen size and a screenshot always shows the same board.

export const BOARD = { width: 1280, height: 720 };

export const PALETTE = {
  paper: '#f7f0dd',
  board: '#fffaf0',
  ink: '#2b2620',
  muted: '#7a6f5d',
  tile: '#ffffff',
  tileEdge: '#d8c9a3',
  chain: '#2e6f4e',
  chainFill: '#dff0e2',
  good: '#2e6f4e',
  bad: '#b3372e',
  hint: '#b8860b',
  accent: '#c96f2e',
  panel: '#efe4c8',
};

export const FONT = 'Georgia, "Times New Roman", serif';
export const SANS = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best total score is kept between visits (this browser only). */
export const BEST_KEY = 'compound-chain.best';
