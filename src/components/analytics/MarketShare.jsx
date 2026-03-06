import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export const MarketShare = ({ data }) => {
    const COLORS = ['#2D1810', '#D4AF37', '#EAE3D9', '#5A3A22'];

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-10 border-rich-gold/10 shadow-xl h-[480px]"
        >
            <div className="mb-8">
                <h3 className="text-2xl font-heading font-bold text-deep-brown flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-rich-gold rounded-full" />
                    Market Share
                </h3>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-2 font-body">Profit Distribution by Event Type</p>
            </div>

            <div className="h-[280px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            innerRadius={80}
                            outerRadius={110}
                            paddingAngle={8}
                            dataKey="value"
                            animationBegin={200}
                            animationDuration={1500}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                borderRadius: '1.5rem',
                                border: '1px solid rgba(212,175,55,0.2)',
                                boxShadow: '0 20px 40px -10px rgba(61,30,11,0.1)',
                                background: 'rgba(250,245,239,0.95)',
                                backdropFilter: 'blur(10px)',
                                padding: '1rem'
                            }}
                        />
                        <Legend
                            verticalAlign="bottom"
                            align="center"
                            iconType="circle"
                            formatter={(value) => <span className="text-[10px] font-bold text-deep-brown/60 uppercase tracking-widest ml-1">{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>

                {/* Center Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mb-10 translate-y-[-5px]">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Growth</span>
                    <span className="text-3xl font-heading font-bold text-deep-brown">+24%</span>
                </div>
            </div>
        </motion.div>
    );
};
