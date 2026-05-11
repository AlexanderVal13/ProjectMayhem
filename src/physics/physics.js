import * as RAPIER from "@dimforge/rapier3d"

export default class PhysicsHandler {
  constructor() {
    this.world = null;

  }

  async init() {
    const GRAVITY = { x: 0.0, y: -9.8, z: 0.0 };
    // Loads WASM
    await RAPIER.init();
    this.world = new RAPIER.World(GRAVITY);
  }

  update(dt) {
    this.world.step();
  }
  addObject(obj) {
  }
}
