import * as THREE from 'three';
const geometry = new THREE.SphereGeometry( 10, 32, 16 );
const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
export const earth = new THREE.Mesh( geometry, material );
