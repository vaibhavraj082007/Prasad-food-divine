import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Home, Sparkles } from 'lucide-react';
import { FloatingPetals } from '../components/FloatingPetals';

export const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-ivory flex items-center justify-center p-6 relative overflow-hidden">
            <FloatingPetals />

            {/* Background Mandala Accent */}
            <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-multiply flex items-center justify-center">
                <svg className="w-[800px] h-[800px] animate-reverse-spin" viewBox="0 0 100 100">
                    <path d="M50,0 C65,25 75,35 100,50 C75,65 65,75 50,100 C35,75 25,65 0,50 C25,35 35,25 50,0 Z" fill="#3D1E0B" />
                </svg>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 text-center max-w-md"
            >
                <span className="text-8xl font-heading font-bold text-rich-gold/20 block mb-4">404</span>
                <h1 className="text-4xl font-heading font-bold text-deep-brown mb-4">Lost in Elegance?</h1>
                <p className="text-gray-500 mb-10 leading-relaxed font-light italic">
                    "Like a wedding invitation delivered to the wrong house, this page doesn't seem to exist."
                </p>

                <button
                    onClick={() => navigate('/')}
                    className="inline-flex items-center gap-3 px-10 py-5 bg-deep-brown text-white rounded-full font-bold uppercase text-xs tracking-widest hover:opacity-90 transition-all shadow-xl group"
                >
                    <Home className="w-4 h-4" />
                    Return to Grand Entrance
                    <Sparkles className="w-4 h-4 text-rich-gold opacity-50 group-hover:animate-pulse" />
                </button>
            </motion.div>

            {/* Decor */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rich-gold opacity-5 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-deep-brown opacity-5 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2" />
        </div>
    );
};
