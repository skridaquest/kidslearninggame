
import React from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext.js';

const CelebrationScreen: React.FC = () => {
    const { score, resetGame, correctCount, wrongCount } = useGame();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20
                }}
                className="glass-panel text-center p-10 rounded-xl shadow-2xl max-w-lg w-full"
            >
                <h1 className="text-5xl font-black text-primary mb-4">Congratulations!</h1>
                <p className="text-2xl font-medium text-gray-700 mb-8">You are a Math Wizard!</p>

                <div className="flex justify-center gap-12 mb-8 text-[#181511]">
                    <div className="flex flex-col items-center">
                        <span className="text-5xl font-bold">{correctCount}</span>
                        <span className="text-sm font-bold uppercase tracking-widest opacity-60">Correct</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="text-5xl font-bold text-red-500">{wrongCount}</span>
                        <span className="text-sm font-bold uppercase tracking-widest opacity-60 text-red-500">Mistakes</span>
                    </div>
                </div>

                <p className="text-6xl font-bold mb-8 text-[#181511]">
                    {score}
                    <span className="text-yellow-500 text-5xl ml-2">★</span>
                </p>
                <motion.button
                    onClick={resetGame}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-primary text-white px-8 py-4 rounded-full font-black text-xl shadow-lg border-b-4 border-[#b47a1b]"
                >
                    Play Again
                </motion.button>
            </motion.div>
        </div>
    );
};

export default CelebrationScreen;