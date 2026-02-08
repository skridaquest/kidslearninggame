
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
    position: { top: string, left: string, rotate: string };
}

const CountingQuestGame: React.FC = () => {
    const { addScore, setGameState, sounds, resetGame } = useGame();

    const [isForward, setIsForward] = useState(true);
    const [sequence, setSequence] = useState<number[]>([]);
    const [shuffledNumbers, setShuffledNumbers] = useState<NumberObject[]>([]);
    const [placedNumbers, setPlacedNumbers] = useState<number[]>([]);
    const [incorrectClick, setIncorrectClick] = useState<number | null>(null);

    const generateGame = useCallback(() => {
        const start = Math.floor(Math.random() * 90) + 1;
        const newSequence = Array.from({ length: TOTAL_NUMBERS }, (_, i) => start + i);
        const forward = Math.random() > 0.5;
        setIsForward(forward);
        setSequence(forward ? newSequence : [...newSequence].reverse());

        const shuffled = shuffleArray(newSequence).map((num, i) => ({
            value: num,
            id: i,
            position: {
                top: `${Math.random() * 70 + 10}%`,
                left: `${Math.random() * 70 + 10}%`,
                rotate: `rotate(${Math.random() * 40 - 20}deg)`
            }
        }));
        setShuffledNumbers(shuffled);
        setPlacedNumbers([]);
    }, []);

    useEffect(() => {
        generateGame();
    }, [generateGame]);

    const nextExpectedNumber = useMemo(() => {
        return sequence[placedNumbers.length];
    }, [sequence, placedNumbers]);

    const handleNumberClick = (clickedNumberObj: NumberObject) => {
        if (clickedNumberObj.value === nextExpectedNumber) {
            sounds.playSuccess();
            sounds.playRightAnswer();
            addScore(10);
            setPlacedNumbers(prev => [...prev, clickedNumberObj.value]);
            setShuffledNumbers(prev => prev.filter(n => n.id !== clickedNumberObj.id));
        } else {
            sounds.playError();
            sounds.playWrongAnswer();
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

    return (
        <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light">
            <header className="flex items-center justify-between border-b border-solid border-[#e6e2db] px-10 py-3 bg-white/80 backdrop-blur-md z-50">
                <div className="flex items-center gap-4 text-[#181511]">
                    <h2 className="text-xl font-bold leading-tight tracking-tight">Counting Quest</h2>
                </div>
                <button onClick={() => { resetGame(); setGameState(GameState.MENU); }} className="flex size-10 items-center justify-center rounded-full bg-[#f5f3f0]">
                    <span className="material-symbols-outlined">home</span>
                </button>
            </header>

            <main className="flex-1 flex flex-col p-6 max-w-[1440px] mx-auto w-full">
                <div className="w-full max-w-4xl mx-auto mb-8">
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-end">
                            <h1 className="text-[#181511] text-3xl font-bold">The Enchanted Forest Altar ({isForward ? 'Forward' : 'Backward'})</h1>
                            <p className="text-lg font-bold">Magic Power: {placedNumbers.length}/{TOTAL_NUMBERS}</p>
                        </div>
                        <div className="rounded-full bg-[#e6e2db] h-4 overflow-hidden p-1">
                            <motion.div className="h-full rounded-full bg-primary shadow-[0_0_10px_#f4a825]" animate={{ width: `${(placedNumbers.length / TOTAL_NUMBERS) * 100}%` }} />
                        </div>
                    </div>
                </div>

                <div className="flex-1 grid grid-cols-12 gap-8 items-stretch">
                    <div className="col-span-4 glass-panel rounded-xl p-6 flex flex-col gap-4 shadow-2xl">
                        <div className="flex items-center gap-2 mb-2"><span className="material-symbols-outlined text-primary">auto_fix_high</span><h3 className="text-lg font-bold">The Crystal Altar</h3></div>
                        <div className="grid grid-cols-2 gap-4 flex-1">
                            {sequence.map((num, i) => (
                                <div key={i} className={`aspect-square rounded-full border-2 flex items-center justify-center relative
                                    ${i < placedNumbers.length ? 'border-green-500 bg-green-500/10 border-solid' : i === placedNumbers.length ? 'border-primary bg-primary/5 border-dashed' : 'border-dashed border-[#e6e2db] bg-white/5'}`}>
                                    {i < placedNumbers.length ? (
                                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-primary rounded-full size-16 flex items-center justify-center text-white text-2xl font-bold shadow-lg">{placedNumbers[i]}</motion.div>
                                    ) : (
                                        <span className="text-4xl font-bold select-none text-gray-300">{i + 1}</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="col-span-8 relative bg-white/10 rounded-xl border border-[#e6e2db]">
                        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#f4a825 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                        <div className="p-8 h-full flex flex-col">
                            <h3 className="text-xl font-bold flex items-center gap-2 mb-6"><span className="material-symbols-outlined text-primary">diamond</span>Treasure Hoard</h3>
                            <div className="flex-1 relative">
                                <AnimatePresence>
                                    {shuffledNumbers.map((numObj) => (
                                        <motion.div
                                            key={numObj.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0 }}
                                            animate={{
                                                opacity: 1,
                                                scale: 1,
                                                x: incorrectClick === numObj.id ? [-5, 5, -5, 5, 0] : 0
                                            }}
                                            exit={{ opacity: 0, scale: 0.5 }}
                                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                            onClick={() => handleNumberClick(numObj)}
                                            className="absolute cursor-pointer"
                                            style={{ top: numObj.position.top, left: numObj.position.left, transform: numObj.position.rotate }}
                                        >
                                            <div className="bg-[#8b5a2b] w-24 h-24 rounded-lg shadow-xl flex items-center justify-center border-b-4 border-r-4 border-[#5d3c1d] relative hover:scale-110 transition-transform">
                                                <span className="text-white text-5xl font-bold select-none">{numObj.value}</span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CountingQuestGame;