import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, TrendingUp, TrendingDown, DollarSign, ArrowUpRight, FileSpreadsheet } from 'lucide-react';

export const FinancialReports = ({ branch = 'All Branches' }) => {
    const [isExporting, setIsExporting] = useState(false);

    // Mock data - in a real app, this would be filtered by the 'branch' prop
    const reportData = [
        { id: 1, hall: 'Grand Ballroom (Hall A)', expected: 1250000, collected: 850000, status: 'On Track' },
        { id: 2, hall: 'Elegance Suite (Hall B)', expected: 850000, collected: 850000, status: 'Completed' },
        { id: 3, hall: 'Royal Lawn', expected: 2100000, collected: 450000, status: 'Urgent' },
        { id: 4, hall: 'Kalyan Branch - Hall A', expected: 950000, collected: 950000, status: 'Completed' },
        { id: 5, hall: 'Thane Branch - Main Hall', expected: 1800000, collected: 1200000, status: 'On Track' },
    ].filter(item => branch === 'All Branches' || item.hall.includes(branch));

    const totalExpected = (reportData || []).reduce((sum, item) => sum + item.expected, 0);
    const totalCollected = (reportData || []).reduce((sum, item) => sum + item.collected, 0);
    const collectionRate = totalExpected > 0 ? ((totalCollected / totalExpected) * 100).toFixed(1) : '0.0';

    const handleExport = () => {
        setIsExporting(true);
        setTimeout(() => {
            const headers = ['Hall Name', 'Expected (₹)', 'Collected (₹)', 'Status'];
            const rows = reportData.map(item => [item.hall, item.expected, item.collected, item.status]);
            const csvContent = "data:text/csv;charset=utf-8,"
                + headers.join(",") + "\n"
                + rows.map(e => e.join(",")).join("\n");

            const encodedUri = encodeURI(csvContent);
            const link = document.createElement("a");
            link.setAttribute("href", encodedUri);
            link.setAttribute("download", `Revenue_Report_${branch.replace(' ', '_')}.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setIsExporting(false);
        }, 1500);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 border-rich-gold/20 bg-white/40 shadow-2xl relative overflow-hidden group"
        >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <DollarSign className="w-32 h-32 text-deep-brown" />
            </div>

            <div className="flex justify-between items-center mb-8 relative z-10">
                <div>
                    <h3 className="text-2xl font-heading font-bold text-deep-brown">Financial Performance</h3>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Revenue Stream Audit | {branch}</p>
                </div>
                <button
                    onClick={handleExport}
                    disabled={isExporting}
                    className="flex items-center gap-2 px-6 py-3 bg-white border border-rich-gold/30 rounded-2xl text-xs font-bold uppercase tracking-widest text-deep-brown hover:bg-deep-brown hover:text-white hover:border-deep-brown transition-all shadow-sm active:scale-95 disabled:opacity-50"
                >
                    {isExporting ? <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" /> : <FileSpreadsheet className="w-4 h-4" />}
                    {isExporting ? 'Generating...' : 'Download Excel'}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 relative z-10">
                <div className="bg-white/60 p-5 rounded-2xl border border-rich-gold/10">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Expected Revenue</p>
                    <p className="text-2xl font-bold text-deep-brown">₹{(totalExpected / 100000).toFixed(1)}L</p>
                </div>
                <div className="bg-white/60 p-5 rounded-2xl border border-emerald-100">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Collected</p>
                    <p className="text-2xl font-bold text-emerald-600">₹{(totalCollected / 100000).toFixed(1)}L</p>
                </div>
                <div className="bg-white/60 p-5 rounded-2xl border border-rich-gold/10">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Collection Efficiency</p>
                    <div className="flex items-center gap-3">
                        <p className="text-2xl font-bold text-rich-gold">{collectionRate}%</p>
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-rich-gold" style={{ width: `${collectionRate}%` }}></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto relative z-10">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-rich-gold/10">
                            <th className="py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Hall / Venue</th>
                            <th className="py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Expected</th>
                            <th className="py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Collected</th>
                            <th className="py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Liquidity</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-rich-gold/5">
                        {(reportData || []).map((item) => (
                            <tr key={item?.id} className="hover:bg-white/40 transition-colors group/row">
                                <td className="py-4 font-medium text-deep-brown">{item?.hall}</td>
                                <td className="py-4 font-mono text-sm text-gray-600">₹{item?.expected?.toLocaleString()}</td>
                                <td className="py-4 font-mono text-sm text-emerald-600">₹{item?.collected?.toLocaleString()}</td>
                                <td className="py-4 text-right">
                                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${item?.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                                        item?.status === 'Urgent' ? 'bg-rich-gold/10 text-deep-brown border border-rich-gold animate-pulse' :
                                            'bg-blue-50 text-blue-600 border border-blue-100'
                                        }`}>
                                        {item?.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
};
