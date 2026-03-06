import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export const BranchPerformance = ({ data }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-10 border-rich-gold/10 shadow-xl h-[480px]"
        >
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h3 className="text-2xl font-heading font-bold text-deep-brown flex items-center gap-2">
                        <div className="w-1.5 h-6 bg-rich-gold rounded-full" />
                        Branch Performance
                    </h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-2 font-body">Revenue vs. Target Comparison</p>
                </div>
                <div className="flex gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-deep-brown"></div>
                        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Actual</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-rich-gold/30"></div>
                        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Target</span>
                    </div>
                </div>
            </div>

            <div className="h-[320px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#D4AF37" opacity={0.1} />
                        <XAxis
                            dataKey="branch"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#3D1E0B', fontSize: 11, fontWeight: '600', opacity: 0.6 }}
                            dy={12}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#3D1E0B', fontSize: 10, fontWeight: '600', opacity: 0.4 }}
                            tickFormatter={(value) => `₹${value / 100000}L`}
                        />
                        <Tooltip
                            cursor={{ fill: 'rgba(212,175,55,0.03)' }}
                            contentStyle={{
                                borderRadius: '1.5rem',
                                border: '1px solid rgba(212,175,55,0.2)',
                                boxShadow: '0 20px 40px -10px rgba(61,30,11,0.1)',
                                background: 'rgba(250,245,239,0.95)',
                                backdropFilter: 'blur(10px)',
                                padding: '1.5rem'
                            }}
                        />
                        <Bar
                            dataKey="revenue"
                            name="Actual Revenue"
                            fill="#3D1E0B"
                            radius={[6, 6, 0, 0]}
                            barSize={40}
                        />
                        <Bar
                            dataKey="target"
                            name="Target Revenue"
                            fill="#D4AF37"
                            fillOpacity={0.2}
                            stroke="#D4AF37"
                            strokeWidth={1}
                            radius={[6, 6, 0, 0]}
                            barSize={40}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
};
