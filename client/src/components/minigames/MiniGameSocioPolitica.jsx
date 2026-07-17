import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  AlertTriangle, 
  Skull, 
  Dices, 
  LogOut, 
  Trophy,
  Minus,
  Plus
} from "lucide-react";

// Fallback players for testing
const DEMO_PLAYERS = [
  { id: 1, name: "Alpha", character: "🐯" },
  { id: 2, name: "Beta", character: "🦊" },
  { id: 3, name: "Gamma", character: "🐻" },
  { id: 4, name: "Delta", character: "🦁" },
];

export default function MiniGameSocioPolitica({ onFinish, players = DEMO_PLAYERS }) {
  // --------------------------------------------------
  // 🧠 STATE MANAGEMENT
  // --------------------------------------------------
  const [phase, setPhase] = useState("tutorial"); // tutorial | game | gameover
  const [round, setRound] = useState(1);
  
  // Two scores tracking: 
  // 1. Capital (The bar 0-100)
  // 2. Local Points (The manual points 0-infinity)
  const [capitalScores, setCapitalScores] = useState({});
  const [localPoints, setLocalPoints] = useState({});
  
  // Dice logic
  const [diceResult, setDiceResult] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  
  // Initialize scores on mount
  useEffect(() => {
    if (players.length > 0) {
      setCapitalScores(
        players.reduce((acc, p) => ({ ...acc, [p.id]: 100 }), {})
      );
      setLocalPoints(
        players.reduce((acc, p) => ({ ...acc, [p.id]: 0 }), {})
      );
    }
  }, [players]);

  // --------------------------------------------------
  // ⚡ LOGIC
  // --------------------------------------------------

  // Calculate the "Death Number" threshold based on round
  // Round 1-4: Threshold 20 (Dies on 20)
  // Round 5-9: Threshold 19 (Dies on 19, 20)
  // Round 10-14: Threshold 18 (Dies on 18, 19, 20)
  const getDangerThreshold = (currentRound) => {
    const penalty = Math.floor(currentRound / 5);
    return 20 - penalty;
  };

  const currentDangerThreshold = getDangerThreshold(round);

  const updateCapital = (id, delta) => {
    setCapitalScores(prev => {
      const current = prev[id] || 0;
      const newScore = Math.max(0, Math.min(100, current + delta));
      return { ...prev, [id]: newScore };
    });
  };

  const updateLocalPoints = (id, delta) => {
    setLocalPoints(prev => {
      const current = prev[id] || 0;
      // Allow negative points? Assuming no for now, strictly >= 0
      const newScore = Math.max(0, current + delta);
      return { ...prev, [id]: newScore };
    });
  };

  const rollDie = () => {
    if (isRolling) return;
    
    setIsRolling(true);
    setDiceResult(null);

    // Audio/Visual Suspense: Shuffle numbers
    let shuffleCount = 0;
    const interval = setInterval(() => {
      setDiceResult(Math.floor(Math.random() * 20) + 1);
      shuffleCount++;
      if (shuffleCount > 15) {
        clearInterval(interval);
        finalizeRoll();
      }
    }, 80);
  };

  const finalizeRoll = () => {
    const finalResult = Math.floor(Math.random() * 20) + 1; // 1-20
    setDiceResult(finalResult);
    setIsRolling(false);

    // Check against the current danger threshold
    const dangerStart = getDangerThreshold(round);

    if (finalResult >= dangerStart) {
      // GAME OVER
      setTimeout(() => setPhase("gameover"), 1500);
    } else {
      // SUCCESS: Next round
      setTimeout(() => setRound(r => r + 1), 1000);
    }
  };

  // --------------------------------------------------
  // 📘 TUTORIAL PAGE
  // --------------------------------------------------
  if (phase === "tutorial") {
    return (
      <div className="w-full h-full bg-slate-900 text-white flex flex-col items-center p-8 overflow-y-auto">
        <h1 className="text-6xl font-bold mb-8 text-blue-400">🏛️ Socio-Politica (d20 Edition)</h1>

        <p className="text-3xl max-w-6xl text-center mb-6 text-slate-300">
          Ogni giocatore ha <b>100 Capitale Politico</b> (la barra) e <b>0 Punti Vittoria</b>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl w-full mb-8">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-600">
            <h3 className="text-2xl text-yellow-400 font-bold mb-2 flex items-center gap-2">
              <Trophy size={24}/> Punti Vittoria
            </h3>
            <p className="text-lg">
              Ogni turno, assegnate manualmente i punti vittoria al vincitore della crisi.
              Il giocatore con più punti alla fine vince il montepremi.
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl border border-slate-600">
            <h3 className="text-2xl text-red-400 font-bold mb-2 flex items-center gap-2">
              <Skull size={24}/> Escalation del Destino
            </h3>
            <p className="text-lg mb-2">
              Si tira un <b>d20</b>. Se esce un numero alto, il gioco finisce per tutti.
              Più tempo passa, più è facile morire:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-300 text-sm">
              <li>Round 1-4: Game over con <b>20</b></li>
              <li>Round 5-9: Game over con <b>19, 20</b></li>
              <li>Round 10-14: Game over con <b>18, 19, 20</b></li>
              <li>...ogni 5 round la soglia si abbassa!</li>
            </ul>
          </div>
        </div>
        
        <Button
          className="bg-blue-600 hover:bg-blue-700 text-2xl px-12 py-6 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.5)]"
          onClick={() => setPhase("game")}
        >
          Apri la Seduta
        </Button>
      </div>
    );
  }

  // --------------------------------------------------
  // 💀 GAME OVER PAGE
  // --------------------------------------------------
  if (phase === "gameover") {
    return (
      <div className="w-full h-full bg-red-950 text-white flex flex-col items-center justify-center p-8 animate-in zoom-in duration-500">
        <Skull className="w-48 h-48 text-red-500 mb-6 animate-pulse" />
        <h1 className="text-7xl font-black mb-4 uppercase tracking-tighter text-red-500 drop-shadow-lg">COLLASSO</h1>
        <p className="text-3xl mb-4 text-center max-w-2xl font-bold text-red-200">
          È uscito un {diceResult}. <br/>
          La soglia di morte era {currentDangerThreshold}+.
        </p>
        <p className="text-xl mb-10 text-red-300">La società è caduta al Round {round}.</p>
        
        <div className="flex gap-4">
            <Button 
            variant="outline"
            className="bg-transparent border-4 border-red-500 text-red-100 hover:bg-red-900 text-xl px-8 py-6"
            onClick={() => onFinish(0)} 
            >
            Esci (Sconfitta)
            </Button>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // 🕹️ MAIN GAME PHASE
  // --------------------------------------------------
  return (
    <div className="w-full h-full bg-slate-950 text-white flex flex-col overflow-hidden font-sans">
      
      {/* HEADER */}
      <div className="flex justify-between items-center p-3 bg-slate-900 border-b border-slate-800 shadow-md z-10 shrink-0">
        <div className="flex items-center gap-3">
            <div className="bg-blue-900/50 p-2 rounded-lg border border-blue-500/30">
                <h2 className="text-xl font-bold text-blue-400">ROUND {round}</h2>
            </div>
            <div className="bg-red-900/20 px-3 py-1 rounded border border-red-900/50 hidden md:block">
                <span className="text-red-400 text-xs uppercase font-bold tracking-widest">Soglia Morte: {currentDangerThreshold}-20</span>
            </div>
        </div>
        
        <Button 
            className="bg-green-700 hover:bg-green-600 border border-green-500 text-white gap-2"
            onClick={() => onFinish(10)} 
        >
            <LogOut size={18} />
            Salva & Esci
        </Button>
      </div>

      {/* PLAYERS AREA */}
      <div className="flex-grow w-full overflow-x-auto flex items-end justify-center px-4 pb-2 gap-6 bg-[url('/minigames/grid-pattern.png')] bg-repeat">
        
        {players.map((p) => {
          const capScore = capitalScores[p.id] || 0;
          const vicPoints = localPoints[p.id] || 0;
          
          // Dynamic Color Logic for Capital Bar
          let barColor = "bg-gradient-to-t from-emerald-600 to-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.3)]";
          let textColor = "text-emerald-400";
          
          if (capScore < 50) {
            barColor = "bg-gradient-to-t from-yellow-600 to-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.3)]";
            textColor = "text-yellow-400";
          }
          if (capScore < 20) {
            barColor = "bg-gradient-to-t from-red-600 to-red-500 shadow-[0_0_20px_rgba(248,113,113,0.4)]";
            textColor = "text-red-500 animate-pulse";
          }

          return (
            <div key={p.id} className="flex flex-col items-center min-w-[150px] w-full max-w-[220px] h-full justify-end pb-2">
              
              {/* --- VICTORY POINTS SECTION --- */}
              <div className="bg-slate-900/80 border border-slate-700 rounded-lg p-2 mb-2 w-full flex flex-col items-center gap-1 shadow-lg backdrop-blur-sm">
                <span className="text-[10px] text-yellow-500 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Trophy size={10} /> Punti Vittoria
                </span>
                <div className="flex items-center justify-between w-full px-2">
                    <button 
                        onClick={() => updateLocalPoints(p.id, -1)}
                        className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                    >
                        <Minus size={14} />
                    </button>
                    
                    <span className="text-2xl font-black text-white">{vicPoints}</span>
                    
                    <button 
                        onClick={() => updateLocalPoints(p.id, 1)}
                        className="w-8 h-8 rounded-full bg-yellow-900/30 hover:bg-yellow-900/50 border border-yellow-700/50 flex items-center justify-center text-yellow-400 hover:text-yellow-200 transition-colors"
                    >
                        <Plus size={14} />
                    </button>
                </div>
              </div>

              {/* --- CAPITAL SCORE DISPLAY --- */}
              <div className={`font-mono text-3xl font-black mb-1 transition-colors duration-300 ${textColor}`}>
                {capScore}%
              </div>

              {/* --- THE BAR --- */}
              <div className="relative w-full h-[35vh] bg-slate-800 rounded-t-lg border-x-2 border-t-2 border-slate-700 overflow-hidden flex flex-col justify-end">
                <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'linear-gradient(#fff 1px, transparent 1px)', backgroundSize: '100% 10%'}}></div>
                <div 
                    className={`w-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${barColor} relative`}
                    style={{ height: `${capScore}%` }}
                >
                    <div className="absolute top-0 w-full h-[2px] bg-white/60 shadow-sm"></div>
                </div>
              </div>

              {/* --- NAME --- */}
              <div className="bg-slate-800 w-full text-center py-2 border-x border-b border-slate-700 rounded-b-lg mb-2 shadow-md">
                <div className="text-xl">{p.character}</div>
                <div className="font-bold text-slate-300 text-sm truncate px-1">{p.name}</div>
              </div>

              {/* --- CAPITAL CONTROLS --- */}
              <div className="grid grid-cols-2 gap-1 w-full">
                 <div className="flex flex-col gap-1">
                    <button onClick={() => updateCapital(p.id, -1)} className="bg-red-950 hover:bg-red-900 text-red-200 text-[10px] py-1 rounded border border-red-900/30">-1</button>
                    <button onClick={() => updateCapital(p.id, -5)} className="bg-red-900/60 hover:bg-red-800 text-red-200 text-[10px] py-1 rounded border border-red-900/50 font-bold">-5</button>
                    <button onClick={() => updateCapital(p.id, -10)} className="bg-red-900/80 hover:bg-red-700 text-white text-[10px] py-1 rounded border border-red-900/50 font-black">-10</button>
                 </div>
                 <div className="flex flex-col gap-1">
                    <button onClick={() => updateCapital(p.id, 1)} className="bg-emerald-950 hover:bg-emerald-900 text-emerald-200 text-[10px] py-1 rounded border border-emerald-900/30">+1</button>
                    <button onClick={() => updateCapital(p.id, 5)} className="bg-emerald-900/60 hover:bg-emerald-800 text-emerald-200 text-[10px] py-1 rounded border border-emerald-900/50 font-bold">+5</button>
                    <button onClick={() => updateCapital(p.id, 10)} className="bg-emerald-900/80 hover:bg-emerald-700 text-white text-[10px] py-1 rounded border border-emerald-900/50 font-black">+10</button>
                 </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FOOTER / DICE CONTROL */}
      <div className="h-28 shrink-0 bg-slate-900 border-t border-slate-700 flex items-center justify-between px-6 lg:px-12 shadow-[0_-5px_20px_rgba(0,0,0,0.5)] z-20">
        
        {/* Risk Warning */}
        <div className="flex items-center gap-4 text-slate-400">
             <AlertTriangle className="text-red-500 w-10 h-10 animate-pulse" />
             <div>
                <div className="font-bold text-red-200 text-sm uppercase tracking-wider">
                    Game Over: {currentDangerThreshold} - 20
                </div>
                <div className="text-xs text-slate-500">d20 System | Soglia abbassata di {Math.floor(round/5)}</div>
             </div>
        </div>

        {/* Dice Area */}
        <div className="flex items-center gap-6">
            {/* Display Result */}
            <div className="bg-slate-950 w-24 h-20 rounded-lg border-2 border-slate-700 flex flex-col items-center justify-center relative overflow-hidden shadow-inner">
                <span className="text-[10px] text-slate-500 uppercase font-bold absolute top-1">DADO</span>
                {diceResult !== null ? (
                    <span className={`text-5xl font-black ${diceResult >= currentDangerThreshold ? "text-red-500 animate-ping" : "text-emerald-400"}`}>
                        {diceResult}
                    </span>
                ) : (
                    <span className="text-4xl text-slate-700 font-black opacity-50">20</span>
                )}
            </div>

            {/* Roll Button */}
            <Button 
                onClick={rollDie}
                disabled={isRolling}
                className={`
                    h-20 px-8 text-xl font-bold uppercase tracking-widest rounded-xl transition-all
                    ${isRolling 
                        ? "bg-slate-700 text-slate-500 cursor-not-allowed border-none" 
                        : "bg-indigo-600 hover:bg-indigo-500 hover:scale-105 shadow-[0_0_20px_rgba(79,70,229,0.5)] border-b-4 border-indigo-800"
                    }
                `}
            >
                {isRolling ? "..." : (
                    <div className="flex items-center gap-2">
                        <Dices size={28} />
                        <span>Lancia</span>
                    </div>
                )}
            </Button>
        </div>
      </div>
    </div>
  );
}