import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { FinancialReports } from '../components/dashboard/FinancialReports';
import { PaymentReports } from '../components/dashboard/PaymentReports';
import { BarChart3, Download, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

export const ReportsPage = () => {
    const { role: userRole } = useAuth();
    const [currentBranch, setCurrentBranch] = React.useState('All Branches');

    return (
        <ErrorBoundary>
            <div className="min-h-screen text-deep-brown flex">
                <Sidebar />
                <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)]">
                    <TopBar
                        currentBranch={currentBranch}
                        onBranchChange={(b) => setCurrentBranch(b)}
                        userRole={userRole}
                    />
                    <main className="flex-1 p-8 overflow-y-auto">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex justify-between items-end mb-12"
                        >
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <h1 className="text-4xl font-heading font-bold text-deep-brown">Financial Audits</h1>
                                    <BarChart3 className="w-6 h-6 text-rich-gold" />
                                </div>
                                <p className="text-gray-500 font-medium uppercase tracking-[0.2em] text-[10px]">Global Revenue & Tax Reporting</p>
                            </div>
                            <button className="flex items-center gap-2 px-6 py-3 bg-deep-brown text-white rounded-2xl text-xs font-bold uppercase tracking-widest hover:shadow-lg transition-all shadow-sm">
                                <Download className="w-4 h-4" /> Export Ledger
                            </button>
                        </motion.div>

                        <div className="space-y-12">
                            <section className="glass-card p-8 bg-white/40 border-rich-gold/20 rounded-[2rem] shadow-xl">
                                <h3 className="text-xl font-heading font-bold text-deep-brown mb-6 flex items-center gap-2">
                                    <Sparkles className="w-5 h-5 text-rich-gold" />
                                    Global Revenue summary
                                </h3>
                                <FinancialReports branch={currentBranch} />
                            </section>

                            <section className="glass-card p-8 bg-white/40 border-rich-gold/20 rounded-[2rem] shadow-xl">
                                <h3 className="text-xl font-heading font-bold text-deep-brown mb-6 flex items-center gap-2">
                                    <BarChart3 className="w-5 h-5 text-rich-gold" />
                                    Transaction Streams
                                </h3>
                                <PaymentReports branch={currentBranch} />
                            </section>
                        </div>
                    </main>
                </div>
            </div>
        </ErrorBoundary>
    );
};
