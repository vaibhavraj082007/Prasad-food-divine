import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Users, Maximize, Star, CheckCircle2, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const banquets = [
    {
        id: 1,
        name: "Grand Regency Palace",
        location: "Kalyan Branch",
        description: "A luxury venue for grand celebrations, featuring majestic mahogany pillars and high gold-leaf ceilings.",
        capacity: "500 - 1500 Guests",
        size: "18,500 sq. ft.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800",
        tasks: ["Finalize floral arrangements", "Inspect chandelier lighting", "Setup VIP lounge"],
        availability: "Available for Nov-Jan 2026"
    },
    {
        id: 2,
        name: "Imperial Gold Suite",
        location: "Thane Branch",
        description: "An elegant, airy space perfect for sophisticated galas and royal wedding receptions.",
        capacity: "400 - 1200 Guests",
        size: "15,000 sq. ft.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800",
        tasks: ["Coordinate with catering team", "Sound system check", "Valet parking briefing"],
        availability: "Limited slots for Dec 2025"
    },
    {
        id: 3,
        name: "Mahogany Majestic",
        location: "Navi Mumbai Branch",
        description: "Warm brown wood aesthetics meet grand ivory lighting for an intimate yet prestigious celebration.",
        capacity: "300 - 800 Guests",
        size: "12,000 sq. ft.",
        rating: 4,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800",
        tasks: ["Stage decoration layout", "Menu card printing", "Staff uniform check"],
        availability: "Bookings open for Q1 2026"
    },
    {
        id: 4,
        name: "Celestial Ivory Hall",
        location: "Kalyan Branch",
        description: "A breathtaking flagship hall with pure white marble floors and intricate gold detailing.",
        capacity: "800 - 1800 Guests",
        size: "22,000 sq. ft.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800",
        tasks: ["Security protocol briefing", "HVAC system maintenance", "Red carpet cleaning"],
        availability: "Sold out for Dec 2025"
    },
    {
        id: 5,
        name: "The Golden Leaf",
        location: "Thane Branch",
        description: "Bespoke furniture and high-end decor create an atmosphere of unparalleled wealth and comfort.",
        capacity: "250 - 600 Guests",
        size: "10,000 sq. ft.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800",
        tasks: ["Table setting audit", "Inventory count", "Bar stock replenishment"],
        availability: "Weekend slots available"
    },
    {
        id: 6,
        name: "Palace of Divine",
        location: "Navi Mumbai Branch",
        description: "Our grandest venue, representing the peak of luxury and hospitality excellence.",
        capacity: "1000 - 3000 Guests",
        size: "35,000 sq. ft.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800",
        tasks: ["Global state sync test", "Pricing strategy review", "Media coverage coordination"],
        availability: "Premium dates only"
    }
];

export const BanquetGallery = () => {
    const { role, isAuthenticated } = useAuth();

    return (
        <section className="py-28 bg-ivory/50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-24">
                    <span className="text-rich-gold font-body font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">
                        Our Prestigious Portfolio
                    </span>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-deep-brown mb-6">
                        Luxury Banquet Gallery
                    </h2>
                    <p className="text-deep-brown/60 max-w-2xl mx-auto font-body text-sm leading-relaxed">
                        Discover the finest venues curated for your most precious celebrations, featuring our signature PRASAD FOOD DIVINE aesthetic.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
                    {banquets.map((hall, index) => (
                        <motion.div
                            key={hall.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            viewport={{ once: true }}
                            className="group flex flex-col h-full"
                        >
                            {/* Photo Container */}
                            <div className="relative h-80 rounded-[2.5rem] overflow-hidden border border-rich-gold/20 shadow-2xl transition-all duration-700 group-hover:shadow-rich-gold/20 mb-10 flex-shrink-0">
                                <img
                                    src={hall.image}
                                    alt={hall.name}
                                    className="w-full h-64 object-cover rounded-t-3xl shadow-lg"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-deep-brown/60 via-transparent to-transparent opacity-60" />
                                <div className="absolute bottom-8 left-8">
                                    <div className="flex items-center gap-2 text-ivory/90 text-[10px] font-bold uppercase tracking-widest mb-1">
                                        <MapPin className="w-3.5 h-3.5 text-rich-gold" />
                                        {hall.location}
                                    </div>
                                    <h3 className="text-2xl font-heading font-bold text-ivory">
                                        {hall.name}
                                    </h3>
                                </div>
                            </div>

                            {/* Detailed Card - Refined spacing for 'airy' look */}
                            <div className="px-4 flex-1 flex flex-col pb-4">
                                <div className="space-y-4 flex-1 flex flex-col">
                                    <p className="text-deep-brown/70 text-sm font-body leading-relaxed min-h-[3rem]">
                                        {hall.description}
                                    </p>

                                    <div className="flex items-center justify-between pb-4 border-b border-rich-gold/10">
                                        <div className="flex items-center gap-1.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className={`w-3.5 h-3.5 ${i < hall.rating ? 'fill-rich-gold text-rich-gold' : 'text-gray-200'}`}
                                                />
                                            ))}
                                        </div>
                                        <span className="text-[10px] font-bold text-rich-gold uppercase tracking-widest">
                                            Premium Venue
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-8 pt-2 mt-auto">
                                        <div className="space-y-1.5">
                                            <div className="flex items-center gap-2 text-deep-brown/40 uppercase tracking-[0.15em] text-[9px] font-bold">
                                                <Users className="w-3.5 h-3.5" /> Capacity
                                            </div>
                                            <p className="text-xs font-heading font-bold text-deep-brown">{hall.capacity}</p>
                                        </div>
                                        <div className="space-y-1.5">
                                            <div className="flex items-center gap-2 text-deep-brown/40 uppercase tracking-[0.15em] text-[9px] font-bold">
                                                <Maximize className="w-3.5 h-3.5" /> Hall Size
                                            </div>
                                            <p className="text-xs font-heading font-bold text-deep-brown">{hall.size}</p>
                                        </div>
                                    </div>

                                    {/* Role-Specific Actions */}
                                    {(role === 'Customer' || role === 'Staff') && (
                                        <div className="pt-6">
                                            {role === 'Customer' ? (
                                                <div className="flex items-center justify-between p-4 bg-deep-brown rounded-2xl text-ivory">
                                                    <div className="flex items-center gap-3">
                                                        <Calendar className="w-4 h-4 text-rich-gold" />
                                                        <p className="text-[10px] font-heading font-medium tracking-wide">{hall.availability}</p>
                                                    </div>
                                                    <button className="text-[9px] bg-rich-gold text-deep-brown px-4 py-2 rounded-full font-bold hover:bg-white transition-colors uppercase tracking-widest">
                                                        Enquire
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="p-4 bg-ivory rounded-2xl border border-rich-gold/10">
                                                    <p className="text-[9px] font-bold text-rich-gold uppercase tracking-widest mb-3 flex items-center gap-2">
                                                        <CheckCircle2 className="w-3.5 h-3.5" /> Preparation Status
                                                    </p>
                                                    <div className="flex -space-x-2">
                                                        {[1, 2, 3].map(i => <div key={i} className="w-6 h-6 rounded-full bg-deep-brown border-2 border-ivory" />)}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
