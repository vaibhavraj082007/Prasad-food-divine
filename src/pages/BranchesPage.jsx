import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { BranchPerformance } from '../components/analytics/BranchPerformance';
import { MarketShare } from '../components/analytics/MarketShare';
import { MapPin, TrendingUp, Sparkles, Clock, Dot, History } from 'lucide-react';
import { AvailabilityOverrideModal } from '../components/dashboard/AvailabilityOverrideModal';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

export const BranchesPage = () => {
    const { role: userRole } = useAuth();
    const [currentBranch, setCurrentBranch] = useState(() => localStorage.getItem('currentBranch') || 'All Branches');

    const [managerStatus, setManagerStatus] = useState(null);
    const [bookedBranch, setBookedBranch] = useState(null);

    useEffect(() => {
        const checkApproval = () => {
            setManagerStatus(localStorage.getItem('bookingStatus'));
            setBookedBranch(localStorage.getItem('bookedBranch'));
        };
        checkApproval();
        const interval = setInterval(checkApproval, 2000);
        return () => clearInterval(interval);
    }, []);

    const isRecentlyApproved = managerStatus === 'approved';

    const rawBranchData = [
        { branch: 'Kalyan', revenue: 1200000, target: 1500000 },
        { branch: 'Thane', revenue: 1800000, target: 2000000 },
        { branch: 'Navi Mumbai', revenue: 2425000, target: 2500000 },
        { branch: 'Borivali', revenue: 950000, target: 1200000 },
        { branch: 'Vashi', revenue: 2100000, target: 2200000 },
        { branch: 'Chembur', revenue: 1550000, target: 1800000 },
    ];

    const branchData = currentBranch === 'All Branches'
        ? rawBranchData
        : rawBranchData.filter(b => b.branch === currentBranch);

    const [availabilityMap, setAvailabilityMap] = useState({});
    const [currentTime, setCurrentTime] = useState(new Date());
    const [selectedBranchForModal, setSelectedBranchForModal] = useState(null);

    useEffect(() => {
        // Sync custom availability rules from localStorage
        const fetchAvailability = () => {
            const stored = localStorage.getItem('globalAvailabilityData');
            if (stored) {
                setAvailabilityMap(JSON.parse(stored));
            }
        };

        fetchAvailability();

        window.addEventListener('globalAvailabilityUpdated', fetchAvailability);

        // Ticking timer for countdowns
        const tick = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => {
            window.removeEventListener('globalAvailabilityUpdated', fetchAvailability);
            clearInterval(tick);
        };
    }, []);

    const handleSaveOverride = (data) => {
        const currentData = JSON.parse(localStorage.getItem('globalAvailabilityData') || '{}');
        const updated = { ...currentData, [data.branch]: { status: data.status, untilDate: data.untilDate } };
        localStorage.setItem('globalAvailabilityData', JSON.stringify(updated));
        window.dispatchEvent(new Event('globalAvailabilityUpdated'));
    };

    const calculateTimeLeft = (untilDateStr) => {
        if (!untilDateStr) return 'Ready';
        const target = new Date(untilDateStr).getTime();
        const now = currentTime.getTime();
        const diff = target - now;

        if (diff <= 0) return 'Ready'; // Time elapsed

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        return `Next Free: ${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    const getBranchStatusLabel = (branchName) => {
        const custom = availabilityMap[branchName];
        if (custom) return custom.status;

        // Fallbacks based on previous logic (Mock live states)
        if (isRecentlyApproved && bookedBranch && branchName.includes(bookedBranch)) return 'BOOKED';
        return 'AVAILABLE';
    };

    const getBranchCountdown = (branchName) => {
        const custom = availabilityMap[branchName];
        if (custom) return calculateTimeLeft(custom.untilDate);

        if (getBranchStatusLabel(branchName) === 'AVAILABLE') return 'Ready';
        return calculateTimeLeft(new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString()); // Mock 6 hours
    };

    const getBranchUntilDateLabel = (branchName) => {
        const custom = availabilityMap[branchName];
        if (!custom || !custom.untilDate || custom.status === 'AVAILABLE') return null;

        const d = new Date(custom.untilDate);
        const formattedDate = `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;

        return custom.status === 'MAINTENANCE'
            ? `MAINTENANCE: ${new Date().getDate().toString().padStart(2, '0')}/${(new Date().getMonth() + 1).toString().padStart(2, '0')}/${new Date().getFullYear()} - ${formattedDate}`
            : `BOOKED UNTIL: ${formattedDate}`;
    };

    const branchAvailability = [
        { name: 'Kalyan Grand', target: '₹15.0L' },
        { name: 'Thane Palace', target: '₹20.0L' },
        { name: 'Navi Mumbai', target: '₹25.0L' },
        { name: 'Borivali Heights', target: '₹12.0L' },
        { name: 'Vashi Emerald', target: '₹22.0L' },
        { name: 'Chembur Classic', target: '₹18.0L' }
    ].map(b => ({
        ...b,
        status: getBranchStatusLabel(b.name),
        countdown: getBranchCountdown(b.name),
        dateLabel: getBranchUntilDateLabel(b.name)
    }));

    const marketData = [
        { name: 'Wedding', value: 45 },
        { name: 'Corporate', value: 25 },
        { name: 'Birthday', value: 20 },
        { name: 'Other', value: 10 },
    ];

    return (
        <ErrorBoundary>
            {/* No bg- class here — the global body gradient shows through */}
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
                            className="flex justify-between items-end mb-14"
                        >
                            <div>
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="p-3 bg-white rounded-2xl shadow-sm border border-rich-gold/20">
                                        <MapPin className="w-6 h-6 text-rich-gold" />
                                    </div>
                                    <h1 className="text-4xl font-heading font-bold text-deep-brown tracking-tight">Multi-Branch Analytics</h1>
                                </div>
                                <p className="text-deep-brown/50 font-bold uppercase tracking-[0.2em] text-[10px] ml-16 font-body">Comparative Performance Insights</p>
                            </div>
                            <div className="flex items-center gap-3 px-6 py-3 bg-emerald-50 rounded-full border border-emerald-100 shadow-sm">
                                <TrendingUp className="w-4 h-4 text-emerald-600" />
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700">All Nodes Optimal</span>
                            </div>
                        </motion.div>

                        {/* Charts — with generous spacing */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-14">
                            <div className="lg:col-span-8">
                                <BranchPerformance data={branchData} />
                            </div>
                            <div className="lg:col-span-4">
                                <MarketShare data={marketData} />
                            </div>
                        </div>

                        {/* Branch Overview (renamed from 'Branch Health Overview') */}
                        <div className="glass-card px-12 pb-12 pt-8 border-rich-gold/15 shadow-2xl relative overflow-hidden mb-14">
                            <div className="absolute top-0 right-0 p-8 opacity-[0.04]">
                                <Sparkles className="w-32 h-32 text-rich-gold" />
                            </div>

                            <h3 className="text-2xl font-heading font-bold text-deep-brown mb-8 flex items-center gap-3">
                                <div className="w-1.5 h-6 bg-rich-gold rounded-full" />
                                Branch Overview
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {branchData.map((branch) => (
                                    <div key={branch.branch} className="p-8 bg-white rounded-3xl border border-rich-gold/10 transition-all duration-300 hover:shadow-xl hover:shadow-deep-brown/[0.05] group">
                                        <p className="text-[9px] text-deep-brown/40 font-bold uppercase tracking-[0.3em] mb-3 font-body">{branch.branch} Region</p>
                                        <div className="flex items-baseline gap-1 mb-6">
                                            <span className="text-3xl font-heading font-bold text-deep-brown group-hover:text-rich-gold transition-colors">₹{(branch.revenue / 100000).toFixed(1)}</span>
                                            <span className="text-sm font-bold text-deep-brown/40">L</span>
                                        </div>

                                        <div className="h-2 w-full bg-deep-brown/5 rounded-full overflow-hidden mb-3 shadow-inner">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${(branch.revenue / branch.target) * 100}%` }}
                                                transition={{ duration: 1, ease: 'easeOut' }}
                                                className="h-full bg-gradient-to-r from-deep-brown to-rich-gold rounded-full"
                                            />
                                        </div>
                                        <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-widest">
                                            <span className="text-deep-brown/40">Target: ₹{(branch.target / 100000).toFixed(1)}L</span>
                                            <span className="text-rich-gold">{Math.round((branch.revenue / branch.target) * 100)}%</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Availability & Time-to-Free Grid */}
                        <div className="glass-card px-12 pb-12 pt-8 border-rich-gold/15 shadow-2xl relative overflow-hidden">
                            <h3 className="text-2xl font-heading font-bold text-deep-brown mb-8 flex items-center gap-3">
                                <div className="w-1.5 h-6 bg-rich-gold rounded-full" />
                                Live Availability Grid
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {branchAvailability.map((branch, idx) => (
                                    <div
                                        key={idx}
                                        onClick={() => userRole === 'Owner' || userRole === 'Manager' ? setSelectedBranchForModal(branch) : null}
                                        className={`p-6 rounded-2xl bg-white border border-rich-gold/10 hover:shadow-xl transition-all border-l-4 flex flex-col justify-between ${userRole === 'Owner' || userRole === 'Manager' ? 'cursor-pointer hover:-translate-y-1' : ''} ${branch.status === 'AVAILABLE' ? 'border-l-emerald-500' :
                                                branch.status === 'BOOKED' ? 'border-l-rose-500' : 'border-l-amber-500'
                                            }`}
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="font-heading font-bold text-deep-brown text-lg flex items-center gap-2">
                                                    {branch.name}
                                                    {branch.status !== 'AVAILABLE' && (
                                                        <span className="relative flex h-2.5 w-2.5">
                                                            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${branch.status === 'BOOKED' ? 'bg-rose-400' : 'bg-amber-400'}`}></span>
                                                            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${branch.status === 'BOOKED' ? 'bg-rose-500' : 'bg-amber-500'}`}></span>
                                                        </span>
                                                    )}
                                                </h3>
                                                {branch.dateLabel && (
                                                    <p className={`text-[9px] font-bold uppercase tracking-widest mt-1.5 ${branch.status === 'MAINTENANCE' ? 'text-amber-600' : 'text-rose-600'}`}>
                                                        {branch.dateLabel}
                                                    </p>
                                                )}
                                            </div>
                                            <span className="text-[10px] uppercase tracking-widest font-bold text-rich-gold bg-rich-gold/10 px-3 py-1 rounded-full group-hover:bg-rich-gold group-hover:text-white transition-colors">
                                                Target: {branch.target}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-deep-brown/10">
                                            <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-xl ${branch.status === 'AVAILABLE' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : branch.status === 'BOOKED' ? 'bg-rose-100 text-rose-800 border border-rose-200' : 'bg-amber-100 text-amber-800 border border-amber-200'}`}>
                                                {branch.status}
                                            </span>

                                            <div className={`flex items-center gap-1.5 ${branch.status !== 'AVAILABLE' ? 'text-red-600 font-bold' : 'text-deep-brown/60'}`}>
                                                {branch.status !== 'AVAILABLE' ? <History className="w-3.5 h-3.5 animate-spin-slow" /> : <Clock className="w-3.5 h-3.5" />}
                                                <span className="text-[10px] font-bold uppercase tracking-widest tabular-nums">{branch.countdown}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </main>
                </div>

                <AvailabilityOverrideModal
                    isOpen={!!selectedBranchForModal}
                    onClose={() => setSelectedBranchForModal(null)}
                    branchData={selectedBranchForModal}
                    onSave={handleSaveOverride}
                />
            </div>
        </ErrorBoundary>
    );
};
