import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ClickParticle {
    id: number;
    x: number;
    y: number;
}

const HeartClickEffect: React.FC = () => {
    const [clicks, setClicks] = useState<ClickParticle[]>([]);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            const id = Date.now();
            setClicks(prev => [...prev, { id, x: e.clientX, y: e.clientY }]);
            setTimeout(() => {
                setClicks(prev => prev.filter(click => click.id !== id));
            }, 1000);
        };

        window.addEventListener('click', handleClick);
        return () => window.removeEventListener('click', handleClick);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-50">
            <AnimatePresence>
                {clicks.map(click => (
                    <React.Fragment key={click.id}>
                         {/* Expand Ring */}
                        <motion.div
                            initial={{ width: 0, height: 0, opacity: 0.8, x: click.x, y: click.y }}
                            animate={{ 
                                width: 100, 
                                height: 100, 
                                opacity: 0, 
                                x: click.x - 50, 
                                y: click.y - 50 
                            }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="absolute rounded-full border-2 border-red-500"
                        />
                        {/* Falling Hearts */}
                        {[...Array(5)].map((_, i) => (
                            <motion.div
                                key={`${click.id}-${i}`}
                                initial={{ 
                                    opacity: 1, 
                                    x: click.x, 
                                    y: click.y, 
                                    scale: 0.5 + Math.random() * 0.5 
                                }}
                                animate={{ 
                                    opacity: 0, 
                                    x: click.x + (Math.random() - 0.5) * 100, 
                                    y: click.y + 100 + Math.random() * 50,
                                    rotate: Math.random() * 360
                                }}
                                transition={{ duration: 0.8, ease: "easeIn" }}
                                className="absolute text-red-500"
                            >
                                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                            </motion.div>
                        ))}
                    </React.Fragment>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default HeartClickEffect;
