import * as THREE from '../../node_modules/three/build/three.module.js';

export class Charset {

  constructor(game, width, height, texture) {
    this.game = game;
    this.width = width;
    this.height = height;
    this.spriteWidth = 1/width;
    this.spriteHeight = 1/height;

    this.texture = texture;
    this.texture.repeat = new THREE.Vector2(this.spriteWidth, this.spriteHeight);
    this.characters = [];

    console.log(this.spriteWidth, this.spriteHeight);
    console.log(this.characters);
  }
}