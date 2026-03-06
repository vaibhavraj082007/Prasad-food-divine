import React, { useState, useEffect } from 'react';
import { Network, TrendingUp, LineChart } from 'lucide-react';

const features = [
    {
        title: 'Multi-Branch Control',
        description: 'Manage all your venues from a single, centralized dashboard with ease.',
        icon: <Network className="w-8 h-8 text-rich-gold" strokeWidth={1.5} />
    },
    {
        title: 'Smart Lead Tracking',
        description: 'Never miss an inquiry. Capture, nurture, and convert leads effectively.',
        icon: <TrendingUp className="w-8 h-8 text-rich-gold" strokeWidth={1.5} />
    },
    {
        title: 'Real-Time Analytics',
        description: 'Gain powerful insights into revenue, bookings, and performance instantly.',
        icon: <LineChart className="w-8 h-8 text-rich-gold" strokeWidth={1.5} />
    }
];

export const FeatureCards = () => {
    return (
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-32 mt-24 md:mt-32 grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
                <div key={index}
                    className="glass-card p-10 flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl bg-white/25 hover:bg-white/40 border-white/40"
                    style={{ animation: `fadeInUp 0.8s ease-out ${0.2 * index}s both` }}>

                    <div className="flex items-center justify-center w-16 h-16 bg-white/60 backdrop-blur-md rounded-2xl mb-6 shadow-sm border border-white/80 rotate-3 transition-transform hover:rotate-6">
                        <div className="-rotate-3">
                            {feature.icon}
                        </div>
                    </div>

                    <h3 className="text-xl font-heading font-bold text-deep-brown mb-4 relative inline-block">
                        {feature.title}
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-0.5 bg-gradient-to-r from-transparent via-rich-gold to-transparent opacity-60"></div>
                    </h3>

                    <p className="font-body text-gray-700/90 leading-relaxed text-[15px] font-light mt-2">
                        {feature.description}
                    </p>
                </div>
            ))}
        </div>
    );
};
