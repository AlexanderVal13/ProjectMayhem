import * as THREE from 'three';
const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const material = new THREE.MeshBasicMaterial( { color: 0x3399ff } );
export const racerName1 = new THREE.Mesh( geometry, material );