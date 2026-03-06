import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { StaffOperationalView } from '../components/dashboard/StaffOperationalView';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { FloatingPetals } from '../components/FloatingPetals';
import { ClipboardList, UserCircle } from 'lucide-react';

export const BookingWizardPage = () => {
    const [currentBranch, setCurrentBranch] = useState('All Branches');

    const handleBranchChange = (branch) => {
        setCurrentBranch(branch);
    };

    return (
        <ErrorBoundary>
            <div className="min-h-screen bg-ivory text-deep-brown selection:bg-rich-gold/30 flex relative">
                <Sidebar />

                <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)]">
                    <TopBar
                        currentBranch={currentBranch}
                        onBranchChange={handleBranchChange}
                    />

                    <main className="flex-1 p-8 overflow-y-auto relative">
                        <div className="flex justify-between items-end mb-10">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <h1 className="text-4xl font-heading font-bold text-deep-brown">Operational Staff Dashboard</h1>
                                    <ClipboardList className="w-6 h-6 text-rich-gold animate-pulse" />
                                </div>
                                <p className="text-gray-500 font-medium uppercase tracking-[0.2em] text-[10px] flex items-center gap-2">
                                    <UserCircle className="w-3.5 h-3.5 text-rich-gold" />
                                    Staff Work Orders & Scheduling | {currentBranch}
                                </p>
                            </div>
                        </div>

                        <StaffOperationalView currentBranch={currentBranch} />

                        <footer className="mt-20 border-t border-rich-gold/10 pt-8 pb-10 opacity-40 text-center">
                            <p className="text-[10px] text-deep-brown/60 font-bold uppercase tracking-[0.3em]">PRASAD FOOD DIVINE | Staff Portal</p>
                        </footer>
                    </main>
                </div>

                <div className="opacity-[0.02] pointer-events-none fixed inset-0 z-0 bg-[length:120%_auto] bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'%3E%3Cpath d=\'M50,0 C65,25 75,35 100,50 C75,65 65,75 50,100 C35,75 25,65 0,50 C25,35 35,25 50,0 Z\' opacity=\'1\' fill=\'%233D1E0B\'/%3E%3Cpath d=\'M50,10 C60,25 75,40 90,50 C75,60 60,75 50,90 C40,75 25,60 10,50 C25,40 40,25 50,10 Z\' opacity=\'0.8\' fill=\'%23D4AF37\'/%3E%3C/svg%3E")' }}
                ></div>

                <div className="opacity-30 pointer-events-none fixed inset-0 z-0">
                    <FloatingPetals />
                </div>
            </div>
        </ErrorBoundary>
    );
};
