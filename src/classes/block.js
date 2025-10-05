import * as THREE from '../../node_modules/three/build/three.module.js';

export class Block {
  
  constructor(game, i, j, h, type = 'grass') {
    this.game = game;
    this.i = i;
    this.j = j;
    this.h = h;
    this.x = this.game.grid.offset + i;
    this.y = 0.5 + h;
    this.z = this.game.grid.offset + j;
    this.type = type;
    this.textures = [];
    for (let i = 0; i < 3; i++) {
      const texture = this.game.texture.clone();
      texture.offset = new THREE.Vector2(i * 0.333, 0);
      texture.repeat = new THREE.Vector2(0.3333, 1);
      this.textures.push(texture);
    }
    this.materials = [
      new THREE.MeshBasicMaterial({ map: this.textures[0] }),
      new THREE.MeshBasicMaterial({ map: this.textures[0] }),
      new THREE.MeshBasicMaterial({ map: this.textures[1] }),
      new THREE.MeshBasicMaterial({ map: this.textures[2] }),
      new THREE.MeshBasicMaterial({ map: this.textures[0] }),
      new THREE.MeshBasicMaterial({ map: this.textures[0] }),
    ];
  }
}