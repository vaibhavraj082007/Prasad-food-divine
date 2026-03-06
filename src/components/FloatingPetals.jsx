import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const GoldFlake = ({ delay, duration, startX, endX, size, color }) => {
    return (
        <motion.div
            initial={{ y: '-10vh', x: startX, opacity: 0, rotate: 0 }}
            animate={{
                y: '110vh',
                x: endX,
                opacity: [0, 0.6, 0.6, 0],
                rotate: [0, 720]
            }}
            transition={{
                duration: duration,
                delay: delay,
                repeat: Infinity,
                ease: 'linear'
            }}
            className="absolute blur-[0.5px] pointer-events-none"
            style={{
                width: size,
                height: size * 0.8,
                borderRadius: '2px',
                clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
                opacity: 0.15,
                backgroundColor: color
            }}
        />
    );
};

export const FloatingPetals = () => {
    const petalColors = ['#D4AF37', '#FFD700', '#F9E4B7', '#B8860B']; // Gold palette

    const flakes = Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        delay: Math.random() * 20,
        duration: 20 + Math.random() * 15,
        startX: `${Math.random() * 100}vw`,
        endX: `${Math.random() * 100}vw`,
        size: 5 + Math.random() * 15,
        color: petalColors[Math.floor(Math.random() * petalColors.length)]
    }));

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {flakes.map((flake) => (
                <GoldFlake key={flake.id} {...flake} />
            ))}
        </div>
    );
};
