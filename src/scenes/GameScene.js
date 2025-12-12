import Phaser from "phaser";

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: "GameScene" });

    // internal state
    this.paddle = null;
    this.ball = null;
    this.bricks = null;
    this.score = 0;
    this.scoreText = null;
    this.gameOverText = null;
    this.level = 1;
    this.levelTarget = 50;
    this.isGameOver = false;
    this.pauseButton = null;
  }

  init(data) {
    // level is passed from MenuScene or LevelCompleteScene
    this.level = data.level || 1;
    this.levelTarget = this.level === 1 ? 20 : 40; // bricks to clear to complete level
  }

  create() {
    const { width, height } = this.scale;

    // Reset state
    this.isGameOver = false;
    this.score = 0;

    // Create paddle (a simple rectangle game object)
    this.paddle = this.add
      .rectangle(width / 2, height - 10, 140, 8, 0xffffff) // rectangle Game Object
      .setRounded(20);
    this.physics.add.existing(this.paddle, false);
    this.paddle.body.setImmovable(true);
    this.paddle.body.setCollideWorldBounds(true);

    // Create ball
    this._createBall();

    // World bounds event: detect bottom collision
    this.physics.world.on("worldbounds", (body, up, down, left, right) => {
      if (body.gameObject !== this.ball) return;
      if (down) {
        this._handleBallBottom();
      }
      // left/right/top will bounce because body.setBounce(1)
    });

    // Create bricks group
    this.bricks = this.physics.add.staticGroup();
    this.physics.add.collider(
      this.ball,
      this.bricks,
      this._onBallHitBrick,
      null,
      this
    );
    this._spawnBricksForLevel(this.level);

    // Collisions
    this.physics.add.collider(
      this.ball,
      this.paddle,
      this._onBallHitPaddle,
      null,
      this
    );
    this.physics.add.overlap(
      this.ball,
      this.bricks,
      this._onBallHitBrick,
      null,
      this
    );

    // Cursor keys
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keyR = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R);
    this.keyP = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.P);

    // Score text
    this.scoreText = this.add.text(10, 35, `Score: ${this.score}`, {
      fontFamily: "Bitcount Prop Single",
      fontSize: 20,
      color: "#ffffff",
    });

    // Level indicator
    this.add.text(10, 10, `Level ${this.level}`, {
      fontFamily: "Bitcount Prop Single",
      fontSize: 18,
      color: "#ffffff",
    });

    // Pause button placed top-right
    this._createPauseButton();

    // Game over text (hidden initially)
    this.gameOverText = this.add
      .text(width / 2, height / 1.8, "", {
        fontFamily: "Bitcount Prop Single",
        fontSize: 30,
        color: "#fb1326ff",
      })
      .setOrigin(0.5);

    // Make sure paddle stays inside bounds even when scaled
    this.scale.on("resize", () => {
      this.paddle.body.setCollideWorldBounds(true);
      this.ball.body.setCollideWorldBounds(true);
    });
  }

  update(time, delta) {
    if (this.isGameOver) {
      // Allow restarting with R
      if (Phaser.Input.Keyboard.JustDown(this.keyR)) {
        this.scene.restart({ level: this.level });
      }
      return;
    }

    // Pause with P key
    if (Phaser.Input.Keyboard.JustDown(this.keyP)) {
      this.scene.launch("PauseScene", { parentScene: "GameScene" });
      this.scene.pause("GameScene");
      return;
    }

    // Paddle control - cursor left/right
    const speed = 400;
    this.paddle.body.setVelocityX(0);
    if (this.cursors.left.isDown) {
      this.paddle.body.setVelocityX(-speed);
    } else if (this.cursors.right.isDown) {
      this.paddle.body.setVelocityX(speed);
    }

    // When paddle moves, we want to clamp inside the canvas
    const halfWidth = this.paddle.width / 2;
    if (this.paddle.x < halfWidth) this.paddle.x = halfWidth;
    if (this.paddle.x > this.scale.width - halfWidth)
      this.paddle.x = this.scale.width - halfWidth;

    // If ball somehow gets stuck below bottom (defensive) call handleBallBottom
    if (this.ball.y > this.scale.height + 40) {
      this._handleBallBottom();
    }
  }

  // --- Helpers ---

  _createBall() {
    const { width, height } = this.scale;

    this.ball = this.add.image(width / 2, height - 60, "ball").setScale(0.047);

    this.physics.add.existing(this.ball);
    this.ball.body.setCollideWorldBounds(true);
    this.ball.body.onWorldBounds = true; // needed to detect which bound
    this.ball.body.setBounce(1, 1);
    this.ball.body.setVelocity(150, -500); // initial fire-up
  }

  _createPauseButton() {
    const { width } = this.scale;
    this.pauseButton = this.add
      .text(width - 10, 10, "Pause", {
        fontFamily: "Bitcount Prop Single",
        fontSize: 18,
        backgroundColor: "#0984e3",
        padding: { x: 10, y: 6 },
        color: "#fff",
      })
      .setOrigin(1, 0)
      .setInteractive({ useHandCursor: true });

    this.pauseButton.on("pointerup", () => {
      this.scene.launch("PauseScene", { parentScene: "GameScene" });
      this.scene.pause("GameScene");
    });
  }

  _spawnBricksForLevel(level) {
    const { width } = this.scale;

    // Remove existing bricks first
    if (this.bricks) {
      this.bricks.clear(true, true);
    }

    // Level tuning
    const totalBricks = level === 1 ? 30 : 50;
    const cols = 10; // bricks per row
    const rows = Math.ceil(totalBricks / cols);
    const brickWidth = 79;
    const brickHeight = 31;
    const gap = 8;

    // Spawn region: above the middle of the canvas
    const startY = Math.round(this.scale.height * 0.15); // near top but "mid-air above middle"
    // We'll center the grid horizontally about the canvas center
    const gridWidth = cols * brickWidth + (cols - 1) * gap;
    const startX = (width - gridWidth) / 2 + brickWidth / 2;

    let count = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (count >= totalBricks) break;
        const x = startX + c * (brickWidth + gap);
        const y = startY + r * (brickHeight + (gap + 10)); // extra gap vertically
        const brick = this.add.image(x, y, "brick").setOrigin(0.5);
        this.bricks.add(brick);
        count++;
      }
      if (count >= totalBricks) break;
    }
  }

  _onBallHitPaddle(ball, paddle) {
    const hitPos = (ball.x - paddle.x) / (paddle.width / 2);
    const normalized = Phaser.Math.Clamp(hitPos, -1, 1);

    const wasMovingLeft = ball.body.velocity.x < 0;
    const wasMovingRight = ball.body.velocity.x > 0;

    const speed = ball.body.velocity.length(); // magnitude of velocity

    let curveX = normalized * 200; // tweakable value (more = more curve)

    if (wasMovingLeft && curveX < 0) curveX *= -1;
    if (wasMovingRight && curveX > 0) curveX *= -1;

    let newVx = curveX;
    let newVy = -Math.abs(speed);

    // Apply the new velocity
    ball.body.setVelocity(newVx, newVy);
  }

  _onBallHitBrick(ball, brick) {
    // Remove brick and increase score
    brick.destroy();
    this.score += 1;
    this.scoreText.setText(`Score: ${this.score}`);

    // Check win condition
    if (this.score >= this.levelTarget) {
      // Level complete
      this.scene.launch("LevelCompleteScene", { level: this.level });
      this.scene.pause("GameScene");
    }
  }

  _handleBallBottom() {
    if (this.isGameOver) return;
    this.isGameOver = true;

    // Stop physics and ball/paddle
    this.ball.body.setVelocity(0, 0);
    this.paddle.body.setVelocity(0, 0);

    // Remove the pause button
    if (this.pauseButton) {
      this.pauseButton.disableInteractive();
      this.pauseButton.destroy();
    }

    // Show game over text with restart hint
    this.gameOverText.setText("Game Over! Press R to restart").setDepth(10);
  }
}
