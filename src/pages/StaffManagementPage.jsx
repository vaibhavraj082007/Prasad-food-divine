import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { StaffManagement } from '../components/dashboard/StaffManagement';
import { ShieldCheck, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

export const StaffManagementPage = () => {
    const { role: userRole } = useAuth();
    const [currentBranch, setCurrentBranch] = React.useState('All Branches');

    return (
        <ErrorBoundary>
            <div className="min-h-screen text-deep-brown flex font-body">
                <Sidebar />
                <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)]">
                    <TopBar
                        currentBranch={currentBranch}
                        onBranchChange={(b) => setCurrentBranch(b)}
                        userRole={userRole}
                    />
                    <main className="flex-1 p-10 overflow-y-auto">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex justify-between items-end mb-12"
                        >
                            <div>
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="p-3 bg-white rounded-2xl shadow-sm border border-rich-gold/10">
                                        <ShieldCheck className="w-6 h-6 text-rich-gold" />
                                    </div>
                                    <h1 className="text-4xl font-heading font-bold text-deep-brown tracking-tight">Staff Management</h1>
                                </div>
                                <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] ml-16 font-body">Administrative Access | Employee Control</p>
                            </div>
                            <button className="flex items-center gap-3 px-8 py-4 bg-rich-gold text-deep-brown rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-deep-brown hover:text-ivory transition-all shadow-xl shadow-deep-brown/10 border border-rich-gold/20 group">
                                <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" /> Add New Manager
                            </button>
                        </motion.div>

                        <div className="glass-card border-rich-gold/10 shadow-2xl overflow-hidden p-8">
                            <StaffManagement />
                        </div>
                    </main>
                </div>
            </div>
        </ErrorBoundary>
    );
};
