
import React from 'react';
import FileCodeIcon from './icons/FileCodeIcon';
import LayoutIcon from './icons/LayoutIcon';
import ShieldCheckIcon from './icons/ShieldCheckIcon';
import TargetIcon from './icons/TargetIcon';
import TrophyIcon from './icons/TrophyIcon';
import CheckIcon from './icons/CheckIcon';
import { useState, useEffect, useCallback } from 'react';

// --- Analysis Steps Configuration ---
const steps = [
  { name: 'Parsing Document', icon: (props: any) => <FileCodeIcon {...props} />, threshold: 0 },
  { name: 'Structural Analysis', icon: (props: any) => <LayoutIcon {...props} />, threshold: 20 },
  { name: 'ATS Check', icon: (props: any) => <ShieldCheckIcon {...props} />, threshold: 40 },
  { name: 'Keyword Matching', icon: (props: any) => <TargetIcon {...props} />, threshold: 60 },
  { name: 'Finalizing Score', icon: (props: any) => <TrophyIcon {...props} />, threshold: 80 },
];

// --- "Resume Word Scramble" Mini-Game Configuration ---
const WORDS_WITH_HINTS = [
    { word: 'SKILL', hint: 'A proficiency you possess.' },
    { word: 'GOALS', hint: 'Your career ambitions.' },
    { word: 'HIRED', hint: 'The desired outcome of a job search.' },
    { word: 'APPLY', hint: 'To submit a job application.' },
    { word: 'OFFER', hint: 'A proposal of employment.' },
    { word: 'EMAIL', hint: 'Primary professional communication method.' },
    { word: 'PHONE', hint: 'Used for screening interviews.' },
    { word: 'WAGES', hint: 'Your hourly pay.' },
    { word: 'BONUS', hint: 'Extra compensation for performance.' },
    { word: 'PERKS', hint: 'Benefits like free lunch or gym.' },
    { word: 'TEAM', hint: 'A group of colleagues.' },
    { word: 'LEAD', hint: 'To guide a project or group.' },
    { word: 'WRITE', hint: 'To create the content of a document.' },
    { word: 'EDIT', hint: 'To review and improve text.' },
    { word: 'PROOF', hint: 'To check for typos and errors.' },
    { word: 'DATA', hint: 'Facts and statistics collected together.' },
    { word: 'CHART', hint: 'A diagram showing information.' },
    { word: 'GROW', hint: 'To develop professionally.' },
    { word: 'LEARN', hint: 'To gain new knowledge.' },
    { word: 'PLAN', hint: 'A strategy to achieve an objective.' },
    { word: 'ROLE', hint: 'Your specific job or position.' },
    { word: 'COVER', hint: 'The letter sent with a resume.'},
    { word: 'MEET', hint: 'To have an interview.' },
    { word: 'DATE', hint: 'A specific day for an appointment.' },
    { word: 'TASK', hint: 'A piece of work to be done.' },
    { word: 'CODE', hint: 'What a software engineer writes.' },
    { word: 'TEST', hint: 'A skill assessment.' },
    { word: 'WORK', hint: 'What you do for a living.' },
    { word: 'SEND', hint: 'To submit your application.' },
    { word: 'LINK', hint: 'URL to your portfolio or social profile.' },
    { word: 'TITLE', hint: 'Your job position name.' },
    { word: 'SALARY', hint: 'Your annual compensation.' },
];
const GAME_DURATION = 30; // seconds
const POINTS_PER_WORD = 100;

