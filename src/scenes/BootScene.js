import Phaser from "phaser";

export default class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: "BootScene" });
  }

  preload() {
    // load all assets here.
    this.load.image("menuBg", "assets/menuBg.jpg");
    this.load.image("brick", "assets/brick.png");
    this.load.image("ball", "assets/ball.png");
  }

  create() {
    this.scene.start("MenuScene");
  }
}
