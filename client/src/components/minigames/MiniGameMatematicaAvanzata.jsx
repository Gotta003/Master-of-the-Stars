import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, RotateCcw, CheckCircle2, HelpCircle } from "lucide-react";

/* -------------------------------------------------------------------------- */
/* DATA & CONFIG                               */
/* -------------------------------------------------------------------------- */

const LEVELS = [
  {
    id: 1,
    title: "Livello 1: I Fondamentali",
    desc: "Nulla è cambiato. O forse sì? I colori dettano la legge.",
    examples: [
      { tokens: [{value: 5, color: "blue"}, {value: 2, color: "blue"}], result: 7 },    // 5 + 2 = 7
      { tokens: [{value: 5, color: "blue"}, {value: 2, color: "yellow"}], result: 3 },  // 5 - 2 = 3
      { tokens: [{value: 4, color: "blue"}, {value: 2, color: "pink"}], result: 8 },    // 4 * 2 = 8
      { tokens: [{value: 8, color: "blue"}, {value: 2, color: "purple"}], result: 4 },  // 8 / 2 = 4
    ],
    tests: [
      { id: "1-1", tokens: [{value: 10, color: "blue"}, {value: 2, color: "purple"}, {value: 3, color: "pink"}] },
      { id: "1-2", tokens: [{value: 7, color: "blue"}, {value: 3, color: "yellow"}, {value: 2, color: "purple"}] },
      { id: "1-3", tokens: [{value: 5, color: "blue"}, {value: 5, color: "pink"}, {value: 10, color: "yellow"}] },
    ]
  },
  {
    id: 2,
    title: "Livello 2: La Gabbia Perfetta",
    desc: "Un numero in un quadrato, in un cerchio. La perfezione geometrica eleva il valore a se stesso.",
    examples: [
      { tokens: [{value: 3, color: "blue", shape: "square"}], result: 9 },         // 3^2 = 9
      { tokens: [{value: 4, color: "blue", shape: "square"}], result: 16 },        // 4^2 = 16
      { tokens: [{value: 2, color: "blue", shape: "square"}, {value: 2, color: "blue"}], result: 6 }, // 4 + 2 = 6
    ],
    tests: [
      { id: "2-1", tokens: [{value: 5, color: "blue", shape: "square"}, {value: 10, color: "yellow"}] },
      { id: "2-2", tokens: [{value: 2, color: "blue", shape: "square"}, {value: 3, color: "pink"}, {value: 2, color: "blue"}] },
      { id: "2-3", tokens: [{value: 1, color: "blue", shape: "square"}, {value: 9, color: "blue", shape: "square"}] },
    ]
  },
  {
    id: 3,
    title: "Livello 3: Il Riflesso",
    desc: "Un rombo è come uno specchio distorto. Ciò che entra, esce al contrario.",
    examples: [
      { tokens: [{value: 13, color: "blue", shape: "diamond"}], result: 31 },      // 13 -> 31
      { tokens: [{value: 102, color: "blue", shape: "diamond"}], result: 201 },    // 102 -> 201
      { tokens: [{value: 12, color: "blue", shape: "diamond"}, {value: 1, color: "blue"}], result: 22 }, // 21 + 1 = 22
    ],
    tests: [
      { id: "3-1", tokens: [{value: 14, color: "blue", shape: "diamond"}, {value: 10, color: "yellow"}] },
      { id: "3-2", tokens: [{value: 16, color: "blue", shape: "diamond"}, {value: 2, color: "purple"}] },
      { id: "3-3", tokens: [{value: 12, color: "blue", shape: "square"}, {value: 21, color: "yellow", shape: "diamond"}] },
    ]
  },
  {
    id: 4,
    title: "Livello 4: L'Incertezza del Mare",
    desc: "Le onde erodono i dettagli. Più il mare è agitato, meno precisi sono i numeri.",
    examples: [
      { tokens: [{value: 12.2, color: "blue", shape: "wave1"}], result: 12 },    // Round unit
      { tokens: [{value: 12.9, color: "blue", shape: "wave1"}], result: 13 },    // Round unit
      { tokens: [{value: 23, color: "blue", shape: "wave2"}], result: 20 },      // Round 10
      { tokens: [{value: 154, color: "blue", shape: "wave3"}], result: 200 },    // Round 100
      { tokens: [{value: 49, color: "blue", shape: "wave3"}], result: 0 },       // Round 100 (<50 becomes 0)
    ],
    tests: [
      { id: "4-1", tokens: [{value: 18.5, color: "blue", shape: "wave1"}, {value: 5, color: "blue"}] },
      { id: "4-2", tokens: [{value: 145, color: "blue", shape: "wave2"}, {value: 2, color: "pink"}] },
      { id: "4-3", tokens: [{value: 90, color: "blue", shape: "wave3"}, {value: 10, color: "blue", shape: "square"}] },
    ]
  },
  {
    id: 5,
    title: "Livello 5: Esame Finale",
    desc: "Tutte le regole. Nessuna pietà.",
    examples: [], // No examples for final exam
    tests: [
      { id: "5-1", tokens: [{value: 12, color: "blue", shape: "diamond"}, {value: 3, color: "purple"}, {value: 2, color: "blue", shape: "square"}] },
      { id: "5-2", tokens: [{value: 8, color: "blue", shape: "square"}, {value: 13, color: "yellow", shape: "diamond"}] },
      { id: "5-3", tokens: [{value: 150, color: "blue", shape: "wave3"}, {value: 5, color: "blue", shape: "square"}, {value: 1, color: "yellow"}] },
    ]
  }
];

