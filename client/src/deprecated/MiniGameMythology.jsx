import React, { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { 
  Sword, Shield, Zap, Sparkles, Skull, Heart, Flame, BicepsFlexed, 
  Hammer, Wind, Sun, Moon, Star, Wand2, Ghost, ShieldCheck, 
  CloudLightning, Anchor, BookOpen, Grape, Sprout, Crown, Battery, AlertTriangle
} from "lucide-react";

const MAX_HAND = 10;
const MAX_RAGE = 2.0;

// --- POOLS DI GENERAZIONE ---
const POOL_COMMON = [
  { id: 'strike', type: 'atk', cost: 1, name: "Colpo", val: 6, icon: <Sword size={18}/>, desc: "INFLIGGE 6 DANNI", color: "bg-red-600 border-red-400 text-white shadow-md" },
  { id: 'defend', type: 'def', cost: 1, name: "Difesa", val: 5, icon: <Shield size={18}/>, desc: "OTTIENI 5 SCUDO", color: "bg-blue-600 border-blue-400 text-white shadow-md" },
];

const POOL_MEDIUM = [
  { id: 'dex', type: 'buff', cost: 1, name: "Agilità", val: 2, icon: <Wind size={18}/>, desc: "+2 DESTREZZA", color: "bg-emerald-600 border-emerald-400 text-white shadow-md" },
  { id: 'ares', type: 'god', cost: 1, name: "ARES", val: 0, icon: <Flame size={24}/>, desc: "+2 FORZA. PERDI 3 HP.", color: "bg-red-800 border-red-500 text-white font-black shadow-lg" },
  { id: 'afrodite', type: 'god', cost: 1, name: "AFRODITE", val: 0, icon: <Heart size={24}/>, desc: "VULNERABILE (+30% DANNI).", color: "bg-pink-600 border-pink-300 text-white font-black shadow-lg" },
];

const POOL_RARE_GODS = [
  { id: 'zeus', cost: 2, name: "ZEUS", icon: <CloudLightning size={24}/>, desc: "15 DANNI. +1 ENERGIA.", color: "bg-yellow-500 border-yellow-200 text-yellow-950 font-black shadow-lg" },
  { id: 'hades', cost: 2, name: "ADE", icon: <Skull size={24}/>, desc: "12 DANNI. SE UCCIDE: +5 MAX HP.", color: "bg-zinc-800 border-zinc-500 text-white font-black shadow-lg" },
  { id: 'poseidon', cost: 2, name: "POSEIDONE", icon: <Anchor size={24}/>, desc: "10 DANNI + 10 SCUDO.", color: "bg-cyan-700 border-cyan-300 text-white font-black shadow-lg" },
  { id: 'atena', cost: 1, name: "ATENA", icon: <BookOpen size={24}/>, desc: "8 SCUDO. GENERA 1 CARTA.", color: "bg-sky-600 border-sky-200 text-white font-black shadow-lg" },
  { id: 'era', cost: 1, name: "ERA", icon: <Crown size={24}/>, desc: "14 DANNI (SE ATTACCA).", color: "bg-purple-700 border-purple-300 text-white font-black shadow-lg" },
  { id: 'dioniso', cost: 1, name: "DIONISO", icon: <Grape size={24}/>, desc: "RESET MANO. PESCA 4.", color: "bg-fuchsia-700 border-fuchsia-300 text-white font-black shadow-lg" },
  { id: 'demetra', cost: 1, name: "DEMETRA", icon: <Sprout size={24}/>, desc: "APPLICA 3 DEBOLEZZA.", color: "bg-lime-800 border-lime-300 text-white font-black shadow-lg" },
  { id: 'apollo', cost: 1, name: "APOLLO", icon: <Sun size={24}/>, desc: "SOLE PERSISTENTE.", color: "bg-amber-500 border-yellow-200 text-amber-950 font-black shadow-lg" },
  { id: 'artemide', cost: 1, name: "ARTEMIDE", icon: <Moon size={24}/>, desc: "LUNA PERSISTENTE.", color: "bg-indigo-800 border-indigo-400 text-white font-black shadow-lg" },
  { id: 'efesto', cost: 2, name: "EFESTO", icon: <Hammer size={24}/>, desc: "FORGIA 3 ARTEFATTI.", color: "bg-orange-800 border-orange-400 text-white font-black shadow-lg" },
  { id: 'ermes', cost: 1, name: "ERMES", icon: <Wind size={24}/>, desc: "GENERA 3 CARTE.", color: "bg-teal-600 border-teal-200 text-white font-black shadow-lg" },
];

const GEN_CARDS = {
  sole: { id: 'sole', persistent: true, cost: 1, name: "Sole", icon: <Sun size={18}/>, desc: "CERCA LUNA.", color: "bg-yellow-100 border-yellow-600 text-yellow-900 shadow-md" },
  luna: { id: 'luna', persistent: true, cost: 1, name: "Luna", icon: <Moon size={18}/>, desc: "CERCA SOLE.", color: "bg-slate-200 border-slate-500 text-slate-900 shadow-md" },
  eclisse: { id: 'eclisse', persistent: true, cost: 2, name: "Eclisse", icon: <Star size={24}/>, desc: "CERCA GIUDIZIO.", color: "bg-purple-900 border-purple-400 text-white font-black shadow-xl" },
  giudizio: { id: 'giudizio', persistent: true, cost: 3, name: "Giudizio", icon: <Sparkles size={24}/>, desc: "50 DANNI DIVINI.", color: "bg-white border-yellow-400 text-yellow-600 font-black animate-pulse shadow-2xl" },
  art_forza: { id: 'art_forza', persistent: true, cost: 1, name: "Maglio Efesto", icon: <BicepsFlexed size={18}/>, desc: "+1 FORZA PERENNE.", color: "bg-red-950 border-red-500 text-white font-bold" },
  art_scudo: { id: 'art_scudo', persistent: true, cost: 1, name: "Scudo Efesto", icon: <Shield size={18}/>, desc: "+1 DESTREZZA PERENNE.", color: "bg-blue-950 border-blue-500 text-white font-bold" },
  art_mana: { id: 'art_mana', persistent: true, cost: 1, name: "Nettare Efesto", icon: <Battery size={18}/>, desc: "+3 ENERGIA ORA.", color: "bg-yellow-950 border-yellow-500 text-white font-bold" }
};

const MONSTER_NAMES = ["Chimera", "Idra", "Minotauro", "Medusa", "Cerbero", "Titano"];

export default function OlympusSpireFinal() {
  const [level, setLevel] = useState(1);
  const [msg, setMsg] = useState("Le Moire tessono il tuo filo...");
  const [player, setPlayer] = useState({ hp: 50, maxHp: 50, shield: 0, strength: 0, dexterity: 0, energy: 3, maxEnergy: 3, hand: [] });
  const [monster, setMonster] = useState({ 
    name: "Chimera", hp: 40, maxHp: 40, shield: 0, 
    intent: 'atk', intentType: 'Leggero', baseVal: 8, 
    weak: 0, vulnerable: 0, rage: 1.0, timesStruck: 0 
  });

  const createCard = useCallback(() => {
    const roll = Math.random();
    if (roll < 0.75) return { ...POOL_COMMON[Math.floor(Math.random() * POOL_COMMON.length)], uid: Math.random() };
    if (roll < 0.95) return { ...POOL_MEDIUM[Math.floor(Math.random() * POOL_MEDIUM.length)], uid: Math.random() };
    return { ...POOL_RARE_GODS[Math.floor(Math.random() * POOL_RARE_GODS.length)], uid: Math.random() };
  }, []);

  const generateMonsterIntent = useCallback((lvl, playerAggression) => {
    const roll = Math.random();
    let intent = 'atk', type = 'Leggero', val = 0;
    if (roll < 0.6) {
        intent = 'atk'; const heavyRoll = Math.random() > 0.7;
        type = heavyRoll ? 'Pesante' : 'Leggero'; val = heavyRoll ? (16 + lvl * 4) : (8 + lvl * 2);
    } else if (roll < 0.9) {
        intent = 'def'; const heavyRoll = Math.random() > 0.7;
        type = heavyRoll ? 'Pesante' : 'Leggero'; val = heavyRoll ? (12 + lvl * 3) : (6 + lvl * 2);
    } else { intent = 'buff'; type = 'Carica'; val = 0; }
    if (playerAggression >= 3) val = Math.floor(val * 1.5);
    return { intent, intentType: type, baseVal: val };
  }, []);

  const startTurn = (currentHand) => {
    const spaceLeft = MAX_HAND - currentHand.length;
    const cardsToGen = Math.max(0, Math.min(5, spaceLeft));
    const newCards = Array.from({ length: cardsToGen }, () => createCard());
    setPlayer(p => ({ ...p, energy: p.maxEnergy, hand: [...currentHand, ...newCards] }));
  };

  useEffect(() => { startTurn([]); }, []);

  const playCard = (idx) => {
    const card = player.hand[idx];
    if (player.energy < card.cost) return;

    let p = { ...player, energy: player.energy - card.cost };
    let newHand = [...p.hand]; newHand.splice(idx, 1);
    p.hand = newHand;
    let m = { ...monster };

    const calculateDamageToMonster = (base) => {
        let dmg = Math.floor((base + p.strength) * (m.vulnerable > 0 ? 1.3 : 1));
        if (m.shield > 0) { const absorbed = Math.min(m.shield, dmg); m.shield -= absorbed; dmg -= absorbed; }
        m.hp -= dmg; m.timesStruck += 1; m.rage = Math.min(MAX_RAGE, 1 + (m.timesStruck * 0.25));
    };

    switch(card.id) {
        case 'strike': calculateDamageToMonster(card.val); break;
        case 'defend': p.shield += (5 + p.dexterity); break;
        case 'dex': p.dexterity += 2; break;
        case 'ares': p.strength += 2; p.hp -= 3; break;
        case 'afrodite': m.vulnerable += 1; break;
        case 'zeus': calculateDamageToMonster(15); p.energy = Math.min(p.maxEnergy, p.energy + 1); break;
        case 'hades': calculateDamageToMonster(12); if(m.hp <= 0) { p.maxHp += 5; p.hp += 5; } break;
        case 'poseidon': calculateDamageToMonster(10); p.shield += 10; break;
        case 'atena': p.shield += 8; if(p.hand.length < MAX_HAND) p.hand.push(createCard()); break;
        case 'era': if(m.intent === 'atk') calculateDamageToMonster(14); break;
        case 'dioniso': p.hand = Array.from({ length: 4 }, () => createCard()); break;
        case 'demetra': m.weak += 1; break;
        case 'ermes': for(let i=0; i<3; i++) if(p.hand.length < MAX_HAND) p.hand.push(createCard()); break;
        case 'apollo': p.hand.push({...GEN_CARDS.sole, uid: Math.random()}); break;
        case 'artemide': p.hand.push({...GEN_CARDS.luna, uid: Math.random()}); break;
        case 'sole': 
        case 'luna': 
            const other = card.id === 'sole' ? 'luna' : 'sole';
            if (p.hand.some(c => c.id === other)) { p.hand = p.hand.filter(c => c.id !== other); p.hand.push({...GEN_CARDS.eclisse, uid: Math.random()}); }
            break;
        case 'eclisse': p.hand.push({...GEN_CARDS.giudizio, uid: Math.random()}); break;
        case 'giudizio': calculateDamageToMonster(50); break;
        case 'efesto': [GEN_CARDS.art_forza, GEN_CARDS.art_scudo, GEN_CARDS.art_mana].forEach(art => { if(p.hand.length < MAX_HAND) p.hand.push({...art, uid: Math.random()}) }); break;
        case 'art_forza': p.strength += 1; break;
        case 'art_scudo': p.dexterity += 1; break;
        case 'art_mana': p.energy = Math.min(10, p.energy + 3); break;
    }
    setPlayer(p); setMonster(m);
    if (m.hp <= 0) handleWin();
  };

  const handleWin = () => {
    setMsg("MOSTRO ABBATTUTO!");
    setTimeout(() => {
        setLevel(l => l + 1);
        const nextLvl = level + 1;
        const hp = 50 + (nextLvl * 40);
        const nextIntentData = generateMonsterIntent(nextLvl, 0);
        setMonster({ 
            name: MONSTER_NAMES[nextLvl % MONSTER_NAMES.length], hp, maxHp: hp, shield: 0, ...nextIntentData,
            weak: 0, vulnerable: 0, rage: 1.0, timesStruck: 0 
        });
        // RESET FORZA E AGILITA' DOPO LA MORTE DEL MOSTRO
        setPlayer(prev => ({
            ...prev, 
            hp: Math.min(prev.maxHp, prev.hp + 20), 
            shield: 0,
            strength: 0,
            dexterity: 0
        }));
        startTurn(player.hand.filter(c => c.persistent));
    }, 1200);
  };

  const endTurn = () => {
    let m = { ...monster };
    let p = { ...player };

    m.shield = 0;
    if (m.intent === 'atk') {
        let dmg = Math.floor(m.baseVal * m.rage * (m.weak > 0 ? 0.7 : 1));
        if (p.shield > 0) { const absorbed = Math.min(p.shield, dmg); p.shield -= absorbed; dmg -= absorbed; }
        p.hp -= dmg;
        setMsg(dmg > 0 ? `Subiti ${dmg} danni!` : "Parato!");
    } else if (m.intent === 'def') {
        m.shield = m.baseVal;
        setMsg("Il mostro si difende.");
    }
    
    if (p.dexterity === 0) p.shield = 0;
    
    const currentAggression = m.timesStruck;
    m.weak = 0; m.vulnerable = 0; m.timesStruck = 0; m.rage = 1.0; 

    const nextIntentData = generateMonsterIntent(level, currentAggression);
    setMonster({ ...m, ...nextIntentData });
    
    if (p.hp <= 0) {
        setMsg("CADUTO NELL'ADE.");
        setTimeout(() => window.location.reload(), 2000);
    } else {
        setPlayer(p);
        startTurn(p.hand.filter(c => c.persistent));
    }
  };

  const currentMonsterAtk = Math.floor(monster.baseVal * monster.rage * (monster.weak > 0 ? 0.7 : 1));

  return (
    <div className="h-full bg-slate-900 text-white flex flex-col font-sans overflow-hidden select-none">
      <div className="h-12 bg-black border-b border-white/10 flex items-center justify-between px-6 shadow-md">
         <div className="font-black text-yellow-500 flex items-center gap-2 tracking-tighter uppercase italic"><Sparkles size={16}/> Olympus: Legends</div>
         <div className="bg-slate-900 px-3 py-1 rounded-full border border-slate-700 text-[10px] font-bold tracking-widest uppercase">LIV {level}</div>
      </div>

      <div className="flex-grow flex flex-col items-center justify-center relative bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800 to-slate-950">
         <div className="absolute top-4 left-6 text-[11px] font-black uppercase text-slate-400 bg-black/40 px-3 py-1 rounded-md border border-white/5">{msg}</div>

         <div className="flex flex-col items-center mb-10 relative">
             <div className="absolute -top-24 -right-28 bg-slate-950 border-2 border-slate-700 p-4 rounded-3xl shadow-2xl flex flex-col items-center animate-bounce min-w-[140px]">
                 <div className="text-[10px] font-black text-slate-500 uppercase mb-1">{monster.intentType}</div>
                 {monster.intent === 'atk' ? <Sword size={26} className="text-red-500 mb-1" /> : monster.intent === 'def' ? <Shield size={26} className="text-blue-400 mb-1" /> : <Flame size={26} className="text-yellow-500 mb-1" />}
                 <span className="text-3xl font-black">{monster.intent === 'atk' ? currentMonsterAtk : monster.intent === 'def' ? monster.baseVal : "!!!"}</span>
                 {monster.rage > 1 && monster.intent === 'atk' && <span className="text-[9px] text-red-600 font-black">Furia x{monster.rage.toFixed(1)}</span>}
             </div>
             <Ghost size={180} className={monster.weak > 0 ? "opacity-30 blur-sm" : "text-white/70"} />
             <div className="text-4xl font-black uppercase mt-4 italic tracking-tighter drop-shadow-lg">{monster.name}</div>
             <div className="w-80 h-5 bg-black rounded-full mt-4 overflow-hidden border border-white/10 relative shadow-inner">
                 <div className="h-full bg-red-600 transition-all duration-500 shadow-[0_0_15px_rgba(255,0,0,0.5)]" style={{width: `${(monster.hp/monster.maxHp)*100}%`}}></div>
                 <div className="absolute inset-0 flex items-center justify-center text-[11px] font-black">{monster.hp} / {monster.maxHp} HP</div>
             </div>
             {monster.shield > 0 && <div className="mt-2 text-blue-400 font-black flex items-center gap-1 bg-blue-900/30 px-4 py-1 rounded-full border border-blue-500/30 shadow-xl"><Shield size={14}/> {monster.shield} SCUDO</div>}
         </div>

         <div className="flex gap-4 mb-4 z-20">
             <div className="bg-slate-950/90 p-4 rounded-2xl border-2 border-red-900 flex items-center gap-3 shadow-2xl"><Heart className="text-red-500 fill-red-500" size={24}/><span className="text-2xl font-black tracking-tighter">{player.hp}</span></div>
             <div className="bg-slate-950/90 p-4 rounded-2xl border-2 border-blue-900 flex items-center gap-3 shadow-2xl relative"><Shield className="text-blue-500 fill-blue-500" size={24}/><span className="text-2xl font-black tracking-tighter">{player.shield}</span>{player.dexterity > 0 && <ShieldCheck size={16} className="absolute -top-1 -right-1 text-emerald-400 animate-pulse" />}</div>
             <div className="bg-slate-950/90 p-4 rounded-2xl border-2 border-yellow-700 flex items-center gap-3 shadow-2xl"><Zap className="text-yellow-400 fill-yellow-400" size={24}/><span className="text-2xl font-black tracking-tighter">{player.energy}</span></div>
         </div>
         <div className="flex gap-2 h-6">
             {player.strength > 0 && <span className="text-[10px] bg-red-600 px-3 py-1 rounded-md font-black uppercase shadow-lg border border-red-400">Forza +{player.strength}</span>}
             {player.dexterity > 0 && <span className="text-[10px] bg-emerald-600 px-3 py-1 rounded-md font-black uppercase shadow-lg border border-emerald-400">Agilità +{player.dexterity}</span>}
         </div>
      </div>

      <div className="h-[280px] bg-slate-950 border-t-2 border-white/5 relative flex flex-col justify-end pb-8 shadow-[0_-20px_60px_rgba(0,0,0,1)] z-30">
         <div className="absolute -top-10 right-10 z-40"><Button onClick={endTurn} className="h-16 px-12 rounded-full bg-red-800 hover:bg-red-700 text-xl font-black uppercase italic shadow-2xl border-4 border-slate-950 transition-all hover:scale-105 active:scale-95">Fine Turno</Button></div>
         <div className="flex items-end justify-center px-6 h-full overflow-x-auto space-x-[-15px] scrollbar-hide pb-2">
             {player.hand.map((card, idx) => (
                 <div key={card.uid} onClick={() => playCard(idx)} className={`relative w-36 h-52 rounded-xl border-2 shadow-2xl transition-all duration-200 cursor-pointer flex-shrink-0 ${card.color} ${player.energy < card.cost ? 'opacity-30 grayscale saturate-0 pointer-events-none' : 'hover:-translate-y-16 hover:z-50 hover:scale-110'} ${card.persistent ? 'ring-2 ring-yellow-400 ring-offset-2 ring-offset-black' : 'border-white/10'} group`}>
                     <div className="absolute -top-3 -left-3 w-8 h-8 bg-black border border-white/20 rounded-full flex items-center justify-center text-lg font-black text-yellow-400 z-10 shadow-xl">{card.cost}</div>
                     <div className="flex flex-col h-full p-2 items-center text-center">
                         <div className="mt-4 mb-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] scale-110">{card.icon}</div>
                         <div className="font-black text-[10px] uppercase leading-tight mb-2 tracking-tighter text-white drop-shadow-md">{card.name}</div>
                         <div className="w-full bg-black/60 backdrop-blur-sm rounded-lg p-2 mt-auto border border-white/5"><div className="text-[8px] font-black uppercase text-white leading-tight">{card.desc}</div></div>
                     </div>
                 </div>
             ))}
         </div>
      </div>
    </div>
  );
}