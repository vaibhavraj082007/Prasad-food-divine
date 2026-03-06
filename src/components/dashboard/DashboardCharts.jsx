import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const ALL_FINANCIAL_DATA = [
    { name: 'Sep', revenue: 400000, costs: 280000, profit: 120000 },
    { name: 'Oct', revenue: 300000, costs: 210000, profit: 90000 },
    { name: 'Nov', revenue: 520000, costs: 350000, profit: 170000 },
    { name: 'Dec', revenue: 650000, costs: 420000, profit: 230000 },
    { name: 'Jan', revenue: 480000, costs: 310000, profit: 170000 },
    { name: 'Feb', revenue: 580000, costs: 380000, profit: 200000 },
];

const ALL_REVENUE_DATA = [
    { name: 'Sep', Kalyan: 400000, Thane: 240000, 'Navi Mumbai': 80000, Borivali: 150000, Vashi: 280000, Chembur: 190000 },
    { name: 'Oct', Kalyan: 300000, Thane: 139800, 'Navi Mumbai': 60000, Borivali: 120000, Vashi: 210000, Chembur: 140000 },
    { name: 'Nov', Kalyan: 200000, Thane: 480000, 'Navi Mumbai': 120000, Borivali: 180000, Vashi: 320000, Chembur: 210000 },
    { name: 'Dec', Kalyan: 278000, Thane: 390800, 'Navi Mumbai': 150000, Borivali: 210000, Vashi: 410000, Chembur: 280000 },
    { name: 'Jan', Kalyan: 189000, Thane: 480000, 'Navi Mumbai': 90000, Borivali: 130000, Vashi: 250000, Chembur: 170000 },
    { name: 'Feb', Kalyan: 239000, Thane: 380000, 'Navi Mumbai': 200000, Borivali: 190000, Vashi: 380000, Chembur: 270000 },
];

const BRANCH_BOOKING_DATA = {
    'All Branches': [
        { name: 'Confirmed', value: 400 },
        { name: 'Tentative', value: 300 },
        { name: 'Cancelled', value: 100 },
    ],
    'Kalyan': [
        { name: 'Confirmed', value: 180 },
        { name: 'Tentative', value: 140 },
        { name: 'Cancelled', value: 40 },
    ],
    'Thane': [
        { name: 'Confirmed', value: 160 },
        { name: 'Tentative', value: 120 },
        { name: 'Cancelled', value: 40 },
    ],
    'Navi Mumbai': [
        { name: 'Confirmed', value: 60 },
        { name: 'Tentative', value: 40 },
        { name: 'Cancelled', value: 20 },
    ],
    'Borivali': [
        { name: 'Confirmed', value: 90 },
        { name: 'Tentative', value: 60 },
        { name: 'Cancelled', value: 20 },
    ],
    'Vashi': [
        { name: 'Confirmed', value: 210 },
        { name: 'Tentative', value: 150 },
        { name: 'Cancelled', value: 50 },
    ],
    'Chembur': [
        { name: 'Confirmed', value: 140 },
        { name: 'Tentative', value: 90 },
        { name: 'Cancelled', value: 30 },
    ],
};

const BRANCH_COMPARISON_DATA = [
    { name: 'Kalyan', profit: 450000 },
    { name: 'Thane', profit: 380000 },
    { name: 'Vashi', profit: 520000 },
    { name: 'Borivali', profit: 280000 },
    { name: 'Chembur', profit: 310000 },
    { name: 'Navi Mumbai', profit: 190000 },
].sort((a, b) => b.profit - a.profit);

const PIE_COLORS = ['#2D1810', '#D4AF37', '#CBA135'];

const getRevenueData = (branch) => {
    if (branch === 'All Branches') {
        return ALL_REVENUE_DATA.map(d => ({
            name: d.name,
            Total: (d.Kalyan || 0) + (d.Thane || 0) + (d['Navi Mumbai'] || 0) + (d.Borivali || 0) + (d.Vashi || 0) + (d.Chembur || 0),
        }));
    }
    return ALL_REVENUE_DATA.map(d => ({
        name: d.name,
        [branch]: d[branch] || 0,
    }));
};

