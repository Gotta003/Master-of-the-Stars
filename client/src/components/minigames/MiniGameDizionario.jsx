import React, { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// --------------------------------------------------
// 📥 IMPORT DEL DATABASE JSON
// --------------------------------------------------
import WORD_DB from "/public/minigames/dizionario/contexto_db.json"; 

export default function MiniGameDizionario({ onFinish }) {
  const [phase, setPhase] = useState("tutorial");
  
  // STATI DEL GIOCO
  const [guesses, setGuesses] = useState([]); // Lista ordinata (BEST RANK)
  const [lastAttempt, setLastAttempt] = useState(null); // Solo l'ultimo tentativo (per il pannello di destra)
  const [currentGuess, setCurrentGuess] = useState("");
  const [gameWon, setGameWon] = useState(false);
  
  // STATI UI
  const [errorMsg, setErrorMsg] = useState(""); 
  const [shake, setShake] = useState(false);
  const inputRef = useRef(null);

  // Focus automatico
  useEffect(() => {
    if (phase === "game" && inputRef.current && !gameWon) {
      inputRef.current.focus();
    }
  }, [phase, lastAttempt, gameWon, shake]);

  // --- LOGICA COLORI ---
  const getBarColor = (rank) => {
    if (rank === 1) return "bg-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.8)] text-white border-emerald-400"; 
    if (rank <= 20) return "bg-green-500 text-black border-green-400";
    if (rank <= 100) return "bg-yellow-400 text-black border-yellow-300";
    return "bg-red-400 text-black border-red-300";
  };

  // --- LOGICA GIOCO ---
  const handleInputChange = (e) => {
    setCurrentGuess(e.target.value);
    if (errorMsg) setErrorMsg(""); 
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentGuess.trim()) return;

    const cleanWord = currentGuess.toUpperCase().trim();

    // 1. Controllo ESISTENZA nel DB
    if (!WORD_DB[cleanWord]) {
      setErrorMsg(`"${currentGuess}" non è nella lista.`);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    // 2. Controllo DUPLICATI
    if (guesses.some(g => g.word.toUpperCase() === cleanWord)) {
      setErrorMsg("Parola già trovata.");
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    // 3. Calcolo Rank
    const rank = WORD_DB[cleanWord];
    const newGuessObj = { word: cleanWord, rank: rank };

    // Aggiorna Ultimo Tentativo (Pannello Destro)
    setLastAttempt(newGuessObj);

    // Aggiorna Lista Ordinata (Pannello Sinistro)
    setGuesses(prev => [...prev, newGuessObj].sort((a, b) => a.rank - b.rank));
    
    setCurrentGuess("");
    setErrorMsg("");

    // Vittoria
    if (rank === 1) {
      setGameWon(true);
      setTimeout(() => onFinish(10), 4000); 
    }
  };

  // --------------------------------------------------
  // 📘 TUTORIAL
  // --------------------------------------------------
  if (phase === "tutorial") {
    return (
      <div className="w-full h-full bg-slate-900 text-white flex flex-col items-center justify-center p-6 animate-in fade-in">
        <h1 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
          Contexto: Mare
        </h1>
        <p className="text-2xl text-slate-300 mb-8 max-w-2xl text-center">
          Trova la parola segreta. <br/>
          A sinistra vedrai i tuoi tentativi migliori.<br/>
          A destra vedrai il risultato immediato del tuo ultimo inserimento.
        </p>
        <Button
          className="bg-blue-600 hover:bg-blue-500 text-2xl px-12 py-8 rounded-2xl transition-all shadow-xl hover:scale-105"
          onClick={() => setPhase("game")}
        >
          Inizia
        </Button>
      </div>
    );
  }

  // --------------------------------------------------
  // 🕹️ FASE GIOCO (SPLIT VIEW)
  // --------------------------------------------------
  return (
    <div className="w-full h-full bg-slate-900 text-white flex overflow-hidden">

      {/* ---------------------------------- */}
      {/* 👈 PANNELLO SINISTRO: LISTA ORDINATA */}
      {/* ---------------------------------- */}
      <div className="w-1/2 h-full flex flex-col border-r border-slate-700 bg-slate-900/50">
        
        {/* Header Sinistro */}
        <div className="p-4 bg-slate-800 border-b border-slate-700 shadow-md z-10">
          <h2 className="text-xl font-bold text-slate-400 uppercase tracking-widest text-center">
            Classifica Migliori
          </h2>
        </div>

        {/* Lista Scrollabile */}
        <div className="flex-grow overflow-y-auto p-4 space-y-3 scrollbar-hide">
          {guesses.length === 0 && (
            <div className="text-center mt-20 text-slate-600 italic text-xl">
              La lista è vuota...
            </div>
          )}
          
          {guesses.map((g, idx) => (
            <div 
              key={`${g.word}-${idx}`} 
              className={`flex justify-between items-center p-4 rounded-xl border-2 transition-all duration-500 animate-in slide-in-from-left-4 ${
                g.rank === 1 ? 'bg-emerald-900/50 border-emerald-500 scale-105' : 'bg-slate-800 border-slate-700'
              }`}
            >
              {/* PAROLE GRANDI A SINISTRA */}
              <span className="text-4xl font-bold tracking-wide capitalize">{g.word}</span>
              
              <div className={`flex items-center justify-center w-20 h-10 rounded-lg font-black text-2xl shadow-sm ${getBarColor(g.rank)}`}>
                {g.rank}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------------------------------- */}
      {/* 👉 PANNELLO DESTRO: ULTIMO INPUT */}
      {/* ---------------------------------- */}
      <div className="w-1/2 h-full flex flex-col relative bg-gradient-to-br from-slate-900 to-slate-800">
        
        {/* Header Destro: Contatore */}
        <div className="absolute top-4 right-4 z-10">
           <span className="bg-slate-700 text-slate-300 px-4 py-2 rounded-full font-mono text-lg">
             Tentativi: {guesses.length}
           </span>
        </div>

        {/* AREA CENTRALE: ULTIMO RISULTATO (SPOTLIGHT) */}
        <div className="flex-grow flex flex-col items-center justify-center p-8">
          {lastAttempt ? (
            <div className="flex flex-col items-center animate-in zoom-in-50 duration-300">
              <h3 className="text-slate-400 text-xl mb-2 uppercase tracking-widest">Ultimo Tentativo</h3>
              
              {/* PAROLA ENORME */}
              <div className="text-7xl md:text-6xl font-black mb-6 text-center break-all leading-tight">
                {lastAttempt.word}
              </div>

              {/* RANK ENORME */}
              <div className={`flex flex-col items-center justify-center w-40 h-40 rounded-3xl shadow-2xl border-4 ${getBarColor(lastAttempt.rank)}`}>
                <span className="text-6xl font-black">{lastAttempt.rank}</span>
                <span className="text-xs uppercase font-bold mt-1 opacity-80">Rank</span>
              </div>
            </div>
          ) : (
            <div className="text-slate-500 text-center">
              <span className="text-6xl block mb-4">⌨️</span>
              <p className="text-2xl font-light">Scrivi una parola per iniziare il tracking.</p>
            </div>
          )}
        </div>

        {/* AREA INPUT (In basso a destra) */}
        <div className="p-6 bg-slate-800 border-t border-slate-700">
          
          {/* Notifica Errore */}
          {errorMsg && (
            <div className="text-red-400 font-bold text-center mb-3 animate-pulse">
              ⚠️ {errorMsg}
            </div>
          )}

          {gameWon ? (
             <div className="bg-emerald-500 text-white p-4 rounded-xl text-center text-2xl font-bold animate-bounce mb-4">
                🏆 VITTORIA! 🏆
             </div>
          ) : (
            <form onSubmit={handleSubmit} className={`flex gap-3 transition-transform ${shake ? 'animate-shake' : ''}`}>
              <Input 
                ref={inputRef}
                type="text" 
                placeholder="Inserisci parola..." 
                value={currentGuess}
                onChange={handleInputChange}
                className={`bg-slate-900 text-white text-2xl h-16 pl-6 rounded-xl border-2 focus:ring-4 focus:ring-blue-500/30 ${errorMsg ? 'border-red-500' : 'border-slate-600'}`}
                autoComplete="off"
              />
              <Button 
                type="submit" 
                className={`h-16 px-8 text-xl font-bold rounded-xl transition-all active:scale-95 ${errorMsg ? 'bg-red-600' : 'bg-blue-600 hover:bg-blue-500'}`}
              >
                INVIA
              </Button>
            </form>
          )}

          <div className="mt-4 text-center">
             <button onClick={() => onFinish(0)} className="text-slate-500 underline hover:text-slate-300">
               Arrenditi
             </button>
          </div>
        </div>
      </div>

      {/* Stili CSS inline per animazioni custom */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
}