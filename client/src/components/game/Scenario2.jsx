import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bomb, Trophy, ArrowRight } from 'lucide-react';
import { useGame } from '@/context/GameContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import PlayerScore from './PlayerScore';

import titanic from "@/images/scenario2/1_Titanic.jpg";
import insideout2 from "@/images/scenario2/2_Inside_Out_2.webp";
import avengers from "@/images/scenario2/3_Avengers.jpeg";
import avatar2 from "@/images/scenario2/4_Avatar_2.webp";
import lotr from "@/images/scenario2/5_LOTR.jpg";
import fef7 from "@/images/scenario2/6_F&F7.jpeg";
import barbie from "@/images/scenario2/7_Barbie.jpg";
import beautyandbeast from "@/images/scenario2/8_Beauty&Beast.webp";
import darkknight from "@/images/scenario2/9_Il_Cavaliere_Oscuro_Il_Ritorno.jpg";
import jurassicpark from "@/images/scenario2/10_Jurassic_Park.webp";
import starwarsix from "@/images/scenario2/11_Star_Wars_IX.jpg";
import liloestitch from "@/images/scenario2/12_Lilo&Stitch.jpg";
import joker from "@/images/scenario2/13_Joker.webp";
import capitanmarvel from "@/images/scenario2/14_Capitan_Marvel.jpg";
import topgunmaverick from "@/images/scenario2/15_Top_Gun_Maverick.webp";
import piratideicaraibi from "@/images/scenario2/16_Pirati_dei_Caraibi_3.jpeg";
import cattivissimome2 from "@/images/scenario2/17_Cattivissimo_Me_2.jpg";
import harrypotter from "@/images/scenario2/18_Harry_Potter_7_1.jpeg";
import doctorstrange2 from "@/images/scenario2/19_Doctor_Strange_2.webp";
import shrek2 from "@/images/scenario2/20_Shrek_2.jpg";

// Round 1: 50 Film con l'incasso più alto nella storia del cinema
const round1Grid = [
  { id: '1', type: 'correct', label: 'easy', title: "Titanic", image: titanic, points: 150, revealed: false },
  { id: '2', type: 'correct', label: 'easy', title: "Inside Out 2", image: insideout2, points: 150, revealed: false },
  { id: '3', type: 'correct', label: 'easy', title: "The Avengers", image: avengers, points: 150, revealed: false },
  { id: '4', type: 'correct', label: 'easy', title: "Avatar 2", image: avatar2, points: 150, revealed: false },
  { id: '5', type: 'correct', label: 'easy', title: "LOTR: Il Ritorno del Re", image: lotr, points: 150, revealed: false },
  { id: '6', type: 'correct', label: 'easy', title: "Fast & Furious 7", image: fef7, points: 150, revealed: false },
  { id: '7', type: 'correct', label: 'easy', title: "Barbie", image: barbie, points: 150, revealed: false },
  { id: '8', type: 'correct', label: 'easy', title: "The Beauty and the Beast", image: beautyandbeast, points: 150, revealed: false },
  { id: '9', type: 'correct', label: 'easy', title: "Il Cavaliere Oscuro - Il Ritorno", image: darkknight, points: 150, revealed: false },
  { id: '10', type: 'correct', label: 'easy', title: "Jurassic Park", image: jurassicpark, points: 150, revealed: false },
  { id: '11', type: 'correct', label: 'easy', title: "Star Wars: Episodio IX", image: starwarsix, points: 150, revealed: false },
  { id: '12', type: 'correct', label: 'easy', title: "Lilo e Stitch", image: liloestitch, points: 150, revealed: false },
  { id: '13', type: 'correct', label: 'easy', title: "Joker", image: joker, points: 150, revealed: false },
  { id: '14', type: 'correct', label: 'easy', title: "Capitan Marvel", image: capitanmarvel, points: 150, revealed: false },
  { id: '15', type: 'correct', label: 'easy', title: "Top Gun: Maverick", image: topgunmaverick, points: 150, revealed: false },
  { id: '16', type: 'bomb', label: 'bomb', title: "Pirati dei Caraibi 3", image: piratideicaraibi, penalty: 200, revealed: false },
  { id: '17', type: 'bomb', label: 'bomb', title: "Cattivissimo Me 2", image: cattivissimome2, penalty: 200, revealed: false },
  { id: '18', type: 'bomb', label: 'bomb', title: "Harry Potter 7 Parte 1", image: harrypotter, penalty: 200, revealed: false },
  { id: '19', type: 'bomb', label: 'bomb', title: "Doctor Strange 2", image: doctorstrange2, penalty: 200, revealed: false },
  { id: '20', type: 'bomb', label: 'bomb', title: "Shrek 2", image: shrek2, penalty: 200, revealed: false }
];

