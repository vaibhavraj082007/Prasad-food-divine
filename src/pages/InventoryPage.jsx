import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { Box, AlertTriangle, RefreshCw, Plus, Search, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

export const InventoryPage = () => {
    const { role: userRole } = useAuth();
    const [currentBranch, setCurrentBranch] = useState('All Branches');

    const [items] = useState([
        { id: 1, name: 'Premium Napkins (Maroon)', category: 'Linens', stock: 450, minStock: 500, unit: 'pcs', status: 'Low' },
        { id: 2, name: 'Crystal Wine Glasses', category: 'Glassware', stock: 120, minStock: 100, unit: 'pcs', status: 'Optimal' },
        { id: 3, name: 'Rose Gold Cutlery Set', category: 'Dining', stock: 80, minStock: 200, unit: 'sets', status: 'Critical' },
        { id: 4, name: 'Vanilla Scented Candles', category: 'Decor', stock: 45, minStock: 30, unit: 'pcs', status: 'Optimal' },
        { id: 5, name: 'Floral Foam Blocks', category: 'Decor', stock: 15, minStock: 50, unit: 'pcs', status: 'Low' },
    ]);

    return (
        <ErrorBoundary>
            <div className="min-h-screen text-deep-brown flex">
                <Sidebar />
                <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)]">
                    <TopBar
                        currentBranch={currentBranch}
                        onBranchChange={(b) => setCurrentBranch(b)}
                        userRole={userRole}
                    />
                    <main className="flex-1 p-10 overflow-y-auto custom-scrollbar">
                        <div className="flex justify-between items-end mb-12">
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                                <h1 className="text-4xl font-heading font-bold text-deep-brown uppercase tracking-tight">Inventory Matrix</h1>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.4em] mt-2 ml-1">Asset Management & Supply Chain Synchronization</p>
                            </motion.div>
                            <button className="flex items-center gap-3 px-8 py-4 bg-rich-gold text-deep-brown rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-deep-brown hover:text-ivory transition-all duration-300 shadow-2xl shadow-deep-brown/20 border border-rich-gold/20">
                                <Plus className="w-4 h-4" /> Provision Item
                            </button>
                        </div>

                        {/* Inventory Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                            <div className="bg-white p-8 border border-rich-gold/5 rounded-[2rem] shadow-xl shadow-deep-brown/[0.02]">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Resource Categories</p>
                                <p className="text-3xl font-heading font-bold text-deep-brown">12 <span className="text-[10px] text-rich-gold ml-1">Divisions</span></p>
                            </div>
                            <div className="bg-white p-8 border border-rich-gold/10 rounded-[2rem] shadow-xl shadow-deep-brown/[0.04] border-l-4 border-l-rich-gold">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Sub-Optimal Stock</p>
                                <p className="text-3xl font-heading font-bold text-rich-gold">05 <span className="text-[10px] opacity-60 ml-1 text-deep-brown">Alerts</span></p>
                            </div>
                            <div className="bg-white p-8 border border-rich-gold/5 rounded-[2rem] shadow-xl shadow-deep-brown/[0.02]">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Sync Integrity</p>
                                <p className="text-3xl font-heading font-bold text-emerald-600">98% <span className="text-[10px] opacity-50 ml-1 text-deep-brown">Accurate</span></p>
                            </div>
                        </div>

                        {/* Inventory Table */}
                        <div className="bg-white border border-rich-gold/10 overflow-hidden shadow-2xl shadow-deep-brown/[0.03] rounded-[2.5rem]">
                            <div className="p-8 border-b border-rich-gold/5 flex justify-between items-center bg-ivory/30">
                                <div className="relative group">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-rich-gold/40 group-focus-within:text-rich-gold transition-colors" />
                                    <input type="text" placeholder="Search resources..." className="pl-12 pr-6 py-3 bg-white border border-rich-gold/10 rounded-2xl text-[10px] font-bold uppercase tracking-widest outline-none focus:ring-4 focus:ring-rich-gold/5 transition-all w-80 placeholder:text-gray-300" />
                                </div>
                                <div className="flex gap-4">
                                    <button className="p-3 border border-rich-gold/10 rounded-xl hover:bg-white transition-all duration-300 shadow-sm"><Filter className="w-4 h-4 text-deep-brown" /></button>
                                    <button className="p-3 border border-rich-gold/10 rounded-xl hover:bg-white transition-all duration-300 shadow-sm"><RefreshCw className="w-4 h-4 text-deep-brown" /></button>
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-ivory/50 border-b border-rich-gold/5">
                                            <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Resource Name</th>
                                            <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Classification</th>
                                            <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Inventory Level</th>
                                            <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Synchronization</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-rich-gold/5">
                                        {(items || []).map((item) => (
                                            <tr key={item?.id} className="hover:bg-ivory/20 transition-all duration-300 group">
                                                <td className="px-8 py-6">
                                                    <p className="font-heading font-bold text-deep-brown text-sm">{item?.name}</p>
                                                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">UID: INV-00{item.id}</p>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <span className="px-3 py-1.5 bg-white border border-rich-gold/5 rounded-lg text-[9px] font-bold text-rich-gold uppercase tracking-widest">{item?.category}</span>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <div className="flex items-center gap-4">
                                                        <span className="text-[10px] font-bold text-deep-brown w-16 uppercase tracking-widest">{item?.stock} {item?.unit}</span>
                                                        <div className="flex-1 w-32 h-1.5 bg-ivory rounded-full overflow-hidden shadow-inner">
                                                            <div
                                                                className={`h-full transition-all duration-1000 ${item?.status === 'Critical' ? 'bg-red-500' : item?.status === 'Low' ? 'bg-amber-500' : 'bg-rich-gold'}`}
                                                                style={{ width: `${Math.min((item?.stock / item?.minStock) * 50, 100)}%` }}
                                                            ></div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-6 text-right">
                                                    <span className={`px-3 py-1.5 rounded-xl text-[9px] font-bold uppercase tracking-[0.2em] border shadow-sm ${item?.status === 'Critical' ? 'bg-red-50 text-red-600 border-red-100 animate-pulse' :
                                                        item?.status === 'Low' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                                            'bg-emerald-50 text-emerald-600 border-emerald-100 text-rich-gold'
                                                        }`}>
                                                        {item?.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </ErrorBoundary>
    );
};
