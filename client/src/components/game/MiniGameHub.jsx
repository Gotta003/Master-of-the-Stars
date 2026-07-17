import React from "react";
import { Button } from "@/components/ui/button";

const MINI_GAME_CELLS = [
  { id: 1, category: "Arte", icon: "🎨" },
  { id: 2, category: "Matematica", icon: "➕" },
  { id: 3, category: "Logica", icon: "🧠" },
  { id: 4, category: "Lingua Straniera", icon: "🌍" },
  { id: 5, category: "Intrattenimento", icon: "🎭" },
  { id: 6, category: "SocioPolitica", icon: "🏛️" },
  { id: 7, category: "Geografia", icon: "🗺️" },
  { id: 8, category: "Gambling", icon: "🎲" },
  { id: 9, category: "Matematica Avanzata", icon: "📊" },
  { id: 10, category: "Dizionario", icon: "📚" }
];

export default function MiniGameHub({ usedCategories = [], onSelect }) {
  const availableCells = MINI_GAME_CELLS.filter(
    cell => !usedCategories.includes(cell.category)
  );

  return (
    <div className="w-full flex justify-center py-6">
      <div
        className="
          grid 
          grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 
          gap-6 p-4 
          w-full max-w-3xl
        "
      >
        {/* No more categories available */}
        {availableCells.length === 0 && (
          <p className="text-white text-xl col-span-full text-center">
            All categories already selected!
          </p>
        )}

        {/* Category Buttons */}
        {availableCells.map(cell => (
          <Button
            key={cell.id}
            className="
              bg-purple-700 hover:bg-purple-500
              text-white font-bold rounded-xl 
              transition-all 
              text-2xl py-10 min-h-[140px]
              flex flex-col items-center justify-center gap-3
            "
            onClick={() => onSelect(cell)}
          >
            <span className="text-5xl">{cell.icon}</span>
            <span>{cell.category}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
