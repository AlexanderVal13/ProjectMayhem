import * as THREE from 'three';
import { earth } from './racetracks/earth';
import { racerName1 } from './racers/racerName1';
import PhysicsHandler from './physics/physics';

const scene = new THREE.Scene();
const FOV = 75;
const ASPECT = window.innerWidth / window.innerHeight;
const NEAR = 0.1;
const FAR = 1000;
const camera = new THREE.PerspectiveCamera(FOV,ASPECT,NEAR,FAR);
const canvas = document.getElementById("canvas");


const renderer = new THREE.WebGLRenderer({canvas: canvas});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setAnimationLoop(animate)

scene.add( earth );
scene.add( racerName1 );

camera.position.z = 20;

const physics = new PhysicsHandler();
physics.init();

function animate (time) {
  renderer.render( scene, camera );
}
