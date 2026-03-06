import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, TrendingUp, Award } from 'lucide-react';

export const ManagerLeaderboard = ({ managers }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2rem] p-10 border border-rich-gold/10 shadow-2xl relative overflow-hidden shadow-deep-brown/[0.02]"
        >
            <div className="absolute top-0 right-0 p-10 opacity-[0.03]">
                <Trophy className="w-40 h-40 text-rich-gold" />
            </div>

            <div className="flex justify-between items-end mb-12">
                <div>
                    <h3 className="text-3xl font-heading font-bold text-deep-brown flex items-center gap-2">
                        <div className="w-1.5 h-6 bg-rich-gold rounded-full" />
                        Top Performing Managers
                    </h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-2 font-body">Lead Conversion & Service Excellence</p>
                </div>
                <button className="text-[9px] font-bold text-rich-gold uppercase tracking-[0.3em] border-b-2 border-rich-gold/20 pb-1 hover:text-deep-brown hover:border-rich-gold transition-all">
                    View Full performance
                </button>
            </div>

            <table className="w-full">
                <thead>
                    <tr className="text-left border-b border-rich-gold/5 pb-4">
                        <th className="pb-6 text-[9px] text-gray-400 font-bold uppercase tracking-[0.3em] px-4">Rank</th>
                        <th className="pb-6 text-[9px] text-gray-400 font-bold uppercase tracking-[0.3em] px-4">Executive</th>
                        <th className="pb-6 text-[9px] text-gray-400 font-bold uppercase tracking-[0.3em] px-4">Location</th>
                        <th className="pb-6 text-[9px] text-gray-400 font-bold uppercase tracking-[0.3em] px-4 text-center">Conversions</th>
                        <th className="pb-6 text-[9px] text-gray-400 font-bold uppercase tracking-[0.3em] px-4 text-right">CSAT</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-rich-gold/5">
                    {managers.map((manager, index) => (
                        <tr key={index} className="group hover:bg-ivory/30 transition-all duration-300">
                            <td className="py-6 px-4">
                                <div className="flex items-center gap-3">
                                    {index === 0 ? (
                                        <Award className="w-6 h-6 text-rich-gold animate-pulse" />
                                    ) : (
                                        <span className="w-6 h-6 flex items-center justify-center bg-gray-50 rounded-full text-[10px] font-bold text-gray-400 font-body">
                                            {index + 1}
                                        </span>
                                    )}
                                </div>
                            </td>
                            <td className="py-6 px-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-ivory flex items-center justify-center text-sm font-bold text-deep-brown border border-rich-gold/20 group-hover:border-rich-gold/40 transition-colors">
                                        {manager.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-deep-brown group-hover:text-rich-gold transition-colors">{manager.name}</p>
                                        <p className="text-[9px] text-gray-400 uppercase tracking-widest mt-0.5">Senior Associate</p>
                                    </div>
                                </div>
                            </td>
                            <td className="py-6 px-4">
                                <span className="px-3 py-1 bg-ivory text-deep-brown text-[10px] font-bold uppercase tracking-widest border border-rich-gold/10 rounded-lg group-hover:bg-white transition-colors">
                                    {manager.branch}
                                </span>
                            </td>
                            <td className="py-6 px-4 text-center">
                                <div className="flex flex-col items-center">
                                    <span className="text-sm font-bold text-deep-brown">{manager.conversions}</span>
                                    <div className="w-24 h-1 bg-gray-100 rounded-full mt-2 overflow-hidden shadow-inner">
                                        <div className="h-full bg-emerald-600 transition-all duration-1000" style={{ width: `${(manager.conversions / 50) * 100}%` }}></div>
                                    </div>
                                </div>
                            </td>
                            <td className="py-6 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                    <Star className="w-4 h-4 fill-rich-gold text-rich-gold" />
                                    <span className="text-xl font-heading font-bold text-rich-gold">{manager.csat}</span>
                                    <span className="text-[10px] text-gray-400 font-bold font-body">/ 5.0</span>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </motion.div>
    );
};
