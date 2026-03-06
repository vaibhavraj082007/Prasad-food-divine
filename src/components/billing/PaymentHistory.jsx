import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { History, Receipt, ChevronRight } from 'lucide-react';

export const PaymentHistory = ({ booking }) => {
    if (!booking) return null;

    // Mock history if not in schema yet
    const history = [
        { date: booking.created_at || new Date().toISOString(), amount: booking.advance_paid || 0, method: 'IMPS/NEFT', status: 'Verified' }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 border border-rich-gold/20 rounded-[2.5rem] shadow-xl"
        >
            <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-deep-brown/5 rounded-2xl flex items-center justify-center">
                    <History className="w-6 h-6 text-deep-brown" />
                </div>
                <div>
                    <h3 className="text-lg font-heading font-bold text-deep-brown uppercase tracking-tight">Audit Trail</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Transaction Records</p>
                </div>
            </div>

            <div className="space-y-4">
                {history.map((tx, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-ivory/30 rounded-2xl border border-rich-gold/5 group hover:bg-white hover:border-rich-gold/20 transition-all duration-300">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-rich-gold/10 group-hover:rotate-3 transition-transform">
                                <Receipt className="w-4 h-4 text-rich-gold" />
                            </div>
                            <div>
                                <p className="text-xs font-heading font-bold text-deep-brown">{tx.method}</p>
                                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-0.5">
                                    {new Date(tx.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                                </p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-xs font-heading font-bold text-deep-brown">₹{tx.amount.toLocaleString('en-IN')}</p>
                            <span className="text-[8px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">
                                {tx.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <button className="w-full mt-6 py-3 text-[9px] font-bold text-rich-gold uppercase tracking-[0.3em] flex items-center justify-center gap-2 hover:text-deep-brown transition-colors">
                View Full Archive <ChevronRight className="w-3 h-3" />
            </button>
        </motion.div>
    );
};
