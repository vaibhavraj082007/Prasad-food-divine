import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Calendar, Users, Wallet, MapPin, Clock, History } from 'lucide-react';
import { AvailabilityOverrideModal } from '../dashboard/AvailabilityOverrideModal';
import { useAuth } from '../../context/AuthContext';

export const SummaryCards = ({ metrics }) => {
    const { role: userRole } = useAuth();
    const [managerStatus, setManagerStatus] = useState(null);
    const [bookedBranch, setBookedBranch] = useState(null);

    const [availabilityMap, setAvailabilityMap] = useState({});
    const [currentTime, setCurrentTime] = useState(new Date());
    const [selectedBranchForModal, setSelectedBranchForModal] = useState(null);

    useEffect(() => {
        const checkApproval = () => {
            setManagerStatus(localStorage.getItem('bookingStatus'));
            setBookedBranch(localStorage.getItem('bookedBranch'));
        };
        checkApproval();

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

    const isRecentlyApproved = managerStatus === 'approved';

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

        // Fallbacks based on previous logic 
        if (isRecentlyApproved && bookedBranch && branchName.includes(bookedBranch)) return 'BOOKED';
        return 'AVAILABLE';
    };

    const getBranchCountdown = (branchName) => {
        const custom = availabilityMap[branchName];
        if (custom) return calculateTimeLeft(custom.untilDate);

        if (getBranchStatusLabel(branchName) === 'AVAILABLE') return 'Ready';
        return calculateTimeLeft(new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString());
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
        { name: 'Vashi Emerald', target: '₹18.0L' },
        { name: 'Chembur Classic', target: '₹14.0L' }
    ].map(b => ({
        ...b,
        status: getBranchStatusLabel(b.name),
        countdown: getBranchCountdown(b.name),
        dateLabel: getBranchUntilDateLabel(b.name)
    }));

    const grandTotal = Number(localStorage.getItem('bookingTotal')) || 0;
    const paidAmount = Number(localStorage.getItem('amountPaid')) || 0;
    const fallbackPending = Math.max(0, grandTotal - paidAmount);

    const safeMetrics = {
        lifetimeRevenue: metrics?.lifetimeRevenue || 0,
        projectedRevenue: metrics?.projectedRevenue || grandTotal,
        conversionRate: metrics?.conversionRate || 0,
        pendingBalance: metrics?.pendingBalance || fallbackPending
    };

    const cards = [
        { title: 'Lifetime Revenue', value: `₹${safeMetrics.lifetimeRevenue.toLocaleString('en-IN')}`, icon: TrendingUp, color: '#D4AF37', glow: 'shadow-gold' },
        { title: 'Projected Revenue', value: `₹${safeMetrics.projectedRevenue.toLocaleString('en-IN')}`, icon: Wallet, color: '#3D1E0B', glow: 'shadow-xl' },
        { title: 'Conversion Rate', value: `${safeMetrics.conversionRate.toFixed(1)}%`, icon: Users, color: '#D4AF37', glow: 'shadow-gold' },
        { title: 'Pending Balance', value: `₹${safeMetrics.pendingBalance.toLocaleString('en-IN')}`, icon: Calendar, color: '#3D1E0B', glow: 'shadow-xl' }
    ];

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {cards.map((card, index) => (
                    <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                        className={`bg-white rounded-[2rem] p-8 border border-rich-gold/10 ${card.glow} relative overflow-hidden group shadow-xl shadow-deep-brown/[0.02]`}
                    >
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br from-rich-gold/5 to-transparent rounded-full group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-4 rounded-2xl bg-ivory/50 group-hover:bg-white transition-colors border border-rich-gold/5">
                                <card.icon className="w-6 h-6" style={{ color: card.color }} />
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                                    +12%
                                </span>
                            </div>
                        </div>
                        <h3 className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2 font-body">{card.title}</h3>
                        <p className="text-3xl font-heading font-bold text-deep-brown tracking-tight">{card.value}</p>
                    </motion.div>
                ))}
            </div>

            {/* Live Branch Availability Matrix */}
            <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="bg-white p-8 rounded-3xl border border-rich-gold/20 shadow-xl shadow-deep-brown/[0.02]"
            >
                <div className="flex items-center gap-3 mb-8 border-b border-deep-brown/10 pb-6">
                    <MapPin className="w-6 h-6 text-rich-gold" />
                    <div>
                        <h2 className="text-xl font-heading font-bold text-deep-brown">Live Branch Matrix</h2>
                        <p className="text-xs text-deep-brown/50 tracking-widest uppercase font-bold mt-1">Real-Time Hall Availability & Financial Targets</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {branchAvailability.map((branch, idx) => (
                        <div
                            key={idx}
                            onClick={() => userRole === 'Owner' || userRole === 'Manager' ? setSelectedBranchForModal(branch) : null}
                            className={`p-6 rounded-2xl border bg-ivory/20 hover:bg-ivory/50 transition-colors border-l-4 flex flex-col justify-between ${userRole === 'Owner' || userRole === 'Manager' ? 'cursor-pointer hover:-translate-y-1 hover:shadow-xl' : ''} ${branch.status === 'AVAILABLE' ? 'border-l-emerald-500 border-deep-brown/10' :
                                branch.status === 'BOOKED' ? 'border-l-rose-500 border-rose-500/20 shadow-rose-500/5' : 'border-l-amber-500 border-amber-500/20 shadow-amber-500/5'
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
                                <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-xl ${branch.status === 'AVAILABLE' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                                    branch.status === 'BOOKED' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                                        'bg-amber-100 text-amber-800 border border-amber-200'
                                    }`}>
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
            </motion.div>

            <AvailabilityOverrideModal
                isOpen={!!selectedBranchForModal}
                onClose={() => setSelectedBranchForModal(null)}
                branchData={selectedBranchForModal}
                onSave={handleSaveOverride}
            />
        </div>
    );
};
