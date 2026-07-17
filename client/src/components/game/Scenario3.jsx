import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  Trash2, 
  XCircle, 
  CheckCircle, 
  ArrowUp, 
  ArrowDown, 
  Check, 
  X, 
  Users, 
  SkipForward,
  GripVertical
} from 'lucide-react';
import { useGame } from '@/context/GameContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import PlayerScore from './PlayerScore';

const categories = {
  "Classici Disney": {
    correct: [
      { id: '1', text: 'Dumbo', year: 1941 },
      { id: '2', text: 'Alice nel Paese delle Meraviglie', year: 1951 },
      { id: '3', text: 'La Carica dei 100 e uno', year: 1961 },
      { id: '4', text: 'Il Libro della Giungla', year: 1964 },
      { id: '5', text: 'La Sirenetta', year: 1989 },
      { id: '6', text: 'Aladdin', year: 1992 },
      { id: '7', text: 'Mulan', year: 1998 },
      { id: '8', text: 'Lilo & Stitch', year: 2002 },
    ],
    intruders: [
      { id: 'i1', text: 'Shrek', year: null },
      { id: 'i2', text: 'Inside Out', year: null}
    ]
  },
  "Saghe Letterarie Fantasy": {
    correct: [
      { id: '1', text: 'Le Cronache di Narnia', year: 1950 },
      { id: '2', text: 'Il Signore degli Anelli', year: 1956 },
      { id: '3', text: 'La Ruota del Tempo', year: 1990 },
      { id: '4', text: 'Le Cronache del Ghiaccio e del Fuoco', year: 1996 },
      { id: '5', text: 'Harry Potter', year: 1997 },
      { id: '6', text: 'Artemis Fowl', year: 2001 },
      { id: '7', text: 'Eragon', year: 2002 },
      { id: '8', text: "Percy Jackson e gli Dei dell'Olimpo", year: 2005 },
      { id: '9', text: "Shadowhinters", year: 2007},
      { id: '10', text: "Caraval", year: 2017}
    ],
    intruders: []
  },
  "Età Preistoriche e Storiche": {
    correct: [
      { id: '1', text: 'Paleolitico', year: -100000 },
      { id: '2', text: 'Neolitico', year: -10000 },
      { id: '3', text: 'Età dei Metalli', year: -1000 },
      { id: '4', text: 'Età Antica', year: 456 },
      { id: '5', text: 'Alto Medioevo', year: 1000 },
      { id: '6', text: 'Basso Medioevo', year: 1492 },
      { id: '7', text: 'Età Moderna', year: 1861 },
      { id: '8', text: 'Età Contemporanea', year: 2025 },
    ],
    intruders: [
      { id: 'i1', text: "Età dell'oro", year: null },
      { id: 'i2', text: 'Età del bronzo', year: null },
    ]
  },
  "Christopher Nolan": {
    correct: [
      { id: '1', text: 'Memento', year: 2000 },
      { id: '2', text: 'Batman: Begins', year: 2005 },
      { id: '3', text: 'The Prestige', year: 2006 },
      { id: '4', text: 'Il Cavaliere Oscuro', year: 2008 },
      { id: '5', text: 'Inception', year: 2010 },
      { id: '6', text: 'Il Cavaliere Oscuro - Il Ritorno', year: 2012 },
      { id: '7', text: 'Interstellar', year: 2014 },
      { id: '8', text: 'Dunkirk', year: 2017 },
      { id: '9', text: 'TENET', year: 2020},
    ],
    intruders: [
      { id: 'i1', text: 'A.I. - Intelligenza Artificiale', year: null },
    ]
  },
  "Personaggi Storici": {
    correct: [
      { id: '1', text: 'Alessandro Magno', year: -356},
      { id: '2', text: 'Giulio Cesare', year: -100},
      { id: '3', text: 'Gesù di Nazaret', year: 0 },
      { id: '4', text: 'Maometto', year: 580 },
      { id: '5', text: 'Gengis Khan', year: 1162},
      { id: '6', text: 'Leonardo da Vinci', year: 1452 },
      { id: '7', text: 'Isaac Netwon', year: 1643},
      { id: '8', text: 'Maria Curie', year: 1867 },
      { id: '9', text: 'Albert Einstein', year: 1879 },
    ],
    intruders: [
      { id: 'i1', text: 'Tao Yang', year: null },
    ]
  },
  "Saghe Fantasy": {
    correct: [
      { id: '1', text: 'Willow', year: 1988 },
      { id: '2', text: 'Il Signore degli Anelli', year: 2003 },
      { id: '3', text: 'Eragon', year: 2006 },
      { id: '4', text: 'Le Cronache di Narnia', year: 2010},
      { id: '5', text: 'Harry Potter', year: 2011 },
      { id: '6', text: 'Game of Thrones', year: 2019},
      { id: '7', text: 'His Dark Materials', year: 2022 },
      { id: '8', text: "Percy Jackson e gli dei dell'Olimpo", year: 2025 },
    ],
    intruders: [
      { id: 'i1', text: 'Hunger Games', year: null },
      { id: 'i2', text: 'Divergent', year: null },
    ]
  },
  "Taylor Swift": {
    correct: [
      { id: '1', text: 'Contratto con la Big Machine Records', year: 2006 },
      { id: '2', text: "Pubblicato Album: Taylor Swift", year: 2006 },
      { id: '3', text: "Pubblicato Album: Fearless", year: 2008 },
      { id: '4', text: 'Singolo per il film "The Hunger Games', year: 2012 },
      { id: '5', text: 'Pubblicato Album: 1989', year: 2014 },
      { id: '6', text: 'Pubblicato Album: Reputation', year: 2017 },
      { id: '7', text: 'Recita in Cats', year: 2019 },
      { id: '8', text: 'Pubblicato Album: Folklore', year: 2020 },
      { id: '9', text: 'Recita in Amsterdam', year: 2022 },
      { id: '10', text: 'Eras Tour', year: 2023 },
    ],
    intruders: [
    ]
  },
  "Death Star": {
    correct: [
      { id: '1', text: 'Una Nuova Speranza', year: 1977 },
      { id: '2', text: "L'impero Colpisce Ancora", year: 1980 },
      { id: '3', text: "Il Ritorno dello Jedi", year: 1983 },
      { id: '4', text: 'La Minaccia Fantasma', year: 1999 },
      { id: '5', text: "L'attacco dei Cloni", year: 2002 },
      { id: '6', text: 'La Vendetta dei Sith', year: 1982 },
      { id: '7', text: 'Il Risveglio della Forza', year: 2015 },
      { id: '8', text: 'Rogue One', year: 2016 },
      { id: '9', text: 'Gli Ultimi Jedi', year: 2018}
    ],
    intruders: [
      { id: 'i1', text: 'Ben Solo', year: null}
    ]
  },
  "Marvel": {
    correct: [
      { id: '1', text: "Blade", year: 1998},
      { id: '2', text: "Spiderman 2", year: 2004},
      { id: '3', text: "Ghost Rider", year: 2007},
      { id: '4', text: "Thor", year: 2011},
      { id: '5', text: "X-Men - Giorni di un futuro passato", year: 2014},
      { id: '6', text: "Avengers: Infinity War", year: 2018},
      { id: '7', text: "Shang-Chi e la leggenda dei Dieci Anelli", year: 2021},
      { id: '8', text: "Madame Web", year: 2024},
    ],
    intruders: [
      { id: 'i1', text: "Midnight Sons", year: null},
      { id: 'i2', text: "I Fantastici Quattro e la Zona Negativa", year: null},
    ]
  }
};

