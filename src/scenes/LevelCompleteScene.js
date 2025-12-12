import Phaser from "phaser";

export default class LevelCompleteScene extends Phaser.Scene {
  constructor() {
    super({ key: "LevelCompleteScene" });
  }

  init(data) {
    this.level = data.level || 1;
  }

  create() {
    const { width, height } = this.scale;
    this.add.rectangle(0, 0, width * 2, height * 2, 0x000000, 0.8).setOrigin(0);

    this.add
      .text(width / 2, height / 3, `Level ${this.level} Complete!`, {
        fontFamily: "Bitcount Prop Single",
        fontSize: 35,
        color: "#ffffff",
      })
      .setOrigin(0.5);

    const nextLevel = this.level + 1;
    const nextLabel =
      nextLevel <= 2 ? `Start Level ${nextLevel}` : `Back to Menu`;

    const nextBtn = this.add
      .text(width / 2, height / 2, nextLabel, {
        fontFamily: "Bitcount Prop Single",
        fontSize: 20,
        backgroundColor: "#0984e3",
        padding: { x: 12, y: 8 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    nextBtn.on("pointerup", () => {
      this.scene.stop("GameScene");
      this.scene.stop("LevelCompleteScene");
      if (nextLevel <= 2) {
        // Start the game scene with next level
        this.scene.start("GameScene", { level: nextLevel });
      } else {
        // All levels complete -> back to menu
        this.scene.start("MenuScene");
      }
    });

    // Also add a "Quit" button
    const quitBtn = nextLevel <= 2 ? this.add
      .text(width / 2, height / 2 + 60, "Quit to Menu", {
        fontFamily: "Bitcount Prop Single",
        fontSize: 18,
        backgroundColor: "#d63031",
        padding: { x: 10, y: 8 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true }) : null;
    
    if (quitBtn)
    quitBtn.on("pointerup", () => {
      this.scene.stop("GameScene");
      this.scene.start("MenuScene");
    });
  }
}
