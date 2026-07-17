import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Crown, Star, AlertTriangle, Lightbulb, ArrowRight, Eye, BarChart } from 'lucide-react';
import { useGame } from '@/context/GameContext';
import { useNavigate } from 'react-router-dom';
import PlayerScore from './PlayerScore';

const CATEGORIES = ['Bestemmie', 'Cavalli Magici', 'Taylor', 'Alcohol', 'YU-GI-OH', 'Giochi da Tavolo'];

const QUESTIONS_DATA = {
  'Bestemmie': {
    100: { question: 'Quando risorge ER DUX come esulti?', answer: 'Viva il fascio cristo incenerito', hint: <div className="text-8xl text-center">🎉 🏴 ✝️ ⚱️</div>, wordLength: '4 il 6 6 10', isBonus: false, difficulty: 8},
    200: { question: 'Un maschio prende un 6 in matematica, cosa dice?', answer: 'Ciucciamelo Gesù Impiccato', hint: <div className="text-8xl text-center">🍼 ✝️ 🪢</div>, wordLength: "11 4 9", isBonus: false, difficulty: 7 },
    300: { question: 'Io sono 🐷', answer: 'Peppa la Porca', hint: 'È BRITISH e veste di rosso in italiano veneto', wordLength: "5 la 5", isBonus: true, difficulty: 6 },
    400: { question: 'Declina: Non ho voglia', answer: 'Madonna Che Sbatta', hint: 'Invoca la grande madre', wordLength: "7 3 6", isBonus: false, difficulty: 5 },
    500: { question: 'Quando si sbatte il mignolino contro il comodino cosa si dice?', answer: 'Dio Porco', hint: 'Inverti il canonico', wordLength: "3 5", isBonus: false, difficulty: 4 },
  },
  'Cavalli Magici': {
    100: { question: "Quale elemento naturale rappresenta un unicorno?", answer: "Arcobaleno", hint: "Pentola d'oro", wordLength: "10", isBonus: false, difficulty: 2 },
    200: { question: 'Come si chiama il cavallo magico con il corno?', answer: 'Unicorno', hint: '1 + corno', wordLength: "8", isBonus: false, difficulty: 1},
    300: { question: 'In My Little Pony quali tipi di cavalli esistono? (Almeno 4)', answer: "Pony | Pegaso | Unicorno | Alicorno", hint: "4 alla chiamata risponderanno: uno figlio del puro nome terrestre, uno figlio dell'aria, uno figlio della magia e uno che sembra uscito avente l'aria invece che il one del terzo", wordLength: "4 | 6 | 8 | 8", isBonus: true, difficulty: 10 },
    400: { question: "Come si chiama l'animale mitologico composto dal corpo di cavallo, coda marina e zoccoli palmati?", answer: 'Ippocampo', hint: "Ha anche il nome di una parte nel sistema nervoso (Ricordati dall'amante degli animali)", wordLength: 9, isBonus: false, difficulty: 9 },
    500: { question: 'Cosa influenza il sangue di unicorno nel mondo di Harry Potter se bevuto?', answer: 'Vita', hint: 'Mors tua, ...', wordLength: 4, isBonus: false, difficulty: 3 },
  },
  'Taylor': {
    100: { question: 'Quanti album ha pubblicato Taylor finora in studio?', answer: "12", hint: 'Jesus Bros', wordLength: "2", isBonus: false, difficulty: 6 },
    200: { question: 'Il primo fidanzato pubblico di Taylor?', answer: 'Joe Jonas', hint: 'Il cognome è da un gruppo musicale di fratelli in Camp Rock', wordLength: "3 5", isBonus: false, difficulty: 5 },
    300: { question: 'Come si chiama il primo album di Taylor (Non quello dato dai fan 😛) e il genere musicale?', answer: 'Taylor Swift Country', hint: 'Egocentrismo nel far west', wordLength: "6 5 7", isBonus: true, difficulty: 4 },
    400: { question: "L'album preferito del Fart di Taylor?", answer: 'Midnights', hint: 'I topi ballano a quelle ore', wordLength: "9", isBonus: false, difficulty: 3},
    500: { question: 'Quanti anni ha Taylor?', answer: "36", hint: 'È nata il 13 dicembre del 1989', wordLength: "2", isBonus: false, difficulty: 2},
  },
  'Alcohol': {
    100: { question: 'Un medicinale a base di miele, zucchero e scotch.', answer: 'Penicillin', hint: 'Piacciono tanto agli arcobalenati maschili soprattutto quelli tranquilli e dentro', wordLength: 10, isBonus: false, difficulty: 7},
    200: { question: 'Gin + Vermount + succo lime + lamponi = ?', answer: 'Clover Club', hint: 'Prima regola del ... Non parlate mai dei folletti.', wordLength: "6 4", isBonus: false, difficulty: 6},
    300: { question: 'Una sua variante è il Gibson', answer: 'Martini', hint: 'Signor Stark cosa desidera?', wordLength: 7, isBonus: true, difficulty: 5},
    400: { question: 'Il cocktail cubano con menta e lime?', answer: 'Mojito', hint: 'Alla Cav piace', wordLength: 6, isBonus: false, difficulty: 4},
    500: { question: 'Ho il nome di una città russa, ma sono americano. Chi sono?', answer: 'Moscow Mule', hint: 'Sono anche un somaro a scuola.', wordLength: "6 4", isBonus: false, difficulty: 3},
  },
  'YU-GI-OH': {
    100: { question: "Nomina i tipi di carte presenti nel deck enunciandone il colore", answer: 'Giallo Marrone Verde Viola Azzurra', hint: 'Normale, Con Effetto, Magia, Trappola, Rituale', wordLength: "6 7 5 5 7", isBonus: false, difficulty: 7 },
    200: { question: 'Che tipo di carta magia è Tifone Spaziale Mistico?', answer: 'Rapida', hint: 'Può essere giocata durante la Battle Phase nel proprio turno, quindi è veloce', wordLength: 6, isBonus: false, difficulty: 3 },
    300: { question: "Elenca tutti i modi per vincere a yu-gi-oh. Per rispondere dire cosa viene influenzato non l'azione. Esempio: Per partire con la macchina devo girare la chiave, quindi dirò chiave", answer: 'Life Points | Deck | Exodia', hint: 'Quando il vaso di Pandora fu svuotato, la maledizione la colpì facendola morire, ma riunendo le parti del corpo avrebbe invece trionfato', wordLength: "4 6 | 4 | 6", isBonus: true, difficulty: 10 },
    400: { question: "Se io voglio evocare un mostro di livello 10 dalla mano, che non ha condizioni particolari di evocazioni a livello di restrizioni, posso evocarlo nei seguenti casi: 1) 2 mostri di livello 4 2) 1 mostro di livello 8 3) 2 mostri di livello 8 4) 3 mostri di livello 4, 5 e 6. Dilli nel caso in cui la carta sia un mostro normale o con effetto e nel caso di un mostro rituale. Considerare il caso in cui i mostri siano già sul terreno, la carta magia rituale già posizionata e l'unica carta in mano quella che vuoi evocare. Tutti i mostri devono essere usati per l'evocazione per avere un sì altrimenti è no.", answer: "SNSN | NNSN", hint: "Ad un certo punto sono così forte da valere doppio", wordLength: "4 | 4", isBonus: false, difficulty: 8 },
    500: { question: "Attributo e Tipo di Drago Bianco Occhi Blu", answer: 'Luce Drago', hint: "Se il Fart fosse una Winx che attributo sarebbe?", wordLength: "4 5", isBonus: false, difficulty: 2 },
  },
  'Giochi da Tavolo': {
    100: { question: "Il gioco preferito di Donald Trump e dell'America?", answer: 'Monopoly', hint: 'Capitalismo', wordLength: 8, isBonus: false, difficulty: 1 },
    200: { question: "In Power Hungry Pets, con quali numeri puoi sconfiggere una persona che ha il re gatto, escluso che con il Re Gatto stesso?", answer: '015', hint: 'Indovina, forzato, per definizione', wordLength: 3, isBonus: false, difficulty: 10 },
    300: { question: "Enuncia i bonus di armate in Risiko se possiedi l'intero continente nel seguente ordine: Nord America, Europa, Asia, Oceania, Africa, Sud America", answer: '557232', hint: 'Le cifre usate sono 2, 3, 5 e 7', wordLength: 6, isBonus: true, difficulty: 10 },
    400: { question: 'Qual è il nome del gioco da tavolo in cui i giocatori devono costruire ferrovie attraverso gli Stati Uniti?', answer: 'Ticket to Ride', hint: 'Per me è Ticket On the Train', wordLength: "6 2 4", isBonus: false, difficulty: 1 },
    500: { question: "Quale personaggio di Unmatched ha 16 di vita, Melee e movimento 3?", answer: 'Bloody Mary', hint: "Il suo potere speciale riguarda avere un'azione in più con una determinata condizione", wordLength: "6 4", isBonus: false, difficulty: 10 },
  },
};