import milliebobbybrown from "@/images/scenario2/1_Millie_Bobby_Brown.jpg";
import jennaortega from "@/images/scenario2/2_Jenna_Ortega.jpg";
import billieeilish from "@/images/scenario2/3_Billie_Eilish.jpg";
import sabrinacarpenter from "@/images/scenario2/4_Sabrina_Carpenter.jpg";
import oliviarodrigo from "@/images/scenario2/5_Olivia_Rodrigo.jpg";
import shawnmendes from "@/images/scenario2/6_Shawn_Mendes.jpg";
import caileespaeny from "@/images/scenario2/7_Cailee_Spaeny.jpg";
import hallebailey from "@/images/scenario2/8_Halle_Bailey.jpg";
import rachelzegler from "@/images/scenario2/9_Rachel_Zegler.jpg";
import hunterschafer from "@/images/scenario2/10_Hunter_Schafer.jpg";
import nicolepallado from "@/images/scenario2/11_Nicole_Pallado.jpg";
import florencepugh from "@/images/scenario2/12_Florence_Pugh.jpg"; 
import zendaya from "@/images/scenario2/13_Zendaya.jpg";
import tomholland from "@/images/scenario2/14_Tom_Holland.jpg";
import emmamackey from "@/images/scenario2/15_Emma_Mackey.jpg";
import gianmarcozagato from "@/images/scenario2/16_Gianmarco_Zagato.jpg";
import dualipa from "@/images/scenario2/17_Dua_Lipa.jpg";
import harrystyles from "@/images/scenario2/18_Harry_Styles.jpg";
import favij from "@/images/scenario2/19_Favij.jpg";
import timotheechalamet from "@/images/scenario2/20_Timothee_Chalamet.jpg";

// Round 2: Different topic - Cult Movies
const round2Grid = [
  { id: '1', type: 'correct', label: 'easy', title: "Millie Bobby Brown", image: milliebobbybrown, points: 150, revealed: false },
  { id: '2', type: 'correct', label: 'easy', title: "Jenna Ortega", image: jennaortega, points: 150, revealed: false },
  { id: '3', type: 'correct', label: 'easy', title: "Billie Eilish", image: billieeilish, points: 150, revealed: false },
  { id: '4', type: 'correct', label: 'easy', title: "Sabrina Carpenter", image: sabrinacarpenter, points: 150, revealed: false },
  { id: '5', type: 'correct', label: 'easy', title: "Olivia Rodrigo", image: oliviarodrigo, points: 150, revealed: false },
  { id: '6', type: 'correct', label: 'easy', title: "Shawn Mendes", image: shawnmendes, points: 150, revealed: false }, 
  { id: '7', type: 'correct', label: 'easy', title: "Cailee Spaeny", image: caileespaeny, points: 150, revealed: false },
  { id: '8', type: 'correct', label: 'easy', title: "Halle Bailey", image: hallebailey, points: 150, revealed: false },
  { id: '9', type: 'correct', label: 'easy', title: "Rachel Zegler", image: rachelzegler, points: 150, revealed: false },
  { id: '10', type: 'correct', label: 'easy', title: "Hunter Schafer", image: hunterschafer, points: 150, revealed: false },
  { id: '11', type: 'correct', label: 'easy', title: "Nicole Pallado", image: nicolepallado, points: 150, revealed: false }, 
  { id: '12', type: 'correct', label: 'easy', title: "Florence Pugh", image: florencepugh, points: 150, revealed: false },
  { id: '13', type: 'correct', label: 'easy', title: "Zendaya", image: zendaya, points: 150, revealed: false }, 
  { id: '14', type: 'correct', label: 'easy', title: "Tom Holland", image: tomholland, points: 150, revealed: false }, 
  { id: '15', type: 'correct', label: 'easy', title: "Emma Mackey", image: emmamackey, points: 150, revealed: false }, 
  { id: '16', type: 'bomb', label: 'bomb', title: "Gianmarco Zagato", image: gianmarcozagato, penalty: 200, revealed: false },
  { id: '17', type: 'bomb', label: 'bomb', title: "Dua Lipa", image: dualipa, penalty: 200, revealed: false },
  { id: '18', type: 'bomb', label: 'bomb', title: "Harry Styles", image: harrystyles, penalty: 200, revealed: false },
  { id: '19', type: 'bomb', label: 'bomb', title: "Favij", image: favij, penalty: 200, revealed: false },
  { id: '20', type: 'bomb', label: 'bomb', title: "Timothee Chalamet", image: timotheechalamet, penalty: 200, revealed: false },
];

