import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
    FileBarChart2, Download, Search, Filter, Flag, CheckCircle2,
    Clock, AlertTriangle, IndianRupee, TrendingUp, Calendar, X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { Toaster, toast } from 'react-hot-toast';

/* ─── Rich mock dataset ─────────────────────────────── */
const TODAY = new Date();
const daysFromNow = (n) => {
    const d = new Date(TODAY);
    d.setDate(d.getDate() + n);
    return d.toISOString().split('T')[0];
};

const ALL_PAYMENTS = [
    { id: 'INV-1024', client: 'Aarav Sharma', event: 'Wedding Reception', branch: 'Kalyan', date: daysFromNow(5), pkg: 450000, paid: 200000 },
    { id: 'INV-1023', client: 'Neha Gupta', event: 'Corporate Gala', branch: 'Thane', date: daysFromNow(-10), pkg: 320000, paid: 320000 },
    { id: 'INV-1022', client: 'Vikram Singh', event: 'Birthday Bash', branch: 'Navi Mumbai', date: daysFromNow(3), pkg: 180000, paid: 90000 },
    { id: 'INV-1021', client: 'Priya Patel', event: 'Anniversary Special', branch: 'Kalyan', date: daysFromNow(-5), pkg: 260000, paid: 100000 },
    { id: 'INV-1020', client: 'Sameer Verma', event: 'Wedding Ceremony', branch: 'Thane', date: daysFromNow(-20), pkg: 550000, paid: 550000 },
    { id: 'INV-1019', client: 'Anjali Mehta', event: 'Sangeet Night', branch: 'Kalyan', date: daysFromNow(6), pkg: 210000, paid: 50000 },
    { id: 'INV-1018', client: 'Ranjit Kaur', event: 'Mehendi Ceremony', branch: 'Navi Mumbai', date: daysFromNow(-30), pkg: 140000, paid: 80000 },
    { id: 'INV-1017', client: 'Pooja Desai', event: 'Corporate Dinner', branch: 'Thane', date: daysFromNow(12), pkg: 390000, paid: 390000 },
    { id: 'INV-1016', client: 'Rohit Nair', event: 'Engagement Party', branch: 'Kalyan', date: daysFromNow(1), pkg: 280000, paid: 100000 },
    { id: 'INV-1015', client: 'Sunita Joshi', event: 'Baby Shower', branch: 'Navi Mumbai', date: daysFromNow(-45), pkg: 95000, paid: 0 },
    { id: 'INV-1014', client: 'Rajesh Khanna', event: 'Engagement Ring', branch: 'Borivali', date: daysFromNow(-2), pkg: 150000, paid: 150000 },
    { id: 'INV-1013', client: 'Meera Rajput', event: 'Cocktail Party', branch: 'Vashi', date: daysFromNow(8), pkg: 220000, paid: 110000 },
    { id: 'INV-1012', client: 'Sunil Shetty', event: 'Baby Shower', branch: 'Chembur', date: daysFromNow(20), pkg: 125000, paid: 25000 },
];

const REVENUE_CHART_DATA = [
    { month: 'Sep', collected: 650000, projected: 900000 },
    { month: 'Oct', collected: 480000, projected: 700000 },
    { month: 'Nov', collected: 820000, projected: 900000 },
    { month: 'Dec', collected: 1100000, projected: 1200000 },
    { month: 'Jan', collected: 730000, projected: 950000 },
    { month: 'Feb', collected: 940000, projected: 1100000 },
];

/* ─── Helpers ─────────────────────────────────────── */
const getStatus = (row) => {
    const remaining = row.pkg - row.paid;
    if (remaining <= 0) return 'settled';
    const eventDate = new Date(row.date);
    if (eventDate < TODAY && remaining > 0) return 'overdue';
    return 'partial';
};

const isUrgent = (row) => {
    const remaining = row.pkg - row.paid;
    if (remaining <= 0) return false;
    const diff = (new Date(row.date) - TODAY) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 7;
};

