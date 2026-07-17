import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, HelpCircle, MapPin, Calendar, Film } from "lucide-react";

/* ------------------- DATI DEI FILM ------------------- */
const MOVIES = [
  {
    title: "Titanic",
    clues: {
      quando: "Ad inizio '900",
      dove: "nel mar più blu che si può trovare,",
      cosa: "un pittore squattrinato annega",
      perche: "Perché era discalculo e non sa calcolare a vista l'area di una zattera"
    }
  },
  {
    title: "Harry Potter",
    clues: {
      quando: "Anni '90",
      dove: "in Scozia",
      cosa: "Un orfano sconfigge la criminalità causata da una setta estremista",
      perche: "Perché un pelato ha ucciso i suoi genitori con un ramo d'albero"
    }
  },
  {
    title: "Shrek",
    clues: {
      quando: "C'era una volta",
      dove: "molto molto lontano",
      cosa: "Un asociale, un rompiscatole e una praticante di kung-fu collaborano",
      perche: "Per salvare la giornata da un nano vestito di rosso"
    }
  },
  {
    title: "Avengers: Endgame",
    clues: {
      quando: "In vari periodi temporali",
      dove: "andando su vari mondi",
      cosa: "i protagonisti cercano di prendere delle pietre",
      perche: "Perché potranno cambiare le sorti del mondo con uno schiocco di dita"
    }
  },
  {
    title: "Cenerentola",
    clues: {
      quando: "Ogni mattina",
      dove: "In un paese ai piedi di un castello",
      cosa: "Una fanciulla sfrutta i suoi piccoli amici",
      perche: "Perché è sfruttata a sua volta da 2 donne e una vecia"
    }
  },
  {
    title: "Il Diavolo Veste Prada",
    clues: {
      quando: "Negli anni 2000",
      dove: "dove i carboidrati sono illegali",
      cosa: "una ragazza fa la scalata aziendale",
      perche: "perché la sua capa è una stronza"
    }
  },
  {
    title: "Chiamami col tuo Nome",
    clues: {
      quando: "Durante la gioventù",
      dove: "in un mondo morbido e arcobaleno",
      cosa: "una banana incontra una pesca",
      perche: "perché il padrone della banana voleva colorare la pesca di bianco"
    }
  },
  {
    title: "Toy Story 3",
    clues: {
      quando: "Durante l'infanzia",
      dove: "in un campo di concentramento colorato",
      cosa: "un despota viola vuole bruciare tante persone con un'etichetta sul collo",
      perche: "perché lui era stato abbandonato dalla sua padrona"
    }
  },
  {
    title: "Lo Squalo",
    clues: {
      quando: "Durante la festa del 4 luglio,",
      dove: "in una località balneare americana",
      cosa: "Un gruppo di alcolisti cacciano e uccidono un pesce",
      perche: "Per il crimine di essere veramente affamato"
    }
  },
  {
    title: "Ritorno al Futuro",
    clues: {
      quando: "Nel 1985",
      dove: "in una cittadina nata più o meno nel 1885",
      cosa: "un ragazzo fa una gara clandestina con dei terroristi libanesi",
      perche: "perché uno scienziato ha sottratto del plutonio per far funzionare la sua DeLorean"
    }
  }
];

