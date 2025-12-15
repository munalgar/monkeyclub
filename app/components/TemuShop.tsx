"use client";

import { useState } from "react";

interface TemuItem {
  id: string;
  name: string;
  price: number;
  deliveryTime: number;
}

const sampleItems: TemuItem[] = [
  { id: "1", name: "🍌 Banana Plushie", price: 5.99, deliveryTime: 3 },
  { id: "2", name: "🐵 Monkey Keychain", price: 2.99, deliveryTime: 2 },
  { id: "3", name: "🎮 Gaming Headset", price: 45.99, deliveryTime: 14 },
  { id: "4", name: "👕 Monkey T-Shirt", price: 12.99, deliveryTime: 7 },
  { id: "5", name: "🎨 Art Supplies Set", price: 29.99, deliveryTime: 10 },
  { id: "6", name: "📱 Phone Case", price: 8.99, deliveryTime: 5 },
];

export default function TemuShop({ onClose }: { onClose: () => void }) {
  const [selectedItem, setSelectedItem] = useState<TemuItem | null>(null);

  const handleGoToTemu = () => {
    window.open("https://www.temu.com", "_blank");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-amber-600">🛍️ Temu Shop</h2>
          <button
            onClick={onClose}
            className="text-2xl hover:text-red-500 transition-colors"
          >
            ✕
          </button>
        </div>

        <p className="text-lg mb-6 text-zinc-700 dark:text-zinc-300">
          Looking for something on Temu? Browse items below!
          <br />
          💡{" "}
          <span className="font-semibold">
            Cheap items arrive faster, expensive items take longer!
          </span>
        </p>

        <button
          onClick={handleGoToTemu}
          className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-4 rounded-xl font-bold text-xl mb-6 hover:shadow-lg transition-all hover:scale-105"
        >
          🚀 Go to Temu
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sampleItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`border-2 rounded-xl p-4 cursor-pointer transition-all hover:shadow-lg hover:scale-105 ${
                selectedItem?.id === item.id
                  ? "border-amber-500 bg-amber-50 dark:bg-amber-900/20"
                  : "border-zinc-200 dark:border-zinc-700"
              }`}
            >
              <div className="text-4xl mb-2 text-center">
                {item.name.split(" ")[0]}
              </div>
              <h3 className="font-semibold text-lg mb-2 text-center">
                {item.name.substring(2)}
              </h3>
              <p className="text-2xl font-bold text-green-600 text-center mb-2">
                ${item.price}
              </p>
              <p className="text-sm text-center">
                <span
                  className={`font-semibold ${
                    item.deliveryTime <= 5
                      ? "text-green-500"
                      : "text-orange-500"
                  }`}
                >
                  ⏰ {item.deliveryTime} days delivery
                </span>
              </p>
            </div>
          ))}
        </div>

        {selectedItem && (
          <div className="mt-6 p-4 bg-amber-100 dark:bg-amber-900/30 rounded-xl">
            <p className="text-center text-lg">
              <span className="font-bold">{selectedItem.name}</span> -
              {selectedItem.price < 10
                ? " Fast delivery! ⚡"
                : " Premium item, worth the wait! ✨"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
