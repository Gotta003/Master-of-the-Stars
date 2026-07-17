import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Trophy } from 'lucide-react';
import { useGame } from '@/context/GameContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import PlayerScore from './PlayerScore';

// Sample data for 3 rounds
const roundsData = [
  {
    topic: "Libri più venduti di sempre",
    items: [
      { rank: 1, name: "Don Chisciotte - Miguel Saavedra", points: 20 },
      { rank: 2, name: "Racconto di due città - Charles Dickens", points: 19 },
      { rank: 3, name: "Il Piccolo Principe - Antoine de Saint-Exupery", points: 18 },
      { rank: 4, name: "La Compagnia dell'Anello - J.R.R. Tolkien", points: 17 },
      { rank: 5, name: "L'alchimista - Paulo Coelho", points: 16 },
      { rank: 6, name: "Harry Potter e la Pietra Filosofale - J.K.R.", points: 15 },
      { rank: 7, name: "Il sogno della Camera - Cao Xueqin", points: 14 },
      { rank: 8, name: "Alice nel Paese delle Meraviglie - Lewis Carroll", points: 13 },
      { rank: 9, name: "Scautismo per ragazzi - R.B.P.", points: 12 },
      { rank: 10, name: "Lo Hobbit - J.R.R. Tolkien", points: 11 },
      { rank: 11, name: "Dieci Piccoli Indiani - Agatha Christie", points: 10 },
      { rank: 12, name: "Il Leone, la Strega e l'Armadio - C.S. Lewis", points: 9 },
      { rank: 13, name: "La Donna Eterna - H. Rider Haggard", points: 8 },
      { rank: 14, name: "Le Avventure di Pinocchio - Carlo Collodi", points: 7 },
      { rank: 15, name: "Il Codice da Vinci - Dan Brown", points: 6 },
      { rank: 16, name: "Il Giovane Holden - J.D. Salinger", points: 5 },
      { rank: 17, name: "I Ponti di Madison County - Robert Waller", points: 4 },
      { rank: 18, name: "Black Beauty - Anna Sewell", points: 3 },
      { rank: 19, name: "Heidi - Johanna Spyri", points: 2 },
      { rank: 20, name: "Anna dai Capelli Rossi - Lucy Montgomery", points: 1 }
    ]
  },
  {
    topic: "Città con la Popolazione Maggiore durante l'anno 1000",
    items: [
      { rank: 1, name: "Cordoba", points: 20 },
      { rank: 2, name: "Costantinopoli", points: 19 },
      { rank: 3, name: "Palermo", points: 18 },
      { rank: 4, name: "Siviglia", points: 17 },
      { rank: 5, name: "Tessalonica", points: 16 },
      { rank: 6, name: "Toledo", points: 15 },
      { rank: 7, name: "Roma", points: 14 },
      { rank: 8, name: "Merida", points: 13 },
      { rank: 9, name: "Milano", points: 12 },
      { rank: 10, name: "Kiev", points: 11 },
      { rank: 11, name: "Venezia", points: 10 },
      { rank: 12, name: "Verona", points: 9 },
      { rank: 13, name: "Parigi", points: 8 },
      { rank: 14, name: "Atene", points: 7 },
      { rank: 15, name: "Lisbona", points: 6 },
      { rank: 16, name: "Novgorod", points: 5 },
      { rank: 17, name: "Napoli", points: 4 },
      { rank: 18, name: "Londra", points: 3 },
      { rank: 19, name: "Colonia", points: 2 },
      { rank: 20, name: "Praga", points: 1 }
    ]
  },
  {
    topic: "Singoli con più Copie Vendute Digitali",
    items: [
      { rank: 1, name: "Shape On You - Ed Sheeran", points: 20 },
      { rank: 2, name: "Despacito - Luis Fonsi", points: 19 },
      { rank: 3, name: "Work - Rihanna", points: 18 },
      { rank: 4, name: "Something Just Like This - Coldplay", points: 17 },
      { rank: 5, name: "See You Again - Wiz Khalifa", points: 16 },
      { rank: 6, name: "Closer - The Chainsmokers", points: 15 },
      { rank: 7, name: "Rolling in the Deep - Adele", points: 14 },
      { rank: 8, name: "Uptown Funk - Bruno Mars", points: 13 },
      { rank: 9, name: "Bad Guy - Billie Eilish", points: 12 },
      { rank: 10, name: "Havana - Camila Cabello", points: 11 },
      { rank: 11, name: "Old Town Road - Lil Nas X", points: 10 },
      { rank: 12, name: "Call Me Maybe - Carly Rae Jepsen", points: 9 },
      { rank: 13, name: "Love Story - Taylor Swift", points: 8 },
      { rank: 14, name: "Believer - Imagine Dragons", points: 7 },
      { rank: 15, name: "God's Plan - Drake", points: 6 },
      { rank: 16, name: "Tik Tok - Keisha", points: 5 },
      { rank: 17, name: "Poker Face - Lady Gaga", points: 4 },
      { rank: 18, name: "Dark Horse - Katy Perry", points: 3 },
      { rank: 19, name: "Love Me Like You Do - Ellie Goulding", points: 2 },
      { rank: 20, name: "Love Your Self - Justin Bieber", points: 1 }
    ]
  }
];

