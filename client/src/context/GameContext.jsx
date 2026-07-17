import React, { createContext, useContext, useState, useCallback } from 'react';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [players, setPlayers] = useState([]);
  const [currentScenario, setCurrentScenario] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);

  const addPlayer = useCallback((name, image) => {
    const newPlayer = {
      id: Date.now().toString(),
      name,
      score: 0,
      image: image ? URL.createObjectURL(image) : null
    };
    setPlayers(prev => [...prev, newPlayer]);
    return newPlayer;
  }, []);

  const updatePlayerScore = useCallback((playerId, score) => {
    setPlayers(prev =>
      prev.map(player =>
        player.id === playerId ? { ...player, score } : player
      )
    );
  }, []);

  const startGame = useCallback(() => {
    setGameStarted(true);
  }, []);

  const selectScenario = useCallback((scenario) => {
    setCurrentScenario(scenario);
  }, []);

  const value = {
    players,
    currentScenario,
    gameStarted,
    addPlayer,
    updatePlayerScore,
    startGame,
    selectScenario
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}