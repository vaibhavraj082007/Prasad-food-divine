import React, { useState, useEffect } from 'react';
import { IndianRupee, Users, Percent, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Branch-specific mock data (in real app, fetched from Supabase)
const BRANCH_DATA = {
    'All Branches': {
        revenue: '₹24,50,000',
        revenueChange: '+12.5%',
        leads: '142',
        leadsChange: '+5.2%',
        occupancy: '78%',
        occupancyChange: '+2.1%',
        pending: '₹3,20,000',
        pendingChange: '-1.5%',
        target: '₹60,00,000'
    },
    'Kalyan': {
        revenue: '₹12,00,000',
        revenueChange: '+8.4%',
        leads: '63',
        leadsChange: '+3.1%',
        occupancy: '82%',
        occupancyChange: '+1.5%',
        pending: '₹1,40,000',
        pendingChange: '-0.8%',
        target: '₹15,00,000'
    },
    'Thane': {
        revenue: '₹18,00,000',
        revenueChange: '+15.2%',
        leads: '54',
        leadsChange: '+6.4%',
        occupancy: '74%',
        occupancyChange: '+3.2%',
        pending: '₹1,10,000',
        pendingChange: '-2.0%',
        target: '₹20,00,000'
    },
    'Navi Mumbai': {
        revenue: '₹24,25,000',
        revenueChange: '+18.1%',
        leads: '25',
        leadsChange: '+9.7%',
        occupancy: '65%',
        occupancyChange: '+4.1%',
        pending: '₹70,000',
        pendingChange: '-0.5%',
        target: '₹25,00,000'
    },
    'Borivali': {
        revenue: '₹6,40,000',
        revenueChange: '+5.1%',
        leads: '38',
        leadsChange: '+2.7%',
        occupancy: '61%',
        occupancyChange: '+1.1%',
        pending: '₹85,000',
        pendingChange: '-1.2%',
        target: '₹10,00,000'
    },
    'Vashi': {
        revenue: '₹9,70,000',
        revenueChange: '+16.8%',
        leads: '72',
        leadsChange: '+8.3%',
        occupancy: '88%',
        occupancyChange: '+5.4%',
        pending: '₹1,50,000',
        pendingChange: '-3.1%',
        target: '₹15,00,000'
    },
    'Chembur': {
        revenue: '₹8,90,000',
        revenueChange: '+7.4%',
        leads: '49',
        leadsChange: '+4.1%',
        occupancy: '71%',
        occupancyChange: '+2.2%',
        pending: '₹1,20,000',
        pendingChange: '-0.9%',
        target: '₹12,00,000'
    },
};

export const StatCards = ({ currentBranch = 'All Branches' }) => {
    const [data, setData] = useState(BRANCH_DATA[currentBranch] || BRANCH_DATA['All Branches']);
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        setIsUpdating(true);
        const timer = setTimeout(() => {
            setData(BRANCH_DATA[currentBranch] || BRANCH_DATA['All Branches']);
            setIsUpdating(false);
        }, 300);
        return () => clearTimeout(timer);
    }, [currentBranch]);

    const stats = [
        {
            title: 'Total Revenue',
            value: data.revenue,
            change: data.revenueChange,
            isPositive: true,
            icon: IndianRupee,
            colorClass: 'text-emerald-700',
            bgClass: 'bg-emerald-50',
        },
        {
            title: 'Active Leads',
            value: data.leads,
            change: data.leadsChange,
            isPositive: true,
            icon: Users,
            colorClass: 'text-deep-brown',
            bgClass: 'bg-deep-brown/5',
        },
        {
            title: 'Occupancy Rate',
            value: data.occupancy,
            change: data.occupancyChange,
            isPositive: true,
            icon: Percent,
            colorClass: 'text-rich-gold',
            bgClass: 'bg-rich-gold/10',
        },
        {
            title: 'Pending Payments',
            value: data.pending,
            change: data.pendingChange,
            isPositive: false,
            icon: AlertCircle,
            colorClass: 'text-deep-brown',
            bgClass: 'bg-rich-gold/5',
            borderClass: 'border-rich-gold/40 shadow-lg shadow-rich-gold/5 ring-1 ring-rich-gold/20',
        },
    ];

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={currentBranch}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10 mt-6"
            >
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.35, delay: index * 0.07 }}
                        className={`glass-card p-8 flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-rich-gold/5 cursor-default ${stat.borderClass || 'border-rich-gold/10'}`}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className={`p-4 rounded-2xl ${stat.bgClass} shadow-inner`}>
                                <stat.icon className={`h-6 w-6 ${stat.colorClass}`} />
                            </div>
                            <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${stat.isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                                {stat.change}
                            </span>
                        </div>
                        <div>
                            <h3 className="text-gray-400 font-bold text-[10px] uppercase tracking-widest mb-2 font-body">{stat.title}</h3>
                            {stat.title === 'Total Revenue' ? (
                                <>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-heading font-bold text-deep-brown">{stat.value}</span>
                                        <span className="text-[10px] font-bold text-deep-brown/30 tracking-tighter">/ {data.target}</span>
                                    </div>
                                    <div className="mt-4 h-1.5 bg-emerald-50 rounded-full overflow-hidden border border-emerald-100/30">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${Math.min((parseFloat(stat.value.replace(/[₹,]/g, '')) / parseFloat(data.target.replace(/[₹,]/g, ''))) * 100, 100)}%` }}
                                            transition={{ duration: 1, delay: 0.5 }}
                                            className="h-full bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                                        />
                                    </div>
                                </>
                            ) : (
                                <p className="text-3xl font-heading font-bold text-deep-brown">{stat.value}</p>
                            )}
                            <p className="text-[9px] font-bold text-deep-brown/30 uppercase tracking-widest mt-2">
                                {currentBranch === 'All Branches' ? 'All Branches · Aggregated' : `${currentBranch} Hub`}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </AnimatePresence>
    );
};
