import React, { useState, useEffect } from 'react';

export const HeroSection = () => {
    return (
        <div
            className="relative z-10 flex flex-col items-center justify-center min-h-[100vh] px-4 text-center bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `linear-gradient(rgba(30, 15, 8, 0.7), rgba(30, 15, 8, 0.8)), url('/assets/hero-banquet.png')` }}
        >

            {/* Hero Card — glassmorphism floating over the silk background */}
            <div className="relative z-10 max-w-5xl mx-auto px-10 md:px-20 py-16 md:py-24 animate-[fadeInUp_1s_ease-out_forwards] flex flex-col items-center justify-center bg-black/40 backdrop-blur-[12px] border border-rich-gold/30 rounded-[3rem] shadow-2xl">

                {/* Gold decorative orbs */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-rich-gold/15 rounded-full blur-[80px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-rich-gold/10 rounded-full blur-[80px] pointer-events-none" />

                <div className="relative z-10">
                    <span className="text-rich-gold font-body font-bold uppercase tracking-[0.4em] text-xs mb-6 block animate-[fadeIn_1.2s_ease-out]">
                        The Pinnacle of Celebration
                    </span>

                    <h1 className="text-5xl md:text-8xl font-heading font-extrabold text-white mb-8 leading-[1.1] drop-shadow-2xl">
                        Experience Grandeur <br />
                        <span className="text-rich-gold drop-shadow-xl">PRASAD FOOD DIVINE</span>
                    </h1>

                    <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-rich-gold to-transparent mx-auto mb-10 opacity-60" />

                    <p className="text-lg md:text-xl font-body text-ivory/80 mb-14 max-w-3xl mx-auto leading-relaxed font-light">
                        Where heritage meets high-luxury. Experience India's most prestigious banquet management suite.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <button
                            onClick={() => window.location.href = '/login?mode=signup'}
                            className="group relative px-12 py-5 font-body font-bold text-lg tracking-wider bg-rich-gold text-deep-brown rounded-full overflow-hidden transition-all duration-300 hover:scale-[1.05] shadow-xl hover:shadow-2xl"
                        >
                            <span className="relative z-10">SIGN UP NOW</span>
                            <div className="absolute inset-0 h-full w-full opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                        </button>

                        <button
                            onClick={() => window.location.href = '/login'}
                            className="px-12 py-5 font-body font-bold text-lg tracking-wider bg-transparent text-ivory border-2 border-ivory/30 rounded-full transition-all duration-300 hover:bg-ivory/10 hover:border-ivory/60 hover:scale-[1.05] backdrop-blur-sm"
                        >
                            LOGIN
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
