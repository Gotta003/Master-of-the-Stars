import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '@/context/GameContext';
import { Button } from '@/components/ui/button';
import PlayerScore from './PlayerScore';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, ChevronLeft, Trophy, Dice5, History } from 'lucide-react';

// Images
import blackjack from '@/images/horses/blackjack.png';
import ciucchino from '@/images/horses/ciucchino.png';
import thestral from '@/images/horses/thestral.png';
import unicorno from '@/images/horses/unicorno.png';
import sleipner from '@/images/horses/sleipner.png';

const Scenario4 = () => {
  const { players, updatePlayerScore } = useGame();
  const navigate = useNavigate();
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [showHorseSelection, setShowHorseSelection] = useState(true);
  const [playerHorses, setPlayerHorses] = useState({});
  const [gameCompleted, setGameCompleted] = useState(false);
  const [winner, setWinner] = useState(null);
  
  // Dice and Outcomes State
  const [randomNumber, setRandomNumber] = useState(null);
  const [showNumber, setShowNumber] = useState(false);
  const [currentOutcomeLabel, setCurrentOutcomeLabel] = useState('');
  
  // Game Log State
  const [gameLog, setGameLog] = useState([]);
  const logEndRef = useRef(null);

  // Dice Outcomes
  const diceOutcomes = {
    1: "Guadagna 300 punti",
    2: "Paga un tot di punti a tua scelta, ricevi una hint per un gioco futuro per un valore pari ai punti pagati (pagamento di 100 in 100) fino ad un massimo di 1000 punti",
    3: "Scambia la posizione di un giocatore con un altro casuale",
    //4: "Parte di Profezia (ci sono 6 parti), quando sono state raccolte tutte e 6 looperanno",
    4: "Il prossimo turno gli effetti delle caselle speciali non hanno effetti su di te",
    5: "Il prossimo turno si attiva un segreto a seconda del numero scelto.",
  };


  // Cell configuration
  const cellsConfig = [
    { id: 1, type: 'start', label: 'START', special: null },
    { id: 2, type: 'special', label: '1', special: '-2' },
    { id: 3, type: 'normal', label: '2', special: null },
    { id: 4, type: 'normal', label: '3', special: null },
    { id: 5, type: 'special', label: '4', special: 'S' },
    { id: 6, type: 'normal', label: '5', special: null },
    { id: 7, type: 'special', label: '6', special: '-1' },
    { id: 8, type: 'special', label: '7', special: 'S' },
    { id: 9, type: 'normal', label: '8', special: null },
    { id: 10, type: 'special', label: '9', special: 'B' },
    { id: 11, type: 'special', label: '10', special: '-1' },
    { id: 12, type: 'normal', label: '11', special: null },
    { id: 13, type: 'special', label: '12', special: '-2'},
    { id: 14, type: 'connector', label: '13', special: null }, 
    { id: 27, type: 'end', label: 'END', special: null },
    { id: 26, type: 'normal', label: '25', special: null},
    { id: 25, type: 'special', label: '24', special: 'B' },
    { id: 24, type: 'normal', label: '23', special: null },
    { id: 23, type: 'normal', label: '22', special: null },
    { id: 22, type: 'special', label: '21', special: 'S' },
    { id: 21, type: 'normal', label: '20', special: null },
    { id: 20, type: 'special', label: '19', special: 'B' },
    { id: 19, type: 'normal', label: '18', special: null },
    { id: 18, type: 'normal', label: '17', special: null },
    { id: 17, type: 'special', label: '16', special: '-1' },
    { id: 16, type: 'special', label: '15', special: 'S' },
    { id: 15, type: 'normal', label: '14', special: null },
  ];

  const [playerPositions, setPlayerPositions] = useState(
    players.reduce((acc, player) => {
      acc[player.id] = 1; 
      return acc;
    }, {})
  );

  const horseImages = [
    { id: 'red', src: blackjack, name: 'Blackjack', color: 'bg-red-500' },
    { id: 'blue', src: unicorno, name: 'Unicorno Bello', color: 'bg-blue-500' },
    { id: 'green', src: thestral, name: 'Arcobaleno', color: 'bg-green-500' },
    { id: 'yellow', src: ciucchino, name: 'Just Ciucchino', color: 'bg-yellow-500' },
    { id: 'black', src: sleipner, name: 'Sleipner Odino Senpai', color: 'bg-black' },
  ];

  const addToLog = (message, type = 'info') => {
    setGameLog(prev => [...prev, { message, type, timestamp: new Date().toLocaleTimeString() }]);
  };

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [gameLog]);

  const getAvailableHorses = () => {
    const selectedHorseIds = Object.values(playerHorses).map(horse => horse.id);
    return horseImages.filter(horse => !selectedHorseIds.includes(horse.id));
  };

  const generateRandomNumber = () => {
    setShowNumber(false);
    setTimeout(() => {
      const newNumber = Math.floor(Math.random() * 5) + 1;
      setRandomNumber(newNumber);
      setShowNumber(true);
      setCurrentOutcomeLabel(diceOutcomes[newNumber] || "Unknown Fate");
      addToLog(`Dice Roll: ${newNumber}`, 'event');
    }, 100);
  };

  const getCellStyle = (cell) => {
    const baseClasses = "w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 flex items-center justify-center border-2 rounded-lg font-bold text-sm relative transition-all duration-300 shadow-md";
    if (cell.type === 'start') return `${baseClasses} bg-success/20 border-success text-white`;
    if (cell.type === 'end') return `${baseClasses} bg-primary/20 border-primary text-primary`;
    if (cell.type === 'connector') return `${baseClasses} bg-accent/20 border-accent text-accent`;
    if (cell.special === 'S') return `${baseClasses} bg-purple-500/20 border-purple-500 text-purple-500`;
    if (cell.special === '-1') return `${baseClasses} bg-orange-500/20 border-orange-500 text-orange-500`;
    if (cell.special === '-2') return `${baseClasses} bg-red-500/20 border-red-500 text-red-500`;
    if (cell.special === 'B') return `${baseClasses} bg-blue-500/20 border-blue-500 text-blue-500`;
    return `${baseClasses} cosmic-glass bg-card/60 border-border/60`;
  };

  const getPlayersAtCell = (cellId) => {
    return players.filter(player => playerPositions[player.id] === cellId);
  };

  const handleMovePlayer = (steps) => {
    if (!selectedPlayer) return;
    const player = players.find(p => p.id === selectedPlayer);
    const currentPos = playerPositions[selectedPlayer];
    let newPos = currentPos + steps;
    if (newPos > 27) newPos = 27;
    if (newPos < 1) newPos = 1;
    const targetCell = cellsConfig.find(c => c.id === newPos);
    addToLog(`${player.name} moved to Cell ${targetCell.label}`, 'move');
    setPlayerPositions(prev => ({ ...prev, [selectedPlayer]: newPos }));

    if (newPos === 27 && !gameCompleted) {
      setWinner(player);
      setGameCompleted(true);
      updatePlayerScore(selectedPlayer, player.score + 10);
      addToLog(`${player.name} WON!`, 'win');
    }
  };

  const handleHorseSelect = (playerId, horse) => {
    setPlayerHorses(prev => ({ ...prev, [playerId]: horse }));
  };

  const handleHorseDeselect = (playerId) => {
    setPlayerHorses(prev => {
      const newSelections = { ...prev };
      delete newSelections[playerId];
      return newSelections;
    });
  };

  const handleStartGame = () => {
    if (Object.keys(playerHorses).length === players.length) {
      setShowHorseSelection(false);
      addToLog("Race started!", "info");
    } else {
      alert('Select all horses first!');
    }
  };

  const handleNextScenario = () => {
    localStorage.setItem('scenario5Unlocked', 'true');
    navigate('/scenarios');
  };

  const renderHorsesInCell = (playersAtCell) => {
    const count = playersAtCell.length;
    if (count === 0) return null;
    if (count === 1) {
      const player = playersAtCell[0];
      const horse = playerHorses[player.id];
      return (
        <div className="flex items-center justify-center transition-all duration-500">
          <img src={horse?.src} alt={player.name} className="w-12 h-12 md:w-16 md:h-16 object-contain drop-shadow-xl animate-pulse-slow" />
        </div>
      );
    }
    return (
      <div className="grid grid-cols-2 gap-0.5 w-16 h-16 items-center justify-center">
        {playersAtCell.slice(0, 4).map((player) => (
          <img key={`horse-${player.id}`} src={playerHorses[player.id]?.src} className="w-7 h-7 object-contain drop-shadow-md" alt={player.name} />
        ))}
      </div>
    );
  };

  const topRowCells = cellsConfig.slice(0, 13);
  const connectorCell = cellsConfig[13];
  const bottomRowCells = cellsConfig.slice(14, 27);

  if (showHorseSelection) {
    const availableHorses = getAvailableHorses();
    return (
      <div className="min-h-screen relative overflow-hidden p-6 flex flex-col items-center">
        <div className="particles" />
        <div className="relative z-10 container mx-auto max-w-7xl">
          <h1 className="text-4xl font-bold aurora-text text-center mb-8">Choose Your Horses</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {players.map((player) => {
              const selectedHorse = playerHorses[player.id];
              return (
                <div key={player.id} className="p-6 rounded-lg border-2 border-border bg-card/50">
                  <h3 className="text-xl font-bold mb-4 text-center">{player.name}</h3>
                  {selectedHorse && (
                    <div className="mb-4 p-4 bg-primary/10 rounded-lg border border-primary flex items-center justify-center gap-4">
                      <img src={selectedHorse.src} alt={selectedHorse.name} className="w-16 h-16 object-contain" />
                      <div>
                        <p className="font-bold text-primary">Selected: {selectedHorse.name}</p>
                        <Button size="sm" variant="outline" onClick={() => handleHorseDeselect(player.id)} className="mt-2 text-white">Change</Button>
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    {horseImages.map((horse) => {
                      const isSelected = selectedHorse?.id === horse.id;
                      const isAvailable = availableHorses.some(h => h.id === horse.id) || isSelected;
                      return (
                        <div
                          key={horse.id}
                          className={`cosmic-glass p-2 rounded-lg border-2 cursor-pointer transition-all ${isSelected ? 'border-primary bg-primary/20' : isAvailable ? 'border-border hover:border-primary/50' : 'opacity-40 cursor-not-allowed'}`}
                          onClick={() => isAvailable && (isSelected ? handleHorseDeselect(player.id) : handleHorseSelect(player.id, horse))}
                        >
                          <img src={horse.src} alt={horse.name} className="w-12 h-12 object-contain mx-auto" />
                          <p className="text-center text-xs mt-1">{horse.name}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          <Button size="lg" onClick={handleStartGame} disabled={Object.keys(playerHorses).length !== players.length} className="px-8 w-64">Start Race!</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden p-4">
      <div className="particles" />
      <div className="relative container mx-auto max-w-[95vw]">
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <Button variant="ghost" onClick={() => navigate('/scenarios')} className="gap-2">
            <ArrowLeft className="w-4 h-4" /> Exit
          </Button>
          <h1 className="text-3xl font-bold aurora-text">Orizzonti del Destino</h1>
          <div className="w-24" />
        </div>

        {/* Player Score Container */}
        <div className="mb-4">
          <PlayerScore players={players} currentPlayerIndex={null} onScoreUpdate={updatePlayerScore} showPopover={true} />
        </div>

        {/* Winner Banner */}
        {gameCompleted && winner && (
          <div className="cosmic-glass p-4 mb-4 rounded-xl border-2 border-primary animate-pulse flex items-center justify-center gap-4">
            <Trophy className="w-8 h-8 text-yellow-500" />
            <div className="text-center">
              <h2 className="text-2xl font-bold text-primary">Race Completed!</h2>
              <p className="text-lg text-white"><span className="font-bold">{winner.name}</span> won!</p>
            </div>
            <Button onClick={handleNextScenario} variant="default" className="ml-8 animate-bounce">
              Next Scenario <ChevronRight className="ml-2" />
            </Button>
          </div>
        )}

        {/* Game Board */}
        <div className="w-full cosmic-glass p-4 md:p-8 rounded-xl overflow-x-auto mb-6 shadow-2xl border-primary/20">
          <div className="min-w-max mx-auto">
            <div className="flex gap-3 justify-center mb-3">
              {topRowCells.map((cell) => (
                <div key={cell.id} className={getCellStyle(cell)}>
                  <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[10px] opacity-70 uppercase font-bold">{cell.label}</span>
                  {renderHorsesInCell(getPlayersAtCell(cell.id))}
                </div>
              ))}
            </div>
            <div className="flex justify-end pr-3 mb-3">
              <div className={getCellStyle(connectorCell)}>
                <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[10px] opacity-70">{connectorCell.label}</span>
                {renderHorsesInCell(getPlayersAtCell(connectorCell.id))}
              </div>
            </div>
            <div className="flex gap-3 justify-center">
              {bottomRowCells.map((cell) => (
                <div key={cell.id} className={getCellStyle(cell)}>
                  <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[10px] opacity-70">{cell.label}</span>
                  {renderHorsesInCell(getPlayersAtCell(cell.id))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Controls & Log */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 cosmic-glass p-6 rounded-xl">
            <h2 className="text-xl font-bold mb-4 text-primary border-b border-border pb-2">Player Controls</h2>
            <div className="flex flex-wrap gap-4">
              {players.map((player) => {
                const isSelected = selectedPlayer === player.id;
                const isAtEnd = playerPositions[player.id] === 27;
                return (
                  <div key={player.id} className={`flex-1 min-w-[250px] p-4 rounded-lg border-2 transition-all cursor-pointer ${isSelected ? 'border-primary bg-primary/10' : 'border-border bg-card/30'}`} onClick={() => !isAtEnd && setSelectedPlayer(isSelected ? null : player.id)}>
                    <div className="flex items-center gap-4 mb-3">
                      <img src={playerHorses[player.id]?.src} className="w-12 h-12 object-contain" alt="horse" />
                      <div>
                        <div className="font-bold text-lg text-white">{player.name}</div>
                        <div className="text-xs text-muted-foreground">Pos: {playerPositions[player.id]} | Score: {player.score}</div>
                      </div>
                    </div>
                    {isSelected && !isAtEnd && (
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        <Button size="sm" onClick={(e) => { e.stopPropagation(); handleMovePlayer(-2); }}>-2</Button>
                        <Button size="sm" onClick={(e) => { e.stopPropagation(); handleMovePlayer(-1); }}>-1</Button>
                        <Button size="sm" onClick={(e) => { e.stopPropagation(); handleMovePlayer(1); }}>+1</Button>
                        <Button size="sm" onClick={(e) => { e.stopPropagation(); handleMovePlayer(2); }}>+2</Button>
                        <Button size="sm" variant="destructive" onClick={(e) => { e.stopPropagation(); setPlayerPositions(prev => ({...prev, [player.id]: 1})); }}>Reset</Button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="cosmic-glass p-4 rounded-xl flex items-center justify-between">
              <Button onClick={generateRandomNumber} variant="hero">Roll Dice</Button>
              <div className="w-16 h-16 rounded-xl border-2 flex items-center justify-center text-3xl font-bold bg-card text-primary">
                {showNumber ? randomNumber : '?'}
              </div>
            </div>
            {/* Outcome Label */}
            <div className={`w-full p-4 rounded-xl border transition-all duration-300 min-h-[80px] flex items-center justify-center text-center bg-card/40 ${showNumber ? 'border-primary/50 opacity-100' : 'border-transparent opacity-50'}`}>
            {showNumber ? (
            <div>
            <span className="text-[10px] uppercase text-muted-foreground block mb-1">Effect</span>
            <span className="text-md font-medium text-primary-foreground">{currentOutcomeLabel}</span>
            </div>
            ) : <span className="text-sm text-muted-foreground italic">Roll to see effect...</span>}
            </div>
            <div className="cosmic-glass p-4 rounded-xl h-[200px] overflow-y-auto">
              <h3 className="text-xs font-bold mb-2 text-muted-foreground uppercase"><History className="inline w-3 h-3 mr-1" /> Log</h3>
              {gameLog.map((log, idx) => (
                <div key={idx} className="text-[11px] mb-1 p-1 bg-card/20 rounded">
                  <span className="text-primary mr-2">[{log.timestamp}]</span> {log.message}
                </div>
              ))}
              <div ref={logEndRef} />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse-slow { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Scenario4;