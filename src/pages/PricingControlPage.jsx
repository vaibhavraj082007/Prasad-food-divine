import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { PricingSettings } from '../components/dashboard/PricingSettings';
import { Settings2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

export const PricingControlPage = () => {
    const { role: userRole } = useAuth();
    const [currentBranch, setCurrentBranch] = React.useState('All Branches');

    return (
        <ErrorBoundary>
            <div className="min-h-screen text-deep-brown flex font-body">
                <Sidebar />
                <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)]">
                    <TopBar
                        currentBranch={currentBranch}
                        onBranchChange={(b) => setCurrentBranch(b)}
                        userRole={userRole}
                    />
                    <main className="flex-1 p-10 overflow-y-auto">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex justify-between items-end mb-12"
                        >
                            <div>
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="p-3 bg-white rounded-2xl shadow-sm border border-rich-gold/10">
                                        <Settings2 className="w-6 h-6 text-rich-gold" />
                                    </div>
                                    <h1 className="text-4xl font-heading font-bold text-deep-brown tracking-tight">Pricing Control</h1>
                                </div>
                                <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] ml-16 font-body">Administrative Access | Global Revenue Settings</p>
                            </div>
                            <div className="flex items-center gap-3 px-6 py-3 bg-emerald-50 rounded-full border border-emerald-100 shadow-sm">
                                <Sparkles className="w-4 h-4 text-emerald-600" />
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700">Global Rates Active</span>
                            </div>
                        </motion.div>

                        <div className="bg-white border border-rich-gold/10 rounded-[2.5rem] shadow-2xl shadow-deep-brown/[0.03] overflow-hidden p-8 max-w-4xl">
                            <PricingSettings />
                        </div>
                    </main>
                </div>
            </div>
        </ErrorBoundary>
    );
};