const Scenario5 = () => {
  const { players, updatePlayerScore } = useGame();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [currentRound, setCurrentRound] = useState(1);
  const [roundData, setRoundData] = useState(null);
  const [shuffledItems, setShuffledItems] = useState([]);
  const [playerSelections, setPlayerSelections] = useState({});
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [selectionPhaseComplete, setSelectionPhaseComplete] = useState(false);
  const [revealedRanks, setRevealedRanks] = useState([]);
  const [localScores, setLocalScores] = useState({});
  const [roundComplete, setRoundComplete] = useState(false);
  const [allRoundsComplete, setAllRoundsComplete] = useState(false);
  const [currentDraftOrder, setCurrentDraftOrder] = useState([]);
  const [selectionCount, setSelectionCount] = useState(0);
  
  // State to track previous round positions for ordering
  const [previousRoundPositions, setPreviousRoundPositions] = useState({});
  
  // Store the sorted players for the specific round here
  const [activePlayerOrder, setActivePlayerOrder] = useState([]);

  // Determine player order for each round
  const getPlayerOrderForRound = () => {
    // Round 1: Order by global points (highest to lowest)
    if (currentRound === 1) {
      return [...players].sort((a, b) => (b.score || 0) - (a.score || 0));
    } 
    
    // Subsequent rounds: Order STRICTLY by previous round's position
    // We do NOT fallback to global score here to prevent the "Global Leader always goes first" issue
    return [...players].sort((a,b)=>{
      // Use string keys to ensure matching works even if IDs are numbers
      const positionA = previousRoundPositions[String(a.id)];
      const positionB = previousRoundPositions[String(b.id)];
      
      // If position is undefined (shouldn't happen), push to end
      const rankA = positionA !== undefined ? positionA : 999;
      const rankB = positionB !== undefined ? positionB : 999;
      
      return rankA - rankB; // Ascending: Rank 1 goes first
    });
  };

  // Generate the specific draft pattern: 1 2 3 4 4 3 2 1 1 2 3 4 4 3 2 1
  const generateDraftOrder = (playerOrder) => {
    const order = [];
    
    // First half: 1 2 3 4 4 3 2 1
    for (let i = 0; i < playerOrder.length; i++) {
      order.push(i);
    }
    for (let i = playerOrder.length - 1; i >= 0; i--) {
      order.push(i);
    }
    
    // Second half: 1 2 3 4 4 3 2 1
    for (let i = 0; i < playerOrder.length; i++) {
      order.push(i);
    }
    for (let i = playerOrder.length - 1; i >= 0; i--) {
      order.push(i);
    }
    
    return order;
  };

  useEffect(() => {
    initializeRound();
  }, [currentRound]);

  const initializeRound = () => {
    const data = roundsData[currentRound - 1];
    
    // Determine player order for this round based on logic
    const calculatedPlayerOrder = getPlayerOrderForRound();
    // Lock this order into state
    setActivePlayerOrder(calculatedPlayerOrder);
    
    // Generate draft order
    const draftOrder = generateDraftOrder(calculatedPlayerOrder);
    setCurrentDraftOrder(draftOrder);
    
    // Shuffle items and assign random numbers 1-20
    const itemsCopy = [...data.items];
    const shuffled = itemsCopy.sort(() => Math.random() - 0.5);
    
    // Assign random display numbers (1-20)
    const availableNumbers = Array.from({ length: 20 }, (_, i) => i + 1);
    const randomNumbers = availableNumbers.sort(() => Math.random() - 0.5);
    
    const itemsWithNumbers = shuffled.map((item, index) => ({
      ...item,
      displayNumber: randomNumbers[index]
    }));
    
    setRoundData(data);
    setShuffledItems(itemsWithNumbers);
    setPlayerSelections({});
    
    // Initialize selections
    const initialSelections = {};
    players.forEach(player => {
      initialSelections[player.id] = [];
    });
    setPlayerSelections(initialSelections);
    
    // Set current player to first in draft order
    setCurrentPlayerIndex(draftOrder[0]);
    setSelectionCount(0);
    setSelectionPhaseComplete(false);
    setRevealedRanks([]);
    
    // Initialize local scores
    const initialScores = {};
    players.forEach(player => {
      initialScores[player.id] = 0;
    });
    setLocalScores(initialScores);
    
    setRoundComplete(false);
  };

  const handleItemSelect = (item) => {
    // FIX: Use activePlayerOrder instead of players to ensure we get the correct person based on sorted rank
    const currentPlayerId = activePlayerOrder[currentPlayerIndex].id;
    
    // Check if this item is already selected
    const alreadySelected = Object.values(playerSelections).some(
      selections => selections.includes(item.displayNumber)
    );
    
    if (alreadySelected) {
      toast({
        title: "Already Selected",
        description: "This item has already been chosen",
        variant: "destructive"
      });
      return;
    }
    
    // Check if player already has 4 selections
    if (playerSelections[currentPlayerId].length >= 4) {
      return;
    }
    
    // Add selection
    const updatedSelections = {
      ...playerSelections,
      [currentPlayerId]: [...playerSelections[currentPlayerId], item.displayNumber]
    };
    setPlayerSelections(updatedSelections);
    
    // Move to next player in draft order
    const nextSelectionCount = selectionCount + 1;
    setSelectionCount(nextSelectionCount);
    
    // Check if all selections are complete (16 total selections for 4 players × 4 picks each)
    if (nextSelectionCount >= players.length * 4) {
      setSelectionPhaseComplete(true);
      return;
    }
    
    // Get next player from draft order
    const nextPlayerIndex = currentDraftOrder[nextSelectionCount];
    setCurrentPlayerIndex(nextPlayerIndex);
  };

  const handleRevealNext = () => {
    // Reveal from rank 20 down to rank 1
    const nextRankToReveal = 20 - revealedRanks.length;
    
    if (nextRankToReveal < 1) {
      finishRound();
      return;
    }
    
    // Find the item with this rank
    const revealedItem = shuffledItems.find(item => item.rank === nextRankToReveal);
    
    if (revealedItem) {
      // Update local scores for players who selected this number
      const updatedLocalScores = { ...localScores };
      
      players.forEach(player => {
        const playerNumbers = playerSelections[player.id] || [];
        if (playerNumbers.includes(revealedItem.displayNumber)) {
          // Add points based on rank (20th = 1pt, 19th = 2pts, ... 1st = 20pts)
          updatedLocalScores[player.id] += (21 - nextRankToReveal);
        }
      });
      
      setLocalScores(updatedLocalScores);
      setRevealedRanks([...revealedRanks, nextRankToReveal]);
    }
  };

  const calculateTiedPositions = (rankedPlayers) => {
    const awards = [1000, 500, 200, 100, 0];
    const results = [];
    
    let currentPosition = 0;
    let i = 0;
    
    while (i < rankedPlayers.length) {
      const currentScore = localScores[rankedPlayers[i].id] || 0;
      const tiedPlayers = [rankedPlayers[i]];
      
      // Find all players with the same score
      let j = i + 1;
      while (j < rankedPlayers.length && (localScores[rankedPlayers[j].id] || 0) === currentScore) {
        tiedPlayers.push(rankedPlayers[j]);
        j++;
      }
      
      // Calculate split points
      let totalPoints = 0;
      for (let k = 0; k < tiedPlayers.length; k++) {
        if (currentPosition + k < awards.length) {
          totalPoints += awards[currentPosition + k];
        }
      }
      const splitPoints = Math.floor(totalPoints / tiedPlayers.length);
      
      // Assign split points to all tied players
      tiedPlayers.forEach(player => {
        results.push({ player, position: currentPosition + 1, points: splitPoints });
      });
      
      // Move to next position
      currentPosition += tiedPlayers.length;
      i = j;
    }
    
    return results;
  };

  const finishRound = () => {
    // Rank players by local score for this round
    const rankedPlayers = [...players].sort((a, b) => 
      (localScores[b.id] || 0) - (localScores[a.id] || 0)
    );

    // Save positions for the NEXT round's ordering
    const newPositions = {};
    rankedPlayers.forEach((player, index)=>{
      // Use string keys for consistency
      newPositions[String(player.id)] = index + 1;
    });
    setPreviousRoundPositions(newPositions);
    
    // Calculate awards with tie handling
    const results = calculateTiedPositions(rankedPlayers);
    
    // Update global scores
    results.forEach(({ player, points }) => {
      const currentScore = player.score || 0;
      updatePlayerScore(player.id, currentScore + points);
    });
    
    toast({
      title: "Round Complete!",
      description: `${rankedPlayers[0].name} wins this round!`
    });
    
    setRoundComplete(true);
  };

  const handleNextRound = () => {
    if (currentRound < 3) {
      setCurrentRound(currentRound + 1);
    } else {
      setAllRoundsComplete(true);
    }
  };

  const handleNextScenario = () => {
    localStorage.setItem('scenario6Unlocked', 'true');
    navigate('/scenarios');
  };

  if (!roundData) return null;

  const isItemSelected = (displayNumber) => {
    return Object.values(playerSelections).some(
      selections => selections.includes(displayNumber)
    );
  };

  const getPlayerForItem = (displayNumber) => {
    for (let player of players) {
      if ((playerSelections[player.id] || []).includes(displayNumber)) {
        return player;
      }
    }
    return null;
  };

  // Player colors for highlighting
  const playerColors = [
    'bg-blue-500/20 ring-2 ring-blue-500',
    'bg-green-500/20 ring-2 ring-green-500',
    'bg-yellow-500/20 ring-2 ring-yellow-500',
    'bg-red-500/20 ring-2 ring-red-500',
    'bg-purple-500/20 ring-2 ring-purple-500',
    'bg-pink-500/20 ring-2 ring-pink-500'
  ];

  return (
    <div className="min-h-screen relative overflow-hidden p-4">
      <div className="particles" />
      {/* Increased width to 95vw */}
      <div className="relative z-10 w-full max-w-[95vw] mx-auto">
        {/* Header */}
        <Card className="mb-6 cosmic-glass border-primary/20">
          <CardHeader>
            <CardTitle className="text-4xl text-center">
              <Badge variant="outline" className="text-xl px-4 py-2 mb-4">
                Round {currentRound} of 3
              </Badge>
              <div className="mt-2 text-white">{roundData.topic}</div>
            </CardTitle>
          </CardHeader>
        </Card>

        {/* Player Scores */}
        <div className="border-t border-border pt-4">
          <PlayerScore
            players={players}
            currentPlayerIndex={null}
            onScoreUpdate={updatePlayerScore}
            showPopover={true}
          />
        </div>

        {!selectionPhaseComplete ? (
          /* Selection Phase - Three Column Layout */
          <Card className="cosmic-glass border-primary/20">
            <CardContent className="p-8">
              {/* Three Column Layout */}
              <div className="grid grid-cols-3 gap-6">
                {/* Left Two Columns - Available Items */}
                <div className="col-span-2 grid grid-cols-2 gap-4">
                  {[1, 2].map((col) => (
                    <div key={col} className="space-y-3 max-h-[1000px] overflow-y-auto pr-2">
                      {shuffledItems
                        .sort((a, b) => a.displayNumber - b.displayNumber)
                        .filter((_, index) => index % 2 === col - 1) // Split items between two columns
                        .map((item) => {
                          const selected = isItemSelected(item.displayNumber);
                          const playerOwner = getPlayerForItem(item.displayNumber);
                          
                          return (
                            <Button
                              key={item.displayNumber}
                              onClick={() => !selected && handleItemSelect(item)}
                              disabled={selected}
                              variant={selected ? "outline" : "default"}
                              className={`w-full h-auto min-h-[70px] text-left justify-start p-5 transition-all ${
                                selected ? 'opacity-80' : 'hover:scale-[1.02]'
                              }`}
                            >
                              <div className="flex items-center gap-3 w-full">
                                <Badge variant="secondary" className="text-lg px-3 py-1 shrink-0">
                                  {item.displayNumber}
                                </Badge>
                                <span className="font-medium flex-1 text-foreground">
                                  {item.name}
                                </span>
                                {selected && playerOwner && (
                                  <Badge 
                                    variant="outline" 
                                    className="shrink-0"
                                    style={{ 
                                      backgroundColor: `${playerColors[players.indexOf(playerOwner)]?.split(' ')[0]}/10`,
                                      borderColor: `${playerColors[players.indexOf(playerOwner)]?.split(' ')[1]?.replace('ring-', '')}`
                                    }}
                                  >
                                    P{activePlayerOrder.indexOf(playerOwner) + 1}
                                  </Badge>
                                )}
                              </div>
                            </Button>
                          );
                        })}
                    </div>
                  ))}
                </div>

                {/* Right Column - Player Selections */}
                <div className=" space-y-4">
                  <h4 className="text-xl font-bold text-center mb-4 text-white">Selections</h4>
                  {/* Iterate over activePlayerOrder to show players in Draft Order */}
                  {activePlayerOrder.map((player, orderIndex) => {
                    const playerIndex = players.indexOf(player);
                    const selections = playerSelections[player.id] || [];
                    const isCurrentPlayer = player.id === activePlayerOrder[currentPlayerIndex]?.id;
                    
                    return (
                      <Card 
                        key={player.id} 
                        className={`p-4 transition-all ${
                          isCurrentPlayer ? playerColors[playerIndex] + ' scale-105' : ''
                        }`}
                      >
                        <div className="font-semibold mb-3 flex items-center gap-2">
                          <Badge 
                            className="w-6 h-6 flex items-center justify-center p-0"
                            style={{ 
                              backgroundColor: playerColors[playerIndex]?.split(' ')[0]?.replace('/20', ''),
                              borderColor: playerColors[playerIndex]?.split(' ')[1]?.replace('ring-2', '').replace('ring-', '')
                            }}
                          >
                            {orderIndex + 1}
                          </Badge>
                          <span className={isCurrentPlayer ? 'font-bold text-white' : 'text-white'}>
                            {player.name}
                          </span>
                          {isCurrentPlayer && (
                            <Badge variant="secondary" className="ml-auto">
                              Current
                            </Badge>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {selections.map((num) => {
                            const item = shuffledItems.find(i => i.displayNumber === num);
                            return (
                              <div 
                                key={num} 
                                className="flex items-center gap-2 p-2 rounded border"
                                style={{ 
                                  backgroundColor: `${playerColors[playerIndex]?.split(' ')[0]}/10`,
                                  borderColor: playerColors[playerIndex]?.split(' ')[1]?.replace('ring-2', '').replace('ring-', '')
                                }}
                              >
                                <Badge variant="secondary" className="text-sm">
                                  {num}
                                </Badge>
                              </div>
                            );
                          })}
                          {Array.from({ length: 4 - selections.length }).map((_, i) => (
                            <div 
                              key={`empty-${i}`} 
                              className="flex items-center gap-2 p-2 border-2 border-dashed border-border rounded opacity-30"
                            >
                              <Badge variant="outline">?</Badge>
                            </div>
                          ))}
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        ) : !roundComplete ? (
          /* Reveal Phase - 3 Column Layout (Rankings Left, Grid Players Right) */
          <Card className="cosmic-glass border-primary/20">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h3 className="text-3xl font-bold mb-2">Revealing Rankings</h3>
                <p className="text-xl text-muted-foreground">
                  Revealed: {revealedRanks.length} / 20
                </p>
              </div>

              {/* Layout for Reveal Phase: 1 Col Rankings, 2 Cols Players (Total 3) */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column (1/3) - Rankings Display */}
                <div className="lg:col-span-1 space-y-2 max-h-[1300px] overflow-y-auto pr-2">
                  {Array.from({ length: 20 }, (_, i) => {
                    const rank = 20 - i; // Show from 20 to 1
                    const isRevealed = revealedRanks.includes(rank);
                    const item = shuffledItems.find(item => item.rank === rank);
                    const pointsForRank = 21 - rank; // 20th = 1pt, 1st = 20pts
                    const playersWhoSelected = players.filter(p => 
                      playerSelections[p.id]?.includes(item?.displayNumber)
                    );
                    
                    return (
                      <div
                        key={rank}
                        className={`p-4 rounded-lg border transition-all ${
                          isRevealed ? 'bg-primary/10 border-primary/30' : 'bg-card/50 border-border opacity-50'
                        }`}
                      >
                        <div className="flex items-center justify-between flex-wrap gap-3">
                          <div className="flex items-center gap-4 flex-wrap flex-1">
                            <Badge variant="outline" className="text-lg px-3 py-1">
                              #{rank}
                            </Badge>
                            {isRevealed && item ? (
                              <>
                                <span className="font-semibold text-white text-lg">{item.name}</span>
                                <div className="flex gap-2">
                                  <Badge className="ml-1 text-md px-2">
                                    #{item.displayNumber}
                                  </Badge>
                                  <Badge variant="secondary" className="text-md px-2">
                                    {pointsForRank} pts
                                  </Badge>
                                </div>
                              </>
                            ) : (
                              <span className="text-muted-foreground text-lg">Not revealed yet</span>
                            )}
                          </div>
                          {isRevealed && playersWhoSelected.length > 0 && (
                            <div className="flex gap-2 flex-wrap">
                              {playersWhoSelected.map(p => (
                                <Badge 
                                  key={p.id} 
                                  className="bg-green-600 text-md px-2"
                                >
                                  P{activePlayerOrder.indexOf(p) + 1}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Right Column (2/3) - Player Selections Grid */}
                <div className="lg:col-span-2">
                  <h4 className="text-2xl font-bold text-center mb-6">Player Selections & Scores</h4>
                  
                  {/* Grid within the Right Column for players */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {activePlayerOrder.map((player, orderIndex) => {
                      const playerIndex = players.indexOf(player);
                      const selections = playerSelections[player.id] || [];
                      const playerLocalScore = localScores[player.id] || 0;
                      
                      return (
                        <Card 
                          key={player.id} 
                          className="p-6 h-full"
                        >
                          <div className="font-semibold mb-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Badge 
                                className="w-8 h-8 flex items-center justify-center p-0 text-lg"
                                style={{ 
                                  backgroundColor: playerColors[playerIndex]?.split(' ')[0]?.replace('/20', ''),
                                  borderColor: playerColors[playerIndex]?.split(' ')[1]?.replace('ring-2', '').replace('ring-', '')
                                }}
                              >
                                {orderIndex + 1}
                              </Badge>
                              <span className="text-white text-xl">{player.name}</span>
                            </div>
                            <div className="text-right">
                              <div className="text-base text-muted-foreground">Local</div>
                              <div className="text-2xl font-bold text-primary">{playerLocalScore}</div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            {selections.map((num) => {
                              const item = shuffledItems.find(i => i.displayNumber === num);
                              const isRevealed = item && revealedRanks.includes(item.rank);
                              const pointsForItem = isRevealed ? (21 - item.rank) : 0;
                              
                              return (
                                <div 
                                  key={num} 
                                  className={`flex items-center justify-between p-3 rounded border transition-all ${
                                    isRevealed ? 'bg-green-500/20 border-green-500/50' : ''
                                  }`}
                                  style={{ 
                                    backgroundColor: isRevealed 
                                      ? 'rgba(34, 197, 94, 0.1)' 
                                      : `${playerColors[playerIndex]?.split(' ')[0]}/10`,
                                    borderColor: isRevealed 
                                      ? 'rgb(34, 197, 94)' 
                                      : playerColors[playerIndex]?.split(' ')[1]?.replace('ring-2', '').replace('ring-', '')
                                  }}
                                >
                                  <div className="flex items-center gap-2">
                                    <Badge variant="secondary" className="text-sm h-7 px-2">
                                      {num}
                                    </Badge>
                                    {isRevealed && (
                                      <span className="text-sm font-medium leading-none">#{item.rank}</span>
                                    )}
                                  </div>
                                  {isRevealed && (
                                    <Badge className="bg-green-600 text-sm h-7 px-2">
                                      +{pointsForItem}
                                    </Badge>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="text-center mt-8">
                <Button
                  onClick={handleRevealNext}
                  size="lg"
                  className="px-10 py-6 text-lg"
                >
                  {revealedRanks.length < 20 ? 'Reveal Next' : 'Finish Round'}
                  <ArrowRight className="ml-2 w-6 h-6" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : allRoundsComplete ? (
          /* All Rounds Complete */
          <Card className="cosmic-glass border-primary/20 animate-in fade-in zoom-in duration-500">
            <CardContent className="p-8 text-center">
              <Trophy className="w-24 h-24 mx-auto mb-2 text-yellow-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
              <h2 className="text-4xl font-extrabold mb-2 text-white">Final Standings</h2>
              <p className="text-muted-foreground mb-8">The competition has concluded!</p>
              
              <div className="space-y-4 mb-10 max-w-2xl mx-auto">
                {[...players]
                  .sort((a, b) => (b.score || 0) - (a.score || 0)) // Reorganizing players by points
                  .map((player, index) => {
                    // Assigning special colors for top 3
                    const isFirst = index === 0;
                    const isSecond = index === 1;
                    const isThird = index === 2;

                    return (
                      <div
                        key={player.id}
                        className={`p-6 rounded-xl border transition-all duration-300 transform hover:scale-[1.02] ${
                          isFirst ? 'bg-yellow-500/10 border-yellow-500/50 shadow-[0_0_20px_rgba(234,179,8,0.2)]' : 
                          isSecond ? 'bg-slate-300/10 border-slate-300/50' :
                          isThird ? 'bg-amber-700/10 border-amber-700/50' :
                          'bg-card/50 border-primary/20'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-6">
                            <div className={`w-12 h-12 flex items-center justify-center rounded-full font-bold text-2xl ${
                               isFirst ? 'bg-yellow-500 text-black' : 
                               isSecond ? 'bg-slate-300 text-black' :
                               isThird ? 'bg-amber-700 text-white' :
                               'bg-secondary text-muted-foreground'
                            }`}>
                              {index + 1}
                            </div>
                            <div className="text-left">
                              <span className={`text-2xl font-bold block ${isFirst ? 'text-yellow-500' : 'text-white'}`}>
                                {player.name}
                              </span>
                              {isFirst && <Badge variant="outline" className="text-yellow-500 border-yellow-500">Grand Champion</Badge>}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-3xl font-black text-primary">
                              {player.score || 0}
                              <span className="text-sm ml-2 text-muted-foreground font-normal">PTS</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>

              <Button
                onClick={handleNextScenario}
                size="lg"
                className="px-12 py-8 text-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
              >
                Continue to Scenarios
                <ArrowRight className="ml-3 w-6 h-6" />
              </Button>
            </CardContent>
          </Card>
        ) : (
          /* Round Complete */
          <Card className="cosmic-glass border-primary/20">
            <CardContent className="p-8 text-center">
              <Trophy className="w-24 h-24 mx-auto mb-6 text-primary" />
              <h2 className="text-3xl font-bold mb-6">Round {currentRound} Complete!</h2>
              
              <div className="space-y-4 mb-8">
                {calculateTiedPositions([...players].sort((a, b) => 
                  (localScores[b.id] || 0) - (localScores[a.id] || 0)
                )).map(({ player, position, points }) => (
                  <div
                    key={player.id}
                    className="p-6 rounded-lg bg-card border border-primary/20"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Badge className="text-xl px-4 py-2">
                          {position}
                        </Badge>
                        <span className="text-xl font-bold">{player.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground mb-1">
                          Local: {localScores[player.id] || 0} pts
                        </div>
                        <div className="text-2xl font-bold text-primary">
                          +{points} global pts
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Button
                onClick={handleNextRound}
                size="lg"
                className="px-8"
              >
                {currentRound < 3 ? 'Next Round' : 'View Final Results'}
                <ArrowRight className="ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Scenario5;