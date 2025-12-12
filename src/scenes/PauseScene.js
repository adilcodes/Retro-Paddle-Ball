import Phaser from "phaser";

export default class PauseScene extends Phaser.Scene {
  constructor() {
    super({ key: "PauseScene" });
  }

  init(data) {
    // parentScene is the scene that was paused (usually GameScene)
    this.parentScene = data.parentScene || "GameScene";
  }

  create() {
    const { width, height } = this.scale;

    // A semi-transparent background
    this.add.rectangle(0, 0, width * 2, height * 2, 0x000000, 0.8).setOrigin(0);

    this.add
      .text(width / 2, height / 3, "Paused", {
        fontFamily: "Bitcount Prop Single",
        fontSize: 40,
        color: "#ffffff",
      })
      .setOrigin(0.5);

    const resumeBtn = this.add
      .text(width / 2, height / 2 - 10, "Resume", {
        fontFamily: "Bitcount Prop Single",
        fontSize: 25,
        backgroundColor: "#00b894",
        padding: { x: 14, y: 8 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    const quitBtn = this.add
      .text(width / 2, height / 2 + 50, "Quit Game", {
        fontFamily: "Bitcount Prop Single",
        fontSize: 18,
        backgroundColor: "#d63031",
        padding: { x: 14, y: 8 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    resumeBtn.on("pointerup", () => {
      this.scene.stop("PauseScene");
      // Resume the parent scene
      this.scene.resume(this.parentScene);
    });

    quitBtn.on("pointerup", () => {
      // Stop the game scene & go to Menu
      this.scene.stop("PauseScene");
      this.scene.stop(this.parentScene);
      this.scene.start("MenuScene");
    });

    // Also resume on pressing P again
    this.input.keyboard.on("keydown-P", () => {
      this.scene.stop("PauseScene");
      this.scene.resume(this.parentScene);
    });
  }
}
