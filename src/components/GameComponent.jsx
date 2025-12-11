import { useEffect, useRef } from "react";
import Phaser from "phaser";
import BootScene from "../scenes/BootScene";
import MenuScene from "../scenes/MenuScene";
import GameScene from "../scenes/GameScene";
import PauseScene from "../scenes/PauseScene";
import LevelCompleteScene from "../scenes/LevelCompleteScene";

const GameComponent = ({ width = 800, height = 600 }) => {
  const gameRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const config = {
      type: Phaser.AUTO,
      width,
      height,
      parent: containerRef.current,
      backgroundColor: "#222831",
      physics: {
        default: "arcade",
        arcade: {
          gravity: { y: 0 },
          debug: false,
        },
      },
      scene: [BootScene, MenuScene, GameScene, PauseScene, LevelCompleteScene],
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
    };

    gameRef.current = new Phaser.Game(config);

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, [width, height]);

  return <div ref={containerRef} style={{ width, height }} />;
};

export default GameComponent;