/* ------------------- COMPONENTE ------------------- */
export default function MiniGameGottolino({ onFinish, players = [] }) {
  const [phase, setPhase] = useState("tutorial");
  const [idx, setIdx] = useState(0);
  
  // Stato per gestire quanti indizi sono visibili (0 = nessuno, 4 = tutti)
  const [visibleClues, setVisibleClues] = useState(0); 
  const [showAnswer, setShowAnswer] = useState(false);

  const [scores, setScores] = useState(
    players.reduce((acc, p) => ({ ...acc, [p.id]: 0 }), {})
  );

  const currentMovie = MOVIES[idx];

  // Reset dello stato quando cambia film
  useEffect(() => {
    setVisibleClues(1); // Inizia sempre con il primo indizio (Quando)
    setShowAnswer(false);
  }, [idx]);

  const updateScore = (id, delta) => {
    setScores(prev => ({ ...prev, [id]: prev[id] + delta }));
  };

  const revealNextClue = () => {
    if (visibleClues < 4) setVisibleClues(visibleClues + 1);
  };

  /* ------------------- TUTORIAL ------------------- */
  if (phase === "tutorial") {
    return (
      <div className="w-full h-full bg-slate-900 text-white p-10 flex flex-col items-center overflow-auto">
        <h1 className="text-5xl font-bold mb-6 text-yellow-400">🦖 Gottolino Racconta...</h1>
        
        <p className="text-2xl max-w-3xl text-center mb-8 leading-relaxed">
          Il Gottolino ha visto un film, ma te lo racconta a modo suo. <br/>
          Ti darà <strong>4 indizi</strong> in ordine preciso:
        </p>

        <div className="grid grid-cols-2 gap-6 max-w-4xl w-full mb-10 text-xl">
            <div className="bg-blue-900/50 p-4 rounded-lg border border-blue-500 flex flex-col items-center">
                <Calendar className="w-8 h-8 mb-2 text-blue-300"/>
                <strong>1. QUANDO</strong>
                <span className="text-sm opacity-70">L'epoca o il momento storico</span>
            </div>
            <div className="bg-green-900/50 p-4 rounded-lg border border-green-500 flex flex-col items-center">
                <MapPin className="w-8 h-8 mb-2 text-green-300"/>
                <strong>2. DOVE</strong>
                <span className="text-sm opacity-70">L'ambientazione principale</span>
            </div>
            <div className="bg-orange-900/50 p-4 rounded-lg border border-orange-500 flex flex-col items-center">
                <Film className="w-8 h-8 mb-2 text-orange-300"/>
                <strong>3. CHE COSA</strong>
                <span className="text-sm opacity-70">La trama in breve (e male)</span>
            </div>
            <div className="bg-purple-900/50 p-4 rounded-lg border border-purple-500 flex flex-col items-center">
                <HelpCircle className="w-8 h-8 mb-2 text-purple-300"/>
                <strong>4. PERCHÉ</strong>
                <span className="text-sm opacity-70">Il motivo iconico o il colpo di scena</span>
            </div>
        </div>

        <p className="text-lg italic text-slate-400 mb-8">
            Suggerimento: Più indizi chiedete, meno punti dovreste prendere... ma decidete voi!
        </p>

        <Button
          className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 text-2xl px-12 py-6 font-bold rounded-full shadow-[0_0_20px_rgba(234,179,8,0.5)]"
          onClick={() => setPhase("game")}
        >
          Inizia lo Show!
        </Button>
      </div>
    );
  }

  /* ------------------- GAME ------------------- */
  return (
    <div className="relative w-full h-full bg-slate-950 text-white flex flex-col p-6 overflow-hidden font-sans">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-yellow-400 flex items-center gap-3">
            🦖 Film #{idx + 1}
        </h2>
        <div className="text-slate-400 text-xl font-mono">
            Indizio {visibleClues}/4
        </div>
      </div>

      {/* GRID DEGLI INDIZI */}
      <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        
        {/* QUANDO */}
        <ClueCard 
            title="QUANDO" 
            icon={<Calendar className="w-6 h-6"/>}
            text={currentMovie.clues.quando} 
            isVisible={visibleClues >= 1}
            color="border-blue-500 bg-blue-950/30 text-blue-200"
            delay="0s"
        />

        {/* DOVE */}
        <ClueCard 
            title="DOVE" 
            icon={<MapPin className="w-6 h-6"/>}
            text={currentMovie.clues.dove} 
            isVisible={visibleClues >= 2}
            color="border-green-500 bg-green-950/30 text-green-200"
            delay="0.1s"
        />

        {/* CHE COSA */}
        <ClueCard 
            title="CHE COSA" 
            icon={<Film className="w-6 h-6"/>}
            text={currentMovie.clues.cosa} 
            isVisible={visibleClues >= 3}
            color="border-orange-500 bg-orange-950/30 text-orange-200"
            delay="0.2s"
        />

        {/* PERCHÉ */}
        <ClueCard 
            title="PERCHÉ" 
            icon={<HelpCircle className="w-6 h-6"/>}
            text={currentMovie.clues.perche} 
            isVisible={visibleClues >= 4}
            color="border-purple-500 bg-purple-950/30 text-purple-200"
            delay="0.3s"
        />
      </div>

      {/* CONTROLLI CENTRALI */}
      <div className="flex flex-col items-center gap-4 mb-6 z-10">
        
        {/* SOLUZIONE */}
        <div className="w-full max-w-2xl bg-slate-900 border border-slate-700 p-4 rounded-xl text-center relative group cursor-pointer transition-all hover:border-slate-500"
             onClick={() => setShowAnswer(!showAnswer)}>
            <div className="text-sm text-slate-500 mb-1 uppercase tracking-widest font-bold">Titolo del Film</div>
            {showAnswer ? (
                <div className="text-4xl font-extrabold text-yellow-400 animate-in zoom-in duration-300">
                    {currentMovie.title}
                </div>
            ) : (
                <div className="text-4xl font-extrabold text-slate-700 blur-md select-none group-hover:blur-sm transition-all">
                    SOLUZIONE NASCOSTA
                </div>
            )}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600">
                {showAnswer ? <EyeOff /> : <Eye />}
            </div>
        </div>

        {/* BOTTONI AZIONE */}
        <div className="flex gap-4">
            <Button 
                onClick={revealNextClue} 
                disabled={visibleClues >= 4}
                className="bg-indigo-600 hover:bg-indigo-500 text-xl px-8 py-6 h-auto shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {visibleClues >= 4 ? "Indizi Finiti" : "Svela Prossimo Indizio"}
            </Button>

            {idx < MOVIES.length - 1 ? (
                 <Button 
                    variant="outline"
                    onClick={() => setIdx(idx + 1)}
                    className="border-slate-600 hover:bg-slate-800 text-xl px-8 py-6 h-auto"
                >
                    Prossimo Film &rarr;
                </Button>
            ) : (
                <Button 
                    className="bg-green-600 hover:bg-green-500 text-xl px-8 py-6 h-auto"
                    onClick={() => onFinish(0)}
                >
                    Fine Gioco
                </Button>
            )}
        </div>
      </div>

      {/* SCOREBOARD COMPATTO */}
      <div className="bg-slate-900 border-t border-slate-800 p-4 -mx-6 -mb-6 flex overflow-x-auto items-center gap-4">
          <div className="font-bold text-slate-500 px-4">PUNTI:</div>
          {players.map(p => (
            <div key={p.id} className="flex items-center gap-2 bg-slate-800 px-3 py-2 rounded-lg border border-slate-700 min-w-[150px]">
              <span className="font-bold text-white truncate max-w-[80px]">{p.name}</span>
              <span className="text-yellow-400 font-mono text-xl mr-auto">{scores[p.id]}</span>
              <button className="w-8 h-8 bg-green-900 text-green-400 rounded hover:bg-green-800" onClick={()=>updateScore(p.id, 1)}>+</button>
              <button className="w-8 h-8 bg-red-900 text-red-400 rounded hover:bg-red-800" onClick={()=>updateScore(p.id, -1)}>-</button>
            </div>
          ))}
      </div>

    </div>
  );
}

/* Helper Component per le Card */
function ClueCard({ title, icon, text, isVisible, color }) {
    if (!isVisible) {
        return (
            <div className="h-full w-full border-2 border-dashed border-slate-800 rounded-xl flex items-center justify-center bg-slate-900/50">
                <span className="text-slate-700 font-bold text-2xl select-none flex items-center gap-2">
                    {icon} {title}
                </span>
            </div>
        );
    }

    return (
        <div className={`h-full w-full border-2 rounded-xl p-6 flex flex-col items-start justify-center relative overflow-hidden shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500 ${color}`}>
            <div className="absolute top-0 right-0 p-4 opacity-20 transform scale-150">
                {icon}
            </div>
            <h3 className="text-sm font-bold opacity-70 mb-2 flex items-center gap-2">
                {icon} {title}
            </h3>
            <p className="text-2xl md:text-3xl font-bold leading-snug shadow-black drop-shadow-md">
                {text}
            </p>
        </div>
    );
}