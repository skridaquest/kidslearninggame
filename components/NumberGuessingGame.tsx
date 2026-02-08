
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext.js';
import { GameState, NumberGuessQuestion, NumberGuessType } from '../types.js';

const TOTAL_QUESTIONS = 10;

const generateQuestion = (): NumberGuessQuestion => {
    const type = Math.floor(Math.random() * 3) as NumberGuessType;
    const rangeType = Math.floor(Math.random() * 3);
    const [min, max] = rangeType === 0 ? [1, 20] : rangeType === 1 ? [20, 50] : [50, 100];

    let number = Math.floor(Math.random() * (max - min - 2)) + min + 1;
    let answer = 0;
    let number2: number | undefined;

    switch (type) {
        case NumberGuessType.BEFORE:
            answer = number - 1;
            break;
        case NumberGuessType.AFTER:
            answer = number + 1;
            break;
        case NumberGuessType.BETWEEN:
            number2 = number + 2;
            answer = number + 1;
            break;
    }

    const options = new Set<number>([answer]);
    while (options.size < 4) {
        const wrongOption = Math.floor(Math.random() * (max - min)) + min;
        if (wrongOption !== answer) {
            options.add(wrongOption);
        }
    }

    return { type, number, number2, answer, options: Array.from(options).sort(() => Math.random() - 0.5) };
};

const NumberGuessingGame: React.FC = () => {
    const { addScore, setGameState, sounds, resetGame, incrementCorrect, incrementWrong } = useGame();
    const [question, setQuestion] = useState<NumberGuessQuestion | null>(null);
    const [round, setRound] = useState(1);
    const [optionStates, setOptionStates] = useState<Record<number, 'correct' | 'wrong' | null>>({});

    const nextQuestion = useCallback(() => {
        if (round >= TOTAL_QUESTIONS) {
            sounds.playCelebrate();
            setGameState(GameState.FINISHED);
        } else {
            setRound(r => r + 1);
            setQuestion(generateQuestion());
        }
        setOptionStates({});
    }, [round, setGameState, sounds]);

    useEffect(() => {
        setQuestion(generateQuestion());
    }, []);

    const handleAnswer = (option: number) => {
        if (optionStates[option] === 'correct') return; // Already clicked correct

        if (option === question?.answer) {
            setOptionStates(prev => ({ ...prev, [option]: 'correct' }));
            addScore(10);
            incrementCorrect();
            sounds.playSuccess();
            sounds.playRightAnswer();
            setTimeout(() => {
                nextQuestion();
            }, 1500);
        } else {
            setOptionStates(prev => ({ ...prev, [option]: 'wrong' }));
            incrementWrong();
            sounds.playError();
            sounds.playWrongAnswer();
        }
    };

    const getQuestionVisuals = () => {
        if (!question) return null;

        const Box = ({ num, highlight = false, empty = false }: { num?: number, highlight?: boolean, empty?: boolean }) => (
            <div className={`
                flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-xl text-3xl md:text-4xl font-bold shadow-md transform transition-all border-4 
                ${empty ? 'bg-white/50 border-dashed border-primary text-transparent animate-pulse' : 'bg-white border-white text-[#181511]'}
                ${highlight ? 'scale-110 !border-primary z-10' : ''}
            `}>
                {empty ? '?' : num}
            </div>
        );

        switch (question.type) {
            case NumberGuessType.BEFORE:
                return (
                    <div className="flex items-center gap-3">
                        <Box empty highlight />
                        <Box num={question.number} />
                        <Box num={question.number + 1} />
                        <Box num={question.number + 2} />
                    </div>
                );
            case NumberGuessType.AFTER:
                return (
                    <div className="flex items-center gap-3">
                        <Box num={question.number - 2} />
                        <Box num={question.number - 1} />
                        <Box num={question.number} />
                        <Box empty highlight />
                    </div>
                );
            case NumberGuessType.BETWEEN:
                return (
                    <div className="flex items-center gap-3">
                        <Box num={question.number} />
                        <Box empty highlight />
                        <Box num={question.number2} />
                    </div>
                );
        }
    };

    if (!question) return <div>Loading...</div>;

    return (
        <div className="relative z-10 flex flex-col min-h-screen whimsical-bg">
            <header className="flex flex-col gap-4 px-6 py-4 md:px-20 lg:px-40">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary rounded-lg text-white shadow-lg"><span className="material-symbols-outlined text-2xl">auto_fix_high</span></div>
                        <h2 className="text-[#181511] text-xl font-bold tracking-tight">Magic Math Kingdom</h2>
                    </div>
                    <button onClick={() => { resetGame(); setGameState(GameState.MENU); }} className="flex items-center justify-center rounded-full w-12 h-12 bg-white shadow-sm hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined">home</span>
                    </button>
                </div>
                <div className="flex flex-col gap-2 max-w-2xl mx-auto w-full glass-panel p-4 rounded-xl shadow-sm">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-bold text-gray-600">Level: Before & After</span>
                        <span className="text-sm font-bold text-primary">{round} / {TOTAL_QUESTIONS} Stars</span>
                    </div>
                    <div className="flex justify-between gap-1 md:gap-2">
                        {Array.from({ length: TOTAL_QUESTIONS }).map((_, i) => (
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
                        <h3 className="text-primary text-lg font-bold uppercase tracking-widest mb-8">
                            {question?.type === NumberGuessType.BEFORE ? 'What comes Before?' :
                                question?.type === NumberGuessType.AFTER ? 'What comes After?' : 'What is Between?'}
                        </h3>
                        <div className="flex justify-center mb-8">
                            {getQuestionVisuals()}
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

export default NumberGuessingGame;