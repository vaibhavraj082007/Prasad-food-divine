import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { SummaryCards } from '../components/analytics/SummaryCards';
import { BranchPerformance } from '../components/analytics/BranchPerformance';
import { MarketShare } from '../components/analytics/MarketShare';
import { ManagerLeaderboard } from '../components/analytics/ManagerLeaderboard';
import { FloatingPetals } from '../components/FloatingPetals';
import { Download, ShieldCheck, Sparkles, Filter } from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

export const AnalyticsDashboard = () => {
    const { role: userRole } = useAuth();
    const [currentBranch, setCurrentBranch] = useState('All Branches');
    const [data] = useState({
        metrics: {
            lifetimeRevenue: 5420000,
            projectedRevenue: 12850000,
            conversionRate: 68.5,
            pendingBalance: 4250000
        },
        branchData: [
            { branch: 'Kalyan', revenue: 1200000, target: 1500000 },
            { branch: 'Thane', revenue: 1800000, target: 2000000 },
            { branch: 'Navi Mumbai', revenue: 2420000, target: 2500000 },
        ],
        marketData: [
            { name: 'Wedding', value: 45 },
            { name: 'Corporate', value: 25 },
            { name: 'Birthday', value: 20 },
            { name: 'Other', value: 10 },
        ],
        managers: [
            { name: 'Vaibhav Tripathi', branch: 'Thane', conversions: 42, csat: 4.9 },
            { name: 'Priya Sharma', branch: 'Kalyan', conversions: 38, csat: 4.7 },
            { name: 'Aniket Deshmukh', branch: 'Navi Mumbai', conversions: 35, csat: 4.8 },
            { name: 'Sneha Patil', branch: 'Thane', conversions: 29, csat: 4.6 }
        ]
    });

    const generateReport = () => {
        toast.promise(
            new Promise((resolve) => setTimeout(resolve, 2000)),
            {
                loading: 'Processing global data...',
                success: 'Monthly Report Generated!',
                error: 'Failed to generate report.',
            }
        );
    };

    const handleBranchChange = (branch) => {
        setCurrentBranch(branch);
    };

    return (
        <ErrorBoundary>
            <div className="min-h-screen text-deep-brown flex overflow-hidden">
                <Toaster position="top-right" />
                <Sidebar />

                <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)]">
                    <TopBar
                        currentBranch={currentBranch}
                        onBranchChange={handleBranchChange}
                        userRole={userRole}
                    />

                    <main className="flex-1 p-8 overflow-y-auto">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12"
                        >
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <h1 className="text-5xl font-heading font-bold text-deep-brown">
                                        Global <span className="text-rich-gold text-glow-gold">Analytics</span>
                                    </h1>
                                    <Sparkles className="w-6 h-6 text-rich-gold animate-pulse" />
                                </div>
                                <p className="text-gray-500 font-medium uppercase tracking-[0.3em] text-[10px] flex items-center gap-3">
                                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                                    Administrative Executive View | {currentBranch}
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <button className="flex items-center gap-2 px-6 py-3 bg-white border border-rich-gold/20 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown hover:shadow-lg transition-all shadow-sm">
                                    <Filter className="w-4 h-4" />
                                    FY 2025-26
                                </button>
                                <button
                                    onClick={generateReport}
                                    className="flex items-center gap-3 px-8 py-3 bg-rich-gold text-deep-brown rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:shadow-2xl hover:-translate-y-1 transition-all group border border-rich-gold/20"
                                >
                                    <Download className="w-4 h-4 group-hover:animate-bounce" />
                                    Export Ledger
                                </button>
                            </div>
                        </motion.div>

                        <div className="mb-12">
                            <SummaryCards metrics={data.metrics} />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
                            <div className="lg:col-span-8">
                                <BranchPerformance data={data.branchData} />
                            </div>
                            <div className="lg:col-span-4">
                                <MarketShare data={data.marketData} />
                            </div>
                        </div>

                        <div className="mb-12">
                            <ManagerLeaderboard managers={data.managers} />
                        </div>

                        <footer className="mt-20 border-t border-rich-gold/10 pt-10 pb-10 flex justify-between items-center opacity-40">
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-deep-brown/60">© 2026 PRASAD FOOD DIVINE | Enterprise Solutions</p>
                            <p className="flex items-center gap-2 px-4 py-2 bg-rich-gold/10 rounded-full font-bold tracking-widest text-[9px] text-rich-gold uppercase">
                                SYSTEM STATUS: OPTIMAL
                            </p>
                        </footer>
                    </main>
                </div>

                <div className="opacity-20 fixed inset-0 pointer-events-none z-0">
                    <FloatingPetals />
                </div>
            </div>
        </ErrorBoundary>
    );
};