export default function Scenario3() {
  const { players, updatePlayerScore } = useGame();
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [remainingItems, setRemainingItems] = useState([]);
  const [currentItem, setCurrentItem] = useState(null);
  const [timelineItems, setTimelineItems] = useState([]);
  const [binItems, setBinItems] = useState([]);
  const [lockedItems, setLockedItems] = useState([]);
  const [gameEnded, setGameEnded] = useState(false);
  const [pendingPlacement, setPendingPlacement] = useState(null);
  const [activeDropZone, setActiveDropZone] = useState(null);
  const [usedCategories, setUsedCategories] = useState(new Set());
  const [temporaryPosition, setTemporaryPosition] = useState(null);
  const [teams, setTeams] = useState([]);
  const [teamCreationMode, setTeamCreationMode] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Initialize teams when players change
  useEffect(() => {
    if (players.length > 0 && teams.length === 0) {
      const newTeams = [];
      for (let i = 0; i < players.length; i += 2) {
        if (i + 1 < players.length) {
          newTeams.push({
            id: `team-${i/2}`,
            name: `Team ${(i/2) + 1}`,
            players: [players[i], players[i + 1]],
            score: 0
          });
        } else {
          newTeams.push({
            id: `team-${i/2}`,
            name: `Team ${(i/2) + 1}`,
            players: [players[i]],
            score: 0
          });
        }
      }
      setTeams(newTeams);
      setTeamCreationMode(false);
    }
  }, [players, teams.length]);

  // --- NEW FEATURE: SKIP PLAYER ---
  const handleSkipTurn = () => {
    const nextPlayerIndex = (currentPlayerIndex + 1) % players.length;
    
    // Check for round completion if we loop back to start
    if (nextPlayerIndex === 0) {
      if (currentRound === 1) {
        setCurrentRound(2);
      } else {
        setCurrentRound(3);
      }
    }
    
    setCurrentPlayerIndex(nextPlayerIndex);
    toast({
      title: "Player Skipped",
      description: `Turn passed to ${players[nextPlayerIndex].name}`,
    });
  };

  // --- RENDERING HELPERS ---

  // Enhanced Drop Zone with Click-to-Insert
  const renderDropZone = (position, label) => {
    // Only show clickable drop zones if we have an item and it's not already pending
    const isActive = currentItem && !pendingPlacement;

    return (
      <div
        onDragOver={(e) => handleDragOver(e, position)}
        onDragLeave={handleDragLeave}
        onDrop={(e) => handleDropTimeline(e, position)}
        onClick={() => isActive && handleDropTimeline({ preventDefault: () => {} }, position)}
        className={`transition-all duration-200 cursor-pointer group ${
          activeDropZone === position
            ? 'h-16 bg-primary/20 border-2 border-primary border-dashed rounded-lg flex items-center justify-center scale-105'
            : isActive 
              ? 'h-8 border-2 border-transparent hover:border-primary/30 hover:bg-primary/5 rounded-lg flex items-center justify-center' 
              : 'h-2'
        }`}
      >
        {activeDropZone === position && (
          <div className="flex items-center gap-2 text-primary font-semibold">
            <span className="text-lg">+</span>
            {label}
          </div>
        )}
        {/* Helper text when just hovering/available */}
        {!activeDropZone && isActive && (
          <div className="hidden group-hover:flex text-xs text-primary/70 font-medium items-center gap-1">
             <ArrowRight className="w-3 h-3" /> Click to Insert Here
          </div>
        )}
      </div>
    );
  };

  // Render Timeline with Integrated Controls
  const renderTimelineWithTemporary = () => {
    const items = [...timelineItems];
    
    // Insert temporary item if pending placement is in timeline
    if (pendingPlacement && pendingPlacement.position !== 'bin' && temporaryPosition !== null) {
      items.splice(temporaryPosition, 0, { ...pendingPlacement.item, isTemporary: true });
    }

    return (
      <div className="space-y-2">
        {/* Top drop zone */}
        {renderDropZone(0, timelineItems.length === 0 ? 'Start Timeline Here' : 'Insert at Start')}

        {items.map((item, index) => {
          if (item.isTemporary) {
            // RENDER THE INTERACTIVE ADJUSTMENT CARD
            return (
              <div key="temp-item" className="my-2 animate-in fade-in zoom-in duration-300">
                <Card className="border-2 border-yellow-500 bg-yellow-500/10 shadow-[0_0_15px_rgba(234,179,8,0.3)]">
                  <CardContent className="p-4">
                     <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-black font-bold animate-pulse">
                           ?
                        </div>
                        <span className="font-bold text-lg">{item.text}</span>
                     </div>
                     
                     <div className="grid grid-cols-2 gap-3">
                        {/* Movement Controls */}
                        <div className="flex gap-2">
                           <Button 
                              onClick={moveItemUp} 
                              disabled={temporaryPosition <= 0}
                              variant="hero" size="sm" className="flex-1"
                           >
                              <ArrowUp className="w-4 h-4 mr-1" /> Up
                           </Button>
                           <Button 
                              onClick={moveItemDown} 
                              disabled={temporaryPosition >= timelineItems.length}
                              variant="hero" size="sm" className="flex-1"
                           >
                              <ArrowDown className="w-4 h-4 mr-1" /> Down
                           </Button>
                        </div>
                        {/* Action Controls */}
                        <div className="flex gap-2">
                           <Button 
                              onClick={confirmPlacement} 
                              variant="default" size="sm" className="flex-1 bg-green-600 hover:bg-green-700"
                           >
                              <Check className="w-4 h-4 mr-1" /> Confirm
                           </Button>
                           <Button 
                              onClick={cancelPlacement} 
                              variant="destructive" size="sm" className="w-10 px-0"
                              title="Cancel"
                           >
                              <X className="w-4 h-4" />
                           </Button>
                        </div>
                     </div>
                     <div className="text-center mt-2 text-xs text-yellow-600/80 uppercase font-bold tracking-wider">
                        Pending Position: {index + 1}
                     </div>
                  </CardContent>
                </Card>
                {/* Drop zone after temp item is effectively the next slot */}
                {renderDropZone(index + 1, `Insert after`)}
              </div>
            );
          }

          // RENDER STANDARD ITEM
          return (
            <div key={item.id}>
              <div className="flex items-center gap-3 p-4 rounded-lg border-2 bg-secondary/10 border-secondary/20 shadow-sm relative group">
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center text-xs font-bold border-2 border-background z-10">
                  {index + 1}
                </div>
                <div className="ml-2 flex-1">
                  <p className="font-medium text-foreground">{item.text}</p>
                </div>
                <CheckCircle className="w-5 h-5 text-secondary/50" />
              </div>
              
              {/* Drop zone after this item */}
              {renderDropZone(index + 1, `Insert after ${index + 1}`)}
            </div>
          );
        })}
      </div>
    );
  };

  const startCategory = (categoryName) => {
    const categoryData = categories[categoryName];
    const allItems = [...categoryData.correct, ...categoryData.intruders];
    const shuffled = allItems.sort(() => Math.random() - 0.5);
    setRemainingItems(shuffled);
    setCurrentItem(shuffled[0]);
    setTimelineItems([]);
    setBinItems([]);
    setLockedItems([]);
    setPendingPlacement(null);
    setActiveDropZone(null);
    setTemporaryPosition(null);
    setSelectedCategory(categoryName);
    
    setUsedCategories(prev => new Set([...prev, categoryName]));
  };

  const handleDragStart = (e, item) => {
    if (!currentItem || item.id !== currentItem.id) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.effectAllowed = 'move';
    setActiveDropZone('dragging');
  };

  const handleDragEnd = () => {
    setActiveDropZone(null);
  };

  const handleDragOver = (e, position) => {
    e.preventDefault();
    if (currentItem && !pendingPlacement) {
      setActiveDropZone(position);
    }
  };

  const handleDragLeave = () => {
    setActiveDropZone(null);
  };

  const handleDropTimeline = (e, index) => {
    if(e) e.preventDefault();
    if (!currentItem || pendingPlacement) return;

    setTemporaryPosition(index);
    setPendingPlacement({
      item: currentItem,
      position: index
    });
    setActiveDropZone(null);
  };

  const handleDropBin = (e) => {
    if(e) e.preventDefault();
    if (!currentItem || pendingPlacement) return;

    setPendingPlacement({
      item: currentItem,
      position: 'bin'
    });
    setActiveDropZone(null);
  };

  const moveItemUp = () => {
    if (temporaryPosition === null || temporaryPosition <= 0) return;
    setTemporaryPosition(temporaryPosition - 1);
    setPendingPlacement(prev => ({
      ...prev,
      position: temporaryPosition - 1
    }));
  };

  const moveItemDown = () => {
    if (temporaryPosition === null || temporaryPosition >= timelineItems.length) return;
    setTemporaryPosition(temporaryPosition + 1);
    setPendingPlacement(prev => ({
      ...prev,
      position: temporaryPosition + 1
    }));
  };

  const confirmPlacement = () => {
    if (!pendingPlacement) return;

    const { item, position } = pendingPlacement;

    if (position === 'bin') {
      setBinItems([...binItems, item]);
    } else {
      const newTimeline = [...timelineItems];
      newTimeline.splice(position, 0, item);
      setTimelineItems(newTimeline);
    }

    const nextRemaining = remainingItems.slice(1);
    setRemainingItems(nextRemaining);
    setLockedItems([...lockedItems, item.id]);
    setPendingPlacement(null);
    setTemporaryPosition(null);
    setCurrentItem(nextRemaining[0] || null);
  };

  const cancelPlacement = () => {
    setPendingPlacement(null);
    setTemporaryPosition(null);
  };

  const finishPlayerTurn = () => {
    const currentPlayer = players[currentPlayerIndex];
    
    toast({
      title: "Turn Complete!",
      description: `${currentPlayer.name} has finished. Enter score manually.`,
    });

    setSelectedCategory(null);
    setRemainingItems([]);
    setCurrentItem(null);
    setTimelineItems([]);
    setBinItems([]);
    setLockedItems([]);
    setPendingPlacement(null);
    setActiveDropZone(null);
    setTemporaryPosition(null);

    const nextPlayerIndex = (currentPlayerIndex + 1) % players.length;
    
    if (nextPlayerIndex === 0) {
      if (currentRound === 2) {
        setGameEnded(true);
      } else {
        setCurrentRound(2);
        setCurrentPlayerIndex(0);
      }
    } else {
      setCurrentPlayerIndex(nextPlayerIndex);
    }
  };

  const handleNextScenario = () => {
    localStorage.setItem('scenario4Unlocked', 'true');
    navigate('/scenarios');
  };

  const availableCategories = Object.keys(categories).filter(
    cat => !usedCategories.has(cat)
  );

  // --- VIEW 1: TEAM CREATION ---
  if (teamCreationMode) {
    return (
      <div className="min-h-screen relative overflow-hidden p-6">
        <div className="particles" />
        <div className="relative z-10 container mx-auto max-w-4xl">
          <Card className="cosmic-glass border-primary/30">
            <CardHeader>
              <CardTitle className="text-4xl text-center aurora-text">
                Create Teams
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {teams.map((team) => (
                    <Card key={team.id} className="bg-primary/10 border-primary/30">
                      <CardContent className="p-4">
                        <h3 className="font-bold text-lg mb-2">{team.name}</h3>
                        <div className="space-y-1">
                          {team.players.map(player => (
                            <div key={player.id} className="flex items-center gap-2">
                              <Users className="w-4 h-4" />
                              <span>{player.name}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Button onClick={() => setTeamCreationMode(false)} variant="hero" size="lg">
                  Start Game
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // --- VIEW 2: CATEGORY SELECTION ---
  if (!selectedCategory && !gameEnded) {
    const allCategoriesUsed = availableCategories.length === 0;

    return (
      <div className="min-h-screen relative overflow-hidden p-6">
        <div className="particles" />
        <div className="relative z-10 container mx-auto max-w-6xl">
          <Card className="cosmic-glass border-primary/30 mb-6">
            <CardHeader>
              <CardTitle className="text-4xl text-center aurora-text">
                Time Runs Out - Round {currentRound}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="text-lg">Current Player:</span>
                <Badge variant="secondary" className="text-xl px-6 py-2">
                  {players[currentPlayerIndex]?.name}
                </Badge>
                {/* SKIP PLAYER BUTTON */}
                <Button 
                   onClick={handleSkipTurn} 
                   variant="cosmic" 
                   size="icon" 
                   title="Skip to next player"
                   className="rounded-full hover:bg-primary/20"
                >
                   <SkipForward className="w-5 h-5" />
                </Button>
              </div>
              
              {allCategoriesUsed ? (
                <div className="text-center py-8">
                  <p className="text-2xl font-bold text-primary mb-4">All Categories Completed!</p>
                  <Button onClick={() => setGameEnded(true)} variant="hero" size="lg">
                    Show Final Scores
                  </Button>
                </div>
              ) : (
                <>
                  <p className="text-center text-lg mb-6">Choose a category to start the timeline</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {availableCategories.map((cat) => (
                      <Button 
                        key={cat} 
                        onClick={() => startCategory(cat)} 
                        variant="hero" 
                        className="h-24 text-lg relative overflow-hidden group"
                      >
                         <span className="relative z-10">{cat}</span>
                         <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                      </Button>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
          
          <Card className="cosmic-glass border-secondary/30">
             <CardHeader>
                <CardTitle className="text-white text-center text-2xl">Punti</CardTitle>
             </CardHeader>
            <CardContent>
              <PlayerScore 
                players={players} 
                currentPlayerIndex={currentPlayerIndex} 
                onScoreUpdate={updatePlayerScore} 
                showPopover={false} 
              />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // --- VIEW 3: GAME OVER ---
  if (gameEnded) {
    return (
      <div className="min-h-screen relative overflow-hidden p-6">
        <div className="particles" />
        <div className="relative z-10 container mx-auto max-w-4xl">
          <Card className="cosmic-glass border-primary/50 shadow-glow-primary">
            <CardContent className="pt-6 text-center space-y-4">
              <h2 className="text-4xl font-bold aurora-text">Game Complete!</h2>
              <p className="text-xl">Final Scores:</p>
              <div className="flex flex-col gap-2 max-w-md mx-auto">
                {players.sort((a, b) => b.score - a.score).map((p, i) => (
                  <div key={p.id} className="flex justify-between items-center p-4 rounded-lg bg-primary/10">
                    <span className="font-bold text-lg">{i === 0 && '👑 '}{p.name}</span>
                    <span className="text-2xl font-bold text-primary">{p.score} pts</span>
                  </div>
                ))}
              </div>
              <Button onClick={handleNextScenario} variant="hero" size="lg" className="gap-2 mt-6">
                Next Scenario <ArrowRight className="w-5 h-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // --- VIEW 4: ACTIVE GAMEPLAY ---
  return (
    <div className="min-h-screen relative overflow-hidden p-4 md:p-6">
      <div className="particles" />
      <div className="relative z-10 container mx-auto max-w-7xl">
        
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
           <Badge variant="outline" className="text-lg px-4 py-2 bg-background/50 backdrop-blur">
             Category: <span className="text-primary ml-2">{selectedCategory}</span>
           </Badge>
           <div className="flex gap-2">
              <Badge variant="secondary">Player: {players[currentPlayerIndex]?.name}</Badge>
              <Badge variant="secondary">Placed: {lockedItems.length}/{timelineItems.length + remainingItems.length + binItems.length}</Badge>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT COLUMN: ACTIVE CARD & CONTROLS (Sticky on desktop) */}
          <div className="lg:col-span-4 lg:sticky lg:top-4 h-fit space-y-4 order-2 lg:order-1">
             
             {/* Current Item Card */}
             <Card className={`cosmic-glass border-2 transition-all duration-300 ${currentItem && !pendingPlacement ? 'border-primary shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)]' : 'border-muted opacity-80'}`}>
               <CardHeader className="pb-2">
                 <CardTitle className="text-center text-lg uppercase tracking-wider text-muted-foreground">Current Event</CardTitle>
               </CardHeader>
               <CardContent className="space-y-4">
                 {currentItem && !pendingPlacement ? (
                   <>
                     <div 
                       draggable 
                       onDragStart={(e) => handleDragStart(e, currentItem)}
                       onDragEnd={handleDragEnd}
                       className="flex flex-col items-center justify-center min-h-[160px] p-6 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 cursor-grab active:cursor-grabbing hover:scale-[1.02] transition-transform"
                     >
                       <GripVertical className="w-6 h-6 text-primary/40 mb-2" />
                       <span className="text-2xl font-bold text-center leading-tight">{currentItem.text}</span>
                     </div>
                     
                     <div className="grid grid-cols-1 gap-2">
                        <Button 
                           variant="destructive" 
                           className="w-full gap-2 h-12 text-lg"
                           onClick={() => handleDropBin(null)}
                        >
                           <Trash2 className="w-5 h-5" /> Is it an Intruder?
                        </Button>
                        <p className="text-xs text-center text-muted-foreground mt-2">
                           Drag to timeline OR click insert buttons on the right.
                        </p>
                     </div>
                   </>
                 ) : (
                   <div className="flex items-center justify-center min-h-[160px] rounded-xl bg-muted/10 border border-dashed border-muted">
                     <span className="text-muted-foreground italic">Waiting for next event...</span>
                   </div>
                 )}
               </CardContent>
             </Card>

             {/* Bin Summary */}
             <Card className="cosmic-glass border-destructive/20">
               <CardHeader className="py-3">
                 <CardTitle className="text-sm flex items-center gap-2 text-destructive"><Trash2 className="w-4 h-4" /> Intruders Bin</CardTitle>
               </CardHeader>
               <CardContent>
                 <div 
                   onDragOver={(e) => handleDragOver(e, 'bin')}
                   onDragLeave={handleDragLeave}
                   onDrop={handleDropBin}
                   className={`min-h-[80px] p-2 rounded-lg transition-all duration-200 ${
                     activeDropZone === 'bin' ? 'bg-destructive/20 border-2 border-dashed border-destructive' : 'bg-destructive/5'
                   }`}
                 >
                   {binItems.length === 0 ? (
                     <div className="h-full flex items-center justify-center text-xs text-muted-foreground">
                       Empty
                     </div>
                   ) : (
                     <div className="flex flex-wrap gap-2">
                       {binItems.map((item) => (
                         <Badge key={item.id} variant="destructive" className="text-xs">
                           {item.text}
                         </Badge>
                       ))}
                     </div>
                   )}
                 </div>
               </CardContent>
             </Card>

             {/* Action Buttons */}
             {!currentItem && !pendingPlacement && (
                <Button 
                onClick={finishPlayerTurn} 
                variant="hero" 
                size="lg" 
                className="w-full"
                >
                Finish Turn <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
             )}
          </div>

          {/* RIGHT COLUMN: TIMELINE (Main Game Area) */}
          <div className="lg:col-span-8 order-1 lg:order-2">
             <Card className="cosmic-glass border-secondary/30 min-h-[600px]">
               <CardHeader className="border-b border-border/50 sticky top-0 bg-background/80 backdrop-blur z-20">
                 <CardTitle className="flex text-white items-center gap-2">
                    Chronological Order <span className="text-xl font-normal text-muted-foreground">(Oldest Top -> Newest Bottom)</span>
                 </CardTitle>
               </CardHeader>
               <CardContent className="pt-6">
                 {/* Bin Confirmation Modal (Overlay) */}
                 {pendingPlacement && pendingPlacement.position === 'bin' && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                       <Card className="w-full max-w-md border-destructive shadow-2xl animate-in fade-in zoom-in duration-200">
                          <CardHeader>
                             <CardTitle className="text-destructive flex items-center gap-2">
                                <Trash2 className="w-6 h-6" /> Confirm Intruder
                             </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-6">
                             <p className="text-lg text-white text-center">
                                Are you sure <strong>"{pendingPlacement.item.text}"</strong> does not belong in this timeline?
                             </p>
                             <div className="flex gap-3">
                                <Button onClick={cancelPlacement} variant="hero" className="flex-1">Cancel</Button>
                                <Button onClick={confirmPlacement} variant="destructive" className="flex-1">Yes, Bin It</Button>
                             </div>
                          </CardContent>
                       </Card>
                    </div>
                 )}

                 {renderTimelineWithTemporary()}
                 
               </CardContent>
             </Card>
          </div>

        </div>
      </div>
    </div>
  );
}