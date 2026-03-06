import React, { useState, useEffect } from 'react';
import { ChevronRight, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ALL_LEADS = {
    'All Branches': [
        { id: 'L-1024', name: 'Aarav Sharma', phone: '+91 98765 43210', event: 'Wedding Reception', score: 'High Intention', branch: 'Kalyan' },
        { id: 'L-1023', name: 'Neha Gupta', phone: '+91 91234 56789', event: 'Corporate Event', score: 'Medium', branch: 'Thane' },
        { id: 'L-1022', name: 'Vikram Singh', phone: '+91 99887 76655', event: 'Birthday Party', score: 'High Intention', branch: 'Navi Mumbai' },
        { id: 'L-1021', name: 'Priya Patel', phone: '+91 98765 12345', event: 'Anniversary Gala', score: 'Low', branch: 'Kalyan' },
        { id: 'L-1020', name: 'Sameer Verma', phone: '+91 94567 89012', event: 'Wedding Ceremony', score: 'High Intention', branch: 'Thane' },
        { id: 'L-1025', name: 'Rajesh Khanna', phone: '+91 91122 33445', event: 'Engagement Ring', score: 'High Intention', branch: 'Borivali' },
        { id: 'L-1026', name: 'Meera Rajput', phone: '+91 92233 44556', event: 'Cocktail Party', score: 'Medium', branch: 'Vashi' },
        { id: 'L-1027', name: 'Sunil Shetty', phone: '+91 93344 55667', event: 'Baby Shower', score: 'High Intention', branch: 'Chembur' },
    ],
    'Kalyan': [
        { id: 'L-1024', name: 'Aarav Sharma', phone: '+91 98765 43210', event: 'Wedding Reception', score: 'High Intention', branch: 'Kalyan' },
        { id: 'L-1021', name: 'Priya Patel', phone: '+91 98765 12345', event: 'Anniversary Gala', score: 'Low', branch: 'Kalyan' },
        { id: 'L-1018', name: 'Anjali Mehta', phone: '+91 97654 32109', event: 'Sangeet Night', score: 'High Intention', branch: 'Kalyan' },
    ],
    'Thane': [
        { id: 'L-1023', name: 'Neha Gupta', phone: '+91 91234 56789', event: 'Corporate Event', score: 'Medium', branch: 'Thane' },
        { id: 'L-1020', name: 'Sameer Verma', phone: '+91 94567 89012', event: 'Wedding Ceremony', score: 'High Intention', branch: 'Thane' },
        { id: 'L-1016', name: 'Ranjit Kaur', phone: '+91 93456 78901', event: 'Mehendi Ceremony', score: 'Medium', branch: 'Thane' },
    ],
    'Navi Mumbai': [
        { id: 'L-1022', name: 'Vikram Singh', phone: '+91 99887 76655', event: 'Birthday Party', score: 'High Intention', branch: 'Navi Mumbai' },
        { id: 'L-1019', name: 'Pooja Desai', phone: '+91 95678 90123', event: 'Corporate Dinner', score: 'Medium', branch: 'Navi Mumbai' },
    ],
    'Borivali': [
        { id: 'L-1025', name: 'Rajesh Khanna', phone: '+91 91122 33445', event: 'Engagement Ring', score: 'High Intention', branch: 'Borivali' },
    ],
    'Vashi': [
        { id: 'L-1026', name: 'Meera Rajput', phone: '+91 92233 44556', event: 'Cocktail Party', score: 'Medium', branch: 'Vashi' },
    ],
    'Chembur': [
        { id: 'L-1027', name: 'Sunil Shetty', phone: '+91 93344 55667', event: 'Baby Shower', score: 'High Intention', branch: 'Chembur' },
    ],
};

const scoreConfig = {
    'High Intention': { bg: 'bg-emerald-100', text: 'text-emerald-800', dot: 'bg-emerald-500' },
    'Medium': { bg: 'bg-amber-100', text: 'text-amber-800', dot: 'bg-amber-500' },
    'Low': { bg: 'bg-rose-100', text: 'text-rose-800', dot: 'bg-rose-400' },
};

export const RecentLeadsTable = ({ currentBranch = 'All Branches' }) => {
    const leads = ALL_LEADS[currentBranch] || ALL_LEADS['All Branches'];

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={currentBranch}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="glass-card border-rich-gold/10 shadow-xl overflow-hidden"
            >
                {/* Header */}
                <div className="px-8 py-6 border-b border-rich-gold/10 flex justify-between items-center bg-ivory/30">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-6 bg-rich-gold rounded-full" />
                        <div>
                            <h3 className="text-lg font-heading font-bold text-deep-brown tracking-wide">Recent Leads</h3>
                            <p className="text-[9px] font-bold text-rich-gold/50 uppercase tracking-widest mt-0.5">
                                {currentBranch === 'All Branches' ? 'All Branches · Live Feed' : `${currentBranch} Branch`}
                            </p>
                        </div>
                    </div>
                    <button className="flex items-center gap-1.5 px-4 py-2 bg-white/60 border border-rich-gold/15 rounded-xl text-[10px] font-bold text-rich-gold hover:bg-white hover:border-rich-gold/40 transition-all tracking-widest uppercase">
                        View All <ChevronRight className="h-3 w-3" />
                    </button>
                </div>

                {/* Lead Rows */}
                <div className="divide-y divide-rich-gold/5">
                    {leads.map((lead, i) => {
                        const scoreStyle = scoreConfig[lead.score] || scoreConfig['Low'];
                        return (
                            <motion.div
                                key={lead.id}
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: i * 0.06 }}
                                className="flex items-center justify-between px-8 py-5 hover:bg-ivory/40 transition-all duration-200 cursor-pointer group"
                            >
                                {/* Avatar + Name */}
                                <div className="flex items-center gap-4 flex-1">
                                    <div className="w-10 h-10 rounded-full bg-deep-brown/5 border border-rich-gold/20 flex items-center justify-center flex-shrink-0">
                                        <span className="text-sm font-heading font-bold text-deep-brown">{lead.name.charAt(0)}</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-deep-brown group-hover:text-deep-brown/80 leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
                                            {lead.name}
                                        </p>
                                        <p className="text-[10px] font-medium text-deep-brown/40 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                                            {lead.id} · {lead.event}
                                        </p>
                                    </div>
                                </div>

                                {/* Branch badge (when All) */}
                                {currentBranch === 'All Branches' && (
                                    <span className="hidden md:inline-flex text-[9px] font-bold px-3 py-1.5 bg-deep-brown/5 text-deep-brown/50 rounded-full uppercase tracking-widest mr-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                                        {lead.branch}
                                    </span>
                                )}

                                {/* Score Badge */}
                                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${scoreStyle.bg} ${scoreStyle.text}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                                    <span className={`w-1.5 h-1.5 rounded-full inline-block ${scoreStyle.dot}`} />
                                    {lead.score}
                                </span>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
        </AnimatePresence>
    );
};
