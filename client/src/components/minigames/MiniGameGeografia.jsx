import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowUp, Globe, MapPin, Plane, ArrowRight, Map as MapIcon, X, History, Compass, Search, Footprints } from "lucide-react";
import COUNTRIES_DB from "/public/minigames/geografia/countries_db.json";

const REFERENCE_MAPS = {
  "MONDO": "/public/minigames/geografia/world_map.avif",
  "EUROPA": "/public/minigames/geografia/Europa-it-politica-coloured.svg",
  "ASIA": "/public/minigames/geografia/asia.jpg",
  "AFRICA": "/public/minigames/geografia/africa.avif",
  "N. AMERICA": "/public/minigames/geografia/nord_america.webp",
  "S. AMERICA": "/public/minigames/geografia/sud_america.jpg",
  "OCEANIA": "/public/minigames/geografia/oceania.jpg",
};

const WORLD_MAP_URL = "https://upload.wikimedia.org/wikipedia/commons/8/83/Equirectangular_projection_SW.jpg";

export default function MiniGameCacciaTesoro({ onFinish }) {
  const [phase, setPhase] = useState("tutorial");
  const [path, setPath] = useState([]); 
  const [currentStage, setCurrentStage] = useState(1); 
  const [guess, setGuess] = useState("");
  const [history, setHistory] = useState([]); 
  const [stageWon, setStageWon] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [showMapModal, setShowMapModal] = useState(false);
  const [selectedMapRegion, setSelectedMapRegion] = useState("EUROPA");
  
  // NEW STATE: Tracks where the player currently IS (moves with every guess)
  const [playerLocation, setPlayerLocation] = useState(null);

  // Zoom States
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, [selectedMapRegion]);

  // INITIALIZATION
  useEffect(() => {
    const customList = [
      "BURKINA FASO", "NUOVA ZELANDA", "COREA DEL NORD", "COSTA RICA", 
      "ISLANDA", "ETIOPIA", "CILE", "UNGHERIA", "PAKISTAN", "SIRIA"
    ];

    const startCountry = COUNTRIES_DB.find(c => 
      ["STATI UNITI", "UNITED STATES", "USA", "STATI UNITI D'AMERICA"].includes(c.name.toUpperCase())
    ) || COUNTRIES_DB[0];

    const mappedTargets = customList.map(name => {
      const found = COUNTRIES_DB.find(c => c.name.toUpperCase() === name.toUpperCase());
      return found || { name: name, lat: 0, lng: 0 };
    });

    const fullPath = [startCountry, ...mappedTargets];
    setPath(fullPath);
    // Initialize player at the first country
    setPlayerLocation(startCountry);
  }, []);

  // Update player location when stage changes (Move to the start of next stage)
  useEffect(() => {
    if (path.length > 0 && currentStage <= 10) {
      setPlayerLocation(path[currentStage - 1]);
    }
  }, [currentStage, path]);

  const targetCountry = path[currentStage]; // The final goal
  // Note: We don't use 'originCountry' for calculations anymore, we use 'playerLocation'

  // --- MATH HELPERS ---
  const getMapPositionStyles = (lat, lng) => {
    const leftPercent = ((lng + 180) / 360) * 100;
    const topPercent = ((1 - (lat + 90) / 180) * 100) - 5;
    return { top: `${topPercent}%`, left: `${leftPercent}%` };
  };

  const getFlatDistance = (lat1, lon1, lat2, lon2) => {
    const dx = (lon2 - lon1) * 100; 
    const dy = (lat2 - lat1) * 100;
    return Math.round(Math.sqrt(dx * dx + dy * dy));
  };

  const getFlatAngle = (lat1, lon1, lat2, lon2) => {
    const dx = lon2 - lon1; 
    const dy = lat2 - lat1; 
    let angle = Math.atan2(dx, dy) * (180 / Math.PI);
    return (angle + 360) % 360; 
  };

  const getArrowText = (angle) => {
    const directions = ["⬆️ NORD", "↗️ N-EST", "➡️ EST", "↘️ S-EST", "⬇️ SUD", "↙️ S-OVEST", "⬅️ OVEST", "↖️ N-OVEST"];
    const index = Math.floor(((angle + 22.5) % 360) / 45);
    return directions[index];
  };

  // --- CALCULATE CLUE FROM *CURRENT* PLAYER LOCATION ---
  const getCurrentClue = () => {
    if (playerLocation && targetCountry) {
      const dist = getFlatDistance(playerLocation.lat, playerLocation.lng, targetCountry.lat, targetCountry.lng);
      const angle = getFlatAngle(playerLocation.lat, playerLocation.lng, targetCountry.lat, targetCountry.lng);
      return {
        from: playerLocation.name,
        dist: dist,
        directionText: getArrowText(angle),
        angle: angle,
      };
    }
    return null;
  };

  const currentClue = getCurrentClue();

  // --- HANDLE MOVE LOGIC ---
  const handleSubmit = (e) => {
    e.preventDefault();
    if(!guess) return;
    const cleanGuess = guess.toUpperCase().trim();
    const foundCountry = COUNTRIES_DB.find(c => c.name.toUpperCase() === cleanGuess);

    if (!foundCountry) {
      setErrorMsg("Nazione non trovata.");
      return;
    }
    setErrorMsg("");

    // 1. Calculate stats BEFORE moving (Snapshot of the jump)
    const dist = getFlatDistance(playerLocation.lat, playerLocation.lng, targetCountry.lat, targetCountry.lng);
    const angle = getFlatAngle(playerLocation.lat, playerLocation.lng, targetCountry.lat, targetCountry.lng);
    
    // 2. Add to History: "I was at X, Radar said Y, I moved to Z"
    setHistory([
        { 
            from: playerLocation.name, // Where I started this jump
            to: cleanGuess,            // Where I landed
            dist: dist, 
            directionText: getArrowText(angle), 
            angle: angle 
        }, 
        ...history
    ]);

    // 3. Check Win
    if (cleanGuess === targetCountry.name.toUpperCase()) {
      setStageWon(true);
      setPlayerLocation(foundCountry); // Move to target visually
      return;
    }

    // 4. Move Player: The guess becomes the new starting point
    setPlayerLocation(foundCountry);
    setGuess("");
  };

  const nextStage = () => {
    if (currentStage < 10) {
      setCurrentStage(prev => prev + 1);
      setStageWon(false);
      setHistory([]);
      setGuess("");
      // Player location will update via useEffect
    } else {
      onFinish(20);
    }
  };

  if (!playerLocation || !targetCountry) return null;

  if (phase === "tutorial") {
    return (
      <div className="relative w-full h-full bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center animate-in fade-in overflow-hidden">
        <img src={WORLD_MAP_URL} className="absolute inset-0 w-full h-full object-cover opacity-20" alt="bg" />
        <div className="z-10 flex flex-col items-center">
            <Footprints className="w-20 h-20 text-sky-400 mb-6 animate-pulse" />
            <h1 className="text-4xl font-black mb-4 uppercase tracking-tighter">Giro del Mondo</h1>
            <p className="text-slate-400 max-w-md mb-8">
            Viaggia di nazione in nazione! 
            <br/>Se sbagli la destinazione, <strong>ti sposterai nella nazione che hai indovinato</strong> e dovrai ricalcolare la rotta da lì.
            </p>
            <Button onClick={() => setPhase("game")} className="bg-sky-600 hover:bg-sky-500 px-10 py-7 text-xl rounded-2xl shadow-2xl">
            PARTI ✈️
            </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-slate-900 text-white flex flex-col items-center overflow-hidden relative">
      
      {/* DYNAMIC BACKGROUND (Moves with player) */}
      <div className="absolute inset-0 z-0 pointer-events-none transition-all duration-1000 ease-in-out">
        <img 
            src={WORLD_MAP_URL} 
            alt="World Background" 
            className="w-full h-full object-cover opacity-15 scale-125"
            style={{
                transform: `translate(${(playerLocation.lng / 180) * 30}px, ${(playerLocation.lat / 90) * 20}px) scale(1.2)`
            }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-transparent to-slate-900/80" />
      </div>

      {/* HEADER */}
      <div className="z-10 w-full bg-slate-800/90 backdrop-blur-sm border-b border-slate-700 p-4 shadow-lg">
        <div className="max-w-md mx-auto">
          <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase mb-2 tracking-widest">
            <span>{stageWon ? "Destinazione Raggiunta" : "Posizione Attuale"}</span>
            <span>Tappa {currentStage} di 10</span>
          </div>
          <div className="flex items-center justify-between bg-slate-950/80 p-3 rounded-xl border border-slate-700 shadow-inner">
             <div className="flex items-center gap-2 text-green-400 max-w-[45%]">
                <MapPin size={18} className="shrink-0" />
                <span className="font-bold truncate">{playerLocation.name}</span>
             </div>
             <ArrowRight size={20} className={stageWon ? "text-green-500" : "text-slate-700"} />
             <div className="flex items-center gap-2 text-amber-500 max-w-[45%] justify-end">
                <span className="font-bold truncate">{stageWon ? targetCountry.name : "???"}</span>
                <Globe size={18} className={!stageWon ? "animate-spin-slow shrink-0" : "shrink-0"} />
             </div>
          </div>
        </div>
      </div>

      {/* MAIN AREA */}
      <div className="flex-grow flex flex-col items-center justify-start z-10 w-full max-w-md p-4 overflow-hidden">
        {stageWon ? (
            <div className="w-full mt-10 bg-slate-800/95 backdrop-blur-md p-6 rounded-3xl border-2 border-green-500 text-center animate-in zoom-in-90 duration-300 shadow-2xl">
                <h2 className="text-slate-400 text-sm font-bold mb-1 uppercase tracking-widest">Arrivato!</h2>
                <h3 className="text-3xl font-black text-white mb-4">{targetCountry.name}</h3>
                
                {/* Visual Map of Target */}
                <div className="relative w-full aspect-video bg-slate-950 rounded-2xl overflow-hidden mb-6 border border-slate-700">
                    <img src={WORLD_MAP_URL} className="w-full h-full object-cover opacity-60" />
                    <div className="absolute transform -translate-x-1/2 -translate-y-1/2" style={getMapPositionStyles(targetCountry.lat, targetCountry.lng)}>
                        <MapPin size={30} className="text-red-500 fill-red-500 animate-bounce" />
                    </div>
                </div>

                <Button onClick={nextStage} className="w-full bg-green-600 hover:bg-green-500 py-6 text-lg rounded-xl font-bold">
                   {currentStage === 10 ? "🏆 COMPLETA" : "PROSSIMA META ✈️"}
                </Button>
            </div>
        ) : (
            <div className="flex flex-col items-center w-full h-full animate-in fade-in slide-in-from-bottom-4">
                
                {/* RADAR: Shows direction from CURRENT location to Target */}
                {currentClue && (
                    <div className="relative shrink-0 w-44 h-44 bg-slate-800/40 backdrop-blur-sm rounded-full border-4 border-slate-700 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex items-center justify-center mb-6 mt-2">
                        <div className="absolute top-2 text-[10px] font-bold text-slate-400 tracking-widest">NORD</div>
                        <div className="absolute inset-0 rounded-full border border-sky-500/20 animate-ping" />
                        <div className="transition-transform duration-1000 ease-in-out" style={{ transform: `rotate(${currentClue.angle}deg)` }}>
                            <ArrowUp size={80} className="text-amber-500 drop-shadow-[0_0_15px_rgba(245,158,11,0.6)]" />
                        </div>
                    </div>
                )}

                {/* INFO BOX */}
                <div className="w-full bg-slate-800/60 p-4 rounded-2xl border border-slate-700 text-center backdrop-blur-md mb-4 shrink-0">
                    <p className="text-slate-400 text-[10px] font-bold uppercase mb-1 tracking-tighter">
                        ROTAZIONE RADAR DA <span className="text-green-400">{playerLocation.name}</span>
                    </p>
                    <div className="flex justify-center items-center gap-4">
                        <h4 className="text-2xl font-black text-white">{currentClue.directionText}</h4>
                        <span className="text-xl font-mono text-amber-500">{currentClue.dist.toLocaleString()} u.</span>
                    </div>
                </div>

                {/* CHRONOLOGY / TRAVEL LOG */}
                <div className="w-full flex-grow overflow-hidden flex flex-col bg-slate-900/50 rounded-t-2xl border-t border-x border-slate-800 backdrop-blur-sm">
                    <div className="p-3 border-b border-slate-800 flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                        <History size={14} /> Diario di Viaggio
                    </div>
                    <div className="overflow-y-auto p-2 space-y-2 scrollbar-thin scrollbar-thumb-slate-700">
                        {history.length === 0 ? (
                            <div className="text-center text-slate-600 text-xs py-4 italic">Sei alla partenza. Nessuno spostamento.</div>
                        ) : (
                            history.map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between bg-slate-950/80 p-3 rounded-lg border border-slate-800 text-sm animate-in slide-in-from-left-2">
                                    <div className="flex flex-col gap-1 w-full">
                                        {/* Row 1: Where I was -> Direction */}
                                        <div className="flex items-center gap-2 text-xs text-slate-400">
                                            <span className="font-bold text-slate-500">{item.from}</span>
                                            <ArrowUp size={12} style={{ transform: `rotate(${item.angle}deg)` }} className="text-amber-500" />
                                            <span>{item.dist} u.</span>
                                        </div>
                                        {/* Row 2: Where I landed */}
                                        <div className="flex items-center gap-2">
                                            <Footprints size={14} className="text-sky-500 flip-x" />
                                            <span className="font-bold text-white">Spostato a: <span className="text-sky-400">{item.to}</span></span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        )}
      </div>

      {/* INPUT */}
      {!stageWon && (
        <div className="w-full p-4 bg-slate-800/95 backdrop-blur-sm border-t border-slate-700 z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
          <div className="max-w-md mx-auto">
              {errorMsg && <div className="text-red-400 text-[10px] font-bold text-center mb-2 animate-pulse">⚠️ {errorMsg}</div>}
              <form onSubmit={handleSubmit} className="flex gap-2">
                  <Input 
                      placeholder="Spostati verso..." 
                      value={guess}
                      onChange={(e) => setGuess(e.target.value)}
                      className="bg-slate-950 border-slate-600 text-white h-14 uppercase font-bold focus:ring-2 focus:ring-sky-500"
                  />
                  <Button type="submit" className="h-14 w-14 bg-sky-600 hover:bg-sky-500 shadow-lg">
                      <Plane className="rotate-45" />
                  </Button>
              </form>
              <div className="flex justify-between mt-4">
                  <button onClick={() => onFinish(0)} className="text-slate-500 text-[10px] uppercase font-bold hover:text-white transition-colors">Esci</button>
                  <button onClick={() => setShowMapModal(true)} className="flex items-center gap-1 text-sky-400 text-[10px] font-bold uppercase bg-sky-950/50 px-4 py-2 rounded-full border border-sky-800 hover:bg-sky-900 transition-colors">
                      <MapIcon size={12} /> Apri Mappa
                  </button>
              </div>
          </div>
        </div>
      )}

      {/* MAP MODAL (UPDATED to show playerLocation) */}
      {showMapModal && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col animate-in fade-in duration-300">
          <div className="flex justify-between items-center p-3 border-b border-slate-800 bg-slate-900 z-30">
             <span className="font-bold text-sm uppercase tracking-widest text-sky-400 flex items-center gap-2">
                <MapIcon size={18} /> Cartina Politica
             </span>
             <button onClick={() => setShowMapModal(false)} className="bg-slate-800 p-2 rounded-full hover:bg-slate-700 transition-colors">
                <X size={20} />
             </button>
          </div>
          <div className="bg-slate-800/80 backdrop-blur-md p-2 flex justify-between items-center px-4 border-b border-slate-700 z-30">
            <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400 uppercase font-bold">Posizione:</span>
                <span className="text-green-400 font-bold flex items-center gap-1"><MapPin size={12}/> {playerLocation.name}</span>
            </div>
            {!stageWon && (
                <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-400 uppercase font-bold">Direzione:</span>
                    <span className="text-amber-500 font-bold flex items-center gap-1"><Compass size={12}/> {currentClue.directionText}</span>
                </div>
            )}
          </div>
          <div className="flex gap-1 overflow-x-auto p-2 bg-slate-900 border-b border-slate-800 scrollbar-hide z-30">
             {Object.keys(REFERENCE_MAPS).map(region => (
                <button 
                  key={region} 
                  onClick={() => setSelectedMapRegion(region)} 
                  className={`px-4 py-2 rounded-lg text-[10px] font-bold whitespace-nowrap transition-all ${selectedMapRegion === region ? "bg-sky-600 text-white" : "bg-slate-800 text-slate-400"}`}
                >
                  {region}
                </button>
             ))}
          </div>
          <div 
            className="flex-grow overflow-hidden relative bg-slate-950 cursor-grab active:cursor-grabbing z-0"
            onMouseDown={(e) => { setIsDragging(true); setStartPos({ x: e.clientX - offset.x, y: e.clientY - offset.y }); }}
            onMouseMove={(e) => { if (isDragging) setOffset({ x: e.clientX - startPos.x, y: e.clientY - startPos.y }); }}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
          >
            <div className="w-full h-full flex items-center justify-center transition-transform duration-75 ease-out" style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})` }}>
              <img src={REFERENCE_MAPS[selectedMapRegion]} className="max-w-none h-auto w-[1200px] pointer-events-none select-none" />
            </div>
            <div className="absolute bottom-24 right-4 flex flex-col gap-2 z-20">
              <button onClick={() => setZoom(p => Math.min(p + 0.5, 5))} className="bg-slate-800/90 p-3 rounded-full border border-white/10 text-white font-bold shadow-lg">+</button>
              <button onClick={() => setZoom(p => Math.max(p - 0.5, 1))} className="bg-slate-800/90 p-3 rounded-full border border-white/10 text-white font-bold shadow-lg">−</button>
            </div>
          </div>
          {!stageWon && (
            <div className="absolute bottom-0 left-0 w-full bg-slate-900/95 backdrop-blur-md p-4 border-t border-slate-700 z-40 pb-6">
                <div className="max-w-md mx-auto">
                   <form onSubmit={handleSubmit} className="flex gap-2">
                      <div className="relative flex-grow">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                          <Input placeholder="Spostati verso..." value={guess} onChange={(e) => setGuess(e.target.value)} className="pl-10 bg-slate-950 border-slate-600 text-white h-12 uppercase font-bold focus:ring-2 focus:ring-sky-500 rounded-xl" />
                      </div>
                      <Button type="submit" className="h-12 w-12 bg-sky-600 hover:bg-sky-500 rounded-xl"><Plane className="rotate-45" /></Button>
                   </form>
                </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}