export const DashboardCharts = ({ currentBranch = 'All Branches' }) => {
    const { role: userRole } = useAuth();
    const [revenueData, setRevenueData] = useState(getRevenueData(currentBranch));
    const [bookingData, setBookingData] = useState(BRANCH_BOOKING_DATA[currentBranch] || BRANCH_BOOKING_DATA['All Branches']);

    useEffect(() => {
        setRevenueData(getRevenueData(currentBranch));
        setBookingData(BRANCH_BOOKING_DATA[currentBranch] || BRANCH_BOOKING_DATA['All Branches']);
    }, [currentBranch]);

    const barKey = currentBranch === 'All Branches' ? 'Total' : currentBranch;
    const barColor = currentBranch === 'Thane' ? '#D4AF37' : currentBranch === 'Navi Mumbai' ? '#CBA135' : currentBranch === 'Borivali' ? '#1A0D08' : currentBranch === 'Vashi' ? '#5A3A22' : currentBranch === 'Chembur' ? '#D4AF37' : '#2D1810';

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={currentBranch}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10"
            >

                {/* Revenue Bar Chart (2/3 width) */}
                <div className="glass-card p-8 lg:col-span-2 border-rich-gold/10 flex flex-col shadow-xl">
                    <h3 className="text-xl font-heading font-bold text-deep-brown mb-2 flex items-center gap-2">
                        <div className="w-1.5 h-6 bg-rich-gold rounded-full" />
                        Revenue Analytics
                        <span className="text-sm font-body font-normal text-deep-brown/40">(6 Months)</span>
                    </h3>
                    <p className="ml-4 mb-6 text-[10px] font-bold uppercase tracking-widest text-rich-gold/50">
                        {currentBranch === 'All Branches' ? 'Aggregated across all branches' : `${currentBranch} Branch only`}
                    </p>
                    <div className="flex-1 w-full min-h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            {userRole === 'Owner' ? (
                                <BarChart
                                    data={ALL_FINANCIAL_DATA}
                                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" stroke="#D4AF37" opacity={0.1} vertical={false} />
                                    <XAxis dataKey="name" stroke="#2D1810" fontSize={11} tickLine={false} axisLine={false} tick={{ fontWeight: 600, opacity: 0.5, fontFamily: 'Inter, sans-serif' }} />
                                    <YAxis stroke="#2D1810" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value / 1000}k`} tick={{ fontWeight: 600, opacity: 0.5, fontFamily: 'Inter, sans-serif' }} />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(212,175,55,0.05)' }}
                                        contentStyle={{ borderRadius: '16px', border: '1px solid rgba(212,175,55,0.2)', boxShadow: '0 20px 40px -10px rgba(61,30,11,0.1)', background: '#FAFAFA', zIndex: 100, fontFamily: 'Inter, sans-serif' }}
                                        formatter={(value, name) => [`₹${value.toLocaleString('en-IN')}`, name === 'revenue' ? 'Total Revenue' : name === 'costs' ? 'Operational Costs' : 'Net Profit']}
                                    />
                                    <Legend wrapperStyle={{ paddingTop: '30px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'Inter, sans-serif' }} />
                                    <Bar dataKey="revenue" name="Total Revenue" fill="#2D1810" radius={[8, 8, 0, 0]} barSize={20} />
                                    <Bar dataKey="costs" name="Operational Costs" fill="#E8D1B1" radius={[8, 8, 0, 0]} barSize={20} />
                                </BarChart>
                            ) : (
                                <BarChart
                                    data={revenueData}
                                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" stroke="#D4AF37" opacity={0.1} vertical={false} />
                                    <XAxis dataKey="name" stroke="#2D1810" fontSize={11} tickLine={false} axisLine={false} tick={{ fontWeight: 600, opacity: 0.5, fontFamily: 'Inter, sans-serif' }} />
                                    <YAxis stroke="#2D1810" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value / 1000}k`} tick={{ fontWeight: 600, opacity: 0.5, fontFamily: 'Inter, sans-serif' }} />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(212,175,55,0.05)' }}
                                        contentStyle={{ borderRadius: '16px', border: '1px solid rgba(212,175,55,0.2)', boxShadow: '0 20px 40px -10px rgba(61,30,11,0.1)', background: '#FAFAFA', zIndex: 100, fontFamily: 'Inter, sans-serif' }}
                                        formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, barKey]}
                                    />
                                    <Legend wrapperStyle={{ paddingTop: '30px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'Inter, sans-serif' }} />
                                    <Bar dataKey={barKey} fill={barColor} radius={[8, 8, 0, 0]} barSize={28} />
                                </BarChart>
                            )}
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Booking Status Pie Chart (1/3 width) */}
                <div className="glass-card p-8 border-rich-gold/10 flex flex-col shadow-xl">
                    {userRole === 'Owner' ? (
                        <>
                            <h3 className="text-xl font-heading font-bold text-deep-brown mb-2 flex items-center gap-2">
                                <div className="w-1.5 h-6 bg-rich-gold rounded-full" />
                                Branch Comparison
                            </h3>
                            <p className="ml-4 mb-4 text-[10px] font-bold uppercase tracking-widest text-rich-gold/50">
                                Top Profit Centers (This Month)
                            </p>
                            <div className="flex-1 w-full flex items-center justify-center min-h-[400px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart
                                        data={BRANCH_COMPARISON_DATA.slice(0, 3)}
                                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" stroke="#D4AF37" opacity={0.1} vertical={false} />
                                        <XAxis dataKey="name" stroke="#2D1810" fontSize={11} tickLine={false} axisLine={false} tick={{ fontWeight: 600, opacity: 0.5, fontFamily: 'Inter, sans-serif' }} />
                                        <YAxis stroke="#2D1810" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value / 1000}k`} tick={{ fontWeight: 600, opacity: 0.5, fontFamily: 'Inter, sans-serif' }} />
                                        <Tooltip
                                            cursor={{ fill: 'rgba(212,175,55,0.05)' }}
                                            contentStyle={{ borderRadius: '16px', border: '1px solid rgba(212,175,55,0.2)', boxShadow: '0 20px 40px -10px rgba(61,30,11,0.1)', background: '#FAFAFA', zIndex: 100, fontFamily: 'Inter, sans-serif' }}
                                            formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Profit']}
                                        />
                                        <Legend wrapperStyle={{ paddingTop: '20px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'Inter, sans-serif' }} />
                                        <Bar dataKey="profit" fill="#D4AF37" radius={[8, 8, 0, 0]} barSize={28} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </>
                    ) : (
                        <>
                            <h3 className="text-xl font-heading font-bold text-deep-brown mb-2 flex items-center gap-2">
                                <div className="w-1.5 h-6 bg-rich-gold rounded-full" />
                                Booking Status
                            </h3>
                            <p className="ml-4 mb-4 text-[10px] font-bold uppercase tracking-widest text-rich-gold/50">
                                {currentBranch === 'All Branches' ? 'All locations' : currentBranch}
                            </p>
                            <div className="flex-1 w-full flex items-center justify-center min-h-[400px]">
                                <ResponsiveContainer width="100%" height="100%" maintainAspectRatio={false}>
                                    <PieChart>
                                        <Pie
                                            data={bookingData || []}
                                            cx="50%"
                                            cy="45%"
                                            innerRadius="55%"
                                            outerRadius="80%"
                                            paddingAngle={8}
                                            dataKey="value"
                                            stroke="none"
                                            animationBegin={0}
                                            animationDuration={600}
                                        >
                                            {(bookingData || []).map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ borderRadius: '16px', border: '1px solid rgba(212,175,55,0.2)', boxShadow: '0 20px 40px -10px rgba(61,30,11,0.1)', background: '#FAFAFA', zIndex: 100, fontFamily: 'Inter, sans-serif' }}
                                        />
                                        <Legend
                                            verticalAlign="bottom"
                                            height={50}
                                            iconType="circle"
                                            wrapperStyle={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.7, fontFamily: 'Inter, sans-serif', paddingTop: '20px' }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </>
                    )}
                </div>

            </motion.div>
        </AnimatePresence>
    );
};
