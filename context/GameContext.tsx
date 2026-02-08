
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { GameState } from '../types.js';
import { useSounds } from '../hooks/useSounds.js';

interface GameContextProps {
    gameState: GameState;
    setGameState: (state: GameState) => void;
    score: number;
    addScore: (points: number) => void;
    resetGame: () => void;
    sounds: ReturnType<typeof useSounds>;
    correctCount: number;
    wrongCount: number;
    incrementCorrect: () => void;
    incrementWrong: () => void;
    playerName: string;
    setPlayerName: (name: string) => void;
}

const GameContext = createContext<GameContextProps | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [gameState, setGameState] = useState<GameState>(GameState.MENU);
    const [score, setScore] = useState(0);
    const [correctCount, setCorrectCount] = useState(0);
    const [wrongCount, setWrongCount] = useState(0);

    // Initialize playerName from localStorage
    const [playerName, setPlayerNameState] = useState(() => {
        return localStorage.getItem('playerName') || '';
    });

    const sounds = useSounds();

    const setPlayerName = (name: string) => {
        setPlayerNameState(name);
        localStorage.setItem('playerName', name);
    };

    const addScore = (points: number) => {
        setScore((prev) => prev + points);
    };

    const incrementCorrect = () => setCorrectCount(c => c + 1);
    const incrementWrong = () => setWrongCount(c => c + 1);

    const resetGame = () => {
        setScore(0);
        setCorrectCount(0);
        setWrongCount(0);
        setGameState(GameState.MENU);
    };

    const value = {
        gameState,
        setGameState,
        score,
        addScore,
        resetGame,
        sounds,
        correctCount,
        wrongCount,
        incrementCorrect,
        incrementWrong,
        playerName,
        setPlayerName,
    };

    return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export const useGame = (): GameContextProps => {
    const context = useContext(GameContext);
    if (!context) {
        throw new Error('useGame must be used within a GameProvider');
    }
    return context;
};