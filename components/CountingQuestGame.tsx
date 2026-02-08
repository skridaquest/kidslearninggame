import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext.js';
import { GameState } from '../types.js';

const TOTAL_NUMBERS = 10;

const shuffleArray = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
};

interface NumberObject {
    value: number;
    id: number;
}

const CountingQuestGame: React.FC = () => {
    const { addScore, setGameState, sounds, resetGame, incrementCorrect, incrementWrong } = useGame();

    const [phase, setPhase] = useState<'SETUP' | 'PLAYING'>('SETUP');
    const [isForward, setIsForward] = useState(true);
    const [sequence, setSequence] = useState<number[]>([]);
    const [shuffledNumbers, setShuffledNumbers] = useState<NumberObject[]>([]);
    const [placedNumbers, setPlacedNumbers] = useState<number[]>([]);
    const [incorrectClick, setIncorrectClick] = useState<number | null>(null);

    const startGame = (forward: boolean) => {
        setIsForward(forward);
        setPhase('PLAYING');

        // Generate random start of a decade: 1, 11, 21, ..., 91
        const start = (Math.floor(Math.random() * 10) * 10) + 1;
        const newSequence = Array.from({ length: TOTAL_NUMBERS }, (_, i) => start + i);
        setSequence(forward ? newSequence : [...newSequence].reverse());

        const shuffled = shuffleArray(newSequence).map((num, i) => ({
            value: num,
            id: i,
        }));
        setShuffledNumbers(shuffled);
        setPlacedNumbers([]);
    };

    const nextExpectedNumber = useMemo(() => {
        return sequence[placedNumbers.length];
    }, [sequence, placedNumbers]);

    const handleNumberClick = (clickedNumberObj: NumberObject) => {
        if (clickedNumberObj.value === nextExpectedNumber) {
            sounds.playSuccess();
            sounds.playRightAnswer();
            addScore(10);
            incrementCorrect();
            setPlacedNumbers(prev => [...prev, clickedNumberObj.value]);
            setShuffledNumbers(prev => prev.filter(n => n.id !== clickedNumberObj.id));
        } else {
            sounds.playError();
            sounds.playWrongAnswer();
            incrementWrong();
            setIncorrectClick(clickedNumberObj.id);
            setTimeout(() => setIncorrectClick(null), 500);
        }
    };

    useEffect(() => {
        if (placedNumbers.length === TOTAL_NUMBERS && TOTAL_NUMBERS > 0) {
            sounds.playCelebrate();
            setTimeout(() => {
                setGameState(GameState.FINISHED);
            }, 1000);
        }
    }, [placedNumbers, setGameState, sounds]);

    if (phase === 'SETUP') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <div className="glass-panel p-8 rounded-3xl max-w-2xl w-full text-center">
                    <h2 className="text-4xl font-black text-primary mb-8">Choose Your Path!</h2>
                    <div className="grid grid-cols-2 gap-6 mb-8">
                        <button
                            onClick={() => startGame(true)}
                            className="bg-green-500 hover:bg-green-600 text-white p-8 rounded-2xl shadow-xl transition-transform hover:scale-105 flex flex-col items-center gap-4 group"
                        >
                            <span className="material-symbols-outlined text-6xl group-hover:rotate-12 transition-transform">arrow_upward</span>
                            <span className="text-2xl font-bold">Forward (1 ➔ 10)</span>
                        </button>
                        <button
                            onClick={() => startGame(false)}
                            className="bg-blue-500 hover:bg-blue-600 text-white p-8 rounded-2xl shadow-xl transition-transform hover:scale-105 flex flex-col items-center gap-4 group"
                        >
                            <span className="material-symbols-outlined text-6xl group-hover:-rotate-12 transition-transform">arrow_downward</span>
                            <span className="text-2xl font-bold">Backward (10 ➔ 1)</span>
                        </button>
                    </div>
                    <button onClick={() => setGameState(GameState.MENU)} className="mt-4 text-gray-500 font-bold hover:text-primary">Back to Menu</button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen w-full flex-col overflow-x-hidden whimsical-bg">
            <header className="flex items-center justify-between px-6 py-4 z-10">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary rounded-lg text-white shadow-lg"><span className="material-symbols-outlined text-2xl">auto_fix_high</span></div>
                    <h2 className="text-[#181511] text-xl font-bold tracking-tight">Counting Quest</h2>
                </div>
                <button onClick={() => { resetGame(); setGameState(GameState.MENU); }} className="flex items-center justify-center rounded-full w-12 h-12 bg-white shadow-sm hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">home</span>
                </button>
            </header>

            <main className="flex-1 flex flex-col items-center justify-start p-4 md:p-8 max-w-5xl mx-auto w-full gap-8">
                {/* Status Bar */}
                <div className="w-full glass-panel p-4 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-3xl">{isForward ? 'arrow_forward' : 'arrow_back'}</span>
                        <h1 className="text-[#181511] text-lg md:text-2xl font-black">
                            {isForward ? 'Ascending Order' : 'Descending Order'}
                        </h1>
                    </div>
                    <div className="flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full">
                        <span className="text-sm font-bold text-gray-600">Magic Power:</span>
                        <span className="text-xl font-black text-primary">{placedNumbers.length}/{TOTAL_NUMBERS}</span>
                    </div>
                </div>

                {/* The Path (Sequence) */}
                <div className="w-full glass-panel p-6 rounded-2xl flex flex-col gap-4">
                    <h3 className="text-gray-600 font-bold uppercase tracking-widest text-sm text-center">Complete the Path</h3>
                    <div className="flex flex-wrap justify-center gap-2 md:gap-4">
                        {sequence.map((num, i) => (
                            <div key={i} className={`
                                w-12 h-12 md:w-16 md:h-16 rounded-xl flex items-center justify-center text-xl md:text-2xl font-black transition-all border-b-4
                                ${i < placedNumbers.length
                                    ? 'bg-green-500 text-white border-green-700 shadow-lg scale-105'
                                    : i === placedNumbers.length
                                        ? 'bg-white border-primary border-dashed text-primary animate-pulse'
                                        : 'bg-black/5 border-transparent text-gray-300'}
                            `}>
                                {i < placedNumbers.length ? (
                                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>{placedNumbers[i]}</motion.span>
                                ) : (
                                    <span>?</span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Treasure Hoard (Options) */}
                <div className="w-full flex-1 flex flex-col items-center justify-center">
                    <h3 className="text-white font-bold text-xl mb-6 shadow-black/20 drop-shadow-md">Find the Next Number!</h3>
                    <div className="grid grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
                        <AnimatePresence>
                            {shuffledNumbers.map((numObj) => (
                                <motion.button
                                    key={numObj.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1,
                                        x: incorrectClick === numObj.id ? [-5, 5, -5, 5, 0] : 0,
                                        rotate: Math.random() * 6 - 3 // Subtle random rotation for natural feel
                                    }}
                                    exit={{ opacity: 0, scale: 0 }}
                                    whileHover={{ scale: 1.1, rotate: 0 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => handleNumberClick(numObj)}
                                    className={`
                                    w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center 
                                    text-2xl md:text-3xl font-black text-[#5d3c1d] shadow-xl border-b-4 border-[#8b5a2b]
                                    bg-gradient-to-br from-[#f4a825] to-[#d68c12]
                                    ${incorrectClick === numObj.id ? 'shake ring-4 ring-red-500' : ''}
                                `}
                                >
                                    {numObj.value}
                                </motion.button>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CountingQuestGame;