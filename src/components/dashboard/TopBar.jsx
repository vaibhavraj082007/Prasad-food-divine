import React, { useState, useEffect } from 'react';
import { MapPin, Search, Bell, LogOut, User, CheckCircle2, TrendingUp, AlertTriangle, X, ShieldCheck, Star, AlertOctagon, Clock, Users } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

export const TopBar = ({ currentBranch, onBranchChange }) => {
    const { role: userRole, logout, hasPendingRequest, setHasPendingRequest, setIsApproved } = useAuth();
    const navigate = useNavigate();

    // UI States
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isNotifOpen, setIsNotifOpen] = useState(false);

    // Polling Local Storage Every 2 Seconds for New Requests
    const [showPendingApproval, setShowPendingApproval] = useState(false);

    useEffect(() => {
        const checkPendingRequest = () => {
            const isPending = localStorage.getItem('pending') === 'true';
            setShowPendingApproval(isPending);
        };

        // Initial check
        checkPendingRequest();

        // Poll every 2 seconds
        const intervalId = setInterval(checkPendingRequest, 2000);

        return () => clearInterval(intervalId);
    }, []);

    // Filtered Notifications based on User Request
    const ownerNotifications = [
        { id: 101, type: 'high_value', title: 'High-Value Booking Confirmed (₹5L+)', desc: 'Kalyan Branch secured a ₹7.5L Platinum Wedding Package.', time: '10m ago', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { id: 102, type: 'target', title: 'Monthly Revenue Target Reached', desc: 'Global revenue exceeded ₹40,000,000. Exceptional performance.', time: '2h ago', icon: Star, color: 'text-rich-gold', bg: 'bg-rich-gold/10' },
    ];

    const managerNotifications = [
        { id: 201, type: 'escalation', title: 'Escalation Alert', desc: 'Customer waiting for quote for > 2 hours (ID: #RB-892).', time: '15m ago', icon: Clock, color: 'text-rose-600', bg: 'bg-rose-50' },
        { id: 202, type: 'conflict', title: 'Resource Conflict', desc: 'DJ booked for two overlapping events in Kalyan and Thane.', time: '45m ago', icon: AlertOctagon, color: 'text-orange-600', bg: 'bg-orange-50' },
        { id: 203, type: 'vip', title: 'VIP Arrival', desc: 'Platinum Customer booking for tomorrow (Thane Branch).', time: '2h ago', icon: Star, color: 'text-blue-600', bg: 'bg-blue-50' },
    ];

    const baseNotifications = userRole === 'Owner' ? ownerNotifications : userRole === 'Manager' ? managerNotifications : [];

    const dynamicNotifications = showPendingApproval ? [
        {
            id: 'pending_req',
            type: 'approval_req',
            title: 'NEW: Quotation Approval Request from Customer',
            desc: 'A customer is waiting for Quotation approval in the Booking Portal.',
            time: 'Just now',
            icon: ShieldCheck,
            color: 'text-blue-600',
            bg: 'bg-blue-50'
        },
        ...baseNotifications
    ] : baseNotifications;

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            // In a real app, this would dispatch to a global context or pass URL params
            toast?.success(`Searching across modules for: ${searchQuery}`, { icon: '🔍' });
            navigate('/billing'); // Redirects to payment report where search is active
        }
    };

    return (
        <>
            {/* Dark Overlay when Search or Notifications are Active */}
            <AnimatePresence>
                {(isSearchOpen || isNotifOpen) && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => { setIsSearchOpen(false); setIsNotifOpen(false); }}
                        className="fixed inset-0 z-20 bg-deep-maroon/60 backdrop-blur-sm transition-opacity"
                    />
                )}
            </AnimatePresence>

            <header className="sticky top-0 z-30 h-20 bg-white/80 backdrop-blur-md border-b border-rich-gold/20 flex items-center justify-between px-8 shadow-sm">
                {/* Left side: Premium Celebration Hub Selector */}
                <div className="flex items-center gap-6 flex-1">
                    <div className="relative group">
                        {/* Glass-morphism Container with Gold Glow */}
                        <div className="flex flex-col gap-1.5">
                            <span className="text-[9px] font-bold text-rich-gold tracking-[0.2em] uppercase ml-1 drop-shadow-sm">
                                My Celebration Hub
                            </span>
                            <div className="relative flex items-center group/selector">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none z-10">
                                    <MapPin className="h-4 w-4 text-rich-gold drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
                                </div>
                                <div className="absolute inset-0 bg-white/90 backdrop-blur-md rounded-xl border border-rich-gold/30 shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300"></div>
                                <select
                                    value={currentBranch}
                                    onChange={(e) => {
                                        const newValue = e.target.value;
                                        localStorage.setItem('currentBranch', newValue);
                                        onBranchChange(newValue);
                                    }}
                                    className="relative z-10 pl-10 pr-10 py-2.5 bg-transparent border-none rounded-xl text-xs font-bold text-deep-brown uppercase tracking-widest focus:outline-none cursor-pointer appearance-none min-w-[200px] transition-all"
                                >
                                    <option value="All Branches">Global Command Center</option>
                                    <option value="Kalyan">Kalyan Royal Hub</option>
                                    <option value="Thane">Thane Divine Palace</option>
                                    <option value="Navi Mumbai">Navi Mumbai Axis</option>
                                    <option value="Borivali">Borivali Heights</option>
                                    <option value="Vashi">Vashi Emerald</option>
                                    <option value="Chembur">Chembur Classic</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-rich-gold z-10">
                                    <svg className="w-4 h-4 fill-current transform group-hover/selector:translate-y-0.5 transition-transform" viewBox="0 0 20 20">
                                        <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right side: Actions & Profile */}
                <div className="flex items-center gap-5 relative">
                    {/* Expandable Search */}
                    <div className="flex items-center justify-end relative">
                        <AnimatePresence>
                            {isSearchOpen && (
                                <motion.form
                                    initial={{ width: 0, opacity: 0 }}
                                    animate={{ width: 240, opacity: 1 }}
                                    exit={{ width: 0, opacity: 0 }}
                                    className="overflow-hidden mr-2 relative"
                                    onSubmit={handleSearch}
                                >
                                    <input
                                        type="text"
                                        autoFocus
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search client, ID..."
                                        className="w-full py-1.5 pl-3 pr-8 bg-white border border-rich-gold/30 rounded-full text-xs font-semibold outline-none focus:ring-1 focus:ring-rich-gold shadow-inner"
                                    />
                                    <button type="button" onClick={() => setIsSearchOpen(false)} className="absolute right-2 top-1/2 -translate-y-1/2 text-deep-brown/40 hover:text-rose-500">
                                        <X className="w-3.5 h-3.5" />
                                    </button>
                                </motion.form>
                            )}
                        </AnimatePresence>
                        {!isSearchOpen && (
                            <button onClick={() => setIsSearchOpen(true)} className="p-2 text-deep-brown/60 hover:text-deep-brown hover:bg-rich-gold/10 rounded-full transition-colors mr-2">
                                <Search className="h-5 w-5" />
                            </button>
                        )}
                    </div>

                    {/* Notifications Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setIsNotifOpen(!isNotifOpen)}
                            className={`p-2 relative rounded-full transition-colors mr-2 ${isNotifOpen ? 'bg-rich-gold/20 text-deep-brown' : 'text-deep-brown/60 hover:text-deep-brown hover:bg-rich-gold/10'}`}
                        >
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-1.5 right-2 block h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white animate-pulse"></span>
                        </button>

                        <AnimatePresence>
                            {isNotifOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute top-12 right-0 w-80 bg-deep-maroon shadow-2xl border border-rich-gold flex flex-col overflow-hidden origin-top-right z-50 rounded-2xl"
                                >
                                    <div className="px-4 py-3 border-b border-rich-gold/20 bg-dark-brown flex justify-between items-center">
                                        <h4 className="text-xs font-bold uppercase tracking-widest text-ivory">Notifications</h4>
                                        <span className="text-[10px] bg-rose-500 text-ivory font-bold px-2 py-0.5 rounded-full shadow-sm">{dynamicNotifications.length} New</span>
                                    </div>
                                    <div className="flex flex-col max-h-[300px] overflow-y-auto custom-scrollbar">
                                        {dynamicNotifications.map((n) => (
                                            <div key={n.id} className="p-4 border-b border-rich-gold/10 flex gap-3 hover:bg-white/5 transition-colors cursor-pointer group">
                                                <div className={`p-2 rounded-xl h-fit border border-rich-gold/20 bg-dark-brown shadow-inner`}>
                                                    <n.icon className={`w-4 h-4 ${n.color}`} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-[11px] font-bold text-ivory mb-0.5 group-hover:text-rich-gold transition-colors">{n.title}</p>
                                                    <p className="text-[10px] text-ivory/70 leading-relaxed font-body">{n.desc}</p>
                                                    <p className="text-[9px] text-ivory/40 font-bold uppercase tracking-widest mt-1.5">{n.time}</p>

                                                    {n.id === 'pending_req' && userRole === 'Manager' && (
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setIsApproved(true);
                                                                localStorage.setItem('bookingStatus', 'approved');
                                                                localStorage.setItem('bookedBranch', currentBranch === 'All Branches' ? 'Kalyan' : currentBranch);
                                                                localStorage.setItem('bookedDate', '2026-03-05');
                                                                localStorage.removeItem('pending');
                                                                setShowPendingApproval(false);
                                                                toast?.success('Booking Approved! Event Confirmed.', { icon: '✅' });
                                                                setIsNotifOpen(false);
                                                            }}
                                                            className="mt-3 px-4 py-2 bg-green-600/90 hover:bg-green-500 text-white rounded-lg shadow-md font-bold text-[10px] tracking-widest uppercase transition-all flex items-center gap-2"
                                                        >
                                                            <CheckCircle2 className="w-3.5 h-3.5" /> Approve Request
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="p-3 text-center text-[10px] font-bold uppercase tracking-widest text-rich-gold bg-dark-brown hover:bg-deep-brown hover:text-ivory transition-colors">
                                        View All History
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Profile Avatar / Logout */}
                    <div className="flex items-center gap-4 pl-4 border-l border-rich-gold/30">
                        <div className="flex items-center gap-3 cursor-pointer group relative">
                            <div className="w-10 h-10 rounded-full shadow-sm border border-rich-gold/30 overflow-hidden bg-white flex items-center justify-center">
                                <img src={`https://ui-avatars.com/api/?name=${userRole}+User&background=800020&color=fff`} alt="User" className="w-full h-full object-cover" />
                            </div>
                            <div className="hidden md:block text-sm">
                                <p className="font-semibold text-deep-brown">
                                    {userRole === 'Owner' ? 'Rahul P.' :
                                        userRole === 'Manager' ? 'Branch Manager' :
                                            userRole === 'Staff' ? 'Operations Staff' : 'Guest Host'}
                                </p>
                                <p className="text-[10px] text-deep-brown/60 font-bold uppercase tracking-widest">{userRole}</p>
                            </div>

                            {/* Dropdown / Hover Menu */}
                            <div className="absolute right-0 top-full pt-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-300 z-50">
                                <div className="w-48 bg-ivory border border-rich-gold/20 shadow-2xl rounded-xl p-2 flex flex-col gap-1">
                                    <button className="flex items-center gap-2 px-4 py-2 hover:bg-white text-xs font-bold text-deep-brown rounded-lg text-left transition-colors">
                                        <User className="w-3.5 h-3.5" /> My Profile
                                    </button>
                                    <button
                                        onClick={logout}
                                        className="flex items-center gap-2 px-4 py-2 hover:bg-rose-50 text-xs font-bold text-rose-600 rounded-lg text-left transition-colors"
                                    >
                                        <LogOut className="w-3.5 h-3.5" /> Log Out
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};
