import Phaser from "phaser";

export default class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: "BootScene" });
  }

  preload() {
    // load all assets here.
  }

  create() {
    this.scene.start("MenuScene");
  }
}
