export default class PhysicsHandler {
  constructor() {
    this.world = null;
  }

  async init() {
    const GRAVITY = { x: 0.0, y: -9.8, z: 0.0 };
    this.rapierLoaded = false;
    import("@dimforge/rapier3d").then((RAPIER) => {
      this.world = new RAPIER.World(GRAVITY);
      this.rapierLoaded = true;
    });
  }

  update(dt) {
    this.world.step();
  }

  addObject(obj) {}
}
