import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const LoadingSpinner = ({ label = 'Synchronizing PRASAD FOOD DIVINE...' }) => {
    return (
        <div className="flex flex-col items-center justify-center p-12">
            <div className="relative w-16 h-16">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-4 border-rich-gold/10 border-t-rich-gold"
                />
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 flex items-center justify-center text-rich-gold text-xl"
                >
                    ⚜️
                </motion.div>
            </div>
            <p className="mt-6 text-[9px] uppercase font-bold tracking-[0.4em] text-deep-brown/40">
                {label}
            </p>
        </div>
    );
};

export const SkeletonRow = ({ columns = 4 }) => (
    <div className="animate-pulse flex p-4 gap-4 border-b border-gray-50 items-center">
        {Array.from({ length: columns }).map((_, i) => (
            <div key={i} className="h-4 bg-gray-100 rounded-lg flex-1" />
        ))}
    </div>
);