const statusConfig = {
    settled: { label: 'Fully Settled', bg: 'bg-emerald-100', text: 'text-emerald-800', dot: 'bg-emerald-500' },
    partial: { label: 'Partial', bg: 'bg-amber-100', text: 'text-amber-800', dot: 'bg-amber-500' },
    overdue: { label: 'Overdue', bg: 'bg-rose-100', text: 'text-rose-700', dot: 'bg-rose-500' },
};

const fmtINR = (v) => `₹${Number(v).toLocaleString('en-IN')}`;

/* ─── Export helpers ──────────────────────────────── */
const exportCSV = (rows) => {
    const header = ['Invoice', 'Client', 'Event', 'Branch', 'Event Date', 'Package Value', 'Amount Paid', 'Balance', 'Status'];
    const lines = rows.map(r => {
        const remaining = r.pkg - r.paid;
        return [r.id, r.client, r.event, r.branch, r.date, r.pkg, r.paid, remaining, statusConfig[getStatus(r)].label].join(',');
    });
    const csv = [header.join(','), ...lines].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'PRASAD_Payment_Report.csv'; a.click();
    URL.revokeObjectURL(url);
    toast.success('Report exported successfully!');
};

/* ══════════════════════════════════════════════════════ */
export const BillingPage = () => {
    const { role: userRole } = useAuth();
    const [currentBranch, setCurrentBranch] = useState('All Branches');
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [dateRange, setDateRange] = useState({ from: '', to: '' });

    /* 🔍 Set Theory σ (Selection) filtering */
    const filtered = useMemo(() => {
        return ALL_PAYMENTS.filter(r => {
            const matchBranch = currentBranch === 'All Branches' || r.branch === currentBranch;
            const matchSearch = r.client.toLowerCase().includes(search.toLowerCase()) ||
                r.event.toLowerCase().includes(search.toLowerCase()) ||
                r.id.toLowerCase().includes(search.toLowerCase());
            const matchStatus = statusFilter === 'all' || getStatus(r) === statusFilter;
            const matchFrom = !dateRange.from || new Date(r.date) >= new Date(dateRange.from);
            const matchTo = !dateRange.to || new Date(r.date) <= new Date(dateRange.to);
            return matchBranch && matchSearch && matchStatus && matchFrom && matchTo;
        });
    }, [currentBranch, search, statusFilter, dateRange]);

    /* 📊 Pulse metrics */
    const totalPackageValue = filtered.reduce((sum, r) => sum + r.pkg, 0);
    const totalCollected = filtered.reduce((sum, r) => sum + r.paid, 0);
    const totalPending = totalPackageValue - totalCollected;
    const totalProjected = filtered.reduce((sum, r) => sum + r.pkg, 0);

    const pulseCards = [
        {
            label: 'Realized Revenue',
            value: fmtINR(totalCollected),
            sub: `${filtered.filter(r => getStatus(r) === 'settled').length} events fully settled`,
            icon: CheckCircle2,
            accent: 'text-emerald-500',
            glow: 'shadow-emerald-100/60',
        },
        {
            label: 'Projected Income',
            value: fmtINR(totalProjected),
            sub: `${filtered.length} active records`,
            icon: TrendingUp,
            accent: 'text-rich-gold',
            glow: 'shadow-rich-gold/10',
        },
        {
            label: 'Pending Collections',
            value: fmtINR(totalPending),
            sub: `${filtered.filter(r => getStatus(r) !== 'settled').length} outstanding`,
            icon: AlertTriangle,
            accent: 'text-rose-500',
            glow: 'shadow-rose-100/60',
        },
    ];

    return (
        <ErrorBoundary>
            <div className="min-h-screen text-deep-brown flex font-body">
                <Toaster position="top-right" />
                <Sidebar />
                <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)]">
                    <TopBar
                        currentBranch={currentBranch}
                        onBranchChange={setCurrentBranch}
                    />
                    <main className="flex-1 p-10 overflow-y-auto custom-scrollbar space-y-12">

                        {/* ── Page Header ─────────────────────────────────── */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex justify-between items-end"
                        >
                            <div>
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="p-3 bg-white rounded-2xl border border-rich-gold/20">
                                        <FileBarChart2 className="w-6 h-6 text-rich-gold" />
                                    </div>
                                    <h1 className="text-4xl font-heading font-bold text-deep-brown tracking-tight">Payment Report</h1>
                                </div>
                                <p className="text-deep-brown/40 font-bold uppercase tracking-[0.25em] text-[10px] ml-16">
                                    Financial Audit Suite · {currentBranch}
                                </p>
                            </div>

                            {/* Export Button */}
                            <button
                                onClick={() => exportCSV(filtered)}
                                className="flex items-center gap-3 px-7 py-4 bg-rich-gold text-deep-brown rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-deep-brown hover:text-ivory transition-all shadow-xl shadow-deep-brown/20 border border-rich-gold/20 group"
                            >
                                <Download className="w-4 h-4 group-hover:animate-bounce" />
                                Download Audit Report
                            </button>
                        </motion.div>

                        {/* ── Financial Pulse Cards ────────────────────────── */}
                        <section>
                            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-deep-brown/40 mb-6 flex items-center gap-2">
                                <IndianRupee className="w-3 h-3" /> Financial Pulse
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {pulseCards.map((card, i) => (
                                    <motion.div
                                        key={card.label}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className={`glass-card p-8 border-rich-gold/10 shadow-xl ${card.glow} hover:-translate-y-1 transition-transform duration-300`}
                                    >
                                        <div className="flex justify-between items-start mb-6">
                                            <div className={`p-3 rounded-2xl bg-white/50`}>
                                                <card.icon className={`w-6 h-6 ${card.accent}`} />
                                            </div>
                                            <span className="text-[9px] font-bold uppercase tracking-widest text-deep-brown/30">{card.label}</span>
                                        </div>
                                        <p className="text-3xl font-heading font-bold text-deep-brown mb-2">{card.value}</p>
                                        <p className="text-[10px] text-deep-brown/40 font-bold uppercase tracking-widest">{card.sub}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </section>

                        {/* ── Revenue vs Collection Chart ──────────────────── */}
                        <section>
                            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-deep-brown/40 mb-6 flex items-center gap-2">
                                <TrendingUp className="w-3 h-3" /> Revenue vs. Collection (6 Months)
                            </p>
                            <div className="glass-card p-8 border-rich-gold/10 shadow-xl">
                                <div className="h-[300px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={REVENUE_CHART_DATA} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#D4AF37" opacity={0.1} vertical={false} />
                                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#3D1E0B', fontSize: 11, fontWeight: 600, opacity: 0.5, fontFamily: 'Inter, sans-serif' }} />
                                            <YAxis axisLine={false} tickLine={false} tickFormatter={v => `₹${v / 1000}k`} tick={{ fill: '#3D1E0B', fontSize: 10, fontWeight: 600, opacity: 0.4, fontFamily: 'Inter, sans-serif' }} />
                                            <Tooltip
                                                contentStyle={{ borderRadius: '16px', border: '1px solid rgba(212,175,55,0.2)', background: 'rgba(250,245,239,0.97)', backdropFilter: 'blur(10px)', fontFamily: 'Inter, sans-serif' }}
                                                formatter={v => [`₹${Number(v).toLocaleString('en-IN')}`, '']}
                                            />
                                            <Legend wrapperStyle={{ paddingTop: '20px', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'Inter, sans-serif' }} />
                                            <Bar dataKey="collected" name="Collected" fill="#3D1E0B" radius={[8, 8, 0, 0]} barSize={22} />
                                            <Bar dataKey="projected" name="Projected" fill="#D4AF37" fillOpacity={0.5} radius={[8, 8, 0, 0]} barSize={22} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </section>

                        {/* ── Payment Audit Table ──────────────────────────── */}
                        <section>
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-deep-brown/40 flex items-center gap-2">
                                    <Calendar className="w-3 h-3" /> Payment Audit Table
                                    <span className="ml-2 px-3 py-1 bg-deep-brown/5 rounded-full text-deep-brown/50">{filtered.length} records</span>
                                </p>
                                <div className="flex flex-wrap items-center gap-3">
                                    {/* Search */}
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-rich-gold/50" />
                                        <input
                                            value={search}
                                            onChange={e => setSearch(e.target.value)}
                                            placeholder="Search client, event..."
                                            className="pl-9 pr-4 py-2.5 bg-white border border-rich-gold/15 rounded-xl text-[10px] font-bold placeholder:text-deep-brown/25 outline-none focus:ring-2 focus:ring-rich-gold/20 w-52 transition-all"
                                            style={{ fontFamily: 'Inter, sans-serif' }}
                                        />
                                    </div>

                                    {/* Status Filter */}
                                    <select
                                        value={statusFilter}
                                        onChange={e => setStatusFilter(e.target.value)}
                                        className="px-4 py-2.5 bg-white border border-rich-gold/15 rounded-xl text-[10px] font-bold text-deep-brown outline-none focus:ring-2 focus:ring-rich-gold/20 cursor-pointer"
                                        style={{ fontFamily: 'Inter, sans-serif' }}
                                    >
                                        <option value="all">All Statuses</option>
                                        <option value="settled">Fully Settled</option>
                                        <option value="partial">Partial</option>
                                        <option value="overdue">Overdue</option>
                                    </select>

                                    {/* Date From */}
                                    <input
                                        type="date"
                                        value={dateRange.from}
                                        onChange={e => setDateRange(d => ({ ...d, from: e.target.value }))}
                                        className="px-4 py-2.5 bg-white border border-rich-gold/15 rounded-xl text-[10px] font-bold text-deep-brown/60 outline-none focus:ring-2 focus:ring-rich-gold/20 cursor-pointer"
                                    />
                                    <span className="text-deep-brown/30 text-xs font-bold">→</span>
                                    <input
                                        type="date"
                                        value={dateRange.to}
                                        onChange={e => setDateRange(d => ({ ...d, to: e.target.value }))}
                                        className="px-4 py-2.5 bg-white border border-rich-gold/15 rounded-xl text-[10px] font-bold text-deep-brown/60 outline-none focus:ring-2 focus:ring-rich-gold/20 cursor-pointer"
                                    />

                                    {/* Clear filters */}
                                    {(search || statusFilter !== 'all' || dateRange.from || dateRange.to) && (
                                        <button onClick={() => { setSearch(''); setStatusFilter('all'); setDateRange({ from: '', to: '' }); }}
                                            className="p-2 rounded-xl bg-rose-50 border border-rose-100 text-rose-400 hover:text-rose-600 transition-colors"
                                        >
                                            <X className="w-3.5 h-3.5" />
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="glass-card border-rich-gold/10 shadow-xl overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="border-b border-rich-gold/10 bg-white/20">
                                                {['Client & Invoice', 'Event Date', 'Package Value', 'Paid', 'Balance', 'Status', ''].map(h => (
                                                    <th key={h} className="px-7 py-5 text-[9px] font-bold text-deep-brown/40 uppercase tracking-[0.2em]" style={{ fontFamily: 'Inter, sans-serif' }}>
                                                        {h}
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-rich-gold/5">
                                            <AnimatePresence>
                                                {filtered.length === 0 ? (
                                                    <tr>
                                                        <td colSpan={7} className="px-7 py-16 text-center text-deep-brown/30 text-sm font-body">
                                                            No records match the current filters.
                                                        </td>
                                                    </tr>
                                                ) : filtered.map((row, i) => {
                                                    const status = getStatus(row);
                                                    const sc = statusConfig[status];
                                                    const remaining = row.pkg - row.paid;
                                                    const urgent = isUrgent(row);
                                                    return (
                                                        <motion.tr
                                                            key={row.id}
                                                            initial={{ opacity: 0, x: 8 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            exit={{ opacity: 0 }}
                                                            transition={{ duration: 0.25, delay: i * 0.04 }}
                                                            className={`hover:bg-white/30 transition-all duration-200 group ${urgent ? 'bg-amber-50/30' : ''}`}
                                                        >
                                                            {/* Client */}
                                                            <td className="px-7 py-5">
                                                                <p className="text-sm font-semibold text-deep-brown leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>{row.client}</p>
                                                                <p className="text-[9px] text-deep-brown/40 mt-0.5 font-bold uppercase tracking-widest" style={{ fontFamily: 'Inter, sans-serif' }}>{row.id} · {row.event}</p>
                                                            </td>

                                                            {/* Event Date */}
                                                            <td className="px-7 py-5">
                                                                <span className="px-3 py-1.5 bg-white/60 border border-rich-gold/10 rounded-lg text-[10px] font-bold text-deep-brown/60 uppercase tracking-wide" style={{ fontFamily: 'Inter, sans-serif' }}>
                                                                    {new Date(row.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                                                </span>
                                                            </td>

                                                            {/* Package Value */}
                                                            <td className="px-7 py-5">
                                                                <span className="text-sm font-bold text-deep-brown" style={{ fontFamily: 'Inter, sans-serif' }}>{fmtINR(row.pkg)}</span>
                                                            </td>

                                                            {/* Paid */}
                                                            <td className="px-7 py-5">
                                                                <span className="text-sm font-semibold text-emerald-700" style={{ fontFamily: 'Inter, sans-serif' }}>{fmtINR(row.paid)}</span>
                                                            </td>

                                                            {/* Remaining Balance */}
                                                            <td className="px-7 py-5">
                                                                <span className={`text-sm font-bold ${remaining > 0 ? 'text-rose-600' : 'text-emerald-600'}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                                                                    {remaining > 0 ? fmtINR(remaining) : '—'}
                                                                </span>
                                                            </td>

                                                            {/* Status Badge */}
                                                            <td className="px-7 py-5">
                                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest ${sc.bg} ${sc.text}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                                                                    <span className={`w-1.5 h-1.5 rounded-full inline-block ${sc.dot}`} />
                                                                    {sc.label}
                                                                </span>
                                                            </td>

                                                            {/* 🚩 Flag (event within 7 days with balance) */}
                                                            <td className="px-7 py-5">
                                                                {urgent && (
                                                                    <div className="flex items-center gap-1.5 text-amber-600">
                                                                        <Flag className="w-4 h-4 fill-amber-400" />
                                                                        <span className="text-[9px] font-bold uppercase tracking-widest" style={{ fontFamily: 'Inter, sans-serif' }}>Due Soon</span>
                                                                    </div>
                                                                )}
                                                            </td>
                                                        </motion.tr>
                                                    );
                                                })}
                                            </AnimatePresence>
                                        </tbody>
                                    </table>
                                </div>

                                {/* Table footer summary */}
                                <div className="px-7 py-5 border-t border-rich-gold/5 flex flex-wrap gap-6 bg-white/10">
                                    <div className="text-[9px] font-bold uppercase tracking-widest text-deep-brown/40" style={{ fontFamily: 'Inter, sans-serif' }}>
                                        Total Package: <span className="text-deep-brown">{fmtINR(totalPackageValue)}</span>
                                    </div>
                                    <div className="text-[9px] font-bold uppercase tracking-widest text-emerald-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                                        Collected: {fmtINR(totalCollected)}
                                    </div>
                                    <div className="text-[9px] font-bold uppercase tracking-widest text-rose-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                                        Outstanding: {fmtINR(totalPending)}
                                    </div>
                                    <div className="text-[9px] font-bold uppercase tracking-widest text-amber-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                                        🚩 Urgent (≤7 days): {filtered.filter(isUrgent).length} event{filtered.filter(isUrgent).length !== 1 ? 's' : ''}
                                    </div>
                                </div>
                            </div>
                        </section>

                    </main>
                </div>
            </div>
        </ErrorBoundary>
    );
};
