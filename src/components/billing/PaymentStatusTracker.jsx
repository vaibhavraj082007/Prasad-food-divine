import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, AlertCircle } from 'lucide-react';

export const PaymentStatusTracker = ({ booking }) => {
    if (!booking) return null;

    const paid = booking.advance_paid || 0;
    const total = booking.total_amount || 0;
    const percentage = total > 0 ? (paid / total) * 100 : 0;
    const balance = total - paid;

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 border border-rich-gold/20 rounded-[2.5rem] shadow-xl"
        >
            <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-rich-gold/10 rounded-2xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-rich-gold" />
                </div>
                <div>
                    <h3 className="text-lg font-heading font-bold text-deep-brown uppercase tracking-tight">Fiscal Health</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Live Payment Tracking</p>
                </div>
            </div>

            <div className="space-y-6">
                <div>
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-[10px] text-deep-brown/60 font-bold uppercase tracking-widest">Progress to Closure</span>
                        <span className="text-sm font-heading font-bold text-rich-gold">{percentage.toFixed(0)}%</span>
                    </div>
                    <div className="h-2 w-full bg-ivory rounded-full overflow-hidden border border-rich-gold/5">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-deep-brown to-rich-gold"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-ivory/50 rounded-2xl border border-rich-gold/5">
                        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-1">Settled</p>
                        <p className="text-sm font-heading font-bold text-deep-brown">₹{paid.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="p-4 bg-ivory/50 rounded-2xl border border-rich-gold/5">
                        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-1">Outstanding</p>
                        <p className="text-sm font-heading font-bold text-rich-gold">₹{balance.toLocaleString('en-IN')}</p>
                    </div>
                </div>

                {balance > 0 ? (
                    <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-2xl border border-orange-100">
                        <AlertCircle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                        <p className="text-[10px] text-orange-800 font-bold uppercase tracking-wider leading-relaxed">
                            Payment Reminder: Next installment due within 15 days.
                        </p>
                    </div>
                ) : (
                    <div className="flex items-center gap-3 p-4 bg-green-50 rounded-2xl border border-green-100">
                        <ShieldCheck className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <p className="text-[10px] text-green-800 font-bold uppercase tracking-wider leading-relaxed">
                            Total amount successfully settled for this booking.
                        </p>
                    </div>
                )}
            </div>
        </motion.div>
    );
};
