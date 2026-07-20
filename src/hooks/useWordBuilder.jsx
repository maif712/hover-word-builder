
import React, { useState, useRef, useEffect, memo } from 'react';

const useWordBuilder = (delay = 500) => {
    const [text, setText] = useState('');
    const [isPopping, setIsPopping] = useState(false);
    const [isHighlighting, setIsHighlighting] = useState(false);
    const [hoveredLetter, setHoveredLetter] = useState(null);
    const timerRef = useRef(null);

    // Cleanup timer on unmount
    useEffect(() => {
        return () => clearTimeout(timerRef.current);
    }, []);

    // The core function to add a letter
    const addLetter = (letter) => {
        // Safeguard: If clicked, cancel any pending hover timers to prevent double-adding
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
        setHoveredLetter(null);

        setText((prev) => {
            const newText = prev + letter;

            // Trigger animations
            setIsPopping(true);
            setIsHighlighting(true);

            // Reset animations after they complete
            setTimeout(() => setIsPopping(false), 400);
            setTimeout(() => setIsHighlighting(false), 600);

            return newText;
        });
    };

    // Hover logic (Desktop)
    const handleHover = (letter) => {
        setHoveredLetter(letter);
        if (timerRef.current) clearTimeout(timerRef.current);

        timerRef.current = setTimeout(() => {
            addLetter(letter); // Triggers addLetter which handles resetting the timer/hover state
        }, delay);
    };

    // Leave logic
    const handleLeave = () => {
        setHoveredLetter(null);
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    };

    // Clear logic
    const clear = () => {
        setText('');
        setIsPopping(false);
        setIsHighlighting(false);
        setHoveredLetter(null);
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    };

    return {
        text,
        isPopping,
        isHighlighting,
        hoveredLetter,
        handleHover,
        handleLeave,
        addLetter, // Exposed for instant clicks
        clear,
    };
};

export default useWordBuilder