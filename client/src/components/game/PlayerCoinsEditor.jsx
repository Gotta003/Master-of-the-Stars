import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Plus, Minus, Coins } from 'lucide-react';

export default function PlayerCoinsEditor({
  players,
  onCoinsChange,
}) {
  const [coinInput, setCoinInput] = useState({});

  const handleCoinsAdjust = (playerId, type) => {
    const player = players.find(p => p.id === playerId);
    if (!player) return;

    const value = parseInt(coinInput[playerId] || 0);
    if (isNaN(value) || value <= 0) return;

    const delta = type === "add" ? value : -value;
    const newCoins = Math.max(0, player.coins + delta);

    onCoinsChange(playerId, newCoins);
    setCoinInput(prev => ({ ...prev, [playerId]: '' }));
  };

  const handleNumberAdd = (playerId, digit) => {
    setCoinInput(prev => ({
      ...prev,
      [playerId]: (prev[playerId] || '') + digit
    }));
  };

  const handleClear = (playerId) => {
    setCoinInput(prev => ({ ...prev, [playerId]: '' }));
  };

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {players.map((player) => (
        <Popover key={player.id}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="px-5 py-3 text-lg flex items-center gap-2 bg-slate-800/70 hover:bg-slate-700 text-white border-yellow-500 border"
            >
              <Coins className="w-5 h-5 text-yellow-400" />
              {player.name}: {player.coins}
            </Button>
          </PopoverTrigger>

          <PopoverContent
            side="top"
            align="center"
            className="w-80 bg-slate-900 border-2 border-yellow-400 shadow-2xl z-[9999]"
          >
            <div className="space-y-4 p-2">

              {/* Header */}
              <div className="text-center bg-slate-800 rounded-lg p-4 border-2 border-yellow-500">
                <h3 className="font-bold text-xl text-white">{player.name}</h3>
                <p className="text-3xl font-bold text-yellow-300 mt-2">
                  {player.coins} coins
                </p>
              </div>

              {/* Input display */}
              <div className="text-center bg-slate-800 rounded-lg p-4 border-2 border-blue-500">
                <p className="text-sm text-gray-300 mb-1">Coins to Add / Remove</p>
                <p className="text-4xl font-bold text-white min-h-[50px] flex items-center justify-center">
                  {coinInput[player.id] || 0}
                </p>
              </div>

              {/* Number Pad */}
              <div className="grid grid-cols-3 gap-2">
                {[1,2,3,4,5,6,7,8,9].map(n => (
                  <Button
                    key={n}
                    onClick={() => handleNumberAdd(player.id, n)}
                    className="h-14 text-xl font-bold bg-slate-700 hover:bg-yellow-600 hover:text-white text-white border border-slate-600"
                  >
                    {n}
                  </Button>
                ))}

                {/* C */}
                <Button
                  onClick={() => handleClear(player.id)}
                  className="h-14 text-xl font-bold bg-red-700 hover:bg-red-800 text-white"
                >
                  C
                </Button>

                {/* 0 */}
                <Button
                  onClick={() => handleNumberAdd(player.id, 0)}
                  className="h-14 text-xl font-bold bg-slate-700 hover:bg-yellow-600 hover:text-white text-white border border-slate-600"
                >
                  0
                </Button>

                {/* Backspace (←) */}
                <Button
                  onClick={() =>
                    setCoinInput(prev => ({
                      ...prev,
                      [player.id]: (prev[player.id] || '').slice(0, -1)
                    }))
                  }
                  className="h-14 text-xl font-bold bg-red-700 hover:bg-red-800 text-white"
                >
                  ←
                </Button>
              </div>

              {/* Action buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-700">
                <Button
                  onClick={() => handleCoinsAdjust(player.id, 'add')}
                  className="h-14 text-lg font-bold bg-green-600 hover:bg-green-700 text-white"
                >
                  <Plus className="w-5 h-5 mr-2" /> Add
                </Button>

                <Button
                  onClick={() => handleCoinsAdjust(player.id, 'subtract')}
                  className="h-14 text-lg font-bold bg-red-600 hover:bg-red-700 text-white"
                >
                  <Minus className="w-5 h-5 mr-2" /> Remove
                </Button>
              </div>

            </div>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
