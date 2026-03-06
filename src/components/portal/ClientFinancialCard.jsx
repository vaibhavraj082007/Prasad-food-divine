import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Receipt, IndianRupee, Download, ShieldCheck } from 'lucide-react';

export const ClientFinancialCard = ({ totalAmount, totalPaid, balanceDue }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-deep-brown p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group"
        >
            <div className="absolute top-0 right-0 p-12 opacity-[0.05] rotate-12 group-hover:rotate-0 transition-transform duration-1000">
                <Receipt className="w-48 h-48 text-rich-gold" />
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-12">
                <div className="flex-1 w-full text-center lg:text-left">
                    <p className="text-rich-gold/60 text-[10px] font-bold uppercase tracking-[0.4em] mb-6 flex items-center justify-center lg:justify-start gap-4">
                        <ShieldCheck className="w-5 h-5" />
                        Financial Ledger & Secure Receipts
                    </p>
                    <div className="flex flex-col md:flex-row gap-10 lg:gap-20">
                        <div>
                            <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold mb-2">Total Project Value</p>
                            <h4 className="text-3xl font-heading font-bold text-white flex items-center gap-2 justify-center lg:justify-start">
                                <IndianRupee className="w-6 h-6 text-rich-gold" />
                                {totalAmount.toLocaleString('en-IN')}
                            </h4>
                        </div>
                        <div>
                            <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold mb-2">Sovereign Settlement</p>
                            <h4 className="text-3xl font-heading font-bold text-emerald-400 flex items-center gap-2 justify-center lg:justify-start">
                                <IndianRupee className="w-6 h-6 opacity-40" />
                                {totalPaid.toLocaleString('en-IN')}
                            </h4>
                        </div>
                        <div>
                            <p className="text-[10px] text-rich-gold font-bold uppercase tracking-[0.2em] mb-2">Net Obligation</p>
                            <h4 className="text-3xl font-heading font-bold text-rich-gold flex items-center gap-2 justify-center lg:justify-start decoration-rich-gold/20 decoration-dashed">
                                <IndianRupee className="w-6 h-6" />
                                {balanceDue.toLocaleString('en-IN')}
                            </h4>
                        </div>
                    </div>
                </div>

                <div className="w-full lg:w-auto">
                    <button
                        className="w-full lg:w-auto px-12 py-6 bg-rich-gold text-deep-brown rounded-2xl font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-white hover:shadow-2xl transition-all duration-500 shadow-xl flex items-center justify-center gap-4 group"
                    >
                        <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                        Export Receipt
                    </button>
                </div>
            </div>
        </motion.div>
    );
};
