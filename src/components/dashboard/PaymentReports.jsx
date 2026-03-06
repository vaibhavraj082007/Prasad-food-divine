import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Receipt, CheckCircle2, Clock, AlertCircle, Calendar, Download, Search } from 'lucide-react';

export const PaymentReports = ({ branch = 'All Branches' }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const payments = [
        { id: 'PAY-882', client: 'Malhotra Wedding', amount: 850000, status: 'Completed', date: '2026-02-25', method: 'Bank Transfer', branch: 'Thane' },
        { id: 'PAY-883', client: 'Sanya\'s Sweet 16', amount: 120000, status: 'Pending', date: '2026-03-10', method: 'UPI', branch: 'Kalyan' },
        { id: 'PAY-884', client: 'Corporate Gala (Google)', amount: 1500000, status: 'Completed', date: '2026-02-20', method: 'Cheque', branch: 'Navi Mumbai' },
        { id: 'PAY-885', client: 'Kapoor Engagement', amount: 450000, status: 'Overdue', date: '2026-02-15', method: 'Cash', branch: 'Thane' },
    ].filter(p => branch === 'All Branches' || p.branch === branch);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 border-rich-gold/20 bg-white/40 shadow-2xl"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h3 className="text-2xl font-heading font-bold text-deep-brown">Global Payment Ledger</h3>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mt-1 italic">Real-time Revenue Tracking across Divine network</p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Locate Transaction ID..."
                            className="pl-10 pr-4 py-2 bg-white border border-rich-gold/10 rounded-xl text-xs outline-none focus:ring-1 focus:ring-rich-gold w-full transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-rich-gold/10">
                            <th className="py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Transaction</th>
                            <th className="py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Client & Branch</th>
                            <th className="py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Amount</th>
                            <th className="py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                            <th className="py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-rich-gold/5">
                        {payments.map((pay) => (
                            <tr key={pay.id} className="hover:bg-white/40 transition-colors group">
                                <td className="py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-white transition-colors">
                                            <Receipt className="w-4 h-4 text-rich-gold" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-deep-brown text-xs">{pay.id}</p>
                                            <p className="text-[10px] text-gray-400">{pay.method}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-4">
                                    <p className="text-xs font-medium text-gray-800">{pay.client}</p>
                                    <p className="text-[10px] text-rich-gold">{pay.branch} Branch</p>
                                </td>
                                <td className="py-4">
                                    <p className="text-xs font-mono font-bold text-deep-brown">₹{pay.amount.toLocaleString()}</p>
                                </td>
                                <td className="py-4">
                                    <div className="flex items-center gap-1.5">
                                        {pay.status === 'Completed' ? <CheckCircle2 className="w-3 h-3 text-emerald-500" /> :
                                            pay.status === 'Pending' ? <Clock className="w-3 h-3 text-amber-500" /> :
                                                <AlertCircle className="w-3 h-3 text-rose-500" />}
                                        <span className={`text-[10px] font-bold uppercase tracking-wider ${pay.status === 'Completed' ? 'text-emerald-600' :
                                            pay.status === 'Pending' ? 'text-amber-600' : 'text-rose-600'
                                            }`}>{pay.status}</span>
                                    </div>
                                </td>
                                <td className="py-4">
                                    <div className="flex items-center gap-2 text-[10px] text-gray-500 font-medium">
                                        <Calendar className="w-3 h-3" />
                                        {pay.date}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
};
