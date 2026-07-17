import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const PHRASES = [
  "AJLOR, POT ULINSEGN NEVLOR?",
  "VEDLU HEWAM OVORR OVETT?",
  "ELNUOT NEVDAU",
  "LEGGLE NAI",
  "TREIVENVEN",
  "MANEVTREI"
];

// Prima parola, potere tu insegnare nuova parola? -> Ciao, puoi insegnarmi una nuova parola? 
// Vedere tu non casa grande verso ovest verso est? -> Tu non vedi una casa grande a ovest o a est?
// Io nuotare inizio giorno -> Io nuoto all'alba
// Leggo io non notte -> Io non leggo di notte
// Albero fine vecchio -> Le radici/I rami dell'albero sono vecchi
// Piccolo inizio di albero -> La base/Il tronco dell'albero è piccola
const PREFIX = [
  { era: "AJ", it: "Primo" },
  { era: "MA", it: "Piccolo" },
  { era: "OV", it: "Verso (a)" },
  { era: "NEV", it: "Nuovo/Inizio" },
  { era: "EL", it: "Io" },
  { era: "UL", it: "Tu" },
];

const SUFFIX = [
  { era: "JA", it: "Ultimo" },
  { era: "AM", it: "Grande" },
  { era: "VO", it: "Lontano (da)" },
  { era: "VEN", it: "Vecchio/Fine" },
  { era: "LE", it: "Io non/Senza di me" },
  { era: "LU", it: "Tu non/Senza di te" },
];

const DICTIONARY = [
    { era: "LOR", it: "Parola" },
    { era: "HEW", it: "Casa" },
    { era: "TREI", it: "Albero" },
    { era: "DAU", it: "Giorno" },
    { era: "NAI", it: "Notte" },
    { era: "INN", it: "Nord"},
    { era: "ISS", it: "Sud"},
    { era: "ORR", it: "Ovest"},
    { era: "ETT", it: "Est"}
]

export default function MiniGameLinguaStraniera({ onFinish }) {
  const [phase, setPhase] = useState("tutorial");
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  // TIMER (NO AUTO-EXIT)
  useEffect(() => {
    if (phase !== "game") return;
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [phase, timeLeft]);

  // -----------------------------
// TUTORIAL SCREEN
// -----------------------------
if (phase === "tutorial") {
  return (
    <div className="w-full h-full bg-slate-900 text-white p-10 overflow-auto flex flex-col items-center">
      
      <h1 className="text-4xl font-bold mb-6">
        🌐 Lingua Straniera - Erajian Translation
      </h1>

      <p className="text-xl max-w-3xl text-center mb-6">
        Qui trovi gli elementi principali della lingua <strong>Erajian</strong>.
        I giocatori dovranno tradurre 6 frasi entro 5 minuti.
      </p>

        {/* PREFIX + SUFFIX TABLES — SIDE BY SIDE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10 w-full max-w-5xl">

            {/* PREFIX */}
            <div className="w-full">
            <h2 className="text-3xl font-bold mb-4 text-center">🔵 Prefissi</h2>
            <table className="w-full bg-slate-800 border border-slate-600 rounded-lg text-xl">
                <thead>
                <tr className="bg-slate-700">
                    <th className="px-6 py-3 border border-slate-600">Erajian</th>
                    <th className="px-6 py-3 border border-slate-600">Italiano</th>
                </tr>
                </thead>
                <tbody>
                {PREFIX.map((row, i) => (
                    <tr key={i}>
                    <td className="px-6 py-3 border border-slate-700">{row.era}</td>
                    <td className="px-6 py-3 border border-slate-700">{row.it}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>

            {/* SUFFIX */}
            <div className="w-full">
            <h2 className="text-3xl font-bold mb-4 text-center">🟣 Suffissi</h2>
            <table className="w-full bg-slate-800 border border-slate-600 rounded-lg text-xl">
                <thead>
                <tr className="bg-slate-700">
                    <th className="px-6 py-3 border border-slate-600">Erajian</th>
                    <th className="px-6 py-3 border border-slate-600">Italiano</th>
                </tr>
                </thead>
                <tbody>
                {SUFFIX.map((row, i) => (
                    <tr key={i}>
                    <td className="px-6 py-3 border border-slate-700">{row.era}</td>
                    <td className="px-6 py-3 border border-slate-700">{row.it}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>

        </div>

        {/* MAIN DICTIONARY BELOW */}
        <h2 className="text-3xl font-bold mb-4">📘 Dizionario Base</h2>

        <table className="min-w-[60%] bg-slate-800 border border-slate-600 rounded-lg text-xl mb-10">
            <thead>
            <tr className="bg-slate-700">
                <th className="px-6 py-3 border border-slate-600">Erajian</th>
                <th className="px-6 py-3 border border-slate-600">Italiano</th>
            </tr>
            </thead>
            <tbody>
            {DICTIONARY.map((row, i) => (
                <tr key={i}>
                <td className="px-6 py-3 border border-slate-700">{row.era}</td>
                <td className="px-6 py-3 border border-slate-700">{row.it}</td>
                </tr>
            ))}
            </tbody>
        </table>

        {/* EXPLANATION */}
        <p className="text-xl max-w-4xl text-center mb-8">
            Note prima di iniziare: in questa lista non avete trovato verbi.
            In Erajian il verbo <strong>essere è sottinteso</strong>.
            Gli altri verbi derivano dal radicale italiano:
            <br />
            <em>portare → port</em>, <em>diventare → divent</em>.
        </p>

        {/* START BUTTON */}
        <Button
            className="bg-blue-600 hover:bg-blue-700 text-2xl px-10 py-4"
            onClick={() => setPhase("game")}
        >
            Start Translation Test
        </Button>
        </div>
    );
    }


  // -----------------------------
  // GAME SCREEN
  // -----------------------------
  return (
    <div className="w-full h-full bg-slate-900 text-white flex flex-col overflow-hidden p-6">

      {/* TIMER */}
      <div className="text-center py-4 text-4xl font-bold">
        ⏳ {Math.floor(timeLeft / 60)}:
        {String(timeLeft % 60).padStart(2, "0")}
      </div>

      {/* PHRASES GRID */}
      <div className="flex-grow flex flex-col items-center justify-center gap-6 mt-4">
        {PHRASES.map((p, idx) => (
          <div
            key={idx}
            className="bg-slate-800 p-6 rounded-xl w-full max-w-6xl text-center shadow-xl"
          >
            <p className="text-6xl font-bold">{idx + 1}. {p}</p>
          </div>
        ))}
      </div>

      {/* RETURN BUTTON */}
      <div className="w-full text-center py-6">
        <Button
          className="bg-green-600 hover:bg-green-700 text-2xl px-10 py-4"
          onClick={() => onFinish(0)}
        >
          Return to Game
        </Button>
      </div>
    </div>
  );
}
