import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext.js';
import { GameState } from '../types.js';

interface ArithmeticGameProps {
    difficulty: 'easy' | 'advance';
}

type Operation = '+' | '-' | '*' | '/';

interface Question {
    num1: number;
    num2: number;
    op: Operation;
    answer: number;
    options: number[];
}

const ArithmeticGame: React.FC<ArithmeticGameProps> = ({ difficulty }) => {
    const { addScore, setGameState, sounds, resetGame, incrementCorrect, incrementWrong } = useGame();
    const [phase, setPhase] = useState<'SETUP' | 'PLAYING'>('SETUP');
    const [selectedOps, setSelectedOps] = useState<Set<Operation>>(new Set(['+']));
    const [question, setQuestion] = useState<Question | null>(null);
    const [round, setRound] = useState(1);
    const [optionStates, setOptionStates] = useState<Record<number, 'correct' | 'wrong' | null>>({});

    const toggleOp = (op: Operation) => {
        const newOps = new Set(selectedOps);
        if (newOps.has(op)) {
            if (newOps.size > 1) newOps.delete(op);
        } else {
            newOps.add(op);
        }
        setSelectedOps(newOps);
    };

    const generateQuestion = useCallback((): Question => {
        const ops = Array.from(selectedOps);
        const op = ops[Math.floor(Math.random() * ops.length)] as Operation;
        let num1, num2, answer;

        const max = difficulty === 'easy' ? 20 : 1000;
        const min = 1;

        switch (op) {
            case '+':
                num1 = Math.floor(Math.random() * (max - min)) + min;
                num2 = Math.floor(Math.random() * (max - num1)) + 1;
                answer = num1 + num2;
                break;
            case '-':
                num1 = Math.floor(Math.random() * (max - min)) + min;
                num2 = Math.floor(Math.random() * num1) + 1;
                answer = num1 - num2;
                break;
            case '*':
                // Limit multiplication for easy to single digits
                const mulMax = difficulty === 'easy' ? 5 : 20;
                num1 = Math.floor(Math.random() * mulMax) + 1;
                num2 = Math.floor(Math.random() * mulMax) + 1;
                answer = num1 * num2;
                break;
            case '/':
                // Generate a multiplication and reverse it
                const divMax = difficulty === 'easy' ? 5 : 20;
                const quotient = Math.floor(Math.random() * divMax) + 1;
                num2 = Math.floor(Math.random() * divMax) + 1;
                num1 = quotient * num2;
                answer = quotient;
                break;
            default:
                num1 = 1; num2 = 1; answer = 2;
        }

        const options = new Set<number>([answer]);
        while (options.size < 4) {
            const wrong = Math.floor(Math.random() * (answer + 10)) + Math.max(0, answer - 10);
            if (wrong !== answer) options.add(wrong);
        }

        return {
            num1, num2, op, answer,
            options: Array.from(options).sort(() => Math.random() - 0.5)
        };
    }, [difficulty, selectedOps]);

    const startGame = () => {
        setRound(1);
        setQuestion(generateQuestion());
        setPhase('PLAYING');
    };

    const nextQuestion = useCallback(() => {
        if (round >= 10) {
            sounds.playCelebrate();
            setGameState(GameState.FINISHED);
        } else {
            setRound(r => r + 1);
            setQuestion(generateQuestion());
            setOptionStates({});
        }
    }, [round, setGameState, sounds, generateQuestion]);

    const handleAnswer = (option: number) => {
        if (optionStates[option] === 'correct') return;

        if (option === question?.answer) {
            setOptionStates(prev => ({ ...prev, [option]: 'correct' }));
            addScore(10);
            incrementCorrect();
            sounds.playSuccess();
            sounds.playRightAnswer();
            setTimeout(nextQuestion, 1500);
        } else {
            setOptionStates(prev => ({ ...prev, [option]: 'wrong' }));
            incrementWrong();
            sounds.playError();
            sounds.playWrongAnswer();
        }
    };

    if (phase === 'SETUP') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <div className="glass-panel p-8 rounded-3xl max-w-2xl w-full text-center">
                    <h2 className="text-4xl font-black text-primary mb-8">Choose Your Magic!</h2>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        {[
                            { op: '+', label: 'Addition', icon: 'add_circle', color: 'text-green-500' },
                            { op: '-', label: 'Subtraction', icon: 'remove_circle', color: 'text-red-500' },
                            { op: '*', label: 'Multiplication', icon: 'close', color: 'text-blue-500' },
                            { op: '/', label: 'Division', icon: 'percent', color: 'text-purple-500' }
                        ].map((item) => (
                            <button
                                key={item.op}
                                onClick={() => toggleOp(item.op as Operation)}
                                className={`p-6 rounded-2xl border-4 transition-all flex flex-col items-center gap-2
                                    ${selectedOps.has(item.op as Operation)
                                        ? 'bg-white border-primary shadow-lg scale-105'
                                        : 'bg-gray-100 border-transparent opacity-60 hover:opacity-80'}
                                `}
                            >
                                <span className={`material-symbols-outlined text-5xl ${item.color}`}>{item.icon}</span>
                                <span className="font-bold text-gray-700">{item.label}</span>
                                {selectedOps.has(item.op as Operation) &&
                                    <span className="material-symbols-outlined text-primary text-2xl absolute top-2 right-2">check_circle</span>
                                }
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={startGame}
                        className="bg-primary text-white text-2xl font-black py-4 px-12 rounded-full shadow-xl hover:scale-105 hover:shadow-2xl transition-all border-b-8 border-[#b47a1b] active:border-b-0 active:translate-y-2"
                    >
                        Start Adventure!
                    </button>
                    <button onClick={() => setGameState(GameState.MENU)} className="mt-8 text-gray-500 font-bold hover:text-primary">Back to Menu</button>
                </div>
            </div>
        );
    }

    if (!question) return <div>Loading...</div>;

    return (
        <div className="relative z-10 flex flex-col min-h-screen whimsical-bg">
            <header className="flex flex-col gap-4 px-6 py-4 md:px-20 lg:px-40">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary rounded-lg text-white shadow-lg"><span className="material-symbols-outlined text-2xl">calculate</span></div>
                        <h2 className="text-[#181511] text-xl font-bold tracking-tight">Magic Math Kingdom</h2>
                    </div>
                    <button onClick={() => { resetGame(); setGameState(GameState.MENU); }} className="flex items-center justify-center rounded-full w-12 h-12 bg-white shadow-sm hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined">home</span>
                    </button>
                </div>
                <div className="flex flex-col gap-2 max-w-2xl mx-auto w-full glass-panel p-4 rounded-xl shadow-sm">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-bold text-gray-600">Level: {difficulty === 'easy' ? 'Easy Math' : 'Advance Math'}</span>
                        <span className="text-sm font-bold text-primary">{round} / 10 Stars</span>
                    </div>
                    <div className="flex justify-between gap-1 md:gap-2">
                        {Array.from({ length: 10 }).map((_, i) => (
                            <span key={i} className={`material-symbols-outlined ${i < round ? 'text-primary' : 'text-gray-300'}`} style={{ fontVariationSettings: "'FILL' 1" }} >star</span>
                        ))}
                    </div>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={round}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.2 }}
                        transition={{ duration: 0.5 }}
                        className="glass-panel rounded-[4rem] p-8 md:p-12 mb-12 max-w-2xl w-full text-center shadow-2xl relative border-b-8 border-primary/20"
                    >
                        <h3 className="text-primary text-lg font-bold uppercase tracking-widest mb-8">Solve the Magic Spell!</h3>
                        <div className="flex justify-center items-center gap-4 text-5xl md:text-7xl font-black text-[#181511] mb-8">
                            <span>{question.num1}</span>
                            <span className="text-primary">{question.op === '*' ? '×' : question.op === '/' ? '÷' : question.op}</span>
                            <span>{question.num2}</span>
                            <span>=</span>
                            <span className="w-20 h-20 md:w-24 md:h-24 bg-white/50 border-4 border-dashed border-primary rounded-xl flex items-center justify-center text-primary animate-pulse">?</span>
                        </div>
                    </motion.div>
                </AnimatePresence>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full max-w-3xl px-4 place-items-center">
                    {question.options.map((option, i) => {
                        const state = optionStates[option];
                        return (
                            <motion.button
                                key={option}
                                onClick={() => handleAnswer(option)}
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0, transition: { delay: i * 0.1 } }}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className={`relative flex flex-col items-center justify-center aspect-square rounded-full bg-white border-4 border-white shadow-lg transition-all w-24 h-24 md:w-auto md:h-auto
                            ${state === 'correct' ? '!border-green-500 scale-110' : ''}
                            ${state === 'wrong' ? '!border-red-500' : ''}
                            `}
                            >
                                <motion.div animate={{ x: state === 'wrong' ? [-5, 5, -5, 5, 0] : 0 }} transition={{ duration: 0.5 }}>
                                    <span className="text-3xl md:text-5xl font-bold text-[#181511]">{option}</span>
                                </motion.div>

                                <AnimatePresence>
                                    {state === 'correct' && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.5, y: 0 }}
                                            animate={{ opacity: 1, scale: 1.5, y: -50 }}
                                            exit={{ opacity: 0 }}
                                            className="absolute text-6xl pointer-events-none"
                                        >
                                            👍
                                        </motion.div>
                                    )}
                                    {state === 'wrong' && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.5 }}
                                            animate={{ opacity: 1, scale: 1.2, rotate: [0, -20, 20, -20, 0] }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.5 }}
                                            className="absolute text-6xl pointer-events-none"
                                        >
                                            👋
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.button>
                        )
                    })}
                </div>
            </main>
        </div>
    );
};

export default ArithmeticGame;
