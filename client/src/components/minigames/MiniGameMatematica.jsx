import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

// ❗ You can modify these 12 operations as needed
const OPERATIONS = [
  { id: 1,  tokens: [ { value: 7, color: "blue"   }, { value: 3, color: "blue"   } ] },
  { id: 2,  tokens: [ { value: 9, color: "blue"   }, { value: 9, color: "pink" } ] },
  { id: 3,  tokens: [ { value: 7, color: "blue"   }, { value: 3, color: "yellow"   } ] },
  { id: 4,  tokens: [ { value: 9, color: "blue" }, { value: 9, color: "purple" } ] },
  { id: 5,  tokens: [ { value: 7, color: "blue"   }, { value: 3, color: "pink"   } ] },
  { id: 6,  tokens: [ { value: 9, color: "blue"   }, { value: 9, color: "blue"   } ] },

  // Right column (3 tokens examples)
  { id: 7,  tokens: [ { value: 6, color: "blue" }, { value: 1, color: "blue" },   { value: 3, color: "blue" } ] },
  { id: 8,  tokens: [ { value: 6, color: "blue" }, { value: 1, color: "blue" },   { value: 3, color: "yellow" } ] },
  { id: 9,  tokens: [ { value: 6, color: "blue" }, { value: 3, color: "purple" },   { value: 3, color: "pink"   } ] },
  { id: 10, tokens: [ { value: 6, color: "blue" }, { value: 3, color: "yellow" },   { value: 3, color: "purple" } ] },
  { id: 11, tokens: [ { value: 6, color: "blue" }, { value: 1, color: "yellow" }, { value: 3, color: "blue" } ] },
  { id: 12, tokens: [ { value: 6, color: "blue" }, { value: 1, color: "pink"   }, { value: 3, color: "yellow" } ] },
];

const COLOR_CLASSES = {
  blue: "text-blue-400",
  yellow: "text-yellow-300",
  pink: "text-pink-400",
  purple: "text-purple-400",
};

export default function MiniGameMatematica({ onFinish }) {
  const [phase, setPhase] = useState("tutorial");
  const [timeLeft, setTimeLeft] = useState(180);

  // TIMER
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
  }, [phase]);

  /* --------------------- TUTORIAL SCREEN --------------------- */
  if (phase === "tutorial") {
    return (
      <div className="w-full h-full bg-slate-900 text-white flex flex-col items-center p-8 overflow-auto">
        <h1 className="text-4xl font-bold mb-6">➕ Matematica – Blue Prince Class 2</h1>

        <p className="text-3xl max-w-7xl text-center mb-1">
          Visto che la matematica ci fa schif... Basta i segni!<br/><br/>
          Quindi cambiamo le regole del regole: qui sotto vi presento una serie di operazioni solo composta da numeri. Da ciò che potrete trarne dovrete capire cosa fare.<br/><br/>
        </p>

        <ul className="text-lg mb-12 space-y-2">
          <li className="text-6xl"><span className="font-bold text-blue-400">1</span> <span className="font-bold text-blue-400">3</span> = 4</li>
          <li className="text-6xl"><span className="font-bold text-blue-400">5</span> <span className="font-bold text-yellow-300">3</span> = 2</li>
          <li className="text-6xl"><span className="font-bold text-blue-400">4</span> <span className="font-bold text-pink-400">2</span> = 8</li>
        </ul>

        <p className="text-3xl text-center mb-6">
           È importante notare che l'ordine di conclusione varrà in caso di pareggio, appena dichiarerete che avete finito non sarà concesso modificare le vostre risposte. Il parametro primario sarà quante risposte saranno corrette.<br/><br/>
          Il primo giocatore guadagnerà 10 monete, il secondo 5, il terzo 2 e l'ultimo nessuna.<br/><br/>
          Avrai <span className="font-bold text-green-400">3 minuti</span> per risolvere i{" "}
          <span className="font-bold">12 operazioni</span>.<br/><br/>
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

  /* --------------------- GAME SCREEN --------------------- */
  return (
    <div className="w-full h-full bg-slate-900 text-white flex flex-col overflow-hidden">

      {/* TIMER */}
      <div className="text-center py-4 text-3xl font-bold">
        Time Left:{" "}
        <span className={timeLeft <= 30 ? "text-red-400" : "text-green-400"}>
          {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
        </span>
      </div>

      {/* OPERATIONS GRID */}
      <div className="flex-grow px-6 pb-6 overflow-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {OPERATIONS.map(op => (
            <div
              key={op.id}
              className="bg-slate-800 rounded-xl px-6 py-6 text-5xl font-mono flex items-center justify-center gap-3"
            >
              {op.tokens.map((t, idx) => (
                <span
                  key={idx}
                  className={COLOR_CLASSES[t.color] || "text-white"}
                >
                  {t.value}
                </span>
              ))}
            </div>
          ))}

        </div>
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
