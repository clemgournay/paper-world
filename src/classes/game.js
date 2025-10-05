import * as THREE from '../../node_modules/three/build/three.module.js';

import { Grid } from './grid.js';
import { Level } from './level.js';
import { Charset } from './charset.js';


export class Game {

  constructor() {
    this.grid = new Grid(this, 10);
    this.level = new Level(this);
    this.loader = new THREE.TextureLoader();
    this.texture = null;
  }

  async init() {
    this.texture = await this.loader.loadAsync('assets/images/textures/tileset.jpg');
    this.charsetBack = await this.loader.loadAsync('assets/images/charsets/charset.png');
    this.charsetBack.repeat = new THREE.Vector2(1/12, 1/8);
    this.charsetFront = await this.charsetBack.clone();
    this.charsetBack.repeat = new THREE.Vector2(1/12, 1/8);
    this.charsetFront.offset = new THREE.Vector2(0, 3 * 1/8);
    this.charset = new Charset(this, 12, 8, this.charsetBack);
    this.grassTexture = await this.loader.loadAsync('assets/images/textures/grass.jpg');
    this.grassTexture.repeat.set(this.grid.size, this.grid.size);
    this.grassTexture.wrapS = THREE.RepeatWrapping;
    this.grassTexture.wrapT = THREE.RepeatWrapping;
    console.log('[TEXTURE]', this.texture);
    this.grid.createBlock(0, 0, 0, 'grass');
    this.grid.createBlock(5, 3, 0, 'grass');
    this.grid.createBlock(2, 4, 0, 'grass');
    console.log('[GRID]', this.grid);
    this.level.init();
  }

  run() {
    this.animate();
    window.addEventListener('resize', () => {this.resize()}, false);
  }

  animate() {
    requestAnimationFrame(this.animate.bind(this));
    this.level.render();
  }

  resize() {
    this.level.resize();
  }

}