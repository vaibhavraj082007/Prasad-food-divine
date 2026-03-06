import React, { useState, useEffect } from 'react';
import { IndianRupee, AlertCircle, CheckCircle2, TrendingUp } from 'lucide-react';

export const PaymentTracker = ({ totalAmount, payments = [], advanceAmount = 0, eventDate }) => {
    const totalPaid = (payments?.reduce((sum, p) => sum + p.amount, 0) || 0) + (advanceAmount || 0);
    const balanceRemaining = totalAmount - totalPaid;
    const paidPercent = Math.min(Math.round((totalPaid / (totalAmount || 1)) * 100), 100);

    // Check for urgency
    const daysUntilEvent = Math.ceil((new Date(eventDate) - new Date()) / (1000 * 60 * 60 * 24));
    const isUrgent = daysUntilEvent >= 0 && daysUntilEvent < 7 && balanceRemaining > 0;

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Visual Progress Card */}
            <div className="bg-white/50 backdrop-blur-md p-8 rounded-[2rem] border border-rose-gold/20 shadow-xl overflow-hidden relative">
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                            Collection Status
                        </p>
                        <h3 className="text-4xl font-heading font-bold text-deep-maroon flex items-baseline gap-2">
                            <span className="text-lg font-poppins font-normal text-gray-400">Paid:</span>
                            ₹{totalPaid.toLocaleString('en-IN')}
                        </h3>
                    </div>
                    <div className="text-right">
                        <span className="text-3xl font-heading font-bold text-rose-gold">{paidPercent}%</span>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Settled</p>
                    </div>
                </div>

                <div className="h-4 w-full bg-rose-gold/10 rounded-full overflow-hidden mb-8 border border-rose-gold/5 shadow-inner">
                    <div
                        className="h-full bg-gradient-to-r from-rose-gold to-deep-maroon transition-all duration-1000 ease-out relative"
                        style={{ width: `${paidPercent}%` }}
                    >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-white/80 border border-gray-100 shadow-sm">
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Total Billable</p>
                        <p className="text-xl font-bold text-deep-maroon flex items-center gap-1">
                            <IndianRupee className="w-4 h-4 text-rose-gold" />
                            {totalAmount.toLocaleString('en-IN')}
                        </p>
                    </div>

                    <div className={`p-5 rounded-2xl border transition-all duration-500 ${isUrgent ? 'bg-red-50 border-red-200' : 'bg-white/80 border-gray-100 shadow-sm'}`}>
                        <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${isUrgent ? 'text-red-600' : 'text-gray-400'}`}>
                            Remaining Balance
                        </p>
                        <p className={`text-xl font-bold flex items-center gap-1 ${isUrgent ? 'text-[#800020] animate-pulse' : 'text-deep-maroon'}`}>
                            <IndianRupee className="w-4 h-4 text-rose-gold" />
                            {balanceRemaining.toLocaleString('en-IN')}
                        </p>
                    </div>
                </div>
            </div>

            {/* Alerts */}
            {isUrgent && (
                <div className="bg-[#800020] text-pink-100 p-6 rounded-2xl shadow-lg border-2 border-rose-gold flex items-center gap-5 scale-[1.02] transform transition-all duration-500">
                    <div className="p-3 bg-white/20 rounded-xl">
                        <AlertCircle className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h4 className="font-heading text-xl font-bold">⚠️ Urgent: Payment Overdue</h4>
                        <p className="text-xs opacity-80 mt-1">
                            Event is in <span className="font-bold underline italic text-white">{daysUntilEvent} days</span>.
                            The balance of ₹{balanceRemaining.toLocaleString('en-IN')} should be cleared immediately.
                        </p>
                    </div>
                </div>
            )}

            {balanceRemaining === 0 && (
                <div className="bg-emerald-500 text-white p-6 rounded-2xl shadow-lg border-2 border-emerald-400 flex items-center gap-5">
                    <div className="p-3 bg-white/20 rounded-xl">
                        <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div>
                        <h4 className="font-heading text-xl font-bold">Settled & Confirmed</h4>
                        <p className="text-xs opacity-80 mt-1">This booking is fully paid. All sets are clear for the event.</p>
                    </div>
                </div>
            )}
        </div>
    );
};
