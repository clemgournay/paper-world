import * as THREE from '../../node_modules/three/build/three.module.js';
import { OrbitControls } from '../../node_modules/three/examples/jsm/controls/OrbitControls.js';

export class Level {

	constructor(game) {
		this.game = game;
		this.scene = new THREE.Scene();
		this.camera = new THREE.PerspectiveCamera(
			75, // FOV
			window.innerWidth / window.innerHeight, // Ratio
			0.1, // Near
			1000 // Far
		);
		this.renderer = new THREE.WebGLRenderer();
		this.renderer.setSize(window.innerWidth, window.innerHeight);
		document.body.appendChild(this.renderer.domElement);
		this.controls = new OrbitControls(this.camera, this.renderer.domElement);

	}

	init() {
		this.camera.position.z = 5;
		this.camera.position.y = 2;

    const sunLight = new THREE.DirectionalLight(0xffffff, 1);
    sunLight.position.set(10, 20, 10);
    sunLight.castShadow = true;
    this.scene.add(sunLight);

    // Lumière ambiante douce (diffusion du ciel)
    const ambientLight = new THREE.AmbientLight(0xbfdfff, 0.2);
    this.scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffffbb, 0x080820, 0.3);
    this.scene.add(hemiLight);

		const gridHelper = new THREE.GridHelper(this.game.grid.size, this.game.grid.size);
		this.scene.add(gridHelper);

    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(this.game.grid.size, this.game.grid.size),
      new THREE.MeshLambertMaterial({map: this.game.grassTexture})
    );
    plane.rotation.x = -Math.PI / 2;
    this.scene.add(plane);

    console.log(this.game.charsetBack, this.game.charsetFront);
    const materialBack = new THREE.MeshLambertMaterial({ map: this.game.charsetBack, transparent: true });
    const materialFront = new THREE.MeshLambertMaterial({ map: this.game.charsetFront, transparent: true });

    const playerFront = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      materialFront
    );
    playerFront.position.y = 0.5;
    this.scene.add(playerFront);

    const playerBack = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      materialBack
    );
    playerBack.position.y = 0.5;
    playerBack.rotation.y = Math.PI; // Faire face à la caméra
    this.scene.add(playerBack);

		for (let coor in this.game.grid.blocks) {
			const block = this.game.grid.blocks[coor];
			const geo = new THREE.BoxGeometry();
			const cube = new THREE.Mesh(geo, block.materials);
      console.log(block.x, block.y, block.z);
			cube.position.set(block.x, block.y, block.z);
			this.scene.add(cube);
		}	
	}

	render() {
		this.controls.update();
		this.renderer.render(this.scene, this.camera);
	}

	resize() {
		this.camera.aspect = window.innerWidth / window.innerHeight;
		this.camera.updateProjectionMatrix();
		this.renderer.setSize(window.innerWidth, window.innerHeight);
	}
}