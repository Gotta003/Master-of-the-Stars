import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Plus, Minus } from 'lucide-react';

export default function PlayerScore({
  players,
  currentPlayerIndex,
  onScoreUpdate,
  showPopover = true,
}) {
  const [pointsInput, setPointsInput] = useState({});

  const handlePointsChange = (playerId, action) => {
    const player = players.find(p => p.id === playerId);
    if (!player) return;

    const value = parseInt(pointsInput[playerId] || 0);
    const delta = action === 'add' ? value : -value;
    const newScore = player.score + delta;
    onScoreUpdate(playerId, newScore);
    setPointsInput(prev => ({ ...prev, [playerId]: '' }));
};


  const handleNumberClick = (playerId, num) => {
    setPointsInput(prev => ({
      ...prev,
      [playerId]: (prev[playerId] || '') + num,
    }));
  };

  const handleClear = playerId => {
    setPointsInput(prev => ({ ...prev, [playerId]: '' }));
  };

  return (
    <div className="flex justify-center gap-4 mb-6 flex-wrap">
      {players.map((player, index) => (
        <Popover key={player.id}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={`px-6 py-3 text-lg font-semibold hover:scale-105 transition-transform bg-background/90 text-foreground flex items-center gap-2 ${
                index === currentPlayerIndex
                  ? 'ring-4 ring-primary bg-primary/20 text-primary'
                  : ''
              }`}
            >
              {player.image && (
                <img
                  src={player.image}
                  alt={player.name}
                  className="w-8 h-8 rounded-full object-cover border-2 border-primary/50"
                />
              )}
              {player.name}: {player.score} pts
            </Button>
          </PopoverTrigger>

          {showPopover && (
            <PopoverContent className="w-80 bg-slate-900 border-2 border-primary/50 shadow-2xl z-[9999]" side="top" align="center">
              <div className="space-y-4 p-2">
                {/* Player header */}
                <div className="text-center bg-slate-800 rounded-lg p-4 border-2 border-primary/50">
                  <h3 className="font-bold text-xl text-white">{player.name}</h3>
                  <p className="text-3xl font-bold text-primary mt-2">
                    {player.score} pts
                  </p>
                </div>

                {/* Input display */}
                <div className="text-center bg-slate-800 rounded-lg p-4 border-2 border-secondary/50">
                  <p className="text-sm text-gray-300 mb-1">Points to Add/Remove</p>
                  <p className="text-4xl font-bold text-white min-h-[50px] flex items-center justify-center">
                    {pointsInput[player.id] || 0}
                  </p>
                </div>

                {/* Number pad */}
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                    <Button
                      key={num}
                      variant="default"
                      onClick={() => handleNumberClick(player.id, num)}
                      className="h-14 text-xl font-bold bg-slate-700 hover:bg-primary hover:text-white text-white border-2 border-slate-600"
                    >
                      {num}
                    </Button>
                  ))}
                  <Button
                    variant="default"
                    onClick={() => handleClear(player.id)}
                    className="h-14 text-xl font-bold bg-slate-700 hover:bg-red-600 hover:text-white text-white border-2 border-slate-600"
                  >
                    C
                  </Button>
                  <Button
                    variant="default"
                    onClick={() => handleNumberClick(player.id, 0)}
                    className="h-14 text-xl font-bold bg-slate-700 hover:bg-primary hover:text-white text-white border-2 border-slate-600"
                  >
                    0
                  </Button>
                  <Button
                    variant="default"
                    onClick={() => handleClear(player.id)}
                    className="h-14 text-xl font-bold bg-slate-700 hover:bg-red-600 hover:text-white text-white border-2 border-slate-600"
                  >
                    ←
                  </Button>
                </div>

                {/* Add / Remove buttons */}
                <div className="grid grid-cols-2 gap-3 pt-2 border-t-2 border-slate-700">
                  <Button
                    variant="default"
                    onClick={() => handlePointsChange(player.id, 'add')}
                    className="h-16 text-lg font-bold bg-green-600 hover:bg-green-700 text-white shadow-lg border-2 border-green-500"
                  >
                    <Plus className="w-6 h-6 mr-2" /> Add
                  </Button>
                  <Button
                    variant="default"
                    onClick={() => handlePointsChange(player.id, 'subtract')}
                    className="h-16 text-lg font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg border-2 border-red-500"
                  >
                    <Minus className="w-6 h-6 mr-2" /> Remove
                  </Button>
                </div>
              </div>
            </PopoverContent>
          )}
        </Popover>
      ))}
    </div>
  );
}
