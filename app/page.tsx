"use client";

import { useState } from "react";
import TemuShop from "./components/TemuShop";
import BananaGame from "./components/BananaGame";
import UserProfile from "./components/UserProfile";

export default function Home() {
  const [joined, setJoined] = useState(false);
  const [showTemu, setShowTemu] = useState(false);
  const [showGame, setShowGame] = useState(false);
  const [username, setUsername] = useState("");
  const [inputUsername, setInputUsername] = useState("");
  const [user, setUser] = useState({
    username: "",
    isOwner: false,
    followers: 0,
    coins: 100,
    highScore: 0,
  });

  const handleJoin = () => {
    if (!inputUsername.trim()) return;

    // Check if user is owner (you can set your own username here)
    const isOwner =
      inputUsername.toLowerCase() === "alejandro" ||
      inputUsername.toLowerCase() === "owner";

    setUsername(inputUsername);
    setUser({
      username: inputUsername,
      isOwner,
      followers: isOwner ? 1000 : 0,
      coins: isOwner ? 999999 : 100,
      highScore: 0,
    });
    setJoined(true);

    // Show Temu popup after joining
    setTimeout(() => setShowTemu(true), 1000);
  };

  const handleScoreUpdate = (score: number) => {
    if (score > user.highScore) {
      setUser({ ...user, highScore: score, coins: user.coins + score });
    }
  };

  if (!joined) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-400 via-orange-400 to-pink-500 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="text-8xl mb-6 animate-bounce">🐵</div>
          <h1 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
            Welcome to
            <br />
            The Monkey Club!
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6">
            Join for FREE and start your monkey adventure! Play games, shop on
            Temu, and connect with monkeys worldwide! 🌍
          </p>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Enter your monkey name..."
              value={inputUsername}
              onChange={(e) => setInputUsername(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleJoin()}
              className="w-full px-4 py-3 rounded-xl border-2 border-amber-300 focus:border-amber-500 outline-none text-lg"
            />
            <button
              onClick={handleJoin}
              disabled={!inputUsername.trim()}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold text-xl hover:shadow-lg transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              🎉 Join The Club - FREE!
            </button>
          </div>

          <div className="mt-6 space-y-2 text-sm text-zinc-500">
            <p>✨ Play monkey mini-games</p>
            <p>🛍️ Shop exclusive deals on Temu</p>
            <p>👥 Get followers and earn coins</p>
            <p>🏆 Compete on leaderboards</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-200 via-green-200 to-yellow-200 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-4 mb-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              🐵 The Monkey Club
            </h1>
            <button
              onClick={() => {
                setJoined(false);
                setInputUsername("");
              }}
              className="text-sm text-zinc-500 hover:text-zinc-700"
            >
              Logout
            </button>
          </div>
        </header>

        {/* User Profile */}
        <div className="mb-6">
          <UserProfile user={user} />
        </div>

        {/* Main Game Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Game World */}
          <div className="lg:col-span-2 bg-gradient-to-b from-sky-300 to-green-400 rounded-2xl p-8 shadow-xl min-h-96 relative overflow-hidden">
            <h2 className="text-3xl font-bold text-white mb-4 text-center">
              🌴 Monkey Paradise 🌴
            </h2>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-9xl animate-bounce">🐵</div>
            </div>
            <div className="absolute bottom-10 left-10 text-6xl">🌴</div>
            <div className="absolute bottom-10 right-10 text-6xl">🌴</div>
            <div className="absolute top-20 left-20 text-4xl">🍌</div>
            <div className="absolute top-20 right-20 text-4xl">🍌</div>
            <div className="absolute top-1/2 left-1/4 text-3xl">☁️</div>
            <div className="absolute top-1/3 right-1/4 text-3xl">☁️</div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <button
              onClick={() => setShowTemu(true)}
              className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-6 rounded-2xl font-bold text-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              🛍️ Shop on Temu
            </button>
            <button
              onClick={() => setShowGame(true)}
              className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-6 rounded-2xl font-bold text-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              🎮 Play Banana Catch
            </button>
            <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6">
              <h3 className="font-bold text-xl mb-3">🏆 Leaderboard</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>
                    1. {user.isOwner ? user.username : "MonkeyKing123"}{" "}
                    {user.isOwner && "👑"}
                  </span>
                  <span className="font-bold">
                    {user.isOwner ? user.highScore || 500 : 500}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>2. BananaFan99</span>
                  <span className="font-bold">450</span>
                </div>
                <div className="flex justify-between">
                  <span>3. JungleJumper</span>
                  <span className="font-bold">420</span>
                </div>
                {!user.isOwner && user.highScore > 0 && (
                  <div className="flex justify-between text-purple-600 font-bold">
                    <span>You: {user.username}</span>
                    <span>{user.highScore}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 text-center hover:shadow-lg transition-all cursor-pointer">
            <div className="text-4xl mb-2">🎨</div>
            <p className="font-bold">Customize</p>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 text-center hover:shadow-lg transition-all cursor-pointer">
            <div className="text-4xl mb-2">👥</div>
            <p className="font-bold">Friends</p>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 text-center hover:shadow-lg transition-all cursor-pointer">
            <div className="text-4xl mb-2">💬</div>
            <p className="font-bold">Chat</p>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 text-center hover:shadow-lg transition-all cursor-pointer">
            <div className="text-4xl mb-2">⚙️</div>
            <p className="font-bold">Settings</p>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showTemu && <TemuShop onClose={() => setShowTemu(false)} />}
      {showGame && (
        <BananaGame
          onClose={() => setShowGame(false)}
          onScoreUpdate={handleScoreUpdate}
        />
      )}
    </div>
  );
}
