
import React from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext.js';
import { GameState } from '../types.js';

const MainMenu: React.FC = () => {
    const { setGameState, sounds, playerName, setPlayerName } = useGame();

    return (
        <div className="min-h-screen flex flex-col font-display overflow-x-hidden relative">
            <header className="w-full max-w-6xl mx-auto px-6 py-6 z-10">
                <div className="glass-panel rounded-full px-6 py-3 flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary rounded-full text-white shadow-sm">
                            <span className="material-symbols-outlined block">auto_fix_high</span>
                        </div>
                        <h1 className="text-[#181511] text-xl font-extrabold tracking-tight">Magic Math</h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 bg-white/50 px-3 py-1.5 rounded-full">
                            <span className="material-symbols-outlined text-yellow-500 text-xl">star</span>
                            <span className="font-bold text-[#181511]">0</span>
                        </div>
                        <div className="h-10 w-10 rounded-full border-2 border-primary p-0.5 overflow-hidden">
                            <img className="w-full h-full rounded-full object-cover" alt="Cartoon wizard avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJRC-ohp57Rj7DgWrhNxOvPnd-2x5KO9izebhHFkFPfvOGzY13pha2d-Pf0LMlzLFnoj6CRRjzap0CmXNTDYCNjiMIluKwrn0F0hi-YQlJmitH5yAMaarmwGd-qfUybqfpmPGPVpC85zyUyHqP6fQ0Wi67mSaZd5ntMDqmiCLnOh7yC3iVujeAxbcpldAh1r8qDrjw3PlWNw7Hav2WP36Em5flztrr60y_Q_N7QsOsMFJxQQZbJ4u9xX08AojFSUvpbaZZHP-ekHv-" />
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center px-4 relative">
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center mb-8">
                    <h2 className="text-[#181511] text-5xl md:text-7xl font-black mb-4 drop-shadow-md">Magic Kingdom</h2>
                    <p className="text-[#8a7b60] text-lg md:text-xl font-medium glass-panel inline-block px-6 py-2 rounded-full">Choose your magical adventure!</p>
                </motion.div>

                <div className="mb-8 w-full max-w-md">
                    <div className="glass-panel p-2 rounded-full flex items-center shadow-lg border-2 border-white/50 focus-within:border-primary transition-colors">
                        <div className="bg-primary/10 p-2 rounded-full mr-2">
                            <span className="material-symbols-outlined text-primary">person</span>
                        </div>
                        <input
                            type="text"
                            placeholder="Enter your Wizard Name..."
                            className="bg-transparent border-none outline-none text-lg font-bold text-[#181511] placeholder-gray-400 w-full"
                            value={playerName}
                            onChange={(e) => setPlayerName(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl px-4">
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setGameState(GameState.NUMBER_GUESS)} className="group relative flex flex-col items-center p-8 glass-panel rounded-xl transition-all duration-300 border-b-8 border-magic-cyan">
                        <div className="w-full aspect-video rounded-lg overflow-hidden mb-6 bg-gradient-to-br from-magic-cyan/20 to-blue-400/20 flex items-center justify-center">
                            <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Magical stone bridge" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDO8MDQCAscXSKV_sfWC4Zw-IL-vgQ3pRIaYBPZX934uTSiOmVMu1pxxoYtKuq7O3HvYelr97u3yxON8CphWANwftcJHXQ1tWJfHN3cfLN0UsOXgzVyOvdCBafpiOHEt-HEvd6gYAfYawT6k_FU-SutjuBltl6ppQtOroroB7pv42tlMgLYzLv1Xyo-8rC36XtUzsO56XHiJQybRkGYjPBbkCQv_NP8lSTgcbrtB82quChXmD6AVqH0T3QxbcgRFgWFXNEwBsgquhKD" />
                        </div>
                        <div className="bg-magic-cyan text-white px-8 py-4 rounded-full font-black text-xl md:text-2xl shadow-lg border-b-4 border-cyan-700 mb-2 w-full">Before / After</div>
                        <p className="text-[#8a7b60] font-bold uppercase tracking-widest text-xs">Bridge of Destiny</p>
                    </motion.button>

                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setGameState(GameState.COUNTING_QUEST)} className="group relative flex flex-col items-center p-8 glass-panel rounded-xl transition-all duration-300 border-b-8 border-primary">
                        <div className="w-full aspect-video rounded-lg overflow-hidden mb-6 bg-gradient-to-br from-primary/20 to-magic-pink/20 flex items-center justify-center">
                            <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Enchanted forest" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4aPAeXWGsHMekmJqHR2UIR3BdNAzkhWGp5DJ8gPfSjIltvneLLXV8B4fl8BcF4FblSR8gqSLrbKpvRsDE7hWwqUcjnYr2os0y2J-TebHFrrY5oWbSlCUYOHHC5mc0Wua2khaIH0E2ZUDdZDXzPzk5d8SVLDASTcnKcD162ObxEmP48m2-3R-E0FCIj2y1iusV6mdjVKJnIstTNvZ1pLHZ9I7yOY6F5Dc0JWHbmbS5SQW-JOJKSREShLH9yiVYOqQypLQmIgyv9ubL" />
                        </div>
                        <div className="bg-primary text-white px-8 py-4 rounded-full font-black text-xl md:text-2xl shadow-lg border-b-4 border-[#b47a1b] mb-2 w-full">Counting Quest</div>
                        <p className="text-[#8a7b60] font-bold uppercase tracking-widest text-xs">Whispering Woods</p>
                    </motion.button>

                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setGameState(GameState.EASY_MATH)} className="group relative flex flex-col items-center p-8 glass-panel rounded-xl transition-all duration-300 border-b-8 border-green-500">
                        <div className="w-full aspect-video rounded-lg overflow-hidden mb-6 bg-gradient-to-br from-green-400/20 to-yellow-400/20 flex items-center justify-center">
                            <span className="material-symbols-outlined text-8xl text-green-500">emoji_nature</span>
                        </div>
                        <div className="bg-green-500 text-white px-8 py-4 rounded-full font-black text-xl md:text-2xl shadow-lg border-b-4 border-green-700 mb-2 w-full">Easy Math</div>
                        <p className="text-[#8a7b60] font-bold uppercase tracking-widest text-xs">Meadow of Basics</p>
                    </motion.button>

                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setGameState(GameState.ADVANCE_MATH)} className="group relative flex flex-col items-center p-8 glass-panel rounded-xl transition-all duration-300 border-b-8 border-purple-500">
                        <div className="w-full aspect-video rounded-lg overflow-hidden mb-6 bg-gradient-to-br from-purple-400/20 to-pink-400/20 flex items-center justify-center">
                            <span className="material-symbols-outlined text-8xl text-purple-500">auto_awesome</span>
                        </div>
                        <div className="bg-purple-500 text-white px-8 py-4 rounded-full font-black text-xl md:text-2xl shadow-lg border-b-4 border-purple-700 mb-2 w-full">Advance Math</div>
                        <p className="text-[#8a7b60] font-bold uppercase tracking-widest text-xs">Galaxy of Genius</p>
                    </motion.button>
                </div>
            </main>

            <footer className="w-full max-w-6xl mx-auto px-6 pb-8 flex justify-between items-center z-10">
                <div className="flex gap-4">
                    <button onClick={sounds.toggleMute} className="h-12 w-12 rounded-full bg-white flex items-center justify-center text-[#181511] shadow-md hover:bg-primary hover:text-white transition-all">
                        <span className="material-symbols-outlined">{!sounds.isMuted ? 'volume_up' : 'volume_off'}</span>
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default MainMenu;