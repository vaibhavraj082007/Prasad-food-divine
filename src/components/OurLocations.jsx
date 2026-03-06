import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

export const OurLocations = () => {
    return (
        <section 
            className="relative py-32 flex flex-col items-center justify-center min-h-[60vh] bg-cover bg-center bg-no-repeat overflow-hidden"
            style={{ 
                backgroundImage: `linear-gradient(rgba(45, 24, 16, 0.75), rgba(45, 24, 16, 0.85)), url('/assets/banquet-bg.png')` 
            }}
        >
            <div className="relative z-10 text-center space-y-4 px-6 max-w-7xl mx-auto w-full">
                <motion.span 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-rich-gold font-bold uppercase tracking-[0.3em] text-sm inline-flex items-center justify-center gap-2"
                >
                    <MapPin className="w-4 h-4" /> Global Presence
                </motion.span>
                
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-6xl lg:text-7xl font-heading font-black text-ivory drop-shadow-2xl"
                >
                    Our <span className="text-rich-gold">Locations</span>
                </motion.h2>
                
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="pt-8 flex flex-wrap justify-center gap-4 text-ivory/80 font-body text-sm md:text-base uppercase tracking-widest font-semibold"
                >
                    <span>Kalyan</span>
                    <span className="text-rich-gold">•</span>
                    <span>Thane</span>
                    <span className="text-rich-gold">•</span>
                    <span>Navi Mumbai</span>
                    <span className="text-rich-gold">•</span>
                    <span>Borivali</span>
                    <span className="text-rich-gold">•</span>
                    <span>Vashi</span>
                    <span className="text-rich-gold">•</span>
                    <span>Chembur</span>
                </motion.div>
            </div>
        </section>
    );
};