const scrambleWord = (word: string): string => {
    const a = word.split("");
    const n = a.length;
    for (let i = n - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    const scrambled = a.join("");
    // Ensure the scrambled word is not the same as the original
    return scrambled === word ? scrambleWord(word) : scrambled;
};

const InteractiveAnalysisAnimation: React.FC<{ progress: number }> = ({ progress }) => {
    // --- Mini-Game State ---
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
    const [gameState, setGameState] = useState<'ready' | 'playing' | 'finished'>('ready');
    const [currentWord, setCurrentWord] = useState('');
    const [currentHint, setCurrentHint] = useState('');
    const [scrambledWord, setScrambledWord] = useState('');
    const [userInput, setUserInput] = useState('');
    const [feedbackMessage, setFeedbackMessage] = useState('');
    const [isWordSolved, setIsWordSolved] = useState(false);

    const selectNewWord = useCallback(() => {
        const newWordData = WORDS_WITH_HINTS[Math.floor(Math.random() * WORDS_WITH_HINTS.length)];
        setCurrentWord(newWordData.word);
        setCurrentHint(newWordData.hint);
        setScrambledWord(scrambleWord(newWordData.word));
        setUserInput('');
        setIsWordSolved(false);
    }, []);

    const startGame = useCallback(() => {
        setScore(0);
        setTimeLeft(GAME_DURATION);
        setFeedbackMessage('');
        selectNewWord();
        setGameState('playing');
    }, [selectNewWord]);

    useEffect(() => {
        if (gameState === 'playing' && timeLeft > 0) {
            const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timerId);
        } else if (timeLeft === 0 && gameState === 'playing') {
            setGameState('finished');
        }
    }, [timeLeft, gameState]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (isWordSolved) return;
        const value = e.target.value.toUpperCase();
        setUserInput(value);

        if (value === currentWord) {
            setIsWordSolved(true);
            setScore(prevScore => prevScore + POINTS_PER_WORD);
            setFeedbackMessage('Correct!');
            setTimeout(() => {
                setFeedbackMessage('');
                selectNewWord();
            }, 1200);
        }
    };
    
    return (
    <div className="flex flex-col items-center justify-center p-4 sm:p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        
        {/* "Resume Word Scramble" Mini-Game */}
        <div className="relative w-full h-96 rounded-lg border border-zinc-200 dark:border-zinc-800 mb-6 overflow-hidden p-4 sm:p-6 flex flex-col bg-gradient-to-br from-purple-50 via-zinc-50 to-pink-50 dark:bg-gradient-to-br dark:from-zinc-900 dark:via-zinc-950 dark:to-black">
            {/* Header */}
            <div className="flex justify-between items-center mb-4 z-10 flex-wrap gap-2">
                <div>
                    <h3 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">Resume Word Scramble</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">Unscramble the resume-related word!</p>
                </div>
                 <div className="flex items-center gap-4">
                    <div className="bg-white/70 dark:bg-zinc-800/70 backdrop-blur-sm px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 text-center">
                        <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">TIME</p>
                        <p className="font-bold text-lg text-purple-600 dark:text-purple-400">{timeLeft}</p>
                    </div>
                     <div className="bg-white/70 dark:bg-zinc-800/70 backdrop-blur-sm px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 text-center">
                        <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">SCORE</p>
                        <p className="font-bold text-lg text-purple-600 dark:text-purple-400">{score}</p>
                    </div>
                </div>
            </div>

            {/* Game Area */}
            <div className="relative flex-grow flex flex-col items-center justify-center text-center">
                 {gameState !== 'playing' ? (
                     <div className="absolute inset-0 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm flex flex-col items-center justify-center z-20 rounded-md">
                        {gameState === 'ready' ? (
                            <>
                                <h4 className="text-2xl font-bold text-zinc-800 dark:text-zinc-50">Ready to Play?</h4>
                                <button onClick={startGame} className="mt-4 bg-purple-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-purple-700 transition-colors">
                                    Start Game
                                </button>
                            </>
                        ) : (
                             <>
                                <h4 className="text-2xl font-bold text-zinc-800 dark:text-zinc-50">Time's Up!</h4>
                                <p className="text-lg font-bold text-purple-600 dark:text-purple-400 mt-1">Final Score: {score}</p>
                                <p className="mt-2 text-zinc-600 dark:text-zinc-400">The word was: <strong className="text-zinc-800 dark:text-zinc-200">{currentWord}</strong></p>
                                <button onClick={startGame} className="mt-4 bg-purple-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-purple-700 transition-colors">
                                    Play Again
                                </button>
                             </>
                        )}
                    </div>
                ) : (
                    <>
                        <p className="text-4xl sm:text-5xl font-bold tracking-widest text-zinc-800 dark:text-zinc-100 mb-4">{scrambledWord}</p>
                        <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6 h-5 italic">Hint: {currentHint}</p>
                        <input
                            type="text"
                            value={userInput}
                            onChange={handleInputChange}
                            autoFocus
                            disabled={isWordSolved}
                            maxLength={currentWord.length}
                            className={`w-full max-w-xs p-3 text-2xl text-center font-semibold tracking-widest border-2 rounded-lg focus:outline-none transition-all duration-300 dark:text-zinc-50 ${
                                isWordSolved 
                                ? 'bg-green-50 dark:bg-green-900/50 border-green-400 dark:border-green-700 text-green-800 dark:text-green-300 cursor-not-allowed' 
                                : 'bg-white dark:bg-zinc-800 border-zinc-300 dark:border-zinc-600 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:focus:border-purple-500'
                            }`}
                        />
                        <p className={`mt-4 text-lg font-semibold h-6 transition-opacity duration-300 ${feedbackMessage ? 'opacity-100 text-green-600 dark:text-green-400' : 'opacity-0'}`}>
                            {feedbackMessage}
                        </p>
                    </>
                )}
            </div>
        </div>

      {/* Analysis Progress */}
      <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-50">Analyzing Your Resume...</h2>
      <p className="text-zinc-600 dark:text-zinc-400 mt-1 mb-6">This will just take a few moments.</p>

      <div className="w-full max-w-md space-y-3">
        {steps.map((step) => {
          const isCompleted = progress >= step.threshold + 20 || progress >= 100;
          const isActive = progress >= step.threshold && !isCompleted;

          return (
            <div
              key={step.name}
              className={`flex items-center p-3 rounded-lg border transition-all duration-300 ${
                isActive ? 'bg-purple-50 dark:bg-purple-900/40 border-purple-200 dark:border-purple-800' : isCompleted ? 'bg-green-50 dark:bg-green-900/40 border-green-200 dark:border-green-800' : 'bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700'
              }`}
            >
              <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center mr-4 transition-colors duration-300 ${
                  isActive ? 'bg-purple-100 dark:bg-purple-900/70' : isCompleted ? 'bg-green-100 dark:bg-green-900/70' : 'bg-zinc-200 dark:bg-zinc-700'
              }`}>
                {isCompleted ? <CheckIcon className="h-6 w-6 text-green-600 dark:text-green-500" /> : step.icon({ className: `h-6 w-6 transition-colors duration-300 ${isActive ? 'text-purple-600 dark:text-purple-400 animate-pulse' : 'text-zinc-500 dark:text-zinc-400'}` })}
              </div>
              <p className={`font-semibold transition-colors duration-300 ${
                  isActive ? 'text-purple-800 dark:text-purple-300' : isCompleted ? 'text-green-800 dark:text-green-300' : 'text-zinc-600 dark:text-zinc-400'
              }`}>{step.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InteractiveAnalysisAnimation;
