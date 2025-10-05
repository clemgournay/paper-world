import { Game } from './classes/game.js';

(() => {
  const game = new Game();
  game.init();
  game.run();
})();