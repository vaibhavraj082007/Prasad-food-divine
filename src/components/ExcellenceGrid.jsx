import React, { useState, useEffect } from 'react';
import {
    CalendarCheck,
    FileText,
    Share2,
    MonitorSmartphone,
    UtensilsCrossed,
    UserCheck,
    ShieldCheck,
    Palmtree
} from 'lucide-react';
import { motion } from 'framer-motion';

const points = [
    {
        title: "Conflict-Free Scheduling",
        desc: "Advanced logic ensures your date is exclusively yours with zero booking overlaps.",
        icon: CalendarCheck
    },
    {
        title: "Transparent Invoicing",
        desc: "Automated GST and itemized billing with no hidden costs. Peace of mind guaranteed.",
        icon: FileText
    },
    {
        title: "Multi-Branch Synergy",
        desc: "Consistent quality whether you book in Kalyan, Thane, or Navi Mumbai.",
        icon: Share2
    },
    {
        title: "Real-Time Tracking",
        desc: "Check your menu, guest count, and payment status 24/7 via the Client Portal.",
        icon: MonitorSmartphone
    },
    {
        title: "Culinary Excellence",
        desc: "Gourmet catering options curated by Prasad Food experts with high-quality ingredients.",
        icon: UtensilsCrossed
    },
    {
        title: "Dedicated Event Manager",
        desc: "A single point of contact for a stress-free experience from planning to execution.",
        icon: UserCheck
    },
    {
        title: "Secure Payments",
        desc: "Integrated tracking for advance payments and installments with full security.",
        icon: ShieldCheck
    },
    {
        title: "Aesthetic Environments",
        desc: "Luxury hall designs tailored to your event theme with attention to every detail.",
        icon: Palmtree
    }
];

export const ExcellenceGrid = () => {
    return (
        <section id="excellence" className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16 text-center">
                    <span className="text-rich-gold font-body font-bold uppercase tracking-[0.3em] text-xs mb-4 block">
                        Why Choose PRASAD FOOD DIVINE?
                    </span>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-deep-brown mb-6">
                        Our Commitment to Excellence
                    </h2>
                    <div className="w-24 h-1 bg-rich-gold mx-auto opacity-30"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {points.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-3xl bg-ivory/30 border border-rich-gold/5 hover:border-rich-gold/20 hover:bg-white hover:shadow-2xl hover:shadow-rich-gold/5 transition-all duration-500 group"
                        >
                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-rich-gold/10 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                                <p.icon className="w-7 h-7 text-rich-gold" />
                            </div>
                            <h3 className="text-lg font-heading font-bold text-deep-brown mb-3 tracking-tight">
                                {p.title}
                            </h3>
                            <p className="text-sm font-body text-deep-brown/60 leading-relaxed font-light">
                                {p.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
