import Phaser from "phaser";
import GameScene from "./GameScene";

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: "MenuScene" });

    // Internal State
    this.gameSceneObj = new GameScene();
  }

  create() {
    this.add.image(450, 350, "menuBg");
    this.gameSceneObj._createBall.call(this);

    const { width, height } = this.scale;
    this.add
      .text(width / 2, height / 2.4, "Retro Paddle Ball", {
        fontFamily: "Bitcount Prop Single",
        fontSize: 42,
        color: "#ffffff",
      })
      .setOrigin(0.5);

    const startBtn = this.add
      .text(width / 2, height / 1.9, "Start Level 1", {
        fontFamily: "Bitcount Prop Single",
        fontSize: 27,
        backgroundColor: "#4d94ffff",
        padding: { x: 16, y: 6 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    startBtn.on("pointerup", () => {
      // Start GameScene with level 1
      this.scene.start("GameScene", { level: 1 });
    });

    this.add
      .text(
        width / 2,
        height - 40,
        "Use ← → to move the paddle. Press P to pause.",
        {
          fontFamily: "Bitcount Prop Single",
          fontSize: 20,
          color: "#cccccc",
        }
      )
      .setOrigin(0.5);
  }
}