const STYLES = {
  blue:   { text: "text-blue-400",   border: "border-blue-400",   stroke: "stroke-blue-400" },
  yellow: { text: "text-yellow-300", border: "border-yellow-300", stroke: "stroke-yellow-300" },
  pink:   { text: "text-pink-400",   border: "border-pink-400",   stroke: "stroke-pink-400" },
  purple: { text: "text-purple-400", border: "border-purple-400", stroke: "stroke-purple-400" },
};

/* -------------------------------------------------------------------------- */
/* COMPONENT: TOKEN UI                             */
/* -------------------------------------------------------------------------- */

const Waves = ({ count, strokeClass }) => {
  // Disegno delle ondine
  const wavePath = "M 0 5 Q 10 0 20 5 T 40 5 T 60 5";
  return (
    <div className={`flex flex-col items-center justify-center gap-[2px] pointer-events-none ${strokeClass}`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="30" height="6" viewBox="0 0 40 10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d={wavePath} stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      ))}
    </div>
  );
};

const Token = ({ t }) => {
  // Recuperiamo gli stili in base al colore
  const style = STYLES[t.color] || STYLES.blue; 
  
  // Il contenuto base è il numero
  const content = (
    <span className={`text-2xl md:text-4xl font-mono font-bold ${style.text} z-10`}>
      {t.value}
    </span>
  );

  // 1. STANDARD (Nessuna forma speciale)
  if (!t.shape || t.shape === "normal") {
    return <div className="p-2">{content}</div>;
  }

  // 2. QUADRATO NEL CERCHIO (Square) -> x^2
  if (t.shape === "square") {
    return (
      <div className={`relative w-16 h-16 md:w-20 md:h-20 rounded-full border-2 ${style.border} flex items-center justify-center`}>
         {/* Inner Square */}
         <div className={`w-10 h-10 md:w-12 md:h-12 border-2 ${style.border} flex items-center justify-center`}>
            {content}
         </div>
      </div>
    );
  }

  // 3. ROMBO NEL CERCHIO (Diamond) -> Mirror
  if (t.shape === "diamond") {
    return (
      <div className={`relative w-16 h-16 md:w-20 md:h-20 rounded-full border-2 ${style.border} flex items-center justify-center`}>
         {/* Inner Diamond (Quadrato ruotato) */}
         <div className={`w-10 h-10 md:w-12 md:h-12 border-2 ${style.border} flex items-center justify-center transform rotate-45`}>
            {/* Ruotiamo il testo al contrario per tenerlo dritto */}
            <div className="transform -rotate-45">
              {content}
            </div>
         </div>
      </div>
    );
  }

  // 4. ONDINE (Waves) -> Approssimazione
  // MODIFICATO: Ora usa flex-col per mettere le onde DENTRO il cerchio, sopra e sotto il numero
  if (t.shape.startsWith("wave")) {
    const count = parseInt(t.shape.replace("wave", ""));
    return (
      <div className={`relative w-16 h-16 md:w-20 md:h-20 rounded-full border-2 ${style.border} flex flex-col items-center justify-center overflow-hidden`}>
         {/* Top Waves */}
         <div className="mb-0.5">
           <Waves count={count} strokeClass={style.stroke} />
         </div>

         {/* Number (slightly reduced size to fit if needed, but keeping standard for consistency) */}
         <span className={`text-xl md:text-3xl font-mono font-bold ${style.text} leading-none`}>
            {t.value}
         </span>

         {/* Bottom Waves */}
         <div className="mt-0.5">
            <Waves count={count} strokeClass={style.stroke} />
         </div>
      </div>
    );
  }

  return content;
};

/* -------------------------------------------------------------------------- */
/* MAIN COMPONENT                                 */
/* -------------------------------------------------------------------------- */

export default function MatematicaAvanzata({ onFinish }) {
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [phase, setPhase] = useState("intro"); // 'intro' (teoria) | 'test' (pratica) | 'end'

  const currentLevel = LEVELS[currentLevelIdx];

  const handleNext = () => {
    if (phase === "intro") {
      setPhase("test");
    } else {
      // Finito il Test del livello corrente
      if (currentLevelIdx < LEVELS.length - 1) {
        setCurrentLevelIdx(prev => prev + 1);
        setPhase("intro");
      } else {
        setPhase("end");
      }
    }
  };

  /* ---------------- VIEW: END SCREEN ---------------- */
  if (phase === "end") {
    return (
      <div className="w-full h-full bg-slate-900 text-white flex flex-col items-center justify-center p-8 overflow-auto">
        <h1 className="text-5xl font-bold mb-6 text-green-400">Corso Completato</h1>
        <p className="text-2xl text-center max-w-2xl mb-8">
          Avete sopravvissuto alla Matematica Avanzata.<br/>
          Ora calcolate i vostri punteggi. Chi ha osato di più?
        </p>
        <Button 
          className="bg-blue-600 hover:bg-blue-700 text-2xl px-12 py-6"
          onClick={() => onFinish && onFinish(0)}
        >
          Torna alla Realtà
        </Button>
      </div>
    );
  }

  /* ---------------- VIEW: INTRO & GAME ---------------- */
  return (
    <div className="w-full h-full bg-slate-900 text-white flex flex-col overflow-hidden">
      
      {/* HEADER */}
      <div className="p-6 bg-slate-800 shadow-md flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-xl text-blue-400 font-bold uppercase tracking-widest">Matematica Avanzata</h2>
          <h1 className="text-3xl font-bold">{currentLevel.title}</h1>
        </div>
        <div className="text-right hidden md:block">
          <div className="text-sm text-slate-400">FASE</div>
          <div className={`text-2xl font-bold ${phase === 'intro' ? 'text-yellow-400' : 'text-green-400'}`}>
            {phase === "intro" ? "TEORIA" : "PRATICA"}
          </div>
        </div>
      </div>

      <div className="flex-grow overflow-auto p-4 md:p-8 flex flex-col items-center">
        
        {/* DESCRIPTION (Only in Intro) */}
        {phase === "intro" && (
          <div className="max-w-4xl text-center mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="text-2xl md:text-3xl text-slate-300 italic">
              "{currentLevel.desc}"
            </p>
            <div className="mt-4 text-slate-500 flex items-center justify-center gap-2">
              <HelpCircle size={20} />
              <span>Osserva gli esempi. Deduci la regola.</span>
            </div>
          </div>
        )}

        {/* CONTENT GRID */}
        <div className="w-full max-w-6xl grid grid-cols-1 gap-6 mb-8">
          
          {phase === "intro" ? (
             // --- EXAMPLES LIST ---
             currentLevel.examples.map((ex, i) => (
               <Card key={i} className="bg-slate-800/50 border-slate-700 p-4 flex items-center justify-center gap-4 md:gap-8">
                 {/* Equation Left Side */}
                 <div className="flex items-center gap-3">
                   {ex.tokens.map((t, idx) => (
                     <Token key={idx} t={t} />
                   ))}
                 </div>
                 {/* Equals */}
                 <div className="text-4xl text-slate-500 font-bold">=</div>
                 {/* Result */}
                 <div className="text-5xl text-white font-bold">{ex.result}</div>
               </Card>
             ))
          ) : (
             // --- TEST LIST ---
             currentLevel.tests.map((test, i) => (
               <Card key={test.id} className="bg-slate-800 border-l-4 border-l-blue-500 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                 <div className="text-slate-400 font-mono text-xl">OP #{i + 1}</div>
                 
                 <div className="flex items-center gap-4 md:gap-6 flex-wrap justify-center">
                   {test.tokens.map((t, idx) => (
                     <Token key={idx} t={t} />
                   ))}
                 </div>

                 {/* Empty Result Box */}
                 <div className="flex items-center gap-4">
                    <div className="text-4xl text-slate-500 font-bold">=</div>
                    <div className="w-24 h-16 bg-slate-900 border-2 border-dashed border-slate-600 rounded-lg flex items-center justify-center text-slate-700 text-3xl">
                      ?
                    </div>
                 </div>
               </Card>
             ))
          )}

        </div>

      </div>

      {/* FOOTER ACTION */}
      <div className="p-6 bg-slate-800/80 backdrop-blur flex justify-center border-t border-slate-700 shrink-0">
        <Button 
          onClick={handleNext}
          className={`text-2xl px-12 py-8 rounded-full shadow-lg transition-all transform hover:scale-105 ${
            phase === "intro" 
              ? "bg-yellow-500 hover:bg-yellow-600 text-black" 
              : "bg-green-600 hover:bg-green-700 text-white"
          }`}
        >
          {phase === "intro" ? (
            <span className="flex items-center gap-3">Ho capito, passiamo al Test <ArrowRight size={28}/></span>
          ) : (
            <span className="flex items-center gap-3">Ho Finito <CheckCircle2 size={28}/></span>
          )}
        </Button>
      </div>

    </div>
  );
}