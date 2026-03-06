import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Clock } from 'lucide-react';

export const EventCountdown = ({ eventDate, clientName }) => {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const timer = setInterval(() => {
            const difference = new Date(eventDate) - new Date();

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                });
            } else {
                clearInterval(timer);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [eventDate]);

    const timeUnits = [
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Minutes', value: timeLeft.minutes },
        { label: 'Seconds', value: timeLeft.seconds }
    ];

    return (
        <div className="text-center py-16 px-8 bg-white/40 backdrop-blur-2xl rounded-[3rem] border border-rich-gold/10 shadow-2xl relative overflow-hidden group">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-10 -left-10 w-48 h-48 bg-rich-gold/5 rounded-full blur-3xl"
            />
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -bottom-10 -right-10 w-48 h-48 bg-deep-brown/5 rounded-full blur-3xl"
            />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10"
            >
                <div className="flex justify-center mb-6">
                    <Heart className="w-12 h-12 text-rich-gold animate-pulse fill-rich-gold/10" />
                </div>
                <h1 className="text-4xl md:text-6xl font-heading font-bold text-deep-brown mb-3 uppercase tracking-tight">
                    Welcome, <span className="text-rich-gold">{clientName}</span>
                </h1>
                <p className="text-gray-400 font-bold uppercase tracking-[0.4em] text-[10px] mb-12 flex items-center justify-center gap-3">
                    <Clock className="w-4 h-4 text-rich-gold/60" />
                    Synchronizing Your Divine Celebration
                </p>

                <div className="flex justify-center gap-6 md:gap-12">
                    {timeUnits.map((unit, idx) => (
                        <div key={unit.label} className="flex flex-col items-center">
                            <div className="w-20 h-20 md:w-32 md:h-32 bg-white rounded-[2rem] shadow-2xl flex items-center justify-center border border-rich-gold/10 mb-4 relative hover:-rotate-3 transition-transform duration-500">
                                <span className="text-3xl md:text-5xl font-heading font-bold text-deep-brown tabular-nums">
                                    {unit.value.toString().padStart(2, '0')}
                                </span>
                                <div className="absolute inset-0 bg-rich-gold/[0.03] opacity-0 group-hover:opacity-100 transition-opacity rounded-[2rem]"></div>
                            </div>
                            <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-[0.3em] italic">{unit.label}</span>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};
