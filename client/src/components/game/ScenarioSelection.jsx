import React, { useState, useEffect } from "react";
import { Users, Play, Lock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useGame } from "@/context/GameContext";
import { useNavigate } from "react-router-dom";

/* 1 -> SCORES QUESTIONS
2 -> SCOSSA
3 -> TIME REORDERING
4 -> ULTIMA INTESA
5 -> TIME TO BET
6 -> POWER OF THE STARS
*/

// Import scenario images
import scenario1 from "@/images/scenarios/scenario-1.jpg";
import scenario2 from "@/images/scenarios/scenario-2.jpg";
import scenario3 from "@/images/scenarios/scenario-3.jpg";
import scenario4 from "@/images/scenarios/scenario-4.jpg";
import scenario5 from "@/images/scenarios/scenario-5.jpg";
import scenario6 from "@/images/scenarios/scenario-6.jpg";
import scenario7 from "@/images/scenarios/scenario-7.jpg";

export default function ScenarioSelection() {
  const { players, selectScenario } = useGame();
  const [selectedScenario, setSelectedScenario] = useState(1);
  const [imageErrors, setImageErrors] = useState({});
  const [scenario2Unlocked, setScenario2Unlocked] = useState(true);
  const [scenario3Unlocked, setScenario3Unlocked] = useState(true);
  const [scenario4Unlocked, setScenario4Unlocked] = useState(true);
  const [scenario5Unlocked, setScenario5Unlocked] = useState(true);
  const [scenario6Unlocked, setScenario6Unlocked] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Check if scenario 2 should be unlocked
  useEffect(() => {
    const unlocked = localStorage.getItem('scenario2Unlocked') === 'true';
    setScenario2Unlocked(unlocked);
  }, []);

   // Check if scenario 3 should be unlocked
  useEffect(() => {
    const unlocked = localStorage.getItem('scenario3Unlocked') === 'true';
    setScenario3Unlocked(unlocked);
  }, []);
  useEffect(() => {
    const unlocked = localStorage.getItem('scenario4Unlocked') === 'true';
    setScenario4Unlocked(unlocked);
  }, []);
  useEffect(() => {
    const unlocked = localStorage.getItem('scenario5Unlocked') === 'true';
    setScenario5Unlocked(unlocked);
  }, []);
  useEffect(() => {
    const unlocked = localStorage.getItem('scenario6Unlocked') === 'true';
    setScenario6Unlocked(unlocked);
  }, []);

  // Function to reset game progress (for testing/debugging)
  const resetProgress = () => {
    localStorage.removeItem('scenario2Unlocked');
    localStorage.removeItem('scenario3Unlocked');
    localStorage.removeItem('scenario4Unlocked');
    localStorage.removeItem('scenario5Unlocked');
    localStorage.removeItem('scenario6Unlocked');
    localStorage.removeItem('currentScenario');
    setScenario2Unlocked(false);
    setScenario3Unlocked(false);
    setScenario4Unlocked(false);
    setScenario5Unlocked(false);
    setScenario6Unlocked(false);
    toast({
      title: "Progress Reset",
      description: "All scenarios locked except the first one",
    });
  };

  const scenarios = [
    { 
      id: 1, 
      title: "L'inizio del Viaggio", 
      image: scenario1, 
      description: "E da qui inizia la nostra storia...", 
      unlocked: true 
    },
    { 
      id: 2, 
      title: "Campo di Asteroidi", 
      image: scenario2, 
      description: "I 4 giovani eroi...", 
      unlocked: scenario2Unlocked 
    },
    { 
      id: 3, 
      title: "Il Secondo Sole", 
      image: scenario4, 
      description: "In lontananza il secondo sole...", 
      unlocked: scenario3Unlocked
    },
    { 
      id: 4, 
      title: "Deriva Temporale", 
      image: scenario5, 
      description: "Le porte del vecchio edificio...",
      unlocked: scenario4Unlocked
    },
    { 
      id: 5, 
      title: "Il Disonorevole", 
      image: scenario6, 
      description: "Erma in verità è stato...", 
      unlocked: scenario5Unlocked 
    },
    { 
      id: 6, 
      title: "Lo Show deve Continuare", 
      image: scenario7, 
      description: "L'universo inizia a collassare...", 
      unlocked: scenario6Unlocked 
    }
  ];

  const handleImageError = (scenarioId) => {
    setImageErrors(prev => ({ ...prev, [scenarioId]: true }));
  };

  const startRound = () => {
    const chosenScenario = scenarios.find((s) => s.id === selectedScenario);
    if (!chosenScenario?.unlocked) {
      toast({
        title: "Scenario Locked",
        description: "This cosmic adventure is not yet available",
        variant: "destructive",
      });
      return;
    }

    localStorage.setItem('currentScenario', chosenScenario.title);
    selectScenario(chosenScenario.title);
    
    toast({
      title: "Mission Commenced!",
      description: `Starting: ${chosenScenario.title}`,
    });
    
    setTimeout(() => {
      if (chosenScenario.id==1) navigate('/game-board');
      if (chosenScenario.id==2) navigate('/scenario2');
      if (chosenScenario.id==3) navigate('/scenario3');
      if (chosenScenario.id==4) navigate('/scenario4');
      if (chosenScenario.id==5) navigate('/scenario5');
      if (chosenScenario.id==6) navigate('/scenario6');
    }, 1500);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="particles" />
      
      <div className="relative z-10 container mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold aurora-text mb-4">Choose Your Destiny</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Select a cosmic scenario to embark on an epic adventure through space and time.
          </p>
          <Button 
            onClick={resetProgress} 
            variant="outline" 
            size="sm" 
            className="mt-4 opacity-50 hover:opacity-100"
          >
            Reset Progress (Debug)
          </Button>
        </div>

        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* --- MODIFICATO: Crew Status con Immagini --- */}
          <Card className="cosmic-glass border-secondary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-xl">
                <Users className="w-6 h-6 text-secondary" />
                Mission Crew ({players.length} Explorers)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {[...players]
                .sort((a, b) => (b.score || 0) - (a.score || 0))
                .map((player, index) => (
                  <Badge 
                    key={player.id} 
                    variant="outline" 
                    className={`pl-1 pr-3 py-1 flex items-center gap-2 ${
                      index === 0 ? "border-warning/50 text-warning" : "border-accent/50 text-accent"
                    }`}
                  >
                    {/* Visualizzazione Immagine Giocatore */}
                    {player.image ? (
                      <img 
                        src={player.image} 
                        alt={player.name}
                        className="w-6 h-6 rounded-full object-cover border border-current"
                      />
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                        <Users className="w-3 h-3" />
                      </div>
                    )}
                    
                    {/* Nome e Punteggio */}
                    <span>
                      {index === 0 && "👑 "}
                      {player.name} ({player.score} pts)
                    </span>
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          {/* ------------------------------------------- */}

          {/* Scenario Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {scenarios.map((scenario) => (
              <Card
                key={scenario.id}
                onClick={() => scenario.unlocked && setSelectedScenario(scenario.id)}
                className={`group relative overflow-hidden transition-cosmic cursor-pointer hover:scale-105 ${
                  selectedScenario === scenario.id && scenario.unlocked
                    ? "cosmic-glass border-primary/50 shadow-glow-primary scale-105"
                    : scenario.unlocked
                    ? "cosmic-glass border-accent/30 hover:border-primary/30"
                    : "cosmic-glass border-muted/20 opacity-70 cursor-not-allowed"
                }`}
              >
                {!scenario.unlocked && (
                  <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-20 flex items-center justify-center">
                    <div className="text-center">
                      <Lock className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                      <Badge variant="outline" className="border-muted">Locked</Badge>
                    </div>
                  </div>
                )}

                <div className="relative h-48 overflow-hidden">
                  {!imageErrors[scenario.id] ? (
                    <img
                      src={scenario.image}
                      alt={scenario.title}
                      onError={() => handleImageError(scenario.id)}
                      className={`w-full h-full object-cover transition-transform duration-500 ${
                        !scenario.unlocked ? "blur-sm scale-110" : "group-hover:scale-110"
                      } ${selectedScenario === scenario.id ? "scale-110" : ""}`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center nebula-bg">
                      <div className="text-center text-white">
                        <div className="text-4xl mb-2">🌌</div>
                        <span className="font-bold">{scenario.title}</span>
                      </div>
                    </div>
                  )}

                  {selectedScenario === scenario.id && scenario.unlocked && (
                    <div className="absolute top-4 right-4 z-10">
                      <CheckCircle className="w-8 h-8 text-primary bg-background rounded-full" />
                    </div>
                  )}
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-foreground">{scenario.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Selected Scenario Details */}
          <Card className="cosmic-glass border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-white">
                Mission Brief: {scenarios.find(s => s.id === selectedScenario)?.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button
                onClick={startRound}
                disabled={!scenarios.find(s => s.id === selectedScenario)?.unlocked}
                variant="hero"
                size="xl"
                className="gap-3 min-w-[250px]"
              >
                <Play className="w-6 h-6" />
                {scenarios.find(s => s.id === selectedScenario)?.unlocked 
                  ? "Launch Mission" 
                  : "Scenario Locked"
                }
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}