import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import MiniGameHub from './MiniGameHub';
import MiniGameArte from "@/components/minigames/MiniGameArte";
import MiniGameMatematica from "@/components/minigames/MiniGameMatematica";
import MiniGameParlor from "@/components/minigames/MiniGameParlor";
import MiniGameLinguaStraniera from "@/components/minigames/MiniGameLinguaStraniera";
import MiniGameIntrattenimento from '@/components/minigames/MiniGameIntrattenimento';
import MiniGameGeografia from '@/components/minigames/MiniGameGeografia';
import MiniGameDizionario from '@/components/minigames/MiniGameDizionario';
import MiniGamePerudo from '../minigames/MiniGamePerudo';
import MiniGameMatematicaAvanzata from '../minigames/MiniGameMatematicaAvanzata';
import { useGame } from "@/context/GameContext";

import glinda from "/public/characters/glinda.webp";
import elphaba from "/public/characters/elphaba.webp";

import PlayerCoinsEditor from './PlayerCoinsEditor';
import { 
  Trophy, Star, Zap, Crown, ArrowRight, Dice6, Target, Coins, GitBranch,
  Map, Users, Clock, Sparkles, RotateCcw, Mountain, Flag, ShoppingBag, Hand,
  Upload, FileJson, Key, ArrowRightCircle, Navigation, HelpCircle, Gift, Trash2,
  RefreshCw, Users as UsersIcon, Wand2, Sparkle, Snowflake
} from 'lucide-react';
import MiniGameSocioPolitica from '../minigames/MiniGameSocioPolitica';

// 🎮 Mario Party Themed Players
const mockPlayers = [
  { id: '1', name: 'Mario', coins: 20, character: '👨‍🚀', color: '#EF4444' },
  { id: '2', name: 'Luigi', coins: 20, character: '👨‍🔧', color: '#10B981' },
  { id: '3', name: 'Peach', coins: 20, character: '👸', color: '#EC4899' },
  { id: '4', name: 'Bowser', coins: 20, character: '🐲', color: '#F59E0B' },
];

const STAR_PRICE = 20;
const CLOVER_STAR_PRICE = 40; 
const ELPHABA_STEAL_STAR_COST = 50;
const ELPHABA_STEAL_COINS_AMOUNT = 15;
const CENTER_SPACE = 0;
const MAX_ITEMS = 3; 

// ⭐ UPDATED ITEM SHOP LIST + GLINDA BUBBLE
const ITEMS = [
  { id: 'key', name: 'Key', description: 'Required to pass block doors', price: 3, emoji: '🗝️', action: 'key' },
  { id: 'wicked_dice', name: 'Wicked Dice', description: 'Roll 1 to 3 only', price: 5, emoji: '👹🎲', action: 'wicked_roll' },
  { id: 'super_mushroom', name: 'Super Mushroom', description: 'Move +5 spaces', price: 5, emoji: '🍄', action: 'boost_move' },
  { id: 'lucky_charm', name: 'Lucky Charm', description: 'Avoid BAD events on ? spaces this turn', price: 7, emoji: '🐞', action: 'luck_boost' },
  { id: 'double_dice', name: 'Double Dice', description: 'Roll 2 dice (max 15)', price: 10, emoji: '🎲🎲', action: 'double_roll' },
  { id: 'warp_block', name: 'Warp Block', description: 'Choose a player and swap positions', price: 8, emoji: '🌀', action: 'warp_choose' },
  { id: 'triple_dice', name: 'Triple Dice', description: 'Roll 3 dice (max 20)', price: 15, emoji: '🎲🎲🎲', action: 'triple_roll' }
];

// 🫧 SPECIAL ITEMS (Not in shop)
const SPECIAL_ITEMS = {
    glinda_bubble: {
        id: 'glinda_bubble',
        name: "Glinda's Bubble",
        description: "Teleport to Space 92 (Before Elphaba)",
        price: 0,
        emoji: '🫧',
        action: 'glinda_bubble_warp'
    }
};

const GOLDEN_PIPE = {
  id: 'golden_pipe',
  name: 'Golden Pipe',
  description: 'Warp next to the star',
  price: 25,
  emoji: '🚇',
  action: 'golden_pipe'
};

// 🎲 CHANCE TIME EVENTS
const CHANCE_EVENTS = [
    { tier: 1, id: 'swap_stars_choose', text: '🔄 SOUL SWAP! Choose a player to swap STARS with!', type: 'target_swap_stars' },
    { tier: 1, id: 'redistribute', text: '☭ COMMUNISM! All coins are pooled and shared equally!', type: 'redistribute_wealth' },
    { tier: 1, id: 'lose_star', text: '😱 CATASTROPHE! You lost a Star!', type: 'star', amount: -1 },
    { tier: 2, id: 'swap_coins_choose', text: '🔀 ROBBERY! Choose a player to swap COINS with!', type: 'target_swap_coins' },
    { tier: 2, id: 'lose_15_coins', text: '💸 Bad Luck! Lose 15 Coins.', type: 'coins', amount: -15 },
    { tier: 2, id: 'lose_half_coins', text: '📉 MARKET CRASH! Lose half your coins!', type: 'coins_percent', amount: -0.5 },
    { tier: 3, id: 'swap_places', text: '🌀 TELEPORT! Swap places with a random player!', type: 'swap_places_random' },
    { tier: 3, id: 'give_10_coins', text: '🎁 Charity! Give 10 coins to a random player.', type: 'give_coins_random', amount: 10 },
    { tier: 4, id: 'gain_20_coins', text: '💰 Lucky Find! Gain 20 Coins.', type: 'coins', amount: 20 },
    { tier: 4, id: 'steal_10_coins', text: '🦹 Thief! Steal 10 coins from a random player.', type: 'steal_coins_random', amount: 10 },
    { tier: 5, id: 'gain_star', text: '🌟 JACKPOT! You found a hidden Star!', type: 'star', amount: 1 },
    { tier: 5, id: 'double_coins', text: '🎰 VEGAS! Double your current coins!', type: 'coins_percent', amount: 1.0 }
];

const parseTextBoard = (textData) => {
  try {
    const lines = textData.split('\n');
    const spaces = [];
    const connections = {};
    let parsingSpaces = false;
    let parsingConnections = false;
    
    const spaceTypeMap = {
      'start': 'start',
      'blue': 'blue',
      'red': 'red',
      'normal': 'normal',
      'event': 'event',
      'shop': 'shop',
      'challenge': 'battle',
      'partner': 'lucky',
      'lucky': 'lucky', 
      'notlucky': 'notlucky',
      'object': 'object',
      'bank': 'bank',
      'block': 'block',
      'elphaba': 'elphaba', 
      'glinda': 'glinda'    
    };

    for (const line of lines) {
      const trimmedLine = line.trim();
      if (trimmedLine.includes('📍 SPACES:')) { parsingSpaces = true; parsingConnections = false; continue; }
      if (trimmedLine.includes('🛤️  CONNECTIONS:')) { parsingSpaces = false; parsingConnections = true; continue; }
      
      if (parsingSpaces && trimmedLine.includes('|')) {
        if (trimmedLine.includes('ID | TYPE') || trimmedLine.includes('---')) continue;
        const parts = trimmedLine.split('|').map(part => part.trim());
        if (parts.length >= 3) {
          const id = parseInt(parts[0]);
          const rawType = parts[1].toLowerCase();
          const coords = parts[2].replace(/[()]/g, '').split(',').map(coord => parseFloat(coord.trim()));
          if (!isNaN(id) && coords.length === 2) {
            spaces.push({
              id,
              type: spaceTypeMap[rawType] || 'normal',
              label: `Space ${id}`,
              isCenter: spaceTypeMap[rawType] === 'start',
              isBranchPoint: false,
              x: coords[0],
              y: coords[1]
            });
            connections[id] = { next: [] };
          }
        }
      }
      
      if (parsingConnections && trimmedLine.includes('→')) {
        const connectionParts = trimmedLine.split('→').map(part => part.trim());
        if (connectionParts.length === 2) {
          const from = parseInt(connectionParts[0]);
          const to = parseInt(connectionParts[1]);
          if (!isNaN(from) && !isNaN(to) && connections[from]) {
            if (!connections[from].next.includes(to)) connections[from].next.push(to);
          }
        }
      }
    }

    if (spaces.length === 0) throw new Error('No spaces found');
    const allX = spaces.map(s => s.x);
    const allY = spaces.map(s => s.y);
    const minY = Math.min(...allY);
    const minX = Math.min(...allX);
    const maxX = Math.max(...allX);
    const maxY = Math.max(...allY);
    const boardWidth = maxX - minX || 1;
    const boardHeight = maxY - minY || 1;
    const targetSize = 900;
    const scale = Math.min(targetSize / boardWidth, targetSize / boardHeight)*1.1;
    
    spaces.forEach(space => {
      space.x = (space.x) * scale+50;
      space.y = (space.y - minY) * scale;
    });

    spaces.forEach(space => {
      if (connections[space.id]?.next.length > 1) space.isBranchPoint = true;
    });

    return {
      spaces,
      connections,
      boardInfo: { name: 'Star Summit', difficulty: 'Normal', spaceCount: spaces.length }
    };
  } catch (error) {
    console.error('Error parsing text board:', error);
    throw error;
  }
};

