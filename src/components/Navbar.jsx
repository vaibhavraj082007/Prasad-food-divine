import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, ChevronDown } from 'lucide-react';

export const Navbar = () => {
    const [isContactOpen, setIsContactOpen] = React.useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 px-4 md:px-8 py-6">
            <div className="max-w-7xl mx-auto bg-black/20 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex justify-between items-center transition-all duration-300 shadow-xl">
                <div className="flex items-center gap-2 cursor-pointer group">
                    <Link to="/" className="text-2xl font-heading font-bold text-ivory tracking-wide group-hover:text-rich-gold transition-all duration-300 drop-shadow-md">
                        PRASAD FOOD <span className="text-rich-gold">DIVINE</span> <span className="text-xl">🏆</span>
                    </Link>
                </div>

                <div className="relative">
                    <button
                        onClick={() => setIsContactOpen(!isContactOpen)}
                        className="flex items-center gap-2 px-6 py-2.5 bg-rich-gold text-deep-brown rounded-full font-body font-bold uppercase tracking-widest text-[10px] hover:bg-ivory hover:text-deep-brown transition-all duration-300 shadow-lg shadow-rich-gold/20 group"
                    >
                        Contact Us
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isContactOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                        {isContactOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className="absolute right-0 mt-4 w-72 bg-white border border-rich-gold/20 rounded-[2rem] shadow-2xl p-6 z-50 overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-rich-gold/5 rounded-full -mr-12 -mt-12 blur-2xl" />

                                <div className="space-y-6 relative z-10">
                                    <div className="flex items-center gap-4 group">
                                        <div className="w-10 h-10 bg-ivory rounded-xl flex items-center justify-center border border-rich-gold/10 group-hover:bg-rich-gold/10 transition-colors">
                                            <Phone className="w-4 h-4 text-rich-gold" />
                                        </div>
                                        <div>
                                            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Call Us</p>
                                            <p className="text-xs font-heading font-bold text-deep-brown tracking-wide">+91 98765 43210</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 group">
                                        <div className="w-10 h-10 bg-ivory rounded-xl flex items-center justify-center border border-rich-gold/10 group-hover:bg-rich-gold/10 transition-colors">
                                            <Mail className="w-4 h-4 text-rich-gold" />
                                        </div>
                                        <div>
                                            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Email Us</p>
                                            <p className="text-xs font-heading font-bold text-deep-brown tracking-wide">contact@prasadfooddivine.com</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 group">
                                        <div className="w-10 h-10 bg-ivory rounded-xl flex items-center justify-center border border-rich-gold/10 group-hover:bg-rich-gold/10 transition-colors mt-0.5">
                                            <MapPin className="w-4 h-4 text-rich-gold" />
                                        </div>
                                        <div>
                                            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Locations</p>
                                            <p className="text-xs font-heading font-bold text-deep-brown tracking-wide leading-relaxed">
                                                Kalyan | Thane | Navi Mumbai
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </nav>
    );
};
