import React, { useState, useEffect } from 'react';
import { 
  Users, Minus, Plus, HelpCircle, 
  Skull, Trophy, Play, AlertTriangle, X, Dices
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function MiniGamePerudo({ players, onFinish }) {
  const [gameState, setGameState] = useState('tutorial'); // tutorial, playing, gameover
  const [gamePlayers, setGamePlayers] = useState([]);
  const [loser, setLoser] = useState(null);

  // Initialize players
  useEffect(() => {
    if (players && players.length > 0) {
      const initial = players.map(p => ({
        ...p, // This copies name, id, AND 'image' if it exists
        dice: 4,
        isPalifico: false,
        // Ensure fallback color/emoji exists if no image
        color: p.color || "bg-blue-500",
        character: p.character || "👤"
      }));
      setGamePlayers(initial);
    }
  }, [players]);

  // Handle dice changes
  const handleDiceChange = (playerId, delta) => {
    const updated = gamePlayers.map(p => {
      if (p.id === playerId) {
        const newDice = Math.max(0, p.dice + delta);
        
        // Sudden Death Check
        if (newDice === 0 && delta < 0) {
          setLoser(p);
          setGameState('gameover');
        }

        return { 
          ...p, 
          dice: newDice,
          isPalifico: newDice === 1 
        };
      }
      return p;
    });
    setGamePlayers(updated);
  };

  const handleClose = () => {
    if (gameState === 'gameover' && loser) {
      onFinish(20); 
    } else {
      onFinish(0);
    }
  };

  const totalDice = gamePlayers.reduce((acc, p) => acc + p.dice, 0);

  // --- RENDER: TUTORIAL ---
  if (gameState === 'tutorial') {
    return (
      <div className="h-full flex flex-col bg-slate-900 text-white overflow-y-auto">
        <div className="bg-blue-600 p-6 text-center shadow-lg sticky top-0 z-10">
          <h2 className="text-3xl font-black uppercase italic tracking-tighter flex items-center justify-center gap-3">
            <HelpCircle size={32} /> Regolamento Perudo
          </h2>
          <p className="text-blue-100 text-sm font-bold tracking-widest mt-1">MODALITÀ VELOCE (SUDDEN DEATH)</p>
        </div>

        <div className="p-6 space-y-6 max-w-3xl mx-auto w-full">
          <RuleBox icon="🎯" title="Obiettivo">
            Sopravvivere. Si gioca con dadi reali (4 a testa).<br/>
            La partita finisce <strong>immediatamente</strong> appena un giocatore perde l'ultimo dado.
          </RuleBox>
          <RuleBox icon="🎲" title="Scommesse">
            Si scommette sul totale dei dadi in gioco (es: "Ci sono cinque 4").<br/>
            <span className="text-slate-400 text-sm">Rilancio: Quantità O Valore. Dubito (Dudo): Chi sbaglia perde un dado.</span>
          </RuleBox>
          <RuleBox icon="🃏" title="Jolly (Gli 1)">
            Gli <strong>1</strong> sono jolly.<br/>
            Se scommetti sugli 1, dimezza la quantità (es: "Quattro 5" -> "Due 1").
          </RuleBox>
          <RuleBox icon="⚠️" title="Palifico">
            Quando ti resta <strong>1 solo dado</strong>, sei "Palifico".<br/>
            Gli 1 non sono jolly e il valore del dado è fisso.
          </RuleBox>
        </div>

        <div className="p-6 mt-auto bg-slate-900 border-t border-slate-800 sticky bottom-0 z-10">
          <Button 
            onClick={() => setGameState('playing')} 
            className="w-full h-16 text-xl font-black uppercase bg-green-600 hover:bg-green-500 rounded-xl shadow-xl transition-transform hover:scale-[1.02]"
          >
            Ho Capito - Inizia <Play className="ml-2 w-6 h-6" fill="currentColor"/>
          </Button>
        </div>
      </div>
    );
  }

  // --- RENDER: GAME OVER ---
  if (gameState === 'gameover') {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-red-950/90 text-white p-6 animate-in zoom-in duration-300">
        <Skull size={100} className="text-red-500 mb-6 animate-bounce" />
        <h1 className="text-6xl font-black uppercase italic mb-2">Eliminato!</h1>
        <p className="text-red-300 text-lg uppercase font-bold tracking-widest mb-8">La partita è terminata</p>
        
        <div className="bg-black/40 p-8 rounded-3xl border-2 border-red-500/30 backdrop-blur-md mb-8 w-full max-w-md flex flex-col items-center">
          <div className="text-slate-400 text-xs font-bold uppercase mb-4 tracking-widest">Giocatore Caduto</div>
          
          {/* Loser Avatar Display */}
          {loser?.image ? (
             <img 
               src={loser.image} 
               alt={loser.name} 
               className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl mb-4"
             />
          ) : (
            <div 
              className="w-24 h-24 rounded-full flex items-center justify-center text-5xl mb-4 border-4 border-white shadow-xl"
              style={{ backgroundColor: loser?.color || '#ef4444' }}
            >
              {loser?.character || '💀'}
            </div>
          )}
          
          <div className="text-4xl font-black text-white">{loser?.name}</div>
        </div>

        <Button 
          onClick={handleClose} 
          className="bg-white text-black h-16 px-12 text-xl font-black uppercase rounded-xl hover:bg-slate-200 transition-transform hover:scale-105"
        >
          Termina & Distribuisci <Trophy className="ml-2 w-6 h-6 text-yellow-500" />
        </Button>
      </div>
    );
  }

  // --- RENDER: PLAYING (TRACKER) ---
  return (
    <div className="h-full flex flex-col bg-slate-950 text-white relative">
      
      {/* Navbar */}
      <div className="bg-slate-900 p-4 border-b border-slate-800 flex items-center justify-between sticky top-0 z-20 shadow-md">
        <div className="flex items-center gap-2">
          <Users className="text-blue-500" />
          <span className="font-bold uppercase tracking-widest text-sm text-slate-300">Tavolo Perudo</span>
        </div>
        <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => setGameState('tutorial')} className="text-slate-400 hover:text-white">
                <HelpCircle size={20} />
            </Button>
            <Button variant="destructive" size="sm" onClick={() => onFinish(0)} className="font-bold uppercase text-xs">
                <X size={16} className="mr-1"/> Esci
            </Button>
        </div>
      </div>

      {/* Grid Giocatori */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {gamePlayers.map(p => (
            <div 
                key={p.id} 
                className={`
                    relative rounded-3xl p-6 border-4 transition-all duration-300
                    ${p.isPalifico 
                        ? 'bg-slate-900 border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.2)]' 
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700'}
                `}
            >
                {/* Header Card */}
                <div className="flex items-center gap-5 mb-6">
                    
                    {/* AVATAR LOGIC: Image OR Emoji */}
                    {p.image ? (
                        <img 
                          src={p.image} 
                          alt={p.name}
                          className="w-20 h-20 rounded-full object-cover border-4 border-white/10 shadow-lg shrink-0 bg-slate-800"
                        />
                    ) : (
                        <div 
                            className="w-20 h-20 rounded-full shadow-lg flex items-center justify-center text-4xl border-4 border-white/10 shrink-0"
                            style={{ backgroundColor: p.color || '#3b82f6' }}
                        >
                            {p.character || '👤'}
                        </div>
                    )}

                    <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-2xl leading-tight truncate">{p.name}</h3>
                        {p.isPalifico && (
                            <span className="inline-flex items-center gap-1 text-xs font-black uppercase text-yellow-500 bg-yellow-950/50 px-3 py-1 rounded mt-2 animate-pulse border border-yellow-500/30">
                                <AlertTriangle size={14} /> Palifico
                            </span>
                        )}
                    </div>
                </div>

                {/* Controlli Dadi */}
                <div className="bg-black/30 rounded-2xl p-3 flex items-center justify-between border border-white/10">
                    <button 
                        onClick={() => handleDiceChange(p.id, -1)}
                        className="w-16 h-16 bg-slate-800 hover:bg-red-900/80 text-slate-400 hover:text-red-500 rounded-xl flex items-center justify-center transition-all active:scale-95 border-2 border-slate-700 hover:border-red-500"
                    >
                        <Minus size={32} strokeWidth={4} />
                    </button>

                    <div className="flex flex-col items-center mx-4">
                        <span className={`text-6xl font-black leading-none ${p.isPalifico ? 'text-yellow-400' : 'text-white'}`}>
                            {p.dice}
                        </span>
                        <span className="text-[10px] font-bold uppercase text-slate-500 tracking-[0.2em] mt-1">Dadi</span>
                    </div>

                    <button 
                        onClick={() => handleDiceChange(p.id, 1)}
                        className="w-16 h-16 bg-slate-800 hover:bg-green-900/80 text-slate-400 hover:text-green-500 rounded-xl flex items-center justify-center transition-all active:scale-95 border-2 border-slate-700 hover:border-green-500"
                    >
                        <Plus size={32} strokeWidth={4} />
                    </button>
                </div>
                
                {/* Visual Indicators (Dots) */}
                <div className="flex gap-2 justify-center mt-4 opacity-40 h-3">
                    {Array.from({length: p.dice}).map((_, i) => (
                        <div key={i} className="w-2 h-2 rounded-full bg-white"></div>
                    ))}
                </div>
            </div>
            ))}
        </div>
      </div>

      {/* TOTAL BAR */}
      <div className="bg-slate-900 border-t border-slate-800 p-4 shadow-[0_-4px_10px_rgba(0,0,0,0.5)] z-30">
        <div className="max-w-xl mx-auto bg-slate-800 rounded-2xl border border-slate-700 p-4 flex items-center justify-between px-8">
            <div className="flex items-center gap-3">
                <Dices className="text-purple-500" size={32} />
                <div className="flex flex-col">
                    <span className="text-slate-400 font-bold uppercase text-xs tracking-widest">Totale Tavolo</span>
                    <span className="text-white text-sm opacity-60">Dadi in gioco</span>
                </div>
            </div>
            <div className="text-5xl font-black text-white tabular-nums">
                {totalDice}
            </div>
        </div>
      </div>

    </div>
  );
}

// Component helper
function RuleBox({ icon, title, children }) {
  return (
    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
      <h3 className="font-bold text-lg text-blue-400 mb-2 flex items-center gap-2">
        <span className="text-2xl">{icon}</span> {title}
      </h3>
      <div className="text-sm text-slate-300 leading-relaxed">
        {children}
      </div>
    </div>
  );
}