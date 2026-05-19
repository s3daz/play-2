import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Brain, 
  Phone, 
  Users, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  ChevronRight,
  Calculator,
  Zap,
  FlaskConical,
  Dna,
  HelpCircle,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PRIZES, QUESTIONS, SAFETY_LEVELS } from './data/questions';
import { Category, GameState, Question } from './types';

// Helper to format currency
const formatMoney = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
};

const CATEGORY_ICONS: Record<Category, React.ReactNode> = {
  Mathematics: <Calculator className="w-5 h-5" />,
  Physics: <Zap className="w-5 h-5" />,
  Chemistry: <FlaskConical className="w-5 h-5" />,
  Biology: <Dna className="w-5 h-5" />,
  General: <HelpCircle className="w-5 h-5" />
};

export default function App() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'gameOver' | 'won'>('start');
  const [currentLevel, setCurrentLevel] = useState(0);
  const [lifelines, setLifelines] = useState({
    fiftyFifty: true,
    askAI: true,
    phoneAFriend: true,
    askAudience: true
  });
  const [gameQuestions, setGameQuestions] = useState<Question[]>(QUESTIONS);
  const [selectedCategories, setSelectedCategories] = useState<Category[]>(['Mathematics', 'Physics', 'Chemistry', 'Biology']);
  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [audienceData, setAudienceData] = useState<number[] | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [removedOptions, setRemovedOptions] = useState<number[]>([]);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('billionaire_highscore');
    return saved ? parseInt(saved) : 0;
  });

  const [walkedAwayAmount, setWalkedAwayAmount] = useState<number | null>(null);

  const currentQuestion = useMemo(() => gameQuestions[currentLevel] || QUESTIONS[0], [currentLevel, gameQuestions]);
  const currentPrize = currentLevel > 0 ? PRIZES[currentLevel - 1] : 0;
  const safePrize = useMemo(() => {
    if (currentLevel === 0) return 0;
    // Find the highest safe level reached
    const reachedSafetyLevels = SAFETY_LEVELS.filter(level => level <= currentLevel);
    if (reachedSafetyLevels.length === 0) return 0;
    const lastSafeLevel = Math.max(...reachedSafetyLevels);
    return PRIZES[lastSafeLevel - 1];
  }, [currentLevel]);

  const startGame = () => {
    // Filter questions based on selected categories
    const filtered = QUESTIONS.filter(q => selectedCategories.includes(q.category));
    
    // If we have fewer than 30, we'll repeat or just use what we have
    // but the user expects a 30-step ladder. 
    // We'll pad it if necessary by sorting by difficulty
    const finalPool = [...filtered].sort((a, b) => a.difficulty - b.difficulty);
    
    if (finalPool.length === 0) {
      alert("Please select at least one category!");
      return;
    }

    setGameQuestions(finalPool);
    setGameState('playing');
    setCurrentLevel(0);
    setLifelines({ fiftyFifty: true, askAI: true, phoneAFriend: true, askAudience: true });
    setSelectedOption(null);
    setIsAnswerRevealed(false);
    setRemovedOptions([]);
    setAiResponse(null);
    setAudienceData(null);
    setWalkedAwayAmount(null);
  };

  const handleWalkAway = () => {
    setWalkedAwayAmount(currentPrize);
    setGameState('gameOver');
    if (currentPrize > highScore) {
      setHighScore(currentPrize);
      localStorage.setItem('billionaire_highscore', currentPrize.toString());
    }
  };

  const handleOptionClick = (index: number) => {
    if (isAnswerRevealed || removedOptions.includes(index)) return;
    setSelectedOption(index);
  };

  const checkAnswer = useCallback(() => {
    if (selectedOption === null) return;

    setIsAnswerRevealed(true);

    setTimeout(() => {
      if (selectedOption === currentQuestion.correctAnswer) {
        if (currentLevel === gameQuestions.length - 1 || currentLevel === 29) {
          setGameState('won');
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
          });
        } else {
          // Correct answer
          confetti({
            particleCount: 20,
            spread: 40,
            origin: { y: 0.8 },
            gravity: 1.5,
            ticks: 50,
            colors: ['#eab308', '#ffffff', '#3b82f6']
          });
          
          setTimeout(() => {
            setCurrentLevel(prev => prev + 1);
            setSelectedOption(null);
            setIsAnswerRevealed(false);
            setRemovedOptions([]);
            setAiResponse(null);
            setAudienceData(null);
          }, 1500);
        }
      } else {
        // Wrong answer
        setGameState('gameOver');
        setWalkedAwayAmount(null); // Indicates they lost and got safe prize
        const finalScore = safePrize;
        if (finalScore > highScore) {
          setHighScore(finalScore);
          localStorage.setItem('billionaire_highscore', finalScore.toString());
        }
      }
    }, 1500);
  }, [selectedOption, currentQuestion, currentLevel, safePrize, highScore]);

  const useFiftyFifty = () => {
    if (!lifelines.fiftyFifty || isAnswerRevealed) return;
    
    const correct = currentQuestion.correctAnswer;
    const others = [0, 1, 2, 3].filter(i => i !== correct);
    const toRemove = others.sort(() => Math.random() - 0.5).slice(0, 2);
    
    setRemovedOptions(toRemove);
    setLifelines(prev => ({ ...prev, fiftyFifty: false }));
  };

  const useAskAI = async () => {
    if (!lifelines.askAI || isAnswerRevealed) return;
    
    setIsLoadingAI(true);
    setLifelines(prev => ({ ...prev, askAI: false }));

    try {
      const response = await fetch('/api/lifeline/ask-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestion.text,
          options: currentQuestion.options,
          category: currentQuestion.category
        })
      });
      const data = await response.json();
      setAiResponse(data.text);
    } catch (error) {
      setAiResponse("I'm sorry, I'm having trouble connecting to the AI brain right now. But I think the answer is quite scientific!");
    } finally {
      setIsLoadingAI(false);
    }
  };

  const usePhoneAFriend = () => {
    if (!lifelines.phoneAFriend || isAnswerRevealed) return;
    
    setLifelines(prev => ({ ...prev, phoneAFriend: false }));
    const accuracy = 0.8 - (currentLevel * 0.02); // Friends get dumber as levels go up
    const isActuallyCorrect = Math.random() < accuracy;
    
    let suggested: number;
    if (isActuallyCorrect) {
      suggested = currentQuestion.correctAnswer;
    } else {
      const others = [0, 1, 2, 3].filter(i => i !== currentQuestion.correctAnswer);
      suggested = others[Math.floor(Math.random() * others.length)];
    }

    const letters = ['A', 'B', 'C', 'D'];
    setAiResponse(`Friend: "Hey! I'm about 70% sure it's ${letters[suggested]}. I remember reading about it in a journal recently."`);
  };

  const useAskAudience = () => {
    if (!lifelines.askAudience || isAnswerRevealed) return;
    
    setLifelines(prev => ({ ...prev, askAudience: false }));
    
    // Simulate audience vote
    const results = [0, 0, 0, 0];
    const correctIdx = currentQuestion.correctAnswer;
    const accuracy = 0.75 - (currentLevel * 0.01); // Audience gets slightly less accurate over time
    
    let total = 100;
    const correctScore = Math.floor(total * accuracy);
    results[correctIdx] = correctScore;
    total -= correctScore;
    
    // Distribute remaining points
    const others = [0, 1, 2, 3].filter(i => i !== correctIdx);
    others.forEach((idx, i) => {
      if (i === others.length - 1) {
        results[idx] = total;
      } else {
        const val = Math.floor(Math.random() * total);
        results[idx] = val;
        total -= val;
      }
    });

    setAudienceData(results);
  };

  const renderStart = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center min-h-screen p-6 text-center bg-[#020512] text-white"
    >
      <div className="relative mb-8">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur-xl opacity-30"
        />
        <div className="relative p-10 bg-[#050B24] rounded-full border-4 border-blue-500 shadow-[0_0_50px_rgba(59,130,246,0.3)]">
          <Trophy className="w-20 h-20 text-yellow-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
        </div>
      </div>
      
      <h1 id="app-title-start" className="text-5xl font-black mb-4 tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-yellow-600 drop-shadow-[0_0_10px_rgba(250,204,21,0.4)]">
        BILLIONAIRE
      </h1>
      <p className="text-blue-200/60 max-w-md mb-8 text-lg font-medium leading-relaxed tracking-wide">
        Mathematics • Physics • Chemistry • Biology
      </p>

      {highScore > 0 && (
        <div className="mb-8 px-6 py-2 bg-blue-900/20 rounded-full border border-blue-500/30">
          <p className="text-xs font-black text-blue-300 uppercase tracking-[0.2em]">
            HIGHEST SCORE: <span className="text-yellow-400">{formatMoney(highScore)}</span>
          </p>
        </div>
      )}

      <button
        onClick={startGame}
        className="group relative px-12 py-5 bg-blue-600/20 hover:bg-blue-600/40 text-blue-100 border-2 border-blue-500 rounded font-black text-xl transition-all shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] uppercase tracking-widest"
      >
        <span className="relative z-10">ENTER THE ARENA</span>
      </button>

      <button
        onClick={() => setIsOptionsOpen(true)}
        className="mt-4 text-blue-400/60 hover:text-blue-400 font-bold uppercase tracking-widest text-xs transition-colors"
      >
        GAME OPTIONS
      </button>

      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 opacity-60">
        {Object.entries(CATEGORY_ICONS).map(([cat, icon]) => (
          <div key={cat} className="flex flex-col items-center px-4 py-3 bg-[#050B24] border border-blue-900/50 rounded min-w-[140px]">
             <div className="text-blue-400">{icon}</div>
             <span className="text-[10px] mt-2 font-black uppercase tracking-[0.2em] text-blue-200">{cat}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );

  const renderGame = () => (
    <div id="game-arena-root" className="grid grid-cols-1 lg:grid-cols-4 h-screen bg-[#020512] text-white overflow-hidden font-sans">
      {/* Question Main Area */}
      <div id="game-main-panel" className="lg:col-span-3 flex flex-col h-full relative p-4 md:p-6 overflow-y-auto">
        <div id="game-header" className="flex justify-between items-center mb-8">
          <div className="flex flex-col">
            <h1 id="app-title-game" className="text-3xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-yellow-600 drop-shadow-[0_0_10px_rgba(250,204,21,0.4)]">
              BILLIONAIRE
            </h1>
            <div className="flex gap-2 mt-2">
              <span id="question-category-badge" className="px-3 py-1 bg-blue-900/40 border border-blue-500/50 rounded-full text-[10px] font-bold tracking-widest text-blue-300 uppercase">
                {currentQuestion.category}
              </span>
              <span id="question-number-badge" className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-[10px] font-bold tracking-widest text-white/60">
                Q: {currentLevel + 1} / 30
              </span>
            </div>
          </div>

          <div id="lifeline-container" className="flex gap-4">
            <button 
              id="lifeline-5050"
              onClick={useFiftyFifty}
              disabled={!lifelines.fiftyFifty || isAnswerRevealed}
              className={`w-14 h-14 rounded-full border-2 transition-all flex items-center justify-center shadow-[0_0_15px_rgba(96,165,250,0.3)] ${
                lifelines.fiftyFifty 
                  ? 'bg-blue-900/50 border-blue-400 hover:bg-blue-400 text-white' 
                  : 'bg-slate-900/20 border-slate-700 text-slate-600 opacity-40 cursor-not-allowed'
              }`}
              title="50:50"
            >
              <span className="text-[10px] font-black">50:50</span>
            </button>
            <button 
              id="lifeline-phone"
              onClick={usePhoneAFriend}
              disabled={!lifelines.phoneAFriend || isAnswerRevealed}
              className={`w-14 h-14 rounded-full border-2 transition-all flex items-center justify-center shadow-[0_0_15px_rgba(96,165,250,0.3)] ${
                lifelines.phoneAFriend 
                  ? 'bg-blue-900/50 border-blue-400 hover:bg-blue-400 text-white' 
                  : 'bg-slate-900/20 border-slate-700 text-slate-600 opacity-40 cursor-not-allowed'
              }`}
              title="Phone a Friend"
            >
              <Phone className="w-6 h-6" />
            </button>
            <button 
              id="lifeline-audience"
              onClick={useAskAudience}
              disabled={!lifelines.askAudience || isAnswerRevealed}
              className={`w-14 h-14 rounded-full border-2 transition-all flex items-center justify-center shadow-[0_0_15px_rgba(96,165,250,0.3)] ${
                lifelines.askAudience 
                  ? 'bg-blue-900/50 border-blue-400 hover:bg-blue-400 text-white' 
                  : 'bg-slate-900/20 border-slate-700 text-slate-600 opacity-40 cursor-not-allowed'
              }`}
              title="Ask the Audience"
            >
              <Users className="w-6 h-6" />
            </button>
            <button 
              id="lifeline-ai"
              onClick={useAskAI}
              disabled={!lifelines.askAI || isAnswerRevealed}
              className={`w-14 h-14 rounded-full border-2 transition-all flex items-center justify-center shadow-[0_0_15px_rgba(96,165,250,0.3)] ${
                lifelines.askAI 
                  ? 'bg-blue-900/50 border-blue-400 hover:bg-blue-400 text-white' 
                  : 'bg-slate-900/20 border-slate-700 text-slate-600 opacity-40 cursor-not-allowed'
              }`}
              title="Ask Gemini AI"
            >
              <Brain className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div id="question-box-wrapper" className="flex-1 flex flex-col justify-center items-center max-w-4xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentLevel}
              id={`question-container-${currentLevel}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full py-4"
            >
              <div id="question-text-area" className="relative py-8 md:py-10 border-y-2 border-blue-500/60 bg-gradient-to-r from-transparent via-blue-900/20 to-transparent text-center mb-10">
                {/* Diamond Accent Points */}
                <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rotate-45 bg-[#020512] border-2 border-blue-500 shadow-[0_0_10px_#3b82f6]"></div>
                <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-4 h-4 rotate-45 bg-[#020512] border-2 border-blue-500 shadow-[0_0_10px_#3b82f6]"></div>
                
                <h2 id="current-question-text" className="relative text-xl md:text-2xl font-medium px-4 leading-relaxed max-w-3xl mx-auto">
                  {currentQuestion.text}
                </h2>
              </div>

              <div id="options-grid" className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 w-full">
                {currentQuestion.options.map((option, index) => {
                  const letter = ['A', 'B', 'C', 'D'][index];
                  const isCorrect = isAnswerRevealed && index === currentQuestion.correctAnswer;
                  const isWrong = isAnswerRevealed && selectedOption === index && index !== currentQuestion.correctAnswer;
                  const isSelected = selectedOption === index && !isAnswerRevealed;
                  const isHidden = removedOptions.includes(index);

                  return (
                    <div key={index} id={`option-wrapper-${index}`} className="relative group">
                      <button
                        id={`option-button-${index}`}
                        onClick={() => handleOptionClick(index)}
                        disabled={isAnswerRevealed || isHidden}
                        className={`
                          w-full p-4 border-2 text-left transition-all duration-200 flex items-center relative z-10
                          ${isHidden ? 'opacity-0 cursor-default pointer-events-none' : 'opacity-100'}
                          ${isSelected ? 'border-yellow-500 bg-yellow-500/20' : ''}
                          ${isCorrect ? 'border-green-400 bg-green-500/30' : ''}
                          ${isWrong ? 'border-red-500 bg-red-500/30' : ''}
                          ${!isSelected && !isCorrect && !isWrong ? 'border-blue-500/50 bg-[#050B24] hover:bg-blue-600/10' : ''}
                        `}
                      >
                        <span className={`font-black mr-4 italic transition-colors ${isSelected || isCorrect || isWrong ? 'text-white' : 'text-yellow-400'}`}>
                          {letter}:
                        </span>
                        <span className="text-base font-medium">{option}</span>
                        {isCorrect && <CheckCircle2 className="ml-auto w-5 h-5 text-green-400 drop-shadow-[0_0_5px_#4ade80]" />}
                        {isWrong && <XCircle className="ml-auto w-5 h-5 text-red-400 drop-shadow-[0_0_5px_#f87171]" />}
                      </button>
                      
                      {/* Side Accents for buttons */}
                      {!isHidden && (
                        <>
                          <div className={`absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 z-20 transition-all ${isSelected ? 'bg-yellow-500 shadow-[0_0_10px_#eab308]' : isCorrect ? 'bg-green-400 shadow-[0_0_10px_#4ade80]' : isWrong ? 'bg-red-500 shadow-[0_0_10px_#ef4444]' : 'bg-blue-500 shadow-[0_0_8px_#3b82f6]'}`}></div>
                          <div className={`absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 z-20 transition-all ${isSelected ? 'bg-yellow-500 shadow-[0_0_10px_#eab308]' : isCorrect ? 'bg-green-400 shadow-[0_0_10px_#4ade80]' : isWrong ? 'bg-red-500 shadow-[0_0_10px_#ef4444]' : 'bg-blue-500 shadow-[0_0_8px_#3b82f6]'}`}></div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

              <div id="footer-actions" className="mt-10 flex justify-center gap-6">
                {selectedOption !== null && !isAnswerRevealed && (
                  <motion.button
                    id="lock-it-in-button"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={checkAnswer}
                    className="px-12 py-3 border-4 border-yellow-500 bg-yellow-500/20 text-white font-black hover:bg-yellow-500/40 transition-all uppercase tracking-[0.3em] text-base shadow-[0_0_30px_rgba(234,179,8,0.3)]"
                  >
                    FINAL ANSWER?
                  </motion.button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* AI/Friend Feedback Overlay */}
        <AnimatePresence>
          {(aiResponse || isLoadingAI || audienceData) && (
            <motion.div 
              id="lifeline-feedback-overlay"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="absolute bottom-6 left-6 right-6 md:left-10 md:right-10 bg-[#050B24]/95 backdrop-blur-md border border-blue-500/30 p-8 rounded shadow-2xl z-20"
            >
              <div className="flex items-start gap-6">
                <div className="bg-blue-600/30 p-4 border border-blue-400/50 rounded-full text-blue-400">
                   {isLoadingAI ? <RotateCcw className="w-8 h-8 animate-spin" /> : audienceData ? <Users className="w-8 h-8" /> : <Brain className="w-8 h-8" />}
                </div>
                <div className="flex-1">
                  <h4 className="font-black text-blue-300 mb-2 uppercase tracking-[0.2em] text-xs">Expert Consensus</h4>
                  {isLoadingAI ? (
                    <p className="text-blue-100 italic animate-pulse text-lg text-left">Analyzing question data...</p>
                  ) : audienceData ? (
                    <div className="flex flex-col gap-4">
                      <p className="text-blue-100 font-bold uppercase tracking-widest text-[10px]">Audience Poll Results</p>
                      <div className="flex items-end gap-2 h-20">
                        {audienceData.map((val, idx) => (
                          <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                             <div 
                              className="w-full bg-blue-500/40 border-t border-blue-400 rounded-t transition-all group-hover:bg-blue-500/60" 
                              style={{ height: `${val}%` }} 
                             />
                             <span className="text-[10px] font-black">{['A', 'B', 'C', 'D'][idx]} {val}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-blue-50/90 leading-relaxed font-medium text-lg italic text-left">
                      "{aiResponse}"
                    </p>
                  )}
                </div>
                {!isLoadingAI && (
                  <button 
                    id="close-lifeline-button"
                    onClick={() => { setAiResponse(null); setAudienceData(null); }}
                    className="p-1 text-slate-500 hover:text-white"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sidebar: Prize Ladder */}
      <div id="prize-ladder-sidebar" className="hidden lg:flex flex-col bg-[#050B24] border-l border-blue-900/50 p-4 flex flex-col justify-between max-w-[280px]">
        <div className="flex flex-col gap-1 overflow-y-auto pr-1">
          <div className="text-[10px] text-blue-300 font-black mb-3 opacity-50 tracking-[0.2em] uppercase">Prize Ladder</div>
          
          <div className="flex flex-col-reverse gap-1">
            {PRIZES.map((prize, idx) => {
              const isCurrent = idx === currentLevel;
              const isUpcoming = idx > currentLevel;
              const isPassed = idx < currentLevel;
              const isSafety = SAFETY_LEVELS.includes(idx + 1);

              let bgColor = '';
              let textColor = 'text-white/20';

              if (isCurrent) {
                if (idx === 29) {
                  bgColor = 'bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-black ring-2 ring-yellow-400';
                  textColor = 'text-black';
                } else {
                  bgColor = 'bg-blue-600/40 border border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]';
                  textColor = 'text-white';
                }
              } else if (isPassed) {
                textColor = isSafety ? 'text-green-400' : 'text-yellow-400 opacity-80';
              } else if (isSafety) {
                textColor = 'text-yellow-400/40 font-bold';
              }

              return (
                <div 
                  key={idx}
                  id={`ladder-step-${idx}`}
                  className={`
                    flex items-center gap-3 px-3 py-1.5 transition-all rounded
                    ${bgColor} ${textColor}
                    ${isCurrent ? 'z-10 scale-[1.02]' : ''}
                  `}
                >
                  <span className={`w-6 text-[10px] font-black ${isCurrent ? (idx === 29 ? 'text-black' : 'text-blue-200') : 'opacity-40'}`}>
                    {idx + 1}
                  </span>
                  <span className={`text-xs tracking-wider font-bold ${idx === 29 ? 'uppercase' : ''}`}>
                    {formatMoney(prize)}
                  </span>
                  {isSafety && !isCurrent && <span className="ml-auto text-[8px] opacity-40">●</span>}
                  {isCurrent && <ChevronRight className={`ml-auto w-4 h-4 animate-pulse ${idx === 29 ? 'text-black' : 'text-white'}`} />}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-blue-900/50">
          <div className="text-[9px] uppercase tracking-[0.2em] text-blue-400 mb-2 font-black">Current Pot</div>
          <div id="current-pot-display" className="text-4xl font-mono font-black text-white tabular-nums tracking-tighter">
            {formatMoney(currentPrize)}
          </div>
          <button 
            id="walk-away-button"
            onClick={handleWalkAway}
            disabled={currentLevel === 0}
            className={`w-full mt-6 py-4 rounded text-[10px] font-black uppercase tracking-[0.3em] transition-all border ${
              currentLevel > 0 
                ? 'bg-red-900/20 border-red-500/40 text-red-300 hover:bg-red-500 hover:text-white' 
                : 'bg-slate-900/20 border-slate-800 text-slate-600 cursor-not-allowed'
            }`}
          >
            Walk Away
          </button>
        </div>
      </div>
    </div>
  );

  const renderGameOver = () => {
    const isWalkAway = walkedAwayAmount !== null;
    const finalPrize = isWalkAway ? walkedAwayAmount : safePrize;

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-black/95 backdrop-blur-md flex items-center justify-center p-6 z-50 text-center overflow-y-auto"
      >
        <div id="game-over-modal" className={`max-w-md w-full p-8 md:p-10 bg-[#050B24] rounded border-2 shadow-[0_0_50px_rgba(239,68,68,0.3)] ${isWalkAway ? 'border-blue-500 shadow-[0_0_50px_rgba(59,130,246,0.3)]' : 'border-red-500'}`}>
          <div className="flex justify-center mb-6">
             <div className={`p-4 rounded-full border ${isWalkAway ? 'bg-blue-500/10 border-blue-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
              {isWalkAway ? (
                <Trophy className="w-12 h-12 text-blue-400 drop-shadow-[0_0_10px_#3b82f6]" />
              ) : (
                <XCircle className="w-12 h-12 text-red-500 drop-shadow-[0_0_10px_#ef4444]" />
              )}
             </div>
          </div>
          <h2 className="text-4xl font-black mb-3 uppercase tracking-tighter italic">
            {isWalkAway ? 'Wise Choice' : 'Bankrupted'}
          </h2>
          <p className="text-blue-200/60 mb-6 text-base font-medium leading-relaxed">
            {isWalkAway 
              ? "You've chosen to walk away with your hard-earned winnings." 
              : "You lost it all on a tough question. But you walk away with your safety net!"}
          </p>
          
          <div className="mb-8 p-6 border-y border-white/10 bg-white/5">
             <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Final Payout</p>
             <h3 className="text-4xl font-black text-yellow-400 tabular-nums">{formatMoney(finalPrize)}</h3>
          </div>

          <button 
            id="play-again-button"
            onClick={startGame}
            className="w-full py-5 border-2 border-blue-500 text-blue-100 font-black hover:bg-blue-600 transition-all text-xl uppercase tracking-widest shadow-[0_0_20px_rgba(59,130,246,0.2)]"
          >
            RETRY TO BILLION
          </button>
        </div>
      </motion.div>
    );
  };

  const renderWin = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center p-6 z-50 text-center overflow-y-auto"
    >
      <div className="max-w-2xl w-full p-12 bg-[#050B24] border-4 border-yellow-500 rounded shadow-[0_0_100px_rgba(234,179,8,0.4)] relative overflow-hidden my-auto">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-yellow-500/10 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-yellow-500/10 blur-3xl rounded-full translate-x-1/2 translate-y-1/2"></div>
        
        <div className="relative z-10">
          <div className="flex justify-center mb-8">
             <div className="p-8 bg-yellow-500/20 rounded-full animate-bounce border-2 border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.5)]">
              <Trophy className="w-24 h-24 text-yellow-400" />
             </div>
          </div>
          <h2 className="text-7xl font-black mb-6 uppercase tracking-tighter italic text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-yellow-600 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]">
            BILLIONAIRE
          </h2>
          <p className="text-blue-100 mb-12 text-xl font-medium max-w-lg mx-auto opacity-80 leading-relaxed">
            Ultimate mastery achieved across all scientific disciplines. You have officially claimed the billion-dollar prize!
          </p>
          
          <div className="mb-12 py-10 bg-gradient-to-r from-yellow-600 to-yellow-400 text-black rounded-xl shadow-2xl relative">
             <div className="absolute inset-0 bg-white/20 animate-pulse mix-blend-overlay"></div>
             <p className="text-xs font-black uppercase tracking-[0.5em] mb-3 opacity-90">CERTIFIED WALLET BALANCE</p>
             <h3 className="text-7xl font-black tabular-nums tracking-tighter">$1,000,000,000</h3>
          </div>

          <button 
            onClick={startGame}
            className="group relative px-16 py-6 border-4 border-white text-white font-black hover:bg-white hover:text-black transition-all text-2xl uppercase tracking-widest overflow-hidden"
          >
            <span className="relative z-10 italic">DOMINATE AGAIN</span>
          </button>
        </div>
      </div>
    </motion.div>
  );

  const renderOptions = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
    >
      <div className="max-w-lg w-full bg-[#050B24] border-2 border-blue-500/50 p-8 rounded shadow-[0_0_50px_rgba(59,130,246,0.3)]">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-black uppercase tracking-tighter italic">Session Options</h2>
          <button onClick={() => setIsOptionsOpen(false)} className="text-slate-500 hover:text-white">
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-xs font-black text-blue-400 uppercase tracking-widest mb-4">Question Categories</h3>
            <div className="grid grid-cols-2 gap-3">
              {(['Mathematics', 'Physics', 'Chemistry', 'Biology'] as Category[]).map(cat => {
                const isSelected = selectedCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      if (isSelected) {
                        if (selectedCategories.length > 1) {
                          setSelectedCategories(prev => prev.filter(c => c !== cat));
                        }
                      } else {
                        setSelectedCategories(prev => [...prev, cat]);
                      }
                    }}
                    className={`p-4 border-2 rounded transition-all flex items-center gap-3 ${
                      isSelected 
                        ? 'border-blue-500 bg-blue-600/20 text-white' 
                        : 'border-white/10 bg-white/5 text-slate-500 hover:bg-white/10'
                    }`}
                  >
                    {CATEGORY_ICONS[cat]}
                    <span className="font-bold text-sm uppercase tracking-widest">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-8 border-t border-white/5">
            <h3 className="text-xs font-black text-red-400 uppercase tracking-widest mb-4">Danger Zone</h3>
            <button 
              onClick={() => {
                if (confirm("This will permanently reset your high score. Are you sure?")) {
                  setHighScore(0);
                  localStorage.removeItem('billionaire_highscore');
                }
              }}
              className="w-full py-4 border-2 border-red-500/30 text-red-400 font-bold hover:bg-red-500 hover:text-white transition-all uppercase tracking-widest text-xs"
            >
              Reset High Score
            </button>
          </div>
        </div>

        <button 
          onClick={() => setIsOptionsOpen(false)}
          className="w-full mt-10 py-5 bg-blue-600 text-white font-black hover:bg-blue-500 transition-all uppercase tracking-widest shadow-lg shadow-blue-600/20"
        >
          SAVE & CLOSE
        </button>
      </div>
    </motion.div>
  );

  return (
    <div className="font-sans antialiased">
      <AnimatePresence>
        {isOptionsOpen && renderOptions()}
      </AnimatePresence>
      {gameState === 'start' && renderStart()}
      {(gameState === 'playing' || gameState === 'gameOver' || gameState === 'won') && renderGame()}
      {gameState === 'gameOver' && renderGameOver()}
      {gameState === 'won' && renderWin()}
    </div>
  );
}
