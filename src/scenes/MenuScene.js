import Phaser from "phaser";

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: "MenuScene" });
  }

  create() {
    const { width, height } = this.scale;
    this.add
      .text(width / 2, height / 3, "Retro Paddle Ball", {
        fontFamily: "Arial",
        fontSize: 36,
        color: "#ffffff",
      })
      .setOrigin(0.5);

    const startBtn = this.add
      .text(width / 2, height / 2, "Start Level 1", {
        fontFamily: "Arial",
        fontSize: 24,
        backgroundColor: "#00b894",
        padding: { x: 16, y: 8 },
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
          fontFamily: "Arial",
          fontSize: 14,
          color: "#cccccc",
        }
      )
      .setOrigin(0.5);
  }
}
