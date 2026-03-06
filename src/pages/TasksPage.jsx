import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { ClipboardList, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { StaffTaskProofModal } from '../components/dashboard/StaffTaskProofModal';

export const TasksPage = () => {
    const [currentBranch, setCurrentBranch] = useState(() => localStorage.getItem('currentBranch') || 'All Branches');

    const handleBranchChange = (branch) => {
        setCurrentBranch(branch);
        localStorage.setItem('currentBranch', branch);
    };

    const [tasksList, setTasksList] = useState([
        { id: 1, title: 'Verify Gold Menu catering for Hall A', status: 'pending', priority: 'high', time: '14:00', branch: 'Kalyan', photoProof: null },
        { id: 2, title: 'Soundcheck DJ setup - 5pm Event', status: 'completed', priority: 'medium', time: '11:00', branch: 'Vashi', photoProof: null },
        { id: 3, title: 'Floral decoration inspection', status: 'pending', priority: 'high', time: '15:30', branch: 'Thane', photoProof: null },
        { id: 4, title: 'Inventory count: Linens & Napkins', status: 'in-progress', priority: 'low', time: '16:00', branch: 'Kalyan', photoProof: null },
        { id: 5, title: 'Check Sound BAT batteries', status: 'pending', priority: 'medium', time: '09:00', branch: 'Vashi', photoProof: null },
    ]);

    const [modalData, setModalData] = useState({ isOpen: false, task: null });

    const handleCompleteTask = (taskId, photoData) => {
        setTasksList(prev => prev.map(t =>
            t.id === taskId ? { ...t, status: 'completed', photoProof: photoData } : t
        ));
    };

    const tasks = currentBranch === 'All Branches'
        ? tasksList
        : tasksList.filter(t => t.branch === currentBranch);

    return (
        <div className="min-h-screen flex">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)]">
                <TopBar currentBranch={currentBranch} onBranchChange={handleBranchChange} />

                <main className="p-10 space-y-10 overflow-y-auto custom-scrollbar">
                    <header className="flex justify-between items-end">
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                            <h2 className="text-4xl font-heading font-bold text-deep-brown uppercase tracking-tight">Direct Assignments</h2>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.4em] mt-2 ml-1">Manager-Assigned Tactical Floor Operations</p>
                        </motion.div>
                        <div className="flex gap-4">
                            <button className="px-8 py-4 bg-rich-gold text-deep-brown rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-deep-brown hover:text-ivory transition-all duration-300 shadow-2xl shadow-deep-brown/20 border border-rich-gold/20">
                                Deploy Task
                            </button>
                        </div>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        <div className="lg:col-span-2 space-y-6">
                            {tasks.map((task, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    key={task.id}
                                    className="bg-white p-7 border border-rich-gold/10 flex items-center justify-between group hover:shadow-2xl hover:shadow-deep-brown/[0.04] transition-all duration-300 rounded-[2rem] border-l-4 border-l-rich-gold/20 hover:border-l-rich-gold"
                                >
                                    <div className="flex items-center gap-6">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner transition-colors duration-500 ${task.status === 'completed' ? 'bg-emerald-50 text-emerald-600' :
                                            task.status === 'in-progress' ? 'bg-amber-50 text-amber-600' : 'bg-ivory text-rich-gold'
                                            }`}>
                                            {task.status === 'completed' ? <CheckCircle2 className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                                        </div>
                                        <div>
                                            <h4 className="font-heading font-bold text-deep-brown text-base group-hover:text-rich-gold transition-colors duration-300">{task.title}</h4>
                                            <div className="flex items-center gap-4 mt-2">
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-3 py-1 rounded-lg border shadow-sm ${task.priority === 'high' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-ivory text-gray-500 border-gray-100'
                                                    }`}>
                                                    {task.priority} Priority
                                                </span>
                                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-2">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-rich-gold/30"></div>
                                                    Scheduled {task.time}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end shrink-0 ml-4">
                                        {task.status === 'completed' ? (
                                            <div className="flex flex-col items-end gap-2">
                                                <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100/50">
                                                    <CheckCircle2 className="w-4 h-4" />
                                                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-700">Done</span>
                                                </div>
                                                {task.photoProof && (
                                                    <div className="w-12 h-12 rounded-lg border-2 border-emerald-100 overflow-hidden shadow-sm mt-1">
                                                        <img src={task.photoProof} alt="Proof" className="w-full h-full object-cover" />
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => setModalData({ isOpen: true, task })}
                                                className="px-5 py-2.5 bg-deep-brown text-ivory rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-black transition-all duration-300 shadow-md flex items-center gap-2 group-hover:shadow-lg"
                                            >
                                                Complete Work
                                            </button>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="space-y-8">
                            <div className="bg-white p-10 border border-rich-gold/10 rounded-[2.5rem] shadow-2xl shadow-deep-brown/[0.03] border-t-4 border-t-rich-gold">
                                <h3 className="text-xl font-heading font-bold text-deep-brown mb-8 flex items-center gap-3 uppercase tracking-tight">
                                    <AlertCircle className="w-5 h-5 text-rich-gold" /> Critical Alerts
                                </h3>
                                <div className="space-y-6">
                                    <div className="p-6 bg-ivory/50 rounded-[1.5rem] border border-rich-gold/5 border-l-4 border-l-rich-gold shadow-sm hover:shadow-md transition-shadow">
                                        <p className="text-xs font-bold text-deep-brown uppercase tracking-widest mb-1 leading-relaxed">Catering Staff Shortage</p>
                                        <p className="text-[10px] text-gray-500 font-medium">2 waiters signed off for Thane branch today.</p>
                                    </div>
                                    <div className="p-6 bg-ivory/50 rounded-[1.5rem] border border-rich-gold/5 border-l-4 border-l-amber-400 shadow-sm hover:shadow-md transition-shadow">
                                        <p className="text-xs font-bold text-deep-brown uppercase tracking-widest mb-1 leading-relaxed">Hall A AC Maintenance</p>
                                        <p className="text-[10px] text-gray-500 font-medium">Technician arriving at 2pm sharp.</p>
                                    </div>
                                </div>
                                <div className="mt-10 pt-10 border-t border-rich-gold/5">
                                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.3em] text-center italic">Matrix Intel: Real-time Operational Pulse</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            {/* Proof Modal */}
            <StaffTaskProofModal
                isOpen={modalData.isOpen}
                task={modalData.task}
                onClose={() => setModalData({ isOpen: false, task: null })}
                onComplete={handleCompleteTask}
            />
        </div>
    );
};
