"use client";

interface User {
  username: string;
  isOwner: boolean;
  followers: number;
  coins: number;
  highScore: number;
}

export default function UserProfile({ user }: { user: User }) {
  return (
    <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-xl">
      <div className="flex items-center gap-4">
        <div className="text-6xl">🐵</div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-2xl font-bold">{user.username}</h2>
            {user.isOwner && (
              <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold">
                👑 OWNER OF THE GAME
              </span>
            )}
          </div>
          <div className="flex gap-4 text-sm">
            <span>👥 {user.followers} followers</span>
            <span>🪙 {user.coins} coins</span>
            <span>🏆 High Score: {user.highScore}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
