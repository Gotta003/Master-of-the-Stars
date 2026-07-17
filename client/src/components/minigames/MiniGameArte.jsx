import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

// Correct public paths
const colors="/minigames/arte/colori.png";
const IMAGES = [
  "/minigames/arte/arte1.png",
  "/minigames/arte/arte2.png",
  "/minigames/arte/arte3.png", 
  "/minigames/arte/arte4.png"
];

// Example image for tutorial page
const EXAMPLE = "/minigames/arte/example.png";

export default function MiniGameArte({ onFinish }) {
  const [phase, setPhase] = useState("tutorial"); 
  const [timeLeft, setTimeLeft] = useState(180);

  // TIMER starts ONLY when the game begins
  useEffect(() => {
    if (phase !== "game") return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          onFinish(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase, onFinish]);

  // --------------------------------------------------
  // 📘 TUTORIAL PAGE
  // --------------------------------------------------
  if (phase === "tutorial") {
    return (
      <div className="w-full h-full bg-slate-900 text-white flex flex-col items-center p-6 overflow-hidden">
        
        <h1 className="text-4xl font-bold mb-10">🎨 Arte</h1>

        <p className="text-3xl max-w-6xl text-center mb-6">
          Osserva attentamente le schede qui sotto. Sono dei compiti di arte di bambini di prima elementare corretti.
          <br />
          L'obiettivo è fare il loro compito <span className="font-bold text-yellow-400">scovando i colori corretti in 3 minuti</span>, ma non tutte le cose su schermo potrebbero avere un colore direttamente riconoscibile!
          <br />
          I colori che hai a disposizione per colorare le figure sono i seguenti:
        </p>
        {/* Example Illustration */}
        <div className="bg-slate-800 p-4 rounded-xl shadow-xl mb-6 max-w-[1000px] min-h-[200px]">
          <img 
            src={colors} 
            alt="Example worksheet" 
            className="w-full h-full object-contain rounded-lg"
          />
        </div>

        <p className="text-3xl max-w-6xl text-center mb-10">
          Ci sono in totale 12 figure e per ogni colore ce ne sono 2 figure associate.<br/><br/>
          È importante notare che l'ordine di conclusione varrà in caso di pareggio, appena dichiarerete che avete finito non sarà concesso modificare le vostre risposte. Il parametro primario sarà quante risposte saranno corrette.<br/><br/>
          Il primo giocatore guadagnerà 10 monete, il secondo 5, il terzo 2 e l'ultimo nessuna.<br/><br/>
          Avrai <span className="text-green-400 font-bold">3 minuti</span> di tempo. Buon lavoro!
        </p>

        <Button
          className="bg-blue-600 hover:bg-blue-700 text-2xl px-10 py-4 mt-4"
          onClick={() => setPhase("game")}
        >
          Start Minigame
        </Button>
      </div>
    );
  }

  // --------------------------------------------------
  // 🕹️ MAIN GAME PHASE
  // --------------------------------------------------
  return (
    <div className="w-full h-full bg-slate-900 text-white flex flex-col overflow-hidden">

      {/* TIMER */}
      <div className="text-center py-3 text-3xl font-bold select-none">
        Time Left:{" "}
        <span className={timeLeft <= 30 ? "text-red-400" : "text-green-400"}>
          {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
        </span>
      </div>

      {/* 2×2 GRID */}
      <div className="grid grid-cols-2 grid-rows-2 gap-4 flex-grow p-4">

        {IMAGES.map((src, idx) => (
          <div
            key={idx}
            className="bg-slate-800 rounded-xl flex items-center justify-center overflow-hidden"
          >
            <img
              src={src}
              alt={`Arte minigame ${idx}`}
              className="w-full h-full object-contain max-w-[120vw] max-h-[35vh]"
            />
          </div>
        ))}
      </div>

      {/* RETURN BUTTON */}
      <div className="w-full text-center py-4">
        <Button
          className="bg-green-600 hover:bg-green-700 text-xl px-10 py-3"
          onClick={() => onFinish(0)}
        >
          Return to Game
        </Button>
      </div>
    </div>
  );
}