const generateQuestions = () => {
  const questions = [];
  const values = [100, 200, 300, 400, 500];

  CATEGORIES.forEach((category, catIndex) => {
    values.forEach((value, valIndex) => {
      const questionData = QUESTIONS_DATA[category][value];
      questions.push({
        id: `${catIndex}-${valIndex}`,
        category,
        value,
        question: questionData.question,
        answer: questionData.answer,
        hint: questionData.hint,
        wordLength: questionData.wordLength,
        isBonus: questionData.isBonus,
        isUsed: false,
        difficulty: questionData.difficulty, // Ensure difficulty is passed
      });
    });
  });

  return questions;
};

export default function GameBoard() {
  const { players, updatePlayerScore } = useGame();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState(generateQuestions());
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [answerRevealed, setAnswerRevealed] = useState(false);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  
  // Game Logic States
  const [hintUsed, setHintUsed] = useState(false);
  const [currentValue, setCurrentValue] = useState(0);
  const [allQuestionsComplete, setAllQuestionsComplete] = useState(false);

  // Check if all questions are completed
  useEffect(() => {
    const allUsed = questions.length > 0 && questions.every((q) => q.isUsed);
    setAllQuestionsComplete(allUsed);
  }, [questions]);

  // Handle selecting a question
  const handleQuestionClick = (question) => {
    if (question.isUsed) return;

    setSelectedQuestion(question);
    setAnswerRevealed(false);
    setHintUsed(false);
    setCurrentValue(question.value); // Initialize value

    // Mark question as used immediately upon opening
    setQuestions((prev) => prev.map((q) => (q.id === question.id ? { ...q, isUsed: true } : q)));
  };

  const handleUseHint = () => {
    setHintUsed(true);
    // Halve the value
    setCurrentValue((prev) => Math.floor(prev / 2));
  };

  const handleRevealAnswer = () => {
    setAnswerRevealed(true);
  };

  const handleDone = () => {
    setSelectedQuestion(null);
    // Rotate player
    setCurrentPlayerIndex((prev) => (players.length > 0 ? (prev + 1) % players.length : 0));
  };

  const handleProceedToScenarios = () => {
    localStorage.setItem('scenario2Unlocked', 'true');
    navigate('/scenarios');
  };

  return (
    <div className="min-h-screen relative overflow-hidden p-6">
      <div className="particles" />
      <div className="relative z-10 container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Crown className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold aurora-text">Mission Preparation</h1>
          </div>

          {/* Player Scores - Kept here for global view */}
         <Card className="cosmic-glass border-secondary/30 mb-6">
          <CardContent className="pt-6">
            <PlayerScore
              players={players}
              currentPlayerIndex={currentPlayerIndex}
              onScoreUpdate={updatePlayerScore}
              showPopover={true}
            />
          </CardContent>
        </Card>
      </div>

        {/* Game Board */}
        <Card className="cosmic-glass border-primary/30 mb-6">
          <CardHeader>
            <CardTitle className="text-center text-2xl text-foreground">On-board Exam</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-6 gap-2">
              {CATEGORIES.map((category) => (
                <div key={category} className=" bg-secondary text-primary-foreground p-4 text-center font-bold rounded-lg shadow-lg">
                  {category}
                </div>
              ))}
              {[100,200,300,400,500].map((value) =>
                CATEGORIES.map((category, catIndex) => {
                  const question = questions.find((q) => q.category === category && q.value === value);
                  return (
                    <Button
                      key={`${catIndex}-${value}`}
                      variant={question?.isUsed ? 'hero' : 'default'}
                      size="lg"
                      className={`h-20 text-xl font-bold relative bg-primary/80 text-primary-foreground hover:bg-primary ${
                        question?.isUsed ? 'opacity-30 cursor-not-allowed' : 'hover:scale-105 transform transition-all'
                      }`}
                      onClick={() => question && handleQuestionClick(question)}
                      disabled={question?.isUsed}
                    >
                      {value}
                    </Button>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>

        {/* Mission Complete Button */}
        {allQuestionsComplete && (
          <Card className="cosmic-glass border-primary/50 shadow-glow-primary">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold aurora-text">Game Complete!</h2>
                <Button
                  onClick={handleProceedToScenarios}
                  variant="hero"
                  size="lg"
                  className="gap-2 mt-6"
                >
                  Next Scenario
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Question Dialog */}
        <Dialog open={!!selectedQuestion} modal>
          <DialogContent
            className="max-w-6xl bg-slate-900 backdrop-blur-lg border-2 border-primary/50"
            onInteractOutside={(e) => e.preventDefault()}
          >
            
            <DialogHeader>
              <DialogTitle className="flex items-center justify-between text-white">
                <span className="text-2xl">
                  {selectedQuestion?.category}
                </span>
                
                {/* Points and Difficulty */}
                <div className="flex gap-2">
                    <Badge variant="outline" className="text-lg border-2 border-slate-500 bg-slate-800 text-slate-300">
                        Difficulty: {selectedQuestion?.difficulty}/10
                    </Badge>
                    <Badge className={`text-lg border-2 ${hintUsed ? 'bg-amber-500/20 text-amber-400 border-amber-400' : 'bg-primary/20 text-primary border-primary'}`}>
                        Points: {currentValue}
                    </Badge>
                </div>
              </DialogTitle>
            </DialogHeader>
                
            <div className="space-y-6 py-4">
              {/* Question */}
              <div className="bg-slate-800 p-6 rounded-lg border-2 border-primary/50">
                <p className="text-xl font-semibold text-white">{selectedQuestion?.question}</p>
              </div>

              {/* Info & Hint Section (Visible if Hint Used or Answer Revealed) */}
              {(hintUsed || answerRevealed) && (
                <div className="bg-slate-800/50 p-4 rounded-lg border border-amber-500/30">
                    <p className="text-xl text-gray-300 mb-2">Word Length: <span className="font-mono text-amber-300 text-xl">{selectedQuestion?.wordLength}</span></p>
                    <div className="mt-2">
                        <span className="text-xl font-bold text-amber-500 uppercase">Hint:</span>
                        <div className="text-xl text-white mt-1">{selectedQuestion?.hint}</div>
                    </div>
                </div>
              )}

              {/* Answer Display */}
              {answerRevealed && (
                 <div className="bg-slate-800 p-6 rounded-lg border-2 border-green-500/50 text-center animate-in fade-in zoom-in duration-300">
                    <p className="text-sm text-gray-400 mb-2 uppercase tracking-widest">Answer</p>
                    <p className="text-3xl font-bold text-white tracking-wider">{selectedQuestion?.answer}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 justify-center">
                {!answerRevealed ? (
                  <>
                    <Button 
                        onClick={handleUseHint} 
                        disabled={hintUsed}
                        className="h-14 px-8 text-lg font-bold bg-amber-600 hover:bg-amber-700 text-white border-2 border-amber-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Lightbulb className="w-5 h-5 mr-2" />
                        {hintUsed ? 'Hint Revealed' : 'Reveal Hint (Points ÷ 2)'}
                    </Button>

                    <Button 
                        onClick={handleRevealAnswer} 
                        className="h-14 px-8 text-lg font-bold bg-blue-600 hover:bg-blue-700 text-white border-2 border-blue-500"
                    >
                        <Eye className="w-5 h-5 mr-2" />
                        Reveal Answer
                    </Button>
                  </>
                ) : (
                  <Button 
                    onClick={handleDone} 
                    className="w-full h-14 text-xl font-bold bg-green-600 hover:bg-green-700 text-white border-2 border-green-500 shadow-lg shadow-green-900/20"
                  >
                    Next Question <ArrowRight className="w-6 h-6 ml-2" />
                  </Button>
                )}
              </div>

              {/* Player Score - Kept inside modal for manual point assignment */}
              <div className="mt-6 pt-6 border-t border-slate-700">
                  <p className="text-center text-sm text-gray-400 mb-3">Manually assign <span className="text-white font-bold">{currentValue}</span> points to the winner:</p>
                  <PlayerScore
                    players={players}
                    currentPlayerIndex={currentPlayerIndex}
                    onScoreUpdate={updatePlayerScore}
                    showPopover={false} // Inline mode
                  />
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}