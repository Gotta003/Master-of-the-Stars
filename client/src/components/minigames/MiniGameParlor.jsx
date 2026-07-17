import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

// --------------------- PARLOR SLOTS (YOU FILL THESE) ---------------------
const PARLORS = [
  { id: 1, blue: "La scatola di fianco a questa contiene soldi", white: "Entrambe le scatole di fianco a questa contengono soldi", black: "La scatola di fianco a questa è vera" },
  { id: 2, blue: "La scatola con una frase falsa contiene i soldi", white: "La frase sulla scatola blu è vera", black: "La scatola blu contiene i soldi" },
  { id: 3, blue: "Ogni scatola è nera", white: "Ogni scatola contiene i soldi", black: "La frase su una delle altre due scatole sarebbe vera se si rimpiazza la parola 'ogni' con 'questa'"  },
  { id: 4, blue: "Solo una scatola è vera", white: "La scatola nera contiene soldi", black: "La scatola blu contiene soldi" },
  { id: 5, blue: "Solo una scatola di fianco a questa scatola è falsa e contiene i soldi", white: "Solo una scatola di fianco a questa scatola è falsa e contiene i soldi", black: "Solo una scatola di fianco a questa scatola è falsa e contiene i soldi" },
  { id: 6, blue: "La scatola nera è nera", white: "La scatola nera è vera", black: "La scatola nera è vuota" },
  { id: 7, blue: "Le scatole vuote sono entrambe vere", white: "Le scatole vuote sono entrambe false", black: "Questa non è una scatola vuota" },
  { id: 8, blue: "Questa scatola contiene soldi", white: "Questa scatola non contiene soldi", black: "Le altre due scatole sono vere" }
];

// Box visual styles
const boxStyles = {
  base: "flex flex-col items-center justify-center text-center p-8 rounded-xl shadow-2xl w-full h-full",
  blue: "bg-blue-700 border-4 border-blue-400 text-white",
  white: "bg-white border-4 border-gray-400 text-black",
  black: "bg-black border-4 border-gray-600 text-white",
  text: "text-3xl font-bold leading-snug"
};

export default function MiniGameParlor({ onFinish }) {
  const [phase, setPhase] = useState("tutorial");
  const [index, setIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  const parlor = PARLORS[index];

  // --------------------- TIMER ---------------------
  useEffect(() => {
    if (phase !== "game") return;

    if (timeLeft <= 0) return; // stop counting, DO NOTHING

    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [phase, timeLeft]);

  // Reset timer when switching parlors
  useEffect(() => {
    if (phase === "game") {
      setTimeLeft(30);
    }
  }, [index, phase]);

  // --------------------- TUTORIAL SCREEN ---------------------
  if (phase === "tutorial") {
    return (
      <div className="w-full h-full bg-slate-900 text-white flex flex-col items-center p-10 overflow-auto">
        <h1 className="text-4xl font-bold mb-6">🧠 Parlor – Blue Prince Logic</h1>

        <p className="text-3xl max-w-7xl text-center mb-10">
          3 scatole: <strong>Blu</strong>, <strong>Bianca</strong>, <strong>Nera</strong>.  
          Trova la scatola che contiene i soldi leggendo le frasi sulle 3 scatole.
        </p>

        <ul className="text-6xl mb-6 space-y-2 max-w-4xl">
          <li>✔ Almeno una frase è vera.</li>
          <li>✔ Almeno una frase è falsa.</li>
          <li>✔ Una sola scatola contiene i soldi.</li>
        </ul>

        <h2 className="text-2xl font-bold my-3">Esempio:</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mt-4 mb-10">
          <div className={`${boxStyles.base} ${boxStyles.blue}`}>
            <p className={boxStyles.text}>“Questa è la scatola blu”</p>
          </div>
          <div className={`${boxStyles.base} ${boxStyles.white}`}>
            <p className={boxStyles.text}>“La scatola blu è vera”</p>
          </div>
          <div className={`${boxStyles.base} ${boxStyles.black}`}>
            <p className={boxStyles.text}>“La scatola blu è vuota”</p>
          </div>
        </div>

        <Button
          className="bg-blue-600 hover:bg-blue-700 text-2xl px-10 py-4"
          onClick={() => setPhase("game")}
        >
          Start Minigame
        </Button>
      </div>
    );
  }

  // --------------------- GAME SCREEN ---------------------
  return (
    <div className="w-full h-full bg-slate-900 text-white flex flex-col overflow-hidden">

      {/* TIMER */}
      <div className="text-center py-3 text-4xl font-bold">
        ⏳ {timeLeft}s
      </div>

      {/* CENTERED BIG BOXES */}
      <div className="flex-grow flex items-center justify-center px-8 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-7xl h-[70vh]">

          <div className={`${boxStyles.base} ${boxStyles.blue}`}>
            <p className={boxStyles.text}>{parlor.blue || "—"}</p>
          </div>

          <div className={`${boxStyles.base} ${boxStyles.white}`}>
            <p className={boxStyles.text}>{parlor.white || "—"}</p>
          </div>

          <div className={`${boxStyles.base} ${boxStyles.black}`}>
            <p className={boxStyles.text}>{parlor.black || "—"}</p>
          </div>

        </div>
      </div>

      {/* NAVIGATION ONLY */}
      <div className="w-full flex justify-center gap-6 py-4">

        {/* PREV BUTTON */}
        <Button
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
            className="bg-slate-700 hover:bg-slate-600 px-8 py-3 text-xl"
        >
            Prev
        </Button>

        {/* MIDDLE BUTTON: RETURN TO GAME ONLY ON LAST PARLOR */}
        {index === PARLORS.length - 1 ? (
            <Button
            onClick={() => onFinish(0)}
            className="bg-green-600 hover:bg-green-700 px-8 py-3 text-xl"
            >
            Return to Game
            </Button>
        ) : (
            <div className="w-[180px]"></div> // keeps layout aligned
        )}

        {/* NEXT BUTTON ONLY IF NOT LAST */}
        {index < PARLORS.length - 1 && (
            <Button
            onClick={() => setIndex(index + 1)}
            className="bg-slate-700 hover:bg-slate-600 px-8 py-3 text-xl"
            >
            Next
            </Button>
        )}

        </div>

    </div>
  );
}
