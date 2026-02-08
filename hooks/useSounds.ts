import { Howl, Howler } from 'howler';
import { useCallback, useMemo, useState, useEffect } from 'react';

const sounds = {
    success: new Howl({ src: ['https://actions.google.com/sounds/v1/positive/success.ogg'] }),
    error: new Howl({ src: ['https://actions.google.com/sounds/v1/negative/failure.ogg'] }),
    celebrate: new Howl({ src: ['https://actions.google.com/sounds/v1/human_voices/human_group_enthusiastic_cheering.ogg'] }),
    music: new Howl({
        src: ['https://assets.codepen.io/217233/bg-music.mp3'],
        loop: true,
        volume: 0.3,
        html5: true, // for autoplay
    }),
};

export const useSounds = () => {
    const [isMuted, setIsMuted] = useState(() => {
        return localStorage.getItem('isMuted') === 'true';
    });

    // Initialize mute state
    useEffect(() => {
        Howler.mute(isMuted);
    }, [isMuted]);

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

    const playSuccess = useCallback(() => {
        if (!isMuted) sounds.success.play();
    }, [isMuted]);

    const playError = useCallback(() => {
        if (!isMuted) sounds.error.play();
    }, [isMuted]);

    const playCelebrate = useCallback(() => {
        if (!isMuted) sounds.celebrate.play();
    }, [isMuted]);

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
            Howler.mute(newState);
            if (newState) {
                window.speechSynthesis.cancel();
            } else {
                if (!sounds.music.playing()) {
                    sounds.music.play();
                    sounds.music.fade(0, 0.3, 1000);
                }
            }
            return newState;
        });
    }, []);

    // Ensure music plays if not muted and not already playing
    useEffect(() => {
        const handleUserInteraction = () => {
            if (!isMuted && !sounds.music.playing()) {
                sounds.music.play();
                sounds.music.fade(0, 0.3, 1000);
            }
        };

        window.addEventListener('click', handleUserInteraction, { once: true });
        return () => window.removeEventListener('click', handleUserInteraction);
    }, [isMuted]);


    return useMemo(() => ({
        playSuccess,
        playError,
        playCelebrate,
        playRightAnswer,
        playWrongAnswer,
        toggleMute,
        isMuted,
    }), [playSuccess, playError, playCelebrate, playRightAnswer, playWrongAnswer, toggleMute, isMuted]);
};
