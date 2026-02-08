import { useCallback, useMemo, useState } from 'react';

export const useSounds = () => {
    const [isMuted, setIsMuted] = useState(() => {
        return localStorage.getItem('isMuted') === 'true';
    });

    const speak = useCallback((text: string) => {
        if (isMuted) return;

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        // Try to find a female voice
        const voices = window.speechSynthesis.getVoices();
        const femaleVoice = voices.find(v =>
            v.name.toLowerCase().includes('female') ||
            v.name.toLowerCase().includes('zira') ||
            v.name.toLowerCase().includes('samantha') ||
            v.name.toLowerCase().includes('google us english')
        );

        if (femaleVoice) {
            utterance.voice = femaleVoice;
        }

        // Adjust pitch and rate for a friendlier tone
        utterance.pitch = 1.2;
        utterance.rate = 1.0;

        window.speechSynthesis.speak(utterance);
    }, [isMuted]);

    // Sound effects are now no-ops as requested (Narration only)
    const playSuccess = useCallback(() => { }, []);
    const playError = useCallback(() => { }, []);
    const playCelebrate = useCallback(() => { }, []);
    const playClap = useCallback(() => { }, []);

    const playRightAnswer = useCallback(() => {
        speak("Right Answer!");
    }, [speak]);

    const playWrongAnswer = useCallback(() => {
        speak("Wrong!");
    }, [speak]);

    const toggleMute = useCallback(() => {
        setIsMuted(prev => {
            const newState = !prev;
            localStorage.setItem('isMuted', String(newState));
            if (newState) {
                window.speechSynthesis.cancel();
            }
            return newState;
        });
    }, []);

    return useMemo(() => ({
        playSuccess,
        playError,
        playCelebrate,
        playClap,
        playRightAnswer,
        playWrongAnswer,
        toggleMute,
        isMuted,
    }), [playSuccess, playError, playCelebrate, playClap, playRightAnswer, playWrongAnswer, toggleMute, isMuted]);
};
