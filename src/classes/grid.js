import { Block } from './block.js';

export class Grid {
  
  constructor(game, size = 10) {
    this.game = game;
    this.size = size;
    this.offset = -((this.size / 2) - 0.5);
    this.blocks = {};
  }

  createBlock(i, j, h, type) {
    console.log('Create block at', i, j, h, type);
    const block = new Block(this.game, i, j, h, type);
    this.setBlock(i, j, block);
    return block;
  }

  setBlock(x, z, block) {
    const key = `${x}-${z}`;
    this.blocks[key] = block;
  }

  getBlock(x, z) {
    const key = `${x}-${z}`;
    return this.blocks[key];
  }

}