const roundTopics = {
  1: "Film che hanno superato il Miliardo di dollari al Box-Office Mondiale",
  2: "Quali personaggi famosi hanno età inferiore ai 30 anni (nati dal 1996 in poi)",
  3: "Quali videogiochi sono stati classificati almeno una volta 'PEGI 18'?"
};

import gtav from "@/images/scenario2/pegi_gtav.jpg";
import mk11 from "@/images/scenario2/pegi_mk11.jpg";
import residentevil from "@/images/scenario2/pegi_re8.jpg";
import cod from "@/images/scenario2/pegi_cod.jpg";
import witcher3 from "@/images/scenario2/pegi_witcher3.jpg";
import godofwar from "@/images/scenario2/pegi_gow.jpg";
import tlou2 from "@/images/scenario2/pegi_tlou2.jpg";
import cyberpunk from "@/images/scenario2/pegi_cyberpunk.jpg";
import acvalhalla from "@/images/scenario2/pegi_acvalhalla.jpg";
import farcry6 from "@/images/scenario2/pegi_farcry6.jpg";
import balatro from "@/images/scenario2/pegi_balatro.jpg";
import doom from "@/images/scenario2/pegi_doom.jpg";
import rdr2 from "@/images/scenario2/pegi_rdr2.jpg";
import bg3 from "@/images/scenario2/pegi_bg3.jpg";
import untildawn from "@/images/scenario2/pegi_untildawn.jpg";
import uncharted4 from "@/images/scenario2/pegi_uncharted4.jpg";
import eldenring from "@/images/scenario2/pegi_eldenring.jpg"; 
import horizon from "@/images/scenario2/pegi_horizon.jpg";  
import halo from "@/images/scenario2/pegi_halo.jpg";    
import batman from "@/images/scenario2/pegi_batman.jpg";

const round3Grid = [
  { id: '1', type: 'correct', label: 'easy', title: "GTA 5", image: gtav, points: 150, revealed: false },
  { id: '2', type: 'correct', label: 'easy', title: "Mortal Kombat 11", image: mk11, points: 150, revealed: false },
  { id: '3', type: 'correct', label: 'easy', title: "Resident Evil Village", image: residentevil, points: 150, revealed: false },
  { id: '4', type: 'correct', label: 'easy', title: "Call of duty", image: cod, points: 150, revealed: false },
  { id: '5', type: 'correct', label: 'easy', title: "The Last of Us 2", image: tlou2, points: 150, revealed: false },
  { id: '6', type: 'correct', label: 'easy', title: "God of War: Ragnarok", image: godofwar, points: 150, revealed: false }, 
  { id: '7', type: 'correct', label: 'easy', title: "The Witcher 3", image: witcher3, points: 150, revealed: false },
  { id: '8', type: 'correct', label: 'easy', title: "Cyberpunk 2077", image: cyberpunk, points: 150, revealed: false },
  { id: '9', type: 'correct', label: 'easy', title: "Assassin's Creed Valhalla", image: acvalhalla, points: 150, revealed: false },
  { id: '10', type: 'correct', label: 'easy', title: "Far Cry 6", image: farcry6, points: 150, revealed: false },
  { id: '11', type: 'correct', label: 'easy', title: "Doom Eternal", image: doom, points: 150, revealed: false }, 
  { id: '12', type: 'correct', label: 'easy', title: "Red Dead Redemption 2", image: rdr2, points: 150, revealed: false },
  { id: '13', type: 'correct', label: 'easy', title: "Until Dawn", image: untildawn, points: 150, revealed: false }, 
  { id: '14', type: 'correct', label: 'easy', title: "Baldur's Gate 3", image: bg3, points: 150, revealed: false }, 
  { id: '15', type: 'correct', label: 'easy', title: "Balatro", image: balatro, points: 150, revealed: false }, 
  { id: '16', type: 'bomb', label: 'bomb', title: "Elden Ring", image: eldenring, penalty: 200, revealed: false },
  { id: '17', type: 'bomb', label: 'bomb', title: "Halo Infinite", image: halo, penalty: 200, revealed: false },
  { id: '18', type: 'bomb', label: 'bomb', title: "Batman: Arkham City", image: batman, penalty: 200, revealed: false },
  { id: '19', type: 'bomb', label: 'bomb', title: "Uncharted 4", image: uncharted4, penalty: 200, revealed: false },
  { id: '20', type: 'bomb', label: 'bomb', title: "Horizon Forbidden West", image: horizon, penalty: 200, revealed: false },
];

