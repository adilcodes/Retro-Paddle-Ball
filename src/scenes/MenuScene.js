import Phaser from "phaser";

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: "MenuScene" });
  }

  create() {
    const { width, height } = this.scale;
    this.add
      .text(width / 2, height / 2.6, "Retro Paddle Ball", {
        fontFamily: "Bitcount Prop Single",
        fontSize: 42,
        color: "#ffffff",
      })
      .setOrigin(0.5);

    const startBtn = this.add
      .text(width / 2, height / 2, "Start Level 1", {
        fontFamily: "Bitcount Prop Single",
        fontSize: 27,
        backgroundColor: "#00b894",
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
