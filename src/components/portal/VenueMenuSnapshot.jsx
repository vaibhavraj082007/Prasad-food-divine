import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Utensils, Star, CheckCircle } from 'lucide-react';

export const VenueMenuSnapshot = ({ booking, planning }) => {
    const menuCategories = planning?.menu_details || { starters: [], main_course: [], desserts: [] };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Venue Card */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-rich-gold/10"
            >
                <div className="h-80 relative group">
                    <img
                        src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1000"
                        alt="Venue"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-brown to-transparent opacity-80" />
                    <div className="absolute inset-0 flex items-end p-10">
                        <div>
                            <p className="text-rich-gold/80 text-[10px] font-bold uppercase tracking-[0.4em] mb-2">Sanctified Space</p>
                            <h3 className="text-4xl font-heading font-bold text-white uppercase tracking-tight">
                                {booking?.hall_name || 'Imperial Pavilion'}
                            </h3>
                        </div>
                    </div>
                </div>
                <div className="p-10 space-y-6 bg-white">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-ivory rounded-2xl border border-rich-gold/10">
                            <MapPin className="w-6 h-6 text-rich-gold" />
                        </div>
                        <div>
                            <p className="text-deep-brown font-heading font-bold text-lg">{booking?.branch || 'Mumbai Central'}</p>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-0.5">Prime Location Architecture</p>
                        </div>
                    </div>
                    <p className="text-gray-500 text-sm font-medium italic leading-relaxed opacity-70">
                        A sanctuary of elegance where every detail is meticulously curated to host your life's most significant transitions.
                    </p>
                </div>
            </motion.div>

            {/* Menu Snapshot */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-[3rem] p-10 shadow-2xl border border-rich-gold/10 flex flex-col relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-10 opacity-[0.03]">
                    <Utensils className="w-40 h-40 text-deep-brown" />
                </div>

                <div className="flex justify-between items-start mb-12 relative z-10">
                    <div>
                        <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-2">Gastronomic Selection</p>
                        <h3 className="text-3xl font-heading font-bold text-deep-brown flex items-center gap-4 uppercase tracking-tight">
                            The Divine Palate
                        </h3>
                    </div>
                    <span className="px-5 py-2.5 bg-ivory text-rich-gold text-[10px] font-bold uppercase tracking-[0.2em] border border-rich-gold/10 rounded-full shadow-sm">
                        {planning?.menu_package || 'Grand'} Collection
                    </span>
                </div>

                <div className="space-y-8 flex-1 relative z-10">
                    {['starters', 'main_course', 'desserts'].map((category) => (
                        <div key={category}>
                            <h4 className="text-[10px] text-rich-gold font-bold uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
                                <div className="w-1.5 h-1.5 bg-rich-gold rounded-full shadow-gold"></div>
                                {category.replace('_', ' ')}
                            </h4>
                            <div className="flex flex-wrap gap-3">
                                {menuCategories[category]?.length > 0 ? (
                                    menuCategories[category].map((dish, i) => (
                                        <span key={i} className="px-4 py-2 bg-ivory/50 rounded-xl text-[10px] font-bold text-deep-brown border border-rich-gold/5 flex items-center gap-2 group hover:bg-white hover:border-rich-gold/20 transition-all duration-300">
                                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                                            {dish}
                                        </span>
                                    ))
                                ) : (
                                    <span className="text-[10px] text-gray-400 uppercase tracking-widest italic opacity-50">Refining Selections...</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 p-6 bg-ivory/50 rounded-2xl border border-rich-gold/10 relative z-10">
                    <div className="flex items-center gap-4">
                        <Star className="w-5 h-5 text-rich-gold fill-rich-gold/20" />
                        <p className="text-[10px] text-deep-brown/70 font-bold uppercase tracking-widest leading-relaxed">
                            Catering Logistics Finalized for <span className="text-rich-gold">{booking?.guest_count || 300}</span> Dignitaries.
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
