import React, { useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext.js';

const PRAISE_MESSAGES = {
    perfect: [
        "Unstoppable!",
        "Legendary!",
        "Math Genius!",
        "Perfect Score!",
        "You're a Star!"
    ],
    good: [
        "Great Job!",
        "Well Done!",
        "Awesome!",
        "Keep it up!",
        "Fantastic!"
    ],
    retry: [
        "Nice Try!",
        "Keep Practicing!",
        "You can do it!",
        "Don't give up!",
        "Almost there!"
    ]
};

const CelebrationScreen: React.FC = () => {
    const { score, resetGame, correctCount, wrongCount, playerName, sounds } = useGame();
    const hasSpoken = React.useRef(false);

    useEffect(() => {
        // Only trigger effects once
        if (hasSpoken.current) return;
        hasSpoken.current = true;

        sounds.playCelebrate(); // Play celebration music/sound

        // Speak the praise message
        setTimeout(() => {
            const message = getPraiseMessage();
            const utterance = new SpeechSynthesisUtterance(message);
            const voices = window.speechSynthesis.getVoices();
            const femaleVoice = voices.find(v =>
                v.name.toLowerCase().includes('female') ||
                v.name.toLowerCase().includes('zira') ||
                v.name.toLowerCase().includes('samantha') ||
                v.name.toLowerCase().includes('google us english')
            );
            if (femaleVoice) utterance.voice = femaleVoice;
            utterance.pitch = 1.2;
            window.speechSynthesis.speak(utterance);
        }, 500);
    }, []);

    const getPraiseMessage = () => {
        let category: keyof typeof PRAISE_MESSAGES = 'retry';
        if (wrongCount === 0) category = 'perfect';
        else if (wrongCount < 3) category = 'good';

        const messages = PRAISE_MESSAGES[category];
        const randomMsg = messages[Math.floor(Math.random() * messages.length)];

        return playerName ? `${randomMsg}, ${playerName}!` : `${randomMsg}!`;
    };

    const praise = useMemo(() => getPraiseMessage(), [wrongCount, playerName]);

    // Calculate dynamic stars/score percentage
    // Base 100, subtract 10 for each mistake, min 0.
    const finalScore = Math.max(0, 100 - (wrongCount * 10));

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden relative">
            {/* Background particles or effects could go here */}

            <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="glass-panel relative z-10 text-center p-8 md:p-12 rounded-3xl shadow-2xl max-w-lg w-full border-4 border-white/50"
            >
                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
                    <motion.div
                        initial={{ rotate: -180, scale: 0 }}
                        animate={{ rotate: 0, scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring' }}
                        className="bg-yellow-400 text-white w-24 h-24 rounded-full flex items-center justify-center shadow-lg border-4 border-white"
                    >
                        <span className="material-symbols-outlined text-5xl">emoji_events</span>
                    </motion.div>
                </div>

                <div className="mt-8 mb-6">
                    <h1 className="text-3xl md:text-4xl font-black text-primary mb-2 tracking-tight">{praise}</h1>
                    <p className="text-lg font-medium text-gray-500">
                        {wrongCount === 0 ? "Flawless Victory!" : "Practice makes perfect!"}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-green-100 p-4 rounded-2xl border-2 border-green-200 flex flex-col items-center">
                        <span className="text-4xl font-black text-green-600">{correctCount}</span>
                        <span className="text-xs font-bold uppercase tracking-widest text-green-800 opacity-70">Correct</span>
                    </div>
                    <div className="bg-red-100 p-4 rounded-2xl border-2 border-red-200 flex flex-col items-center">
                        <span className="text-4xl font-black text-red-500">{wrongCount}</span>
                        <span className="text-xs font-bold uppercase tracking-widest text-red-800 opacity-70">Mistakes</span>
                    </div>
                </div>

                <div className="bg-[#181511]/5 rounded-2xl p-4 mb-8 flex items-center justify-center gap-2">
                    <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Total Score</span>
                    <span className="text-4xl font-black text-primary">{finalScore}</span>
                    <span className="text-yellow-500 text-3xl">★</span>
                </div>

                <motion.button
                    onClick={resetGame}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-primary text-white px-8 py-4 rounded-xl font-black text-xl shadow-lg border-b-4 border-[#b47a1b] hover:brightness-110 active:border-b-0 active:translate-y-1 transition-all"
                >
                    Play Again
                </motion.button>
            </motion.div>
        </div>
    );
};

export default CelebrationScreen;