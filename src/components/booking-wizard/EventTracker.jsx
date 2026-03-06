import React, { useState, useEffect } from 'react';
import { Check, ClipboardList, Package, Sparkles, ChefHat, PartyPopper } from 'lucide-react';

export const EventTracker = ({ data }) => {

    // In a real app, logic would dictate which steps are active based on dates and status
    const trackingSteps = [
        { id: 1, name: 'Booking Confirmed', icon: ClipboardList, status: 'complete', desc: 'Advance payment received and date blocked.' },
        { id: 2, name: 'Decor in Progress', icon: Sparkles, status: 'current', desc: 'Floral mandap setup is currently underway at the hall.' },
        { id: 3, name: 'Catering Ready', icon: ChefHat, status: 'upcoming', desc: 'Kitchen dispatch expected at 4:30 PM.' },
        { id: 4, name: 'Event Live', icon: PartyPopper, status: 'upcoming', desc: 'Awaiting host arrival and guest reception.' },
    ];

    // Retrieve Financial Figures from Storage
    const grandTotal = Number(localStorage.getItem('grandTotal') || localStorage.getItem('bookingTotal')) || 0;
    const amountPaid = Number(localStorage.getItem('lastPaidAmount')) || 0;
    const pendingBalance = Number(localStorage.getItem('currentBalanceDue')) || 0;

    return (
        <div className="animate-[fadeIn_0.5s_ease-out] max-w-2xl mx-auto py-8">
            <div className="text-center mb-8">
                <div className="inline-flex py-1 px-3 bg-green-100 text-green-800 border border-green-200 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                    Booking Successful
                </div>
                <h2 className="text-3xl font-heading font-bold text-deep-brown mb-2">Live Event Tracker</h2>
                <p className="text-sm font-body text-deep-brown/60">Monitor real-time operations and vendor status for {data.hall?.name}.</p>
            </div>

            {/* Financial Summary Widget */}
            {grandTotal > 0 && (
                <div className="mb-12 bg-white rounded-3xl p-6 border-2 border-deep-brown/10 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-rich-gold/10 rounded-full blur-[30px] -mr-10 -mt-10" />

                    <h3 className="text-sm font-bold tracking-widest uppercase text-deep-brown/50 mb-6 flex items-center gap-2">
                        <ClipboardList className="w-4 h-4" /> Financial Summary
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-deep-brown/10">
                        <div className="pt-4 md:pt-0">
                            <span className="block text-xs font-bold text-deep-brown/50 uppercase tracking-widest mb-1">Total Event Cost</span>
                            <span className="text-2xl font-heading font-bold text-deep-brown">₹{grandTotal.toLocaleString()}</span>
                        </div>
                        <div className="pt-4 md:pt-0 md:pl-6">
                            <span className="block text-xs font-bold text-deep-brown/50 uppercase tracking-widest mb-1">Paid Amount</span>
                            <span className="text-2xl font-heading font-bold text-green-500">₹{amountPaid.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="pt-4 md:pt-0 md:pl-6">
                            <span className="block text-xs font-bold text-deep-brown/50 uppercase tracking-widest mb-1">Remaining Due</span>
                            <span className="text-2xl font-heading font-bold text-red-500">₹{pendingBalance.toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                </div>
            )}

            <div className="relative pl-8 md:pl-0 border-l-2 md:border-l-0 md:pl-0 border-deep-brown/10 space-y-12">
                {trackingSteps.map((step, idx) => {
                    const isComplete = step.status === 'complete';
                    const isCurrent = step.status === 'current';

                    return (
                        <div key={step.id} className="relative md:flex md:items-center md:justify-between group">

                            {/* Connected line for desktop */}
                            {idx !== trackingSteps.length - 1 && (
                                <div className="hidden md:block absolute left-[50%] top-14 w-0.5 h-16 bg-deep-brown/10 -ml-[1px]" />
                            )}

                            {/* Left Side (Empty on Desktop, holds line on Mobile) */}
                            <div className="md:w-[45%] md:text-right md:pr-8">
                                <span className={`hidden md:block text-xs font-bold uppercase tracking-widest ${isComplete || isCurrent ? 'text-rich-gold' : 'text-deep-brown/30'}`}>
                                    Phase 0{step.id}
                                </span>
                            </div>

                            {/* Center Node */}
                            <div className="absolute -left-[41px] top-0 md:static md:w-[10%] flex justify-center z-10">
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center border-4 border-white shadow-lg transition-transform duration-500
                                    ${isComplete ? 'bg-deep-brown text-rich-gold' :
                                        isCurrent ? 'bg-rich-gold text-deep-brown scale-110 shadow-gold' :
                                            'bg-white border-deep-brown/10 text-deep-brown/30'}`}
                                >
                                    {isComplete ? <Check className="w-6 h-6" /> : <step.icon className="w-6 h-6" />}
                                </div>
                            </div>

                            {/* Right Side Card */}
                            <div className="md:w-[45%] md:pl-8 -mt-2 md:mt-0">
                                <div className={`p-5 rounded-2xl border transition-all duration-300
                                    ${isCurrent ? 'border-rich-gold bg-rich-gold/5 shadow-md -translate-y-1' : 'border-deep-brown/10 bg-white'}`}
                                >
                                    <h4 className={`font-heading font-bold text-lg mb-1 ${isCurrent || isComplete ? 'text-deep-brown' : 'text-deep-brown/50'}`}>
                                        {step.name}
                                    </h4>
                                    <p className={`text-sm font-body ${isCurrent ? 'text-deep-brown/80' : 'text-deep-brown/50'}`}>
                                        {step.desc}
                                    </p>

                                    {isCurrent && (
                                        <div className="mt-4 pt-4 border-t border-rich-gold/20 flex justify-between items-center">
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-rich-gold/80 animate-pulse">In Progress...</span>
                                            <button className="text-xs font-bold text-ivory bg-deep-brown px-3 py-1.5 rounded-lg hover:bg-black">Mark Done</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-16 text-center">
                <button
                    onClick={() => window.location.href = data.isCustomerPortal ? '/portal' : '/dashboard'}
                    className="px-10 py-4 font-body font-bold text-sm tracking-widest uppercase bg-deep-brown text-ivory rounded-full hover:bg-black transition-all shadow-lg hover:-translate-y-1"
                >
                    {data.isCustomerPortal ? 'Return to Portal Home' : 'Return to Dashboard'}
                </button>
            </div>
        </div>
    );
};
