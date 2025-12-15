"use client";

import { useState, useEffect, useCallback } from "react";

interface Position {
  x: number;
  y: number;
}

export default function BananaGame({
  onClose,
  onScoreUpdate,
}: {
  onClose: () => void;
  onScoreUpdate: (score: number) => void;
}) {
  const [monkeyPos, setMonkeyPos] = useState<Position>({ x: 50, y: 80 });
  const [bananas, setBananas] = useState<Position[]>([]);
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  const startGame = () => {
    setGameActive(true);
    setScore(0);
    setTimeLeft(30);
    setBananas([]);
  };

  // Spawn bananas
  useEffect(() => {
    if (!gameActive) return;

    const spawnInterval = setInterval(() => {
      const newBanana: Position = {
        x: Math.random() * 90,
        y: -5,
      };
      setBananas((prev) => [...prev, newBanana]);
    }, 1000);

    return () => clearInterval(spawnInterval);
  }, [gameActive]);

  // Move bananas down
  useEffect(() => {
    if (!gameActive) return;

    const moveInterval = setInterval(() => {
      setBananas((prev) =>
        prev
          .map((banana) => ({ ...banana, y: banana.y + 2 }))
          .filter((banana) => banana.y < 100)
      );
    }, 50);

    return () => clearInterval(moveInterval);
  }, [gameActive]);

  // Timer
  useEffect(() => {
    if (!gameActive || timeLeft <= 0) {
      if (timeLeft === 0) {
        setGameActive(false);
        onScoreUpdate(score);
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameActive, timeLeft, score, onScoreUpdate]);

  // Check collisions
  useEffect(() => {
    if (!gameActive) return;

    bananas.forEach((banana, index) => {
      const distance = Math.sqrt(
        Math.pow(banana.x - monkeyPos.x, 2) +
          Math.pow(banana.y - monkeyPos.y, 2)
      );

      if (distance < 8) {
        setScore((prev) => prev + 10);
        setBananas((prev) => prev.filter((_, i) => i !== index));
      }
    });
  }, [bananas, monkeyPos, gameActive]);

  const handleMove = useCallback((direction: "left" | "right") => {
    setMonkeyPos((prev) => ({
      ...prev,
      x: Math.max(5, Math.min(95, prev.x + (direction === "left" ? -5 : 5))),
    }));
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handleMove("left");
      if (e.key === "ArrowRight") handleMove("right");
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [handleMove]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-b from-sky-400 to-green-400 rounded-2xl p-8 max-w-2xl w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-3xl font-bold text-white">
            🍌 Catch the Bananas!
          </h2>
          <button
            onClick={onClose}
            className="text-2xl text-white hover:text-red-300 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="bg-white rounded-xl p-4 mb-4">
          <div className="flex justify-between text-xl font-bold mb-2">
            <span>Score: {score}</span>
            <span>Time: {timeLeft}s</span>
          </div>
        </div>

        {!gameActive && timeLeft === 30 && (
          <div className="text-center mb-4">
            <p className="text-white text-lg mb-4">
              Use ← → arrow keys or click buttons to move the monkey!
              <br />
              Catch as many bananas as you can in 30 seconds!
            </p>
            <button
              onClick={startGame}
              className="bg-amber-500 text-white px-8 py-4 rounded-xl font-bold text-xl hover:bg-amber-600 transition-all hover:scale-105"
            >
              🎮 Start Game
            </button>
          </div>
        )}

        {!gameActive && timeLeft === 0 && (
          <div className="text-center mb-4">
            <p className="text-white text-2xl mb-4 font-bold">
              Game Over! Final Score: {score} 🎉
            </p>
            <button
              onClick={startGame}
              className="bg-amber-500 text-white px-8 py-4 rounded-xl font-bold text-xl hover:bg-amber-600 transition-all hover:scale-105"
            >
              🔄 Play Again
            </button>
          </div>
        )}

        {gameActive && (
          <>
            <div className="relative bg-gradient-to-b from-sky-200 to-green-300 rounded-xl h-96 overflow-hidden border-4 border-amber-800 mb-4">
              {/* Bananas */}
              {bananas.map((banana, index) => (
                <div
                  key={index}
                  className="absolute text-4xl transition-all"
                  style={{
                    left: `${banana.x}%`,
                    top: `${banana.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  🍌
                </div>
              ))}

              {/* Monkey */}
              <div
                className="absolute text-6xl transition-all duration-100"
                style={{
                  left: `${monkeyPos.x}%`,
                  top: `${monkeyPos.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                🐵
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={() => handleMove("left")}
                className="bg-amber-500 text-white px-8 py-3 rounded-xl font-bold text-xl hover:bg-amber-600 transition-all"
              >
                ← Left
              </button>
              <button
                onClick={() => handleMove("right")}
                className="bg-amber-500 text-white px-8 py-3 rounded-xl font-bold text-xl hover:bg-amber-600 transition-all"
              >
                Right →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