export default function Scenario2() {
  const { players, updatePlayerScore } = useGame();
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [bombsFound, setBombsFound] = useState(0);
  const [roundEnded, setRoundEnded] = useState(false);
  const [gameEnded, setGameEnded] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const [gridItems, setGridItems] = useState(() => shuffleArray(round1Grid));

  useEffect(() => {
    checkRoundEnd();
  }, [bombsFound, gridItems]);

  const checkRoundEnd = () => {
    const remainingItems = gridItems.filter(item => !item.revealed);
    const onlyBombsRemain = remainingItems.length > 0 && remainingItems.every(item => item.type === 'bomb');
    const allItemsRevealed = remainingItems.length === 0;

    if (bombsFound >= 5 || onlyBombsRemain || allItemsRevealed) {
      setRoundEnded(true);
    }
  };

  const handleNextRound = () => {
    if (currentRound < 2) {
      setCurrentRound(2);
      setGridItems(shuffleArray(round2Grid));
      setBombsFound(0);
      setRoundEnded(false);
      //setCurrentPlayerIndex(0); // Reset to first player for new round
      toast({
        title: "🎬 Round 2!",
        description: "New challenge: CI SONO LORO",
      });
    }
    else {
      if(currentRound<3) {
        setCurrentRound(3);
        setGridItems(shuffleArray(round3Grid));
        setBombsFound(0);
        setRoundEnded(false);
        //setCurrentPlayerIndex(0); // Reset to first player for new round
        toast({
          title: "🎬 Round 3!",
          description: "New challenge: Videogames!",
        });
      }
      else {
        setGameEnded(true);
      }
    } 
  };

  const handleProceedToScenarios = () => {
    localStorage.setItem('scenario3Unlocked', 'true');
    navigate('/scenarios');
  };

  const handleItemClick = (item, index) => {
    if (item.revealed || roundEnded || gameEnded) return;

    const currentPlayer = players[currentPlayerIndex];
    const newGridItems = [...gridItems];
    newGridItems[index] = { ...item, revealed: true };
    setGridItems(newGridItems);

    if (item.type === 'bomb') {
      updatePlayerScore(currentPlayer.id, currentPlayer.score - item.penalty);
      setBombsFound(prev => prev + 1);
      toast({
        title: "💣 Campo Minato!",
        description: `${currentPlayer.name} hit a bomb! -${item.penalty} points`,
        variant: "destructive",
      });
    } else {
      updatePlayerScore(currentPlayer.id, currentPlayer.score + item.points);
      toast({
        title: "✨ Correct!",
        description: `${currentPlayer.name} earned ${item.points} points (${item.label})`,
      });
    }

    setCurrentPlayerIndex((prev) => (prev + 1) % players.length);
  };

  const getLabelColor = (label) => {
    switch(label) {
      case 'easy': return 'bg-green-500/20 border-green-500';
      case 'medium': return 'bg-yellow-500/20 border-yellow-500';
      case 'hard': return 'bg-red-500/20 border-red-500';
      case 'bomb': return 'bg-red-500/30 border-red-500';
      default: return '';
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden p-6">
      <div className="particles" />
      <div className="relative z-10 container mx-auto max-w-7xl">

        {/* Header */}
        <Card className="cosmic-glass border-primary/30 mb-6">
          <CardHeader>
            <CardTitle className="text-3xl text-center aurora-text">AVOID THE DANGER - Round {currentRound}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-white text-2xl mb-4">{roundTopics[currentRound]}</p>
            <div className="flex justify-center gap-4 mb-4">
              <Badge variant="outline" className="text-lg px-4 py-2">
                💣 Bombs Found: {bombsFound}/5
              </Badge>
              <Badge variant="outline" className="text-lg px-4 py-2">
                Current Turn: {players[currentPlayerIndex]?.name}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Players Score */}
        <Card className="cosmic-glass border-secondary/30 mb-6">
          <CardContent className="pt-6">
            <PlayerScore
              players={players}
              currentPlayerIndex={currentPlayerIndex}
              onScoreUpdate={updatePlayerScore}
              showPopover={true}
            />
          </CardContent>
        </Card>

        {/* Grid */}
        <Card className="cosmic-glass border-accent/30 mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-5 gap-4">
              {gridItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item, index)}
                  disabled={item.revealed || roundEnded || gameEnded}
                  className={`aspect-square rounded-lg border-2 transition-all duration-300 relative ${
                    item.revealed
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:scale-105 hover:shadow-glow-primary cursor-pointer'
                  } ${item.revealed ? getLabelColor(item.label) : 'bg-primary/10 border-primary/30'} overflow-hidden`}
                >
                  <div className="flex flex-col items-center justify-center h-full">
                    <div className="w-full h-full flex items-center justify-center overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover rounded scale-110 hover:scale-125 transition-transform duration-300" 
                      />
                    </div>

                    {/* Title always visible at the bottom */}
                    <div className="absolute bottom-0 left-0 right-0 bg-black/70 backdrop-blur-sm py-1 px-2">
                      <p className="text-xs font-medium text-white truncate">{item.title}</p>
                    </div>

                    {/* Show points/penalty if revealed - positioned above the title */}
                    {item.revealed && (
                      <div className="absolute bottom-6 left-0 right-0 text-center">
                        {item.type === 'bomb' ? (
                          <Badge variant="destructive" className="text-xs font-bold">
                            -{item.penalty}
                          </Badge>
                        ) : (
                          <Badge className="text-xs font-bold bg-green-600">
                            +{item.points}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Round Complete - Show Next Round Button */}
        {roundEnded && !gameEnded && (
          <Card className="cosmic-glass border-primary/50 shadow-glow-primary mb-6">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold aurora-text">Round {currentRound} Complete!</h2>
                <p className="text-xl">Scores after Round {currentRound}:</p>
                <div className="flex flex-col gap-2 max-w-md mx-auto">
                  {players
                    //.sort((a, b) => b.score - a.score)
                    .map((player, index) => (
                      <div key={player.id} className="flex justify-between items-center p-3 rounded-lg bg-primary/10">
                        <span className="font-bold">{index === 0 && '👑 '}{player.name}</span>
                        <span className="text-xl font-bold text-primary">{player.score} pts</span>
                      </div>
                    ))}
                </div>
                <Button
                  onClick={handleNextRound}
                  variant="hero"
                  size="lg"
                  className="gap-2 mt-6"
                >
                  {currentRound === 1 ? 'Next Round' : 'Finish Game'}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Game Complete - Show Final Results */}
        {gameEnded && (
          <Card className="cosmic-glass border-primary/50 shadow-glow-primary">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold aurora-text">Game Complete!</h2>
                <p className="text-xl">Final Scores:</p>
                <div className="flex flex-col gap-2 max-w-md mx-auto">
                  {players
                    .sort((a, b) => b.score - a.score)
                    .map((player, index) => (
                      <div key={player.id} className="flex justify-between items-center p-3 rounded-lg bg-primary/10">
                        <span className="font-bold">{index === 0 && '👑 '}{player.name}</span>
                        <span className="text-xl font-bold text-primary">{player.score} pts</span> 
                      </div>
                    ))}
                </div>
                <Button
                  onClick={handleProceedToScenarios}
                  variant="hero"
                  size="lg"
                  className="gap-2 mt-6"
                >
                  Back to Scenarios
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}