import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { Wallet, Users, Store, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const CUSTOMER_ENTRIES = [
    { id: 'c1', name: 'Rajesh Khanna (Wedding)', total: 1200000, paid: 800000, pending: 400000, status: 'Partial' },
    { id: 'c2', name: 'Meera Rajput (Reception)', total: 850000, paid: 850000, pending: 0, status: 'Settled' },
    { id: 'c3', name: 'Vikram Singh (Corporate)', total: 500000, paid: 100000, pending: 400000, status: 'Overdue' },
];

const VENDOR_ENTRIES = [
    { id: 'v1', name: 'Premium Floral Mandap Decor', role: 'Decorator', total: 150000, paid: 50000, status: 'Advance Given' },
    { id: 'v2', name: 'Cinematic Drone Photo', role: 'Photography', total: 35000, paid: 35000, status: 'Settled' },
    { id: 'v3', name: 'Club-Level Baarat Setup', role: 'DJ', total: 18000, paid: 0, status: 'Unpaid' },
];

export const PaymentTrackerPage = () => {

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Settled': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
            case 'Partial':
            case 'Advance Given': return 'bg-blue-50 text-blue-700 border-blue-200';
            case 'Overdue':
            case 'Unpaid': return 'bg-red-50 text-red-700 border-red-200';
            default: return 'bg-gray-50 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="min-h-screen text-deep-brown flex font-body">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)] max-h-screen overflow-hidden">
                <TopBar />

                <main className="flex-1 p-10 overflow-y-auto">
                    <div className="mb-10 flex justify-between items-end">
                        <div>
                            <div className="flex items-center gap-4 mb-2">
                                <div className="p-3 bg-white rounded-2xl border border-rich-gold/20 shadow-sm">
                                    <Wallet className="w-6 h-6 text-rich-gold" />
                                </div>
                                <h1 className="text-4xl font-heading font-bold text-deep-brown tracking-tight">Payment Tracker</h1>
                            </div>
                            <p className="text-deep-brown/50 font-bold uppercase tracking-[0.2em] text-[10px] ml-16 font-body">
                                Dual-Ledger Financial Management
                            </p>
                        </div>
                        <button className="bg-deep-brown hover:bg-deep-brown hover:text-ivory text-ivory font-bold rounded-xl text-xs px-6 py-3 transition-colors uppercase tracking-widest">
                            + Log New Payment
                        </button>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 pb-10">

                        {/* Customer Ledger */}
                        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-deep-brown/5 border border-rich-gold/10 overflow-hidden flex flex-col">
                            <div className="p-8 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                                <div>
                                    <h2 className="text-xl font-heading font-bold text-deep-brown flex items-center gap-3">
                                        <Users className="w-5 h-5 text-emerald-600" />
                                        Customer Ledger <span className="text-xs font-body font-normal text-deep-brown/60">(Inflow)</span>
                                    </h2>
                                </div>
                                <div className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-full text-xs">
                                    <ArrowUpRight className="w-3 h-3" /> +₹11.5L
                                </div>
                            </div>
                            <div className="p-8 flex-1 overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-[10px] uppercase tracking-widest text-deep-brown/40 border-b border-gray-100 pb-4">
                                        <tr>
                                            <th className="font-bold pb-4">Client / Event</th>
                                            <th className="font-bold pb-4 text-right">Total Cost</th>
                                            <th className="font-bold pb-4 pl-6">Status</th>
                                            <th className="font-bold pb-4 text-right text-red-600">Pending Balance</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {CUSTOMER_ENTRIES.map((entry) => (
                                            <tr key={entry.id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="py-5 font-bold text-deep-brown pr-4 whitespace-nowrap">
                                                    {entry.name}
                                                    <p className="text-[10px] font-normal text-deep-brown/40 uppercase tracking-widest mt-1">Paid: ₹{entry.paid.toLocaleString('en-IN')}</p>
                                                </td>
                                                <td className="py-5 text-right font-medium text-deep-brown/80">₹{entry.total.toLocaleString('en-IN')}</td>
                                                <td className="py-5 pl-6">
                                                    <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full border ${getStatusStyle(entry.status)}`}>
                                                        {entry.status}
                                                    </span>
                                                </td>
                                                <td className={`py-5 text-right font-bold ${entry.pending > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                                                    ₹{entry.pending.toLocaleString('en-IN')}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Vendor Ledger */}
                        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-deep-brown/5 border border-rich-gold/10 overflow-hidden flex flex-col">
                            <div className="p-8 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                                <div>
                                    <h2 className="text-xl font-heading font-bold text-deep-brown flex items-center gap-3">
                                        <Store className="w-5 h-5 text-red-500" />
                                        Vendor Ledger <span className="text-xs font-body font-normal text-deep-brown/60">(Outflow)</span>
                                    </h2>
                                </div>
                                <div className="flex items-center gap-1 text-red-500 font-bold bg-red-50 px-3 py-1 rounded-full text-xs">
                                    <ArrowDownRight className="w-3 h-3" /> -₹2.03L
                                </div>
                            </div>
                            <div className="p-8 flex-1 overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-[10px] uppercase tracking-widest text-deep-brown/40 border-b border-gray-100 pb-4">
                                        <tr>
                                            <th className="font-bold pb-4">Vendor / Role</th>
                                            <th className="font-bold pb-4 text-right">Total Owed</th>
                                            <th className="font-bold pb-4 pl-6">Payment Status</th>
                                            <th className="font-bold pb-4 text-right text-red-600">Pending Payable</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {VENDOR_ENTRIES.map((entry) => {
                                            const pendingPayable = entry.total - entry.paid;
                                            return (
                                                <tr key={entry.id} className="hover:bg-gray-50/50 transition-colors">
                                                    <td className="py-5 font-bold text-deep-brown pr-4 whitespace-nowrap">
                                                        {entry.name}
                                                        <p className="text-[10px] font-normal text-deep-brown/40 uppercase tracking-widest mt-1">{entry.role}</p>
                                                    </td>
                                                    <td className="py-5 text-right font-medium text-deep-brown/80">₹{entry.total.toLocaleString('en-IN')}</td>
                                                    <td className="py-5 pl-6">
                                                        <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full border ${getStatusStyle(entry.status)}`}>
                                                            {entry.status}
                                                        </span>
                                                    </td>
                                                    <td className={`py-5 text-right font-bold ${pendingPayable > 0 ? 'text-red-600' : 'text-gray-400'}`}>
                                                        ₹{pendingPayable.toLocaleString('en-IN')}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
};
