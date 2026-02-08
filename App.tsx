
import React from 'react';
import { GameProvider, useGame } from './context/GameContext.js';
import MainMenu from './components/MainMenu.js';
import NumberGuessingGame from './components/NumberGuessingGame.js';
import CountingQuestGame from './components/CountingQuestGame.js';
import CelebrationScreen from './components/CelebrationScreen.js';
import HeartClickEffect from './components/HeartClickEffect.js';
import ArithmeticGame from './components/ArithmeticGame.js';
import { GameState } from './types.js';

const AppContent: React.FC = () => {
    const { gameState } = useGame();

    const renderGameState = () => {
        switch (gameState) {
            case GameState.MENU:
                return <MainMenu />;
            case GameState.NUMBER_GUESS:
                return <NumberGuessingGame />;
            case GameState.COUNTING_QUEST:
                return <CountingQuestGame />;
            case GameState.EASY_MATH:
                return <ArithmeticGame difficulty="easy" />;
            case GameState.ADVANCE_MATH:
                return <ArithmeticGame difficulty="advance" />;
            case GameState.FINISHED:
                return <CelebrationScreen />;
            default:
                return <MainMenu />;
        }
    };

    return (
        <div className="bg-background-light min-h-screen font-display text-[#181511] transition-colors duration-300">
            <div className="fixed inset-0 -z-10 bg-gradient-to-b from-magic-cyan/20 via-magic-pink/10 to-primary/20 overflow-hidden">
                <div className="absolute top-20 left-10 w-64 h-64 bg-magic-cyan opacity-20 blur-[100px] rounded-full"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-magic-pink opacity-20 blur-[120px] rounded-full"></div>
            </div>
            {renderGameState()}
        </div>
    );
};


const App: React.FC = () => {
    return (
        <GameProvider>
            <HeartClickEffect />
            <AppContent />
        </GameProvider>
    );
};

export default App;