const MarioParty2D = () => {
  const {players: contextPlayers} = useGame();
  const [players, setPlayers] = useState(contextPlayers && contextPlayers.length > 0 ? contextPlayers : mockPlayers);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [playerPositions, setPlayerPositions] = useState({});
  const [playerStars, setPlayerStars] = useState({});
  const [playerItems, setPlayerItems] = useState({});
  const [playerLuckBoost, setPlayerLuckBoost] = useState({});

  // Dialog States
  const [showEventDialog, setShowEventDialog] = useState(false);
  const [showChanceDialog, setShowChanceDialog] = useState(false);
  const [showItemDiscardDialog, setShowItemDiscardDialog] = useState(false);
  const [showCloverDialog, setShowCloverDialog] = useState(false);
  const [showElphabaDialog, setShowElphabaDialog] = useState(false); 
  const [showGlindaDialog, setShowGlindaDialog] = useState(false);   
  
  const [currentEvent, setCurrentEvent] = useState(null);
  const [pendingNewItem, setPendingNewItem] = useState(null);

  // Targeting States
  const [warpTarget, setWarpTarget] = useState(null); 
  const [targetAction, setTargetAction] = useState(null); 

  const [showBranchDialog, setShowBranchDialog] = useState(false);
  const [branchOptions, setBranchOptions] = useState([]);
  const [remainingSteps, setRemainingSteps] = useState(0);
  const [gameEnded, setGameEnded] = useState(false);
  const [turnsRemaining, setTurnsRemaining] = useState(20);
  const [roundNumber, setRoundNumber] = useState(1);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState({ title: '', description: '', variant: 'default' });
  const [boardSpaces, setBoardSpaces] = useState([]);
  const [pathConnections, setPathConnections] = useState({});
  const [boardInfo, setBoardInfo] = useState(null);
  const [animationKey, setAnimationKey] = useState(0);
  const [itemUsagePhase, setItemUsagePhase] = useState(false);
  const [boardLoaded, setBoardLoaded] = useState(false);
  const [textStructure, setTextStructure] = useState(null);
  const [currentStarPosition, setCurrentStarPosition] = useState(58);
  const [bankCoins, setBankCoins] = useState(0);
  const [showShopDialog, setShowShopDialog] = useState(false);
  const [showStarDialog, setShowStarDialog] = useState(false);
  const [showPathArrows, setShowPathArrows] = useState(false);
  const [currentBranchSpace, setCurrentBranchSpace] = useState(null);
  const [selectedPath, setSelectedPath] = useState(null);
  const [hoveredPath, setHoveredPath] = useState(null);
  const [gamePhase, setGamePhase] = useState("idle");
  const [movement, setMovement] = useState({ stepsLeft: 0, passedCenter: false, currentPos: null });
  const [showMiniGameDialog, setShowMiniGameDialog] = useState(false);
  const [starContext, setStarContext] = useState({mode: null});
  const [manualSteps, setManualSteps] = useState(0);
  const [usedMiniGameCategories, setUsedMiniGameCategories] = useState([]);
  const [activeMiniGame, setActiveMiniGame] = useState(null);

  const movementRef = useRef(movement);
  const gamePhaseRef = useRef(gamePhase);
  const playerPositionsRef = useRef(playerPositions);

  useEffect(() => {
    movementRef.current = movement;
    gamePhaseRef.current = gamePhase;
    playerPositionsRef.current = playerPositions;
  }, [movement, gamePhase, playerPositions]);

  const toast = useCallback(({ title, description, variant = 'default', duration = 3000 }) => {
    setToastMessage({ title, description, variant });
    setShowToast(true);
    setTimeout(() => setShowToast(false), duration);
  }, []);

  const updatePlayerCoins = useCallback((playerId, coinChange) => {
    setPlayers(prev => prev.map(p => p.id === playerId ? { ...p, coins: Math.max(0, p.coins + coinChange) } : p));
  }, []);

  const handleItemFound = useCallback((playerId, newItem) => {
    const currentItems = playerItems[playerId] || [];
    if (currentItems.length >= MAX_ITEMS) {
        setPendingNewItem(newItem);
        setShowItemDiscardDialog(true);
    } else {
        setPlayerItems(prev => ({
            ...prev,
            [playerId]: [...currentItems, { ...newItem, id: `${newItem.id}_${Date.now()}` }]
        }));
        toast({ title: '🎁 Item Found!', description: `Found ${newItem.emoji} ${newItem.name}!`, variant: 'success' });
    }
  }, [playerItems, toast]);

  const addPlayerItem = useCallback((playerId, item) => { handleItemFound(playerId, item); }, [handleItemFound]);

  const removePlayerItem = useCallback((playerId, itemId) => {
    setPlayerItems(prev => ({ ...prev, [playerId]: (prev[playerId] || []).filter(item => item.id !== itemId) }));
  }, []);

  const confirmItemSwap = (itemToDiscardId) => {
      const currentPlayer = players[currentPlayerIndex];
      setPlayerItems(prev => {
          let items = prev[currentPlayer.id] || [];
          if (itemToDiscardId === 'NEW') {
              toast({ title: '🗑️ Item Discarded', description: `Left ${pendingNewItem.name} behind.`, variant: 'default' });
          } else {
              items = items.filter(i => i.id !== itemToDiscardId);
              items.push({ ...pendingNewItem, id: `${pendingNewItem.id}_${Date.now()}` });
              toast({ title: '🔄 Item Swapped', description: `Took ${pendingNewItem.name}!`, variant: 'success' });
          }
          return { ...prev, [currentPlayer.id]: items };
      });
      setShowItemDiscardDialog(false);
      setPendingNewItem(null);
  };

  const buyItemFromShop = useCallback((playerId, item) => {
    const player = players.find(p => p.id === playerId);
    if (player.coins >= item.price) {
      updatePlayerCoins(playerId, -item.price);
      addPlayerItem(playerId, item);
    } else {
      toast({ title: '💸 Not Enough Coins!', description: `You need ${item.price} coins`, variant: 'destructive' });
    }
  }, [players, updatePlayerCoins, addPlayerItem, toast]);

  const generateNewStarPosition = useCallback(() => {
    const blueSpaces = boardSpaces.filter(space => space.type === 'blue' && space.id !== currentStarPosition);
    if (blueSpaces.length > 0) {
      const randomSpace = blueSpaces[Math.floor(Math.random() * blueSpaces.length)];
      setCurrentStarPosition(randomSpace.id);
      toast({ title: '⭐ New Star Appeared!', description: `Space ${randomSpace.id}!`, variant: 'success' });
    }
  }, [boardSpaces, currentStarPosition, toast]);

  useEffect(() => {
    const loadBoardFromText = async () => {
      try {
        const boardTextData = `🎮 BOARD: Star Summit
DIFFICULTY: 2
SPACES: 112
==============================================

📍 SPACES:
ID | TYPE    | COORDINATES
---|---------|------------
 0 | START   | (1360, 736)
 1 | LUCKY  | (875, 220)
 2 | LUCKY  | (758, 224)
 3 | LUCKY  | (917, 191)
 4 | LUCKY  | (718, 195)
 5 | BLUE     | (978, 184)
 6 | BLUE     | (1031, 194)
 7 | PARTNER  | (1083, 201)
 8 | RED   | (1125, 216)
 9 | BLUE     | (1228, 318)
10 | ELPHABA  | (1233, 367)
11 | LUCKY  | (1237, 417)
12 | BLUE     | (1240, 480)
13 | BLUE    | (1243, 537)
14 | OBJECT   | (1244, 590)
15 | RED   | (1249, 639)
16 | BLUE     | (1256, 687)
17 | BLUE     | (1261, 733)
18 | OBJECT  | (1197, 733)
19 | BLUE     | (1142, 733)
20 | BANK  | (1085, 732)
21 | BLUE     | (1031, 733)
22 | BLUE     | (976, 733)
23 | RED  | (872, 733)
24 | BLUE     | (823, 733)
25 | SHOP  | (774, 733)
26 | BLUE    | (684, 733)
29 | BLUE     | (428, 514)
30 | OBJECT  | (434, 445)
31 | BLUE     | (462, 310)
32 | OBJECT  | (483, 268)
33 | BLUE     | (522, 234)
34 | BLUE     | (564, 210)
35 | BLUE     | (667, 188)
36 | BLUE     | (922, 695)
37 | OBJECT  | (923, 650)
38 | BLUE     | (951, 571)
39 | BLUE     | (984, 537)
40 | BLUE     | (1142, 558)
41 | BLUE     | (1194, 573)
42 | RED   | (608, 652)
43 | BLUE     | (643, 609)
44 | BLUE     | (684, 576)
45 | LUCKY  | (722, 547)
46 | NOTLUCKY  | (948, 512)
47 | BLUE     | (805, 453)
48 | PARTNER  | (805, 402)
49 | BLUE     | (846, 349)
50 | BLUE     | (893, 341)
51 | BLUE     | (990, 338)
52 | BLUE     | (1030, 360)
53 | OBJECT  | (1132, 443)
54 | RED   | (1187, 458)
55 | RED  | (1035, 536)
56 | BLUE     | (768, 346)
57 | NOTLUCKY  | (728, 333)
58 | BLUE     | (632, 329)
59 | BLUE     | (593, 369)
60 | SHOP  | (583, 413)
61 | BLOCK | (508,696)
62 | BLOCK | (984, 261)
63 | BLUE     | (575, 460)
64 | BLUE     | (539, 500)
65 | LUCKY  | (447, 352)
66 | BLUE    | (441, 401)
67 | NOTLUCKY  | (1169, 242)
69 | LUCKY | (1056, 398)
70 | LUCKY  | (764, 523)
71 | BLUE | (428, 696)
72 | GLINDA | (428, 640)
73 | BLUE | (428,580)
74 | BLUE     | (854, 502)
81 | NOTLUCKY  | (481, 513)
82 | BLUE     | (589, 696.3333435058594)
83 | BLUE     | (634, 733.3333435058594)
84 | OBJECT  | (609, 190.33333587646484)
86 | BANK  | (940, 331.6666717529297)
87 | RED   | (682, 317.6666717529297)
88 | BLUE     | (903, 500.6666717529297)
89 | BLUE     | (1088, 541.6666717529297)
90 | BLUE     | (732, 733.6666717529297)
92 | BLUE     | (1208, 272.6666717529297)
93 | LUCKY  | (814, 234.6666717529297)
109 | OBJECT  | (931, 608.3333358764648)
110 | BLUE     | (1088, 427)

🛤️  CONNECTIONS:
Sequential connections
0 → 17
1 → 3
2 → 93
3 → 5
4 → 2
5 → 6
6 → 7
7 → 8
8 → 67
9 → 10
10 → 11
11 → 12
12 → 13
13 → 14
14 → 15
15 → 16
16 → 17
17 → 18
18 → 19
19 → 20
20 → 21
21 → 22
22 → 36
22 → 23
23 → 24
24 → 25
25 → 90
26 → 83
29 → 30
30 → 66
31 → 32
32 → 33
33 → 34
34 → 84
35 → 4
36 → 37
37 → 109
38 → 39
39 → 55
40 → 41
41 → 14
42 → 43
43 → 44
44 → 45
45 → 70
46 → 39
47 → 48
48 → 56
48 → 49
49 → 50
50 → 86
51 → 52
51 → 62
52 → 69
53 → 54
54 → 12
55 → 89
56 → 57
57 → 87
58 → 59
59 → 60
60 → 63
61 → 71
62 → 5
63 → 64
64 → 81
65 → 31
66 → 65
67 → 92
69 → 110
70 → 74
70 → 47
71 → 72
72 → 73
73 → 29
74 → 88
81 → 29
82 → 42
82 → 61
83 → 82
84 → 35
86 → 51
87 → 58
88 → 46
89 → 40
90 → 26
92 → 9
93 → 1
109 → 38
110 → 53
`;
        setTextStructure(boardTextData);
        const boardData = parseTextBoard(boardTextData);
        setBoardSpaces(boardData.spaces);
        setPathConnections(boardData.connections);
        setBoardInfo(boardData.boardInfo);
        
        setPlayers(prevPlayers => prevPlayers.map(player => {
            const rawPoints = player.points || 0; 
            const calculatedCoins = Math.floor(rawPoints / 100);
            return { ...player, coins: calculatedCoins };
        }));

        const initialPositions = {};
        const initialStars = {};
        const initialItems = {};
        players.forEach(player => {
          initialPositions[player.id] = 0;
          initialStars[player.id] = 0;
          initialItems[player.id] = [];
        });
        setPlayerPositions(initialPositions);
        setPlayerStars(initialStars);
        setPlayerItems(initialItems);
        setAnimationKey(prev => prev + 1);
        setBoardLoaded(true);
        setGamePhase("item");
        setItemUsagePhase(true);
        toast({ title: '🎮 Board Loaded!', description: `${boardData.boardInfo.name}`, variant: 'success' });
      } catch (error) {
        console.error('Error:', error);
      }
    };
    if (!boardLoaded) loadBoardFromText();
  }, [boardLoaded]);

  // ... (handlePathSelection, resolveLanding - Keep same logic) ...
  const handlePathSelection = (targetId) => {
    setShowPathArrows(false);
    setGamePhase("moving");
    const player = players[currentPlayerIndex];
    setMovement(prev => {
      const newSteps = Math.max(prev.stepsLeft - 1, 0);
      const newPassedCenter = prev.passedCenter || (targetId === CENTER_SPACE);
      setPlayerPositions(old => ({ ...old, [player.id]: targetId }));
      setRemainingSteps(newSteps);
      if (newSteps <= 0) {
        setGamePhase("landing");
        setTimeout(() => resolveLanding(targetId, newPassedCenter), 500);
        return { ...prev, stepsLeft: 0, currentPos: targetId, passedCenter: newPassedCenter };
      }
      setTimeout(() => moveOneStep(), 500);
      return { ...prev, stepsLeft: newSteps, currentPos: targetId, passedCenter: newPassedCenter };
    });
  };

  const resolveLanding = useCallback((finalPos, passedCenterFlag) => {
    const player = players[currentPlayerIndex];
    if (passedCenterFlag) {
      updatePlayerCoins(player.id, 10);
      toast({ title: "🎉 Lap Bonus!", description: `+10 coins!`, variant: "success" });
    }
    setGamePhase("landing");
    handleSpaceLanding(finalPos, player, passedCenterFlag);
  }, [players, currentPlayerIndex, updatePlayerCoins, toast]);

  // 🎲 HANDLE CHANCE SPACE
  const handleChanceSpace = () => {
      const currentPlayer = players[currentPlayerIndex];
      const hasLuck = playerLuckBoost[currentPlayer.id];
      let possibleEvents = CHANCE_EVENTS;
      
      if (hasLuck) {
          possibleEvents = CHANCE_EVENTS.filter(e => e.tier >= 3); 
          toast({ title: '🐞 Luck Charm Active!', description: 'Negative events removed!', variant: 'success' });
      }

      const randomEvent = possibleEvents[Math.floor(Math.random() * possibleEvents.length)];
      setCurrentEvent(randomEvent);
      setShowChanceDialog(true);
  };

  const executeChanceEvent = () => {
      const currentPlayer = players[currentPlayerIndex];
      const otherPlayers = players.filter(p => p.id !== currentPlayer.id);
      const randomPlayer = otherPlayers.length > 0 ? otherPlayers[Math.floor(Math.random() * otherPlayers.length)] : null;

      if (!currentEvent) return;

      let shouldEndTurn = true;

      switch(currentEvent.type) {
          case 'coins': updatePlayerCoins(currentPlayer.id, currentEvent.amount); break;
          case 'star': setPlayerStars(prev => ({ ...prev, [currentPlayer.id]: Math.max(0, (prev[currentPlayer.id] || 0) + currentEvent.amount) })); break;
          case 'coins_percent':
              const newCoins = Math.floor(currentPlayer.coins * (1 + currentEvent.amount));
              const diff = newCoins - currentPlayer.coins;
              updatePlayerCoins(currentPlayer.id, diff);
              break;
          case 'give_coins_random':
              if (randomPlayer) {
                  updatePlayerCoins(currentPlayer.id, -currentEvent.amount);
                  updatePlayerCoins(randomPlayer.id, currentEvent.amount);
                  toast({ title: '💸 Generosity', description: `Gave ${currentEvent.amount} coins to ${randomPlayer.name}` });
              }
              break;
          case 'steal_coins_random':
              if (randomPlayer) {
                  const stolenAmount = Math.min(randomPlayer.coins, currentEvent.amount);
                  updatePlayerCoins(randomPlayer.id, -stolenAmount);
                  updatePlayerCoins(currentPlayer.id, stolenAmount);
                  toast({ title: '🦹 Theft', description: `Stole ${stolenAmount} coins from ${randomPlayer.name}` });
              }
              break;
          case 'swap_places_random':
              if (randomPlayer) {
                  const pos1 = playerPositions[currentPlayer.id];
                  const pos2 = playerPositions[randomPlayer.id];
                  setPlayerPositions(prev => ({ ...prev, [currentPlayer.id]: pos2, [randomPlayer.id]: pos1 }));
                  toast({ title: '🌀 Teleport', description: `Swapped places with ${randomPlayer.name}` });
              }
              break;
          case 'redistribute_wealth': {
              const totalCoins = players.reduce((sum, p) => sum + p.coins, 0);
              const equalShare = Math.floor(totalCoins / players.length);
              setPlayers(prev => prev.map(p => ({ ...p, coins: equalShare })));
              toast({ title: '☭ Communism!', description: `All players now have ${equalShare} coins!`, variant: 'special' });
              break;
          }
          case 'target_swap_coins':
              shouldEndTurn = false;
              setWarpTarget(true); 
              setTargetAction('swap_coins');
              toast({ title: 'Select Player', description: 'Choose who to swap COINS with!', variant: 'warning' });
              break;
          case 'target_swap_stars':
              shouldEndTurn = false;
              setWarpTarget(true);
              setTargetAction('swap_stars');
              toast({ title: 'Select Player', description: 'Choose who to swap STARS with!', variant: 'destructive' });
              break;
      }
      
      setShowChanceDialog(false);
      
      if (shouldEndTurn) {
          setTimeout(() => { setGamePhase("end_turn"); nextTurn(); }, 500);
      }
  };

  // 🍀 CLOVER DECISION
  const handleCloverDecision = (buyStar) => {
      const currentPlayer = players[currentPlayerIndex];
      setShowCloverDialog(false);

      if (buyStar) {
          if (currentPlayer.coins >= CLOVER_STAR_PRICE) {
              updatePlayerCoins(currentPlayer.id, -CLOVER_STAR_PRICE);
              setPlayerStars(prev => ({ ...prev, [currentPlayer.id]: (prev[currentPlayer.id] || 0) + 1 }));
              toast({ title: '🍀 Lucky Star!', description: `Bought a star for ${CLOVER_STAR_PRICE}!`, variant: 'success' });
              generateNewStarPosition();
          }
      } else {
          updatePlayerCoins(currentPlayer.id, 10);
          toast({ title: '🍀 Lucky Find', description: 'Gained 10 coins!', variant: 'success' });
      }
      setTimeout(() => { setGamePhase("end_turn"); nextTurn(); }, 500);
  };

  // 🧙‍♀️ ELPHABA ACTIONS
  const handleElphabaAction = (action) => {
      const currentPlayer = players[currentPlayerIndex];
      
      if (action === 'steal_coins') {
          setWarpTarget(true);
          setTargetAction('steal_coins_elphaba');
          toast({ title: '🧙‍♀️ Elphaba', description: 'Choose a player to steal coins from!', variant: 'warning' });
      } else if (action === 'steal_star') {
          if (currentPlayer.coins < ELPHABA_STEAL_STAR_COST) {
              toast({ title: 'Not enough coins!', description: `You need ${ELPHABA_STEAL_STAR_COST} coins!`, variant: 'destructive' });
              return; // Keep dialog open
          }
          setWarpTarget(true);
          setTargetAction('steal_star_elphaba');
          toast({ title: '🧙‍♀️ Elphaba', description: 'Choose a player to steal a STAR from!', variant: 'destructive' });
      }
      setShowElphabaDialog(false);
  };

  // 🧚‍♀️ GLINDA ACTIONS (Pass-through logic now triggers bubble reward)
  const handleGlindaAction = (action) => {
      const currentPlayer = players[currentPlayerIndex];
      
      if (action === 'coins') {
          updatePlayerCoins(currentPlayer.id, 20);
          toast({ title: '🧚‍♀️ Glinda\'s Gift', description: 'You received 20 coins!', variant: 'success' });
      } else if (action === 'item') {
          // Give special bubble
          addPlayerItem(currentPlayer.id, SPECIAL_ITEMS.glinda_bubble);
      }
      setShowGlindaDialog(false);
      // Resume movement if passing through, or end turn if landing
      resumeAfterInteraction();
  };

  const handleSpaceLanding = useCallback((position, player, passedCenter) => {
    const space = boardSpaces.find(s => s.id === position);
    if (!space) {
      setTimeout(() => { setGamePhase("end_turn"); nextTurn(); }, 500);
      return;
    }

    if (position === currentStarPosition) {
      setStarContext({ mode: "landing" });
      setShowStarDialog(true);
      return; 
    }

    switch (space.type) {
      case 'blue': updatePlayerCoins(player.id, 3); toast({ title: '🔵 Blue Space!', description: `+3 coins!`, variant: 'success' }); break;
      case 'red': updatePlayerCoins(player.id, -3); toast({ title: '🔴 Red Space!', description: `-3 coins!`, variant: 'destructive' }); break;
      case 'event': 
        const randomEvent = EVENTS[Math.floor(Math.random() * EVENTS.length)];
        setCurrentEvent(randomEvent);
        setShowEventDialog(true);
        break;
      case 'lucky': handleChanceSpace(); return; 
      case 'notlucky': setShowCloverDialog(true); return;
      case 'elphaba': setShowElphabaDialog(true); return; // 🧙‍♀️ LANDING
      case 'glinda': setShowGlindaDialog(true); return;   // 🧚‍♀️ LANDING
      case 'battle': toast({ title: '⚔️ Battle!', description: `${player.name} encounters a Goomba!`, variant: 'warning' }); break;
      case 'bank':
        if (bankCoins > 0) {
          updatePlayerCoins(player.id, bankCoins);
          toast({ title: '🏦 Bank Jackpot!', description: `Collected ${bankCoins} coins!`, variant: 'success' });
          setBankCoins(0);
        } else {
          toast({ title: '🏦 Empty Bank', description: `The bank is empty!`, variant: 'info' });
        }
        break;
      case 'object': {
        const randomItem = ITEMS[Math.floor(Math.random() * ITEMS.length)];
        addPlayerItem(player.id, randomItem);
        break;
      }
      case 'block': {
        const items = playerItems[player.id] || [];
        const keyItem = items.find(i => i.id.startsWith('key'));
        if (!keyItem) {
          toast({ title: '🚫 Door Locked!', description: `Need a key.`, variant: 'destructive' });
          return;
        }
        removePlayerItem(player.id, keyItem.id);
        toast({ title: '🗝️ Door Unlocked!', description: `Used key.`, variant: 'success' });
        break;
      }
      case 'shop':
        setShowShopDialog(true);
        setGamePhase("paused_shop");
        break;
      default:
    }
  }, [boardSpaces, currentStarPosition, updatePlayerCoins, bankCoins, addPlayerItem, playerItems, removePlayerItem, toast, playerLuckBoost]);

  const moveOneStep = useCallback(() => {
    const currentMovement = movementRef.current;
    const currentGamePhase = gamePhaseRef.current;
    const currentPlayerPositions = playerPositionsRef.current;
    
    if (currentMovement.stepsLeft <= 0 || currentGamePhase !== "moving") return;

    const player = players[currentPlayerIndex];
    const currentPos = currentMovement.currentPos ?? currentPlayerPositions[player.id] ?? 0;

    const nextOptions = pathConnections[currentPos]?.next || [];
    if (nextOptions.length === 0) {
      resolveLanding(currentPos, currentMovement.passedCenter);
      return;
    }

    if (nextOptions.length > 1) {
      setBranchOptions(nextOptions);
      setCurrentBranchSpace(currentPos);
      setShowPathArrows(true);
      setGamePhase("paused_branch");
      return; 
    }

    const nextPos = nextOptions[0];
    const nextSpace = boardSpaces.find(s => s.id === nextPos);
    const isCenter = nextPos === CENTER_SPACE;
    const newPassedCenter = currentMovement.passedCenter || isCenter;

    setPlayerPositions(prevPos => ({ ...prevPos, [player.id]: nextPos }));

    // 🛑 PASS-THROUGH CHECKS (Does not consume steps if paused)
    if (nextSpace?.type === "bank") {
      updatePlayerCoins(player.id, -5);
      setBankCoins(prevBank => prevBank + 5);
      toast({ title: "🏦 Deposit", description: `${player.name} paid 5 coins`, });
    }

    if (nextSpace?.type === "shop") {
      setShowShopDialog(true);
      setGamePhase("paused_shop");
      setMovement({ ...currentMovement, currentPos: nextPos, passedCenter: newPassedCenter });
      return; 
    }

    if (nextSpace?.type === "elphaba") {
        setShowElphabaDialog(true);
        setGamePhase("paused_elphaba");
        setMovement({ ...currentMovement, currentPos: nextPos, passedCenter: newPassedCenter });
        return;
    }

    if (nextSpace?.type === "glinda") {
        setShowGlindaDialog(true);
        setGamePhase("paused_glinda");
        setMovement({ ...currentMovement, currentPos: nextPos, passedCenter: newPassedCenter });
        return;
    }

    const newSteps = currentMovement.stepsLeft - 1;

    if (nextPos === currentStarPosition && newSteps > 0) {
      setStarContext({ mode: "pass" });
      setShowStarDialog(true);
      setGamePhase("paused_star");
      setRemainingSteps(newSteps);
      setMovement({ stepsLeft: newSteps, currentPos: nextPos, passedCenter: newPassedCenter });
      return;
    }

    if (newSteps <= 0) {
      setRemainingSteps(0);
      setGamePhase("landing");
      setMovement({ stepsLeft: 0, currentPos: nextPos, passedCenter: newPassedCenter });
      setTimeout(() => { resolveLanding(nextPos, newPassedCenter); }, 500); 
      return;
    }

    setRemainingSteps(newSteps);
    setMovement({ stepsLeft: newSteps, currentPos: nextPos, passedCenter: newPassedCenter });
    setTimeout(() => { moveOneStep(); }, 500); 
  }, [players, currentPlayerIndex, pathConnections, boardSpaces, currentStarPosition, resolveLanding, updatePlayerCoins, toast]);

  const startManualMovement = () => {
    if (manualSteps <= 0) return;
    setGamePhase("moving");
    setMovement({ stepsLeft: manualSteps, passedCenter: false, currentPos: playerPositions[players[currentPlayerIndex].id] ?? 0 });
    setTimeout(() => moveOneStep(), 300);
  };

  const nextTurn = useCallback(() => {
    if (
      gamePhase === "moving" || gamePhase === "paused_branch" ||
      gamePhase === "paused_shop" || gamePhase === "paused_star" || movement.stepsLeft > 0
    ) { console.log("Turn progression blocked"); return; }

    const currentPlayerId = players[currentPlayerIndex].id;
    setPlayerLuckBoost(prev => ({ ...prev, [currentPlayerId]: false })); 

    setGamePhase("item");
    setItemUsagePhase(true);
    setSelectedPath(null);
    setShowPathArrows(false);
    setWarpTarget(null);
    setTargetAction(null);
    setRemainingSteps(0);
    setItemUsagePhase(false); 

    const isLastPlayer = currentPlayerIndex === players.length - 1;
    if (isLastPlayer) {
      setGamePhase("minigame");
      setShowMiniGameDialog(true);
      setPlayers(prev => prev.map(p => ({ ...p, coins: p.coins + 10 })));
      return;
    }

    const nextIndex = currentPlayerIndex + 1;
    setCurrentPlayerIndex(nextIndex);
    setAnimationKey(prev => prev + 1);
    setItemUsagePhase(true);
    setGamePhase("item");
  }, [gamePhase, movement.stepsLeft, currentPlayerIndex, players, setPlayers, setSelectedPath, setShowPathArrows, setWarpTarget, setRemainingSteps, setAnimationKey, setItemUsagePhase, setGamePhase, setShowMiniGameDialog]);

  // ⭐ BUY STAR (Updated to allow buying 2)
  const buyStar = useCallback((quantity) => {
    const player = players.find(p => p.id === players[currentPlayerIndex].id);
    if (!player) return;
    
    const cost = quantity * STAR_PRICE;

    if (player.coins >= cost) {
      updatePlayerCoins(player.id, -cost);
      setPlayerStars(prev => ({ ...prev, [player.id]: (prev[player.id] || 0) + quantity }));
      toast({ title: '⭐ Star Purchased!', description: `Bought ${quantity} star(s)!`, variant: 'success' });
      generateNewStarPosition();
      
      if (starContext.mode === "pass") {
        setShowStarDialog(false);
        setStarContext({ mode: null });
        setGamePhase("moving");
        setTimeout(() => moveOneStep(), 200);
      } else {
        setShowStarDialog(false);
        setStarContext({ mode: null });
      }
    } else {
      toast({ title: '💸 Not Enough Coins!', description: `You need ${cost} coins`, variant: 'destructive' });
    }
  }, [players, currentPlayerIndex, updatePlayerCoins, generateNewStarPosition, toast, starContext, moveOneStep]);

  const handleEventSpace = () => {
    const randomEvent = EVENTS[Math.floor(Math.random() * EVENTS.length)];
    setCurrentEvent(randomEvent);
    setShowEventDialog(true);
  };

  const handleCoinsUpdate = (playerId, newAmount) => {
    setPlayers(prev => prev.map(p => p.id === playerId ? { ...p, coins: newAmount } : p));
  };

  const executeEvent = () => {
    const currentPlayer = players[currentPlayerIndex];
    switch (currentEvent.type) {
      case 'coins': updatePlayerCoins(currentPlayer.id, currentEvent.coins); break;
      case 'lose_coins': updatePlayerCoins(currentPlayer.id, currentEvent.coins); break;
      case 'warp':
        const randomSpaceId = Math.floor(Math.random() * boardSpaces.length);
        setPlayerPositions(prev => ({ ...prev, [currentPlayer.id]: randomSpaceId }));
        break;
      case 'bonus': updatePlayerCoins(currentPlayer.id, currentEvent.coins); break;
    }
    setShowEventDialog(false);
  };

  const handleItemUse = (item) => {
    const currentPlayer = players[currentPlayerIndex];
    removePlayerItem(currentPlayer.id, item.id);
    switch(item.action) {
      case 'key': toast({ title: '🗝️ Key Stored!', variant: 'success' }); setItemUsagePhase(false); break;
      case 'wicked_roll': toast({ title: '👹 Wicked Dice!', variant: 'special' }); setItemUsagePhase(false); break;
      case 'boost_move': toast({ title: '🍄 Super Mushroom!', variant: 'success' }); setItemUsagePhase(false); setManualSteps(5); break;
      case 'luck_boost': setPlayerLuckBoost(prev => ({ ...prev, [currentPlayer.id]: true })); toast({ title: '🐞 Luck Boosted!', variant: 'special' }); setItemUsagePhase(false); break;
      case 'warp_choose': toast({ title: '🌀 Warp Block!', description: 'Choose a player.', variant: 'warning' }); setWarpTarget(true); setTargetAction('warp'); break;
      case 'double_roll': toast({ title: '🎲 Double Dice!', variant: 'special' }); setItemUsagePhase(false); break;
      case 'triple_roll': toast({ title: '🎲🎲🎲 Triple Dice!', variant: 'special' }); setItemUsagePhase(false); break;
      case 'golden_pipe': 
        toast({ title: '🚇 Golden Pipe!', variant: 'success' });
        setPlayerPositions(prev => ({ ...prev, [currentPlayer.id]: Math.max(0, currentStarPosition - 1) }));
        setItemUsagePhase(false);
        break;
      // 🫧 GLINDA BUBBLE ACTION
      case 'glinda_bubble_warp':
        toast({ title: '🫧 Magic Bubble!', description: 'Floating to safety...', variant: 'special' });
        setPlayerPositions(prev => ({ ...prev, [currentPlayer.id]: 92 })); // WARP TO 92
        setItemUsagePhase(false);
        break;
      default: setItemUsagePhase(false);
    }
  };

  // 🔄 RESUME FUNCTIONS
  const resumeAfterInteraction = () => {
    // Shared resume for Shop, Glinda, Elphaba
    setShowShopDialog(false);
    setShowElphabaDialog(false);
    setShowGlindaDialog(false);
    
    setItemUsagePhase(false);
    
    if (movement.stepsLeft > 0) {
      setGamePhase("moving");
      setTimeout(() => { moveOneStep(); }, 300);
    } else {
      setGamePhase("landing");
      // Interaction happened on landing tile, end turn
      const player = players[currentPlayerIndex];
      setTimeout(() => { toast({ title: 'Visited', description: `${player.name} finished their move.`, variant: 'info' }); }, 500);
    }
  };

  // Alias for Shop specific call in dialog prop
  const resumeAfterShop = resumeAfterInteraction;

  // 🎯 GENERIC TARGET PLAYER HANDLER
  const handlePlayerTargetSelect = (targetPlayerId) => {
    const currentPlayer = players[currentPlayerIndex];
    const targetPlayer = players.find(p => p.id === targetPlayerId);
    if (currentPlayer.id === targetPlayer.id) return;

    let success = true;

    if (targetAction === 'warp') {
        const currentPlayerPos = playerPositions[currentPlayer.id];
        const targetPlayerPos = playerPositions[targetPlayer.id];
        setPlayerPositions(prev => ({
            ...prev,
            [currentPlayer.id]: targetPlayerPos,
            [targetPlayer.id]: currentPlayerPos,
        }));
        toast({ title: '🔷 Warp Activated!', description: `Swapped with ${targetPlayer.name}!`, variant: 'special' });
    } else if (targetAction === 'swap_coins') {
        const p1Coins = currentPlayer.coins;
        const p2Coins = targetPlayer.coins;
        setPlayers(prev => prev.map(p => {
            if (p.id === currentPlayer.id) return { ...p, coins: p2Coins };
            if (p.id === targetPlayer.id) return { ...p, coins: p1Coins };
            return p;
        }));
        toast({ title: '🔀 Coins Swapped!', description: `Traded wealth with ${targetPlayer.name}!`, variant: 'warning' });
    } else if (targetAction === 'swap_stars') {
        const p1Stars = playerStars[currentPlayer.id] || 0;
        const p2Stars = playerStars[targetPlayer.id] || 0;
        setPlayerStars(prev => ({ ...prev, [currentPlayer.id]: p2Stars, [targetPlayer.id]: p1Stars }));
        toast({ title: '🔄 Stars Swapped!', description: `Traded destiny with ${targetPlayer.name}!`, variant: 'destructive' });
    } else if (targetAction === 'steal_coins_elphaba') {
        const stolen = Math.min(targetPlayer.coins, ELPHABA_STEAL_COINS_AMOUNT);
        updatePlayerCoins(targetPlayer.id, -stolen);
        updatePlayerCoins(currentPlayer.id, stolen);
        toast({ title: '🧙‍♀️ Elphaba\'s Magic', description: `Stole ${stolen} coins from ${targetPlayer.name}!`, variant: 'destructive' });
    } else if (targetAction === 'steal_star_elphaba') {
        const targetStars = playerStars[targetPlayer.id] || 0;
        if (targetStars > 0) {
            updatePlayerCoins(currentPlayer.id, -ELPHABA_STEAL_STAR_COST); // Pay cost
            setPlayerStars(prev => ({
                ...prev,
                [targetPlayer.id]: Math.max(0, targetStars - 1),
                [currentPlayer.id]: (playerStars[currentPlayer.id] || 0) + 1
            }));
            toast({ title: '🧙‍♀️ Wicked Magic!', description: `Stole a star from ${targetPlayer.name}!`, variant: 'destructive' });
        } else {
            toast({ title: 'Fizzle...', description: `${targetPlayer.name} had no stars!`, variant: 'default' });
            success = true; // Still ends turn
        }
    }

    setWarpTarget(null);
    setTargetAction(null);
    setItemUsagePhase(false);
    
    // If targeted during movement (Elphaba Pass), resume. If Warp (Item), end turn?
    // Usually target actions end the turn or consume the item.
    // Elphaba pass-through should RESUME movement after stealing.
    if (gamePhase === "paused_elphaba") {
        resumeAfterInteraction();
    } else if (success) {
        setTimeout(() => { setGamePhase("end_turn"); nextTurn(); }, 500);
    }
  };

  const endGame = () => { setGameEnded(true); };

  const closeMiniGame = () => {
    setShowMiniGameDialog(false);
    setTurnsRemaining(prev => {
      const newTurns = prev - 1;
      if (newTurns <= 0) endGame();
      return Math.max(newTurns, 0);
    });
    setRoundNumber(prev => prev + 1);
    setCurrentPlayerIndex(0);
    setAnimationKey(prev => prev + 1);
    setItemUsagePhase(true);
    setGamePhase("item");
  };

  const getSpaceEmoji = (space) => {
    switch (space.type) {
      case 'blue': return '🔵';
      case 'red': return '🔴';
      case 'event': return '🎪';
      case 'lucky': return (<div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center border border-white shadow-lg"><span className="text-xl">❓</span></div>);
      case 'notlucky': return '🍀'; 
      case 'elphaba': return '🧙‍♀️';
      case 'glinda': return '🧚‍♀️';
      case 'battle': return '⚔️';
      case 'shop': return '🛒';
      case 'bank': return '🏦';
      case 'object': return '🎁';
      case 'block': return '🚧';
      case 'start': return '🏁';
      default: return '⚫';
    }
  };

  const getPlayersAtSpace = (spaceId) => { return players.filter(player => playerPositions[player.id] === spaceId); };

  const getPathArrows = () => {
    if (!currentBranchSpace || !showPathArrows) return [];
    const currentSpace = boardSpaces.find(s => s.id === currentBranchSpace);
    if (!currentSpace) return [];
    const currentPlayer = players[currentPlayerIndex];
    const items = playerItems[currentPlayer.id] || [];
    const hasKey = items.some(i => i.action === "key");

    return branchOptions.map(targetSpaceId => {
        const targetSpace = boardSpaces.find(s => s.id === targetSpaceId);
        if (!targetSpace) return null;
        const dx = targetSpace.x - currentSpace.x;
        const dy = targetSpace.y - currentSpace.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const nx = dx / distance;
        const ny = dy / distance;
        const arrowX = currentSpace.x + nx * Math.min(80, distance * 0.3);
        const arrowY = currentSpace.y + ny * Math.min(80, distance * 0.3);
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        const spaceOnPath = boardSpaces.find(s => s.id === targetSpaceId);
        const isBlocked = spaceOnPath?.type === "block";

        if (isBlocked && !hasKey) return { id: targetSpaceId, x: arrowX, y: arrowY, angle, disabled: true, requiresKey: false };
        if (isBlocked && hasKey) return { id: targetSpaceId, x: arrowX, y: arrowY, angle, disabled: false, requiresKey: true };
        return { id: targetSpaceId, x: arrowX, y: arrowY, angle, disabled: false, requiresKey: false };
      }).filter(Boolean);
  };

  const Board2D = () => {
    if (boardSpaces.length === 0) return null;
    const pathArrows = getPathArrows();

    const renderSpace = (space) => {
      const isCurrentSpace = playerPositions[players[currentPlayerIndex]?.id] === space.id;
      const hasStar = space.id === currentStarPosition;

      return (
        <div
          key={space.id}
          className={`flex items-center justify-center absolute transition-all duration-300 transform ${
            isCurrentSpace ? 'ring-4 ring-yellow-400 z-[200] scale-110' : ''
          }`}
          style={{
            left: `${space.x}px`,
            top: `${space.y}px`,
            zIndex: 100, 
            transform: `translate(-50%, -50%)`,
          }}
          title={`${space.label} - ${space.type}`}
        >
          <div className="text-3xl transition-transform duration-300 hover:scale-125">
            {getSpaceEmoji(space)}
          </div>
          {hasStar && ( <div className="absolute -top-2 -right-2 animate-pulse"><div className="text-2xl">⭐</div></div> )}
          {space.isBranchPoint && ( <div className="absolute -top-1 -right-1"><div className="bg-slate-900 rounded-full p-0.5"><GitBranch className="w-3 h-3 text-green-400" /></div></div> )}
        </div>
      );
    };

    const renderPlayersLayer = () => {
      return boardSpaces.map(space => {
        const playersHere = getPlayersAtSpace(space.id);
        if (playersHere.length === 0) return null;
        return (
          <div
            key={`players-on-${space.id}`}
            className="absolute flex items-center justify-center gap-1 pointer-events-none" 
            style={{ left: `${space.x}px`, top: `${space.y}px`, zIndex: 300, transform: `translate(-50%, -50%)`, marginTop: '-15px' }}
          >
             {playersHere.map((player) => (
              <div
                key={player.id}
                className="w-10 h-10 rounded-full border-2 border-white shadow-xl flex items-center justify-center overflow-hidden bg-slate-800 transition-all duration-500 ease-out"
                style={{ borderColor: player.color || '#fff', transform: player.id === players[currentPlayerIndex].id ? 'scale(1.1) translateY(-5px)' : 'scale(1)' }}
              >
                {player.image ? ( <img src={player.image} alt={player.name} className="w-full h-full object-cover" /> ) : ( <span className="text-sm font-bold">{player.character || '👤'}</span> )}
              </div>
            ))}
          </div>
        );
      });
    };

    const renderPathArrows = () => {
      return pathArrows.map(arrow => (
        <div
          key={arrow.id}
          className={`absolute cursor-pointer transition-all ${arrow.disabled ? "opacity-40 cursor-not-allowed" : arrow.requiresKey ? "text-yellow-300 animate-pulse" : "text-blue-500 hover:scale-110" }`}
          style={{ left: `${arrow.x}px`, top: `${arrow.y}px`, zIndex: 150, transform: `translate(-50%, -50%) rotate(${arrow.angle}deg)` }}
          onClick={() => {
            if (arrow.disabled) { toast({ title: "🚧 Path Blocked", description: "Need key.", variant: "destructive" }); return; }
            if (arrow.requiresKey) {
              const player = players[currentPlayerIndex];
              const items = playerItems[player.id] || [];
              const keyItem = items.find(i => i.action === "key");
              if (keyItem) { removePlayerItem(player.id, keyItem.id); toast({ title: "🗝️ Key Used", variant: "success" }); }
            }
            handlePathSelection(arrow.id);
          }}
          onMouseEnter={() => setHoveredPath(arrow.id)}
          onMouseLeave={() => setHoveredPath(null)}
        >
          <ArrowRightCircle className="w-10 h-10 drop-shadow-lg" />
        </div>
      ));
    };

    const renderConnections = () => {
      return Object.entries(pathConnections).map(([fromIdStr, { next }]) => {
        const fromId = parseInt(fromIdStr);
        const fromSpace = boardSpaces.find(s => s.id === fromId);
        if (!fromSpace) return null;
        return next.map(toId => {
          const toSpace = boardSpaces.find(s => s.id === toId);
          if (!toSpace) return null;
          const isBranch = next.length > 1;
          const isSelectedPath = selectedPath === toId;
          const isHovered = hoveredPath === toId;
          const color = isSelectedPath ? '#10B981' : isHovered ? '#facc15' : isBranch ? '#ef4444' : '#8b5cf6';
          const strokeWidth = isSelectedPath || isHovered ? 5 : 3;
          const dash = isHovered || isSelectedPath ? 'none' : isBranch ? '8 4' : 'none';
          return (
            <path key={`${fromId}-${toId}`} d={`M ${fromSpace.x} ${fromSpace.y} L ${toSpace.x} ${toSpace.y}`} fill="none" stroke={color} strokeWidth={strokeWidth} strokeOpacity="0.9" strokeDasharray={dash} className={isSelectedPath ? 'animate-pulse' : ''} />
          );
        });
      });
    };

    return (
      <div className="perspective-container w-full h-full">
        <div className="map-viewport-container map-partial-view w-full h-full">
          <div className="grid-container isometric-board w-full h-full min-h-[500px]">
            <svg className="absolute inset-0 pointer-events-none w-full h-full z-0"> {renderConnections()} </svg>
            {renderPathArrows()}
            {boardSpaces.map(renderSpace)}
            {renderPlayersLayer()}
          </div>
        </div>
      </div>
    );
  };

  if (gameEnded) {
    const rankings = [...players].sort((a, b) => {
      const starsA = playerStars[a.id] || 0;
      const starsB = playerStars[b.id] || 0;
      if (starsA !== starsB) return starsB - starsA;
      return b.coins - a.coins;
    });
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-yellow-900 to-blue-900 p-6">
        <div className="container mx-auto max-w-4xl">
          <Card className="bg-slate-800/80 backdrop-blur-lg border-yellow-500 border-4">
            <CardContent className="pt-8 text-center space-y-8">
              <Trophy className="w-32 h-32 mx-auto text-yellow-500 animate-bounce" />
              <h1 className="text-6xl font-bold bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">GAME COMPLETE!</h1>
              <div className="space-y-4">
                {rankings.map((player, index) => (
                  <Card key={player.id} className={`p-6 ${index === 0 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 scale-105' : 'bg-slate-700/50'}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <Badge className="text-3xl px-6 py-3">{index + 1}</Badge>
                        <div className="text-left">
                          <div className="text-3xl font-bold flex items-center gap-3 text-white">
                            {index === 0 && <Crown className="w-8 h-8 text-yellow-300" />} {player.character} {player.name}
                          </div>
                          <div className="flex items-center gap-6 mt-3">
                            <Badge variant="outline" className="text-xl"> <Star className="w-5 h-5 mr-2" /> {playerStars[player.id] || 0} Stars </Badge>
                            <Badge variant="outline" className="text-xl"> <Coins className="w-5 h-5 mr-2" /> {player.coins} Coins </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
              <Button onClick={() => window.location.reload()} className="mt-8 text-2xl px-12 py-6 bg-gradient-to-r from-green-600 to-blue-600">🎮 Play Again</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const currentPlayer = players[currentPlayerIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-red-900 p-4 flex flex-col">
      {/* Toast */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top duration-500">
          <Card className={`backdrop-blur-lg border-4 shadow-2xl ${toastMessage.variant === 'destructive' ? 'bg-red-600' : toastMessage.variant === 'success' ? 'bg-green-600' : toastMessage.variant === 'special' ? 'bg-purple-600' : 'bg-blue-600'}`}>
            <CardContent className="p-4 text-white">
              <p className="font-bold text-lg">{toastMessage.title}</p>
              <p className="text-sm opacity-90">{toastMessage.description}</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Header */}
      <Card className="bg-slate-800/70 backdrop-blur-lg border-yellow-500 border-4 mb-4">
        <CardHeader>
          <CardTitle className="text-center">
            <div className="text-4xl bg-gradient-to-r from-yellow-400 via-red-400 to-pink-400 bg-clip-text text-transparent mb-2 font-bold">🎮 {boardInfo?.name || 'MARIO PARTY 2D'}</div>
            <div className="flex justify-center gap-4 mt-4 flex-wrap">
              <Badge className="text-lg px-4 py-2 bg-blue-600"><Clock className="w-4 h-4 mr-2" /> Round {roundNumber}</Badge>
              <Badge className="text-lg px-4 py-2 bg-purple-600"><Sparkles className="w-4 h-4 mr-2" /> {currentPlayer?.character} {currentPlayer?.name}'s Turn</Badge>
              <Badge className="text-lg px-4 py-2 bg-yellow-600"><PlayerCoinsEditor players={players} onCoinsChange={handleCoinsUpdate} /></Badge>
              {playerLuckBoost[currentPlayer.id] && (<Badge className="text-lg px-4 py-2 bg-pink-500 animate-pulse"><span className="mr-2">🐞</span> Luck Active!</Badge>)}
            </div>
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Main Game Area */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 min-h-[60vh] bg-slate-900/30 rounded-lg border-2 border-slate-600/50 mb-4 overflow-hidden">
          <Board2D />
        </div>

        {/* Bottom Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="bg-slate-800/70 backdrop-blur-lg border-4 border-yellow-500">
            <CardContent className="p-4 text-center">
              {itemUsagePhase && (
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-white mb-2">Use Item?</h3>
                  <div className="flex justify-center gap-2 flex-wrap">
                    {(playerItems[currentPlayer.id] || []).map(item => (
                      <Button key={item.id} onClick={() => handleItemUse(item)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 text-sm">{item.emoji} {item.name}</Button>
                    ))}
                  </div>
                  <Button onClick={() => setItemUsagePhase(false)} className="w-full px-4 py-3 bg-gray-600 hover:bg-gray-700 mt-2">Skip</Button>
                </div>
              )}

              {!itemUsagePhase && gamePhase === "item" && (
                <div className="space-y-4">
                  <label className="text-white text-lg font-semibold">Enter movement amount:</label>
                  <input type="number" min="1" max="40" value={manualSteps} onChange={(e) => setManualSteps(parseInt(e.target.value) || 0)} className="w-24 text-center text-black p-2 rounded-lg" />
                  <Button onClick={startManualMovement} className="w-full bg-green-600 hover:bg-green-700 text-lg py-3" disabled={manualSteps <= 0}>Move</Button>
                </div>
              )}

              {gamePhase === "moving" && (<p className="text-white text-lg font-bold">Moving... Remaining steps: {movement.stepsLeft}</p>)}

              <Button onClick={() => {
                    setMovement({ stepsLeft: 0, currentPos: null, passedCenter: false });
                    setShowPathArrows(false);
                    setItemUsagePhase(false);
                    setShowShopDialog(false);
                    setShowStarDialog(false);
                    setShowEventDialog(false);
                    const isLastPlayer = currentPlayerIndex === players.length - 1;
                    if (isLastPlayer) { setGamePhase("minigame"); setShowMiniGameDialog(true); } 
                    else { setCurrentPlayerIndex(prev => prev + 1); setGamePhase("item"); setItemUsagePhase(true); }
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-3 mt-4"
                >End Turn</Button>
            </CardContent>
          </Card>

          {/* Players Panel */}
          <Card className="bg-slate-800/70 backdrop-blur-lg border-4 border-blue-500 lg:col-span-2">
            <CardHeader className="pb-3"><CardTitle className="text-lg text-center text-white flex items-center justify-center gap-2"><Users className="w-4 h-4" /> Players</CardTitle></CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                {players.map((player) => {
                  const isCurrentPlayer = player.id === currentPlayer?.id;
                  const isTargetable = warpTarget && !isCurrentPlayer;
                  return (
                    <div
                      key={player.id}
                      className={`p-3 rounded-xl border-2 transition-all ${isCurrentPlayer ? 'bg-gradient-to-r from-purple-600 to-pink-600 scale-105' : isTargetable ? 'bg-red-500/50 hover:scale-105 cursor-pointer' : 'bg-slate-700/50'}`}
                      onClick={() => { if (warpTarget && !isCurrentPlayer) handlePlayerTargetSelect(player.id); }}
                    >
                      <div className="flex flex-col items-center text-center gap-2">
                        <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center overflow-hidden bg-slate-800" style={{ borderColor: player.color || '#fff' }}>
                          {player.image ? ( <img src={player.image} alt={player.name} className="w-full h-full object-cover" /> ) : ( <span className="text-xl">{player.character || '👤'}</span> )}
                        </div>
                        <div>
                          <div className="font-bold text-white text-sm">{player.name}</div>
                          <div className="text-xs text-slate-300">Space: {playerPositions[player.id]}</div>
                        </div>
                        <div className="flex flex-wrap justify-center gap-1 text-xs">
                          <Badge className="bg-yellow-600 px-2 py-1"><Star className="w-2 h-2 mr-1" />{playerStars[player.id] || 0}</Badge>
                          <Badge className="bg-yellow-500 px-2 py-1"><Coins className="w-2 h-2 mr-1" />{player.coins}</Badge>
                          {(playerItems[player.id] || []).length > 0 && (<div className="flex gap-1 mt-1">{(playerItems[player.id] || []).map((item, idx) => (<span key={idx} title={item.name} className="text-xs">{item.emoji}</span>))}</div>)}
                        </div>
                        {isTargetable && (<Badge className="bg-red-600 animate-pulse text-xs"><Target className="w-2 h-2 mr-1" /> TARGET</Badge>)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* DIALOGS */}
      <Dialog open={showEventDialog} onOpenChange={setShowEventDialog}>
        <DialogContent className="bg-purple-600 border-4 border-purple-400">
          <DialogHeader><DialogTitle className="text-2xl text-center text-white">EVENT!</DialogTitle></DialogHeader>
          <div className="space-y-6 py-4">
            <p className="text-xl text-center text-white font-semibold">{currentEvent?.text}</p>
            <Button onClick={executeEvent} className="w-full bg-white text-purple-600 text-lg py-6 font-bold">CONTINUE</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* NEW: Chance Time Dialog */}
      <Dialog open={showChanceDialog} onOpenChange={setShowChanceDialog}>
        <DialogContent className="bg-gradient-to-br from-indigo-900 to-purple-900 border-4 border-pink-400 text-white max-w-lg">
          <DialogHeader><DialogTitle className="text-3xl text-center font-extrabold flex items-center justify-center gap-2"><span className="text-4xl">❓</span> CHANCE TIME!</DialogTitle></DialogHeader>
          <div className="py-8 text-center space-y-6">
             <div className="text-6xl animate-bounce">{currentEvent?.tier <= 2 ? '💀' : currentEvent?.tier <= 3 ? '⚖️' : '🍀'}</div>
             <div>
                <Badge className={`mb-4 text-lg px-4 py-2 ${currentEvent?.tier === 1 ? 'bg-red-700' : currentEvent?.tier === 2 ? 'bg-orange-600' : currentEvent?.tier === 3 ? 'bg-blue-500' : currentEvent?.tier === 4 ? 'bg-green-500' : 'bg-yellow-500'}`}>
                    {currentEvent?.tier === 1 ? 'VERY BAD LUCK' : currentEvent?.tier === 2 ? 'BAD LUCK' : currentEvent?.tier === 3 ? 'NEUTRAL / CHAOS' : currentEvent?.tier === 4 ? 'GOOD LUCK' : 'JACKPOT'}
                </Badge>
                <p className="text-2xl font-bold leading-relaxed">{currentEvent?.text}</p>
             </div>
             <Button onClick={executeChanceEvent} className="w-full text-xl py-6 bg-pink-600 hover:bg-pink-700 border-b-4 border-pink-900">ACCEPT FATE</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* NEW: Clover (Lucky Spot) Dialog */}
      <Dialog open={showCloverDialog} onOpenChange={setShowCloverDialog}>
        <DialogContent className="bg-green-800 border-4 border-green-400 text-white">
            <DialogHeader><DialogTitle className="text-2xl text-center flex items-center justify-center gap-2"><span className="text-3xl">🍀</span> LUCKY SPOT!</DialogTitle></DialogHeader>
            <div className="text-center space-y-6 py-4">
                <p className="text-xl">You found a Four-Leaf Clover! Choose your reward:</p>
                <div className="grid grid-cols-2 gap-4">
                    <Button 
                        onClick={() => handleCloverDecision(true)} 
                        disabled={currentPlayer.coins < CLOVER_STAR_PRICE}
                        className="h-auto py-6 bg-yellow-600 hover:bg-yellow-500 border-2 border-yellow-300 flex flex-col"
                    >
                        <span className="text-2xl mb-1">⭐ Buy Star</span>
                        <span className="text-sm">Cost: {CLOVER_STAR_PRICE} Coins</span>
                    </Button>
                    <Button 
                        onClick={() => handleCloverDecision(false)} 
                        className="h-auto py-6 bg-green-600 hover:bg-green-500 border-2 border-green-300 flex flex-col"
                    >
                        <span className="text-2xl mb-1">💰 Coins</span>
                        <span className="text-sm">Get +10 Coins</span>
                    </Button>
                </div>
            </div>
        </DialogContent>
      </Dialog>

      {/* 🧙‍♀️ NEW: ELPHABA DIALOG - UPDATED WITH IMAGE */}
      <Dialog open={showElphabaDialog} onOpenChange={setShowElphabaDialog}>
        <DialogContent className="bg-emerald-950 border-4 border-emerald-500 text-emerald-100 max-w-lg rounded-3xl">
            <div className="flex justify-center -mt-12 mb-4">
                <div className="w-32 h-32 rounded-full border-4 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.5)] flex items-center justify-center bg-purple-900 animate-pulse">
                    <img 
                        src={elphaba} 
                        alt="Elphaba" 
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
            <DialogHeader><DialogTitle className="text-3xl text-center text-emerald-400 font-serif">The Wicked Witch</DialogTitle></DialogHeader>
            <div className="text-center space-y-6 py-4">
                <p className="text-lg italic">"So, you've come to Elphaba? I can grant your wicked wishes... for a price."</p>
                <div className="grid grid-cols-2 gap-4">
                    <Button 
                        onClick={() => handleElphabaAction('steal_coins')} 
                        className="h-auto py-4 bg-emerald-800 hover:bg-emerald-700 border-2 border-emerald-600 flex flex-col"
                    >
                        <span className="text-xl mb-1">💰 Steal Coins</span>
                        <span className="text-xs text-emerald-300">Target 1 Player (Free)</span>
                    </Button>
                    <Button 
                        onClick={() => handleElphabaAction('steal_star')} 
                        disabled={currentPlayer.coins < ELPHABA_STEAL_STAR_COST}
                        className="h-auto py-4 bg-purple-900 hover:bg-purple-800 border-2 border-purple-500 flex flex-col"
                    >
                        <span className="text-xl mb-1">⭐ Steal Star</span>
                        <span className="text-xs text-purple-300">Cost: {ELPHABA_STEAL_STAR_COST} Coins</span>
                    </Button>
                </div>
            </div>
        </DialogContent>
      </Dialog>

      {/* 🧚‍♀️ NEW: GLINDA DIALOG - UPDATED WITH IMAGE */}
      <Dialog open={showGlindaDialog} onOpenChange={setShowGlindaDialog}>
        <DialogContent className="bg-pink-950 border-4 border-pink-400 text-pink-100 max-w-lg rounded-3xl">
             <div className="flex justify-center -mt-12 mb-4">
                <div className="w-32 h-32 rounded-full border-4 border-pink-300 shadow-[0_0_20px_rgba(244,114,182,0.5)] flex items-center justify-center bg-indigo-900 animate-bounce-slow relative overflow-hidden">
                    <img 
                        src={glinda} 
                        alt="Glinda" 
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
            <DialogHeader><DialogTitle className="text-3xl text-center text-pink-300 font-serif">The Good Witch</DialogTitle></DialogHeader>
            <div className="text-center space-y-6 py-4">
                <p className="text-lg italic">"Hello dear! I am Glinda. Let me bestow a blessing upon you."</p>
                <div className="grid grid-cols-2 gap-4">
                    <Button 
                        onClick={() => handleGlindaAction('coins')} 
                        className="h-auto py-6 bg-pink-700 hover:bg-pink-600 border-2 border-pink-300 flex flex-col"
                    >
                        <Coins className="h-8 w-8 mb-2" />
                        <span className="text-xl">Receive 20 Coins</span>
                    </Button>
                    <Button 
                        onClick={() => handleGlindaAction('item')} 
                        className="h-auto py-6 bg-indigo-700 hover:bg-indigo-600 border-2 border-indigo-300 flex flex-col"
                    >
                        <Gift className="h-8 w-8 mb-2" />
                        <span className="text-xl">Receive Magic Bubble</span>
                    </Button>
                </div>
            </div>
        </DialogContent>
      </Dialog>

      {/* NEW: Item Discard Dialog */}
      <Dialog open={showItemDiscardDialog} onOpenChange={setShowItemDiscardDialog}>
        <DialogContent className="bg-slate-900 border-4 border-red-500 text-white">
            <DialogHeader><DialogTitle className="text-2xl text-center text-red-400">Inventory Full!</DialogTitle></DialogHeader>
            <div className="text-center space-y-4">
                <p>You can only carry {MAX_ITEMS} items. Choose an item to <strong>DISCARD</strong>:</p>
                <div className="p-4 bg-slate-800 rounded-lg border border-slate-600 mb-4 flex items-center justify-center gap-3">
                    <span className="text-3xl">{pendingNewItem?.emoji}</span>
                    <span className="font-bold">{pendingNewItem?.name}</span>
                    <Badge>New</Badge>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <Button variant="destructive" className="col-span-2 h-auto py-3 bg-red-900/50 border-2 border-red-500 hover:bg-red-800" onClick={() => confirmItemSwap('NEW')}>
                        <Trash2 className="mr-2 h-5 w-5"/> Discard New Item
                    </Button>
                    {(playerItems[currentPlayer.id] || []).map(item => (
                        <Button key={item.id} variant="outline" className="h-auto py-4 flex flex-col gap-1 border-slate-500 hover:bg-slate-800 hover:border-red-400" onClick={() => confirmItemSwap(item.id)}>
                            <span className="text-2xl">{item.emoji}</span><span className="text-xs">{item.name}</span>
                        </Button>
                    ))}
                </div>
            </div>
        </DialogContent>
      </Dialog>

      {/* Shop Dialog */}
      <Dialog open={showShopDialog} onOpenChange={setShowShopDialog}>
        <DialogContent className="bg-[#0d1120] border-4 border-green-400 text-white max-w-2xl rounded-3xl shadow-2xl">
          <div className="flex justify-center -mt-10"><div className="w-32 h-32 rounded-full border-4 border-green-300 shadow-xl flex items-center justify-center bg-slate-900 animate-bounce-slow"><div className="text-6xl">🛒</div></div></div>
          <DialogHeader><DialogTitle className="text-4xl font-extrabold text-center mt-4 flex items-center justify-center gap-3">🛒 Item Shop</DialogTitle></DialogHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 px-2">
            {[...ITEMS, ...(roundNumber >= 5 ? [GOLDEN_PIPE] : [])].map(item => (
              <div key={item.id} onClick={() => buyItemFromShop(currentPlayer.id, item)} className="cursor-pointer p-6 rounded-2xl bg-slate-800 border-2 border-slate-600 hover:border-green-400 hover:shadow-[0_0_20px_3px_rgba(34,197,94,0.5)] hover:scale-[1.03] transition-all shadow-md flex flex-col gap-2">
                <div className="flex items-center gap-4"><div className="text-4xl">{item.emoji}</div><div className="text-2xl font-bold">{item.name}</div></div>
                <p className="text-sm opacity-70 pl-[3.8rem] mt-1">{item.description}</p>
                <div className="mt-auto pl-[3.8rem]"><span className="inline-block bg-green-600 px-4 py-1 rounded-lg text-sm font-extrabold shadow-md">{item.price} coins</span></div>
              </div>
            ))}
          </div>
          <Button onClick={resumeAfterShop}>Exit Shop</Button>
        </DialogContent>
      </Dialog>

      {/* Star Dialog */}
      <Dialog open={showStarDialog} onOpenChange={setShowStarDialog}>
        <DialogContent className="bg-yellow-600 border-4 border-yellow-400">
          <DialogHeader><DialogTitle className="text-2xl text-center text-white flex items-center justify-center gap-2"><Star className="w-6 h-6" /> Star Found!</DialogTitle></DialogHeader>
          <div className="space-y-6 py-4">
            <p className="text-xl text-center text-white font-semibold">You found a star! Price: {STAR_PRICE} coins.</p>
            <div className="grid grid-cols-2 gap-4">
              <Button onClick={() => buyStar(1)} className="bg-white text-yellow-600 text-lg py-6 font-bold" disabled={currentPlayer.coins < STAR_PRICE}>Buy 1 Star ({STAR_PRICE})</Button>
              {currentPlayer.coins >= (STAR_PRICE * 2) && (
                  <Button onClick={() => buyStar(2)} className="bg-gradient-to-r from-yellow-300 to-orange-400 text-white text-lg py-6 font-bold border-2 border-white">Buy 2 Stars ({STAR_PRICE * 2})</Button>
              )}
              <Button onClick={() => { setShowStarDialog(false); if (starContext.mode === "pass") { setStarContext({ mode: null }); setGamePhase("moving"); setTimeout(() => moveOneStep(), 200); } else { setStarContext({ mode: null }); } }} className="bg-gray-600 text-white text-lg py-6 font-bold col-span-2">Pass</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Minigame Dialogs */}
      <Dialog open={showMiniGameDialog}>
        <DialogContent className="bg-blue-700 border-4 border-blue-400">
          <DialogHeader><DialogTitle className="text-2xl text-center text-white">🎮 Choose a Minigame</DialogTitle></DialogHeader>
          <MiniGameHub
            usedCategories={usedMiniGameCategories}
            onSelect={(cell) => {
              setUsedMiniGameCategories(prev => [...prev, cell.category]);
              if (cell.category === "Arte") setActiveMiniGame("ARTE");
              if (cell.category === "Matematica") setActiveMiniGame("MATEMATICA");
              if (cell.category === "Logica") setActiveMiniGame("LOGICA");
              if (cell.category === "Lingua Straniera") setActiveMiniGame("LINGUA");
              if (cell.category === "Intrattenimento") setActiveMiniGame("INTRATTENIMENTO");
              if (cell.category === "SocioPolitica") setActiveMiniGame("POLITICA");
              if (cell.category === "Geografia") setActiveMiniGame("GEOGRAFIA");
              if (cell.category === "Gambling") setActiveMiniGame("GAMBLING");
              if (cell.category === "Matematica Avanzata") setActiveMiniGame("AVANZATA");
              if (cell.category === "Dizionario") setActiveMiniGame("DIZIONARIO");
              setShowMiniGameDialog(false);
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Active Minigame Overlays */}
      <Dialog open={activeMiniGame === "ARTE"}><DialogContent className="p-0 bg-slate-900 border-4 border-blue-500 rounded-xl max-w-[95vw] max-h-[90vh] h-[90vh] w-[95vw] overflow-hidden"><MiniGameArte onFinish={(coins) => { setActiveMiniGame(null); closeMiniGame(); }} /></DialogContent></Dialog>
      <Dialog open={activeMiniGame === "MATEMATICA"}><DialogContent className="p-0 bg-slate-900 border-4 border-blue-500 rounded-xl max-w-[95vw] max-h-[90vh] h-[90vh] w-[95vw] overflow-hidden"><MiniGameMatematica onFinish={(coins) => { setActiveMiniGame(null); closeMiniGame(); }} /></DialogContent></Dialog>
      <Dialog open={activeMiniGame === "LOGICA"}><DialogContent className="p-0 bg-slate-900 border-4 border-blue-500 rounded-xl max-w-[95vw] max-h-[90vh] h-[90vh] w-[95vw] overflow-hidden"><MiniGameParlor onFinish={(coins) => { setActiveMiniGame(null); closeMiniGame(); }} /></DialogContent></Dialog>
      <Dialog open={activeMiniGame === "LINGUA"}><DialogContent className="p-0 bg-slate-900 border-4 border-blue-500 rounded-xl max-w-[95vw] max-h-[90vh] h-[90vh] w-[95vw] overflow-hidden"><MiniGameLinguaStraniera onFinish={(coins) => { setActiveMiniGame(null); closeMiniGame(); }} /></DialogContent></Dialog>
      <Dialog open={activeMiniGame === "INTRATTENIMENTO"}><DialogContent className="p-0 bg-slate-900 border-4 border-blue-500 rounded-xl max-w-[95vw] max-h-[90vh] h-[90vh] w-[95vw] overflow-hidden"><MiniGameIntrattenimento onFinish={(coins) => { setActiveMiniGame(null); closeMiniGame(); }} /></DialogContent></Dialog>
      <Dialog open={activeMiniGame === "POLITICA"}><DialogContent className="p-0 bg-slate-900 border-4 border-blue-500 rounded-xl max-w-[95vw] max-h-[90vh] h-[90vh] w-[95vw] overflow-hidden"><MiniGameSocioPolitica players={players} onFinish={(coins) => { setActiveMiniGame(null); closeMiniGame(); }} /></DialogContent></Dialog>
      <Dialog open={activeMiniGame === "GEOGRAFIA"}><DialogContent className="p-0 bg-slate-900 border-4 border-blue-500 rounded-xl max-w-[95vw] max-h-[90vh] h-[90vh] w-[95vw] overflow-hidden"><MiniGameGeografia players={players} onFinish={(coins) => { setActiveMiniGame(null); closeMiniGame(); }} /></DialogContent></Dialog>
      <Dialog open={activeMiniGame === "GAMBLING"}><DialogContent className="p-0 bg-slate-900 border-4 border-blue-500 rounded-xl max-w-[95vw] max-h-[90vh] h-[90vh] w-[95vw] overflow-hidden"><MiniGamePerudo players={players} onFinish={(coins) => { setActiveMiniGame(null); closeMiniGame(); }} /></DialogContent></Dialog>
      <Dialog open={activeMiniGame === "AVANZATA"}><DialogContent className="p-0 bg-slate-900 border-4 border-blue-500 rounded-xl max-w-[95vw] max-h-[90vh] h-[90vh] w-[95vw] overflow-hidden"><MiniGameMatematicaAvanzata players={players} onFinish={(coins) => { setActiveMiniGame(null); closeMiniGame(); }} /></DialogContent></Dialog>
      <Dialog open={activeMiniGame === "DIZIONARIO"}><DialogContent className="p-0 bg-slate-900 border-4 border-blue-500 rounded-xl max-w-[95vw] max-h-[90vh] h-[90vh] w-[95vw] overflow-hidden"><MiniGameDizionario players={players} onFinish={(coins) => { setActiveMiniGame(null); closeMiniGame(); }} /></DialogContent></Dialog>
    </div>
  );
};

export default MarioParty2D;