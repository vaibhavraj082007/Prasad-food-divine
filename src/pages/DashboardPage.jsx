import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { StatCards } from '../components/dashboard/StatCards';
import { DashboardCharts } from '../components/dashboard/DashboardCharts';
import { RecentLeadsTable } from '../components/dashboard/RecentLeadsTable';
import { LowStockAlert } from '../components/dashboard/LowStockAlert';
import { FloatingPetals } from '../components/FloatingPetals';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Sparkles, TrendingUp, LayoutDashboard, Zap, Star } from 'lucide-react';
import { StaffOperationalView } from '../components/dashboard/StaffOperationalView';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { LoadingSpinner } from '../components/common/LoadingStates';
import { useAuth } from '../context/AuthContext';

export const DashboardPage = () => {
    const { role: userRole, loading } = useAuth();
    const location = useLocation();
    const [currentBranch, setCurrentBranch] = useState(() => localStorage.getItem('currentBranch') || 'All Branches');
    const [isLoading, setIsLoading] = useState(false);

    if (loading) return (
        <div className="min-h-screen bg-ivory flex items-center justify-center">
            <LoadingSpinner label="Synchronizing Master Control..." />
        </div>
    );

    const handleBranchChange = (branch) => {
        setIsLoading(true);
        setCurrentBranch(branch);
        setTimeout(() => setIsLoading(false), 800);
    };

    return (
        <ErrorBoundary>
            <div className="min-h-screen text-deep-brown selection:bg-rich-gold/30 flex relative">

                <Sidebar />

                <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)]">
                    <TopBar
                        currentBranch={currentBranch}
                        onBranchChange={handleBranchChange}
                    />

                    <main className="flex-1 p-8 overflow-y-auto relative">
                        <AnimatePresence>
                            {isLoading && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 z-50 bg-white/40 backdrop-blur-sm flex items-center justify-center rounded-[2rem]"
                                >
                                    <LoadingSpinner label="Recalibrating Dashboard..." />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {userRole === 'Manager' && <LowStockAlert />}

                        {/* Dashboard Header */}
                        <div className="flex justify-between items-end mb-10">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                            >
                                <div className="flex items-center gap-3 mb-1">
                                    <h1 className="text-4xl font-heading font-bold text-deep-brown">
                                        {userRole === 'Owner' ? 'Master Dashboard' : 'Operations Hub'}
                                    </h1>
                                    {userRole === 'Owner' && <ShieldAlert className="w-6 h-6 text-rich-gold animate-pulse" />}
                                    {userRole === 'Manager' && <Zap className="w-6 h-6 text-rich-gold" />}
                                </div>
                                <p className="text-gray-500 font-medium uppercase tracking-[0.2em] text-[10px] flex items-center gap-2">
                                    <Sparkles className="w-3.5 h-3.5 text-rich-gold" />
                                    {userRole === 'Owner' ? 'Global Strategy & Overview' : 'Real-time Branch Management'} | {currentBranch}
                                </p>
                            </motion.div>

                            <div className="hidden lg:flex items-center gap-4 px-6 py-3 bg-white/60 rounded-2xl border border-rich-gold/10">
                                <div className="text-right">
                                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">System Status</p>
                                    <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Optimal Performance</p>
                                </div>
                                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                                    <Star className="w-5 h-5 text-emerald-600 fill-emerald-600" />
                                </div>
                            </div>
                        </div>

                        {/* Conditionally Render Role-Specific Dashboards */}
                        {userRole === 'Staff' ? (
                            <StaffOperationalView currentBranch={currentBranch} />
                        ) : (
                            <div className="space-y-10">
                                <section>
                                    <div className="flex items-center gap-2 mb-4 text-deep-brown/60">
                                        <TrendingUp className="w-4 h-4" />
                                        <h2 className="text-xs font-bold uppercase tracking-[0.2em]">Key Performance Indicators</h2>
                                    </div>
                                    <StatCards currentBranch={currentBranch} />
                                </section>

                                {/* Charts + Activity: Side by Side */}
                                <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                                    {/* Revenue & Booking Charts (takes 8/12 on XL) */}
                                    <div className="xl:col-span-8 flex flex-col gap-8">
                                        <div className="flex items-center gap-2 text-deep-brown/60">
                                            <LayoutDashboard className="w-4 h-4" />
                                            <h2 className="text-xs font-bold uppercase tracking-[0.2em]">{userRole === 'Owner' ? 'Revenue Analytics' : 'Booking Trends'}</h2>
                                        </div>
                                        <DashboardCharts currentBranch={currentBranch} />
                                    </div>

                                    {/* Recent Activity (takes 4/12 on XL — its own clean column) */}
                                    <div className="xl:col-span-4 flex flex-col gap-4 min-w-0">
                                        <div className="flex items-center gap-2 text-deep-brown/60">
                                            <Star className="w-4 h-4" />
                                            <h2 className="text-xs font-bold uppercase tracking-[0.2em]">Recent Activity</h2>
                                        </div>
                                        <RecentLeadsTable currentBranch={currentBranch} />
                                    </div>
                                </div>
                            </div>
                        )}

                        <footer className="mt-20 border-t border-rich-gold/10 pt-8 pb-10 opacity-40 text-center">
                            <p className="text-[10px] text-deep-brown/60 font-bold uppercase tracking-[0.3em]">PRASAD FOOD DIVINE | Management Hub</p>
                            <p className="text-[8px] text-rich-gold mt-1 uppercase font-bold tracking-widest italic">Secured for {userRole} Access</p>
                        </footer>
                    </main>
                </div>

                {/* Decorative Background */}
                <div className="opacity-[0.02] pointer-events-none fixed inset-0 z-0 bg-center bg-no-repeat bg-[length:120%_auto] md:bg-[length:80%_auto]"
                    style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'%3E%3Cpath d=\'M50,0 C65,25 75,35 100,50 C75,65 65,75 50,100 C35,75 25,65 0,50 C25,35 35,25 50,0 Z\' opacity=\'1\' fill=\'%233D1E0B\'/%3E%3Cpath d=\'M50,10 C60,25 75,40 90,50 C75,60 60,75 50,90 C40,75 25,60 10,50 C25,40 40,25 50,10 Z\' opacity=\'0.8\' fill=\'%23D4AF37\'/%3E%3C/svg%3E")' }}
                ></div>

                <div className="opacity-30 pointer-events-none fixed inset-0 z-0">
                    <FloatingPetals />
                </div>
            </div>
        </ErrorBoundary>
    );
};
