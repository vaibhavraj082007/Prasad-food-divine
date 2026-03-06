import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { ClipboardCheck, Circle, CheckCircle2 } from 'lucide-react';

const INITIAL_CHECKLIST = {
    'Pre-Event': [
        { id: 'c1', task: 'Test Central AC & Lighting Systems', completed: false },
        { id: 'c2', task: 'Check DJ Sound System & Mics', completed: true },
        { id: 'c3', task: 'Count Cutlery & Premium Crockery', completed: false },
        { id: 'c4', task: 'Valet Parking Setup & Barriers', completed: false },
        { id: 'c5', task: 'Stage Decoration Sign-off', completed: false },
    ],
    'During Event': [
        { id: 'c6', task: 'Coordinate Bride/Groom Grand Entry', completed: false },
        { id: 'c7', task: 'Monitor Main Buffet Refills', completed: false },
        { id: 'c8', task: 'Ensure VIP Table Service', completed: false },
        { id: 'c9', task: 'Manage Restroom Cleanliness (Hourly)', completed: false },
    ],
    'Post-Event': [
        { id: 'c10', task: 'Final Inventory & Breakage Check', completed: false },
        { id: 'c11', task: 'Clear Stage Decor & Props', completed: false },
        { id: 'c12', task: 'Vendor Sign-off & Payments', completed: false },
        { id: 'c13', task: 'Secure Leftover Food Packing', completed: false },
    ]
};

export const EventChecklistPage = () => {
    const [checklist, setChecklist] = useState(INITIAL_CHECKLIST);
    const [proofModalOpen, setProofModalOpen] = useState(false);
    const [selectedProof, setSelectedProof] = useState(null);

    useEffect(() => {
        const loadStaffQueue = () => {
            const queue = JSON.parse(localStorage.getItem('staff_event_queue') || '[]');

            if (queue.length > 0) {
                const staffTasks = queue.map(t => ({
                    id: t.id,
                    task: t.details,
                    completed: t.status === 'completed',
                    isStaffSync: true,
                    photoProof: t.photoProof
                }));

                setChecklist(prev => ({
                    ...prev,
                    'Staff Executions': staffTasks
                }));
            }
        };

        loadStaffQueue();
        window.addEventListener('staff_queue_updated', loadStaffQueue);

        // Also poll just in case tabs are detached
        const interval = setInterval(loadStaffQueue, 3000);

        return () => {
            window.removeEventListener('staff_queue_updated', loadStaffQueue);
            clearInterval(interval);
        };
    }, []);

    const toggleTask = (phase, id) => {
        // Prevent manual toggling of Staff synced tasks, they must be completed via the Staff portal
        const taskObj = checklist[phase].find(t => t.id === id);
        if (taskObj?.isStaffSync) return;

        setChecklist(prev => {
            const newPhase = prev[phase].map(task =>
                task.id === id ? { ...task, completed: !task.completed } : task
            );
            return { ...prev, [phase]: newPhase };
        });
    };

    const getProgress = (phase) => {
        const tasks = checklist[phase];
        const completed = tasks.filter(t => t.completed).length;
        return Math.round((completed / tasks.length) * 100);
    };

    return (
        <div className="min-h-screen text-deep-brown flex font-body">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)] max-h-screen overflow-hidden">
                <TopBar />

                <main className="flex-1 p-10 overflow-y-auto">
                    <div className="mb-10">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-white rounded-2xl border border-rich-gold/20 shadow-sm">
                                <ClipboardCheck className="w-6 h-6 text-rich-gold" />
                            </div>
                            <h1 className="text-4xl font-heading font-bold text-deep-brown tracking-tight">Event Checklist</h1>
                        </div>
                        <p className="text-deep-brown/50 font-bold uppercase tracking-[0.2em] text-[10px] ml-16 font-body">
                            Managerial Kanban Control
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
                        {Object.entries(checklist).map(([phase, tasks]) => {
                            const progress = getProgress(phase);
                            return (
                                <div key={phase} className="bg-white rounded-[2.5rem] p-8 border border-rich-gold/10 shadow-xl shadow-deep-brown/5 flex flex-col h-[70vh]">

                                    {/* Column Header */}
                                    <div className="mb-8">
                                        <div className="flex justify-between items-center mb-4">
                                            <h2 className="text-xl font-heading font-bold text-deep-brown tracking-wide">
                                                {phase}
                                            </h2>
                                            <span className="text-[10px] font-bold px-3 py-1 bg-gray-50 rounded-full text-deep-brown/40 border border-gray-200">
                                                {tasks.filter(t => t.completed).length} / {tasks.length}
                                            </span>
                                        </div>

                                        {/* Progress Bar */}
                                        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full transition-all duration-500 rounded-full ${progress === 100 ? 'bg-emerald-500' : 'bg-rich-gold'}`}
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                    </div>

                                    {/* Task List */}
                                    <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                                        {tasks.map((task) => (
                                            <div
                                                key={task.id}
                                                className={`p-4 rounded-2xl border transition-all flex flex-col gap-3 ${task.completed
                                                    ? 'bg-emerald-50/50 border-emerald-100/50 shadow-inner'
                                                    : 'bg-white border-gray-100 shadow-sm hover:border-rich-gold/30 hover:shadow-md group'
                                                    } ${!task.isStaffSync ? 'cursor-pointer' : ''}`}
                                            >
                                                <div
                                                    className="flex gap-4 items-start"
                                                    onClick={() => !task.isStaffSync && toggleTask(phase, task.id)}
                                                >
                                                    <div className="mt-0.5 shrink-0">
                                                        {task.completed ? (
                                                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shadow-sm rounded-full" />
                                                        ) : (
                                                            <Circle className="w-5 h-5 text-gray-300 group-hover:text-rich-gold transition-colors" />
                                                        )}
                                                    </div>
                                                    <p className={`text-sm font-medium leading-relaxed transition-all ${task.completed ? 'text-deep-brown/60 line-through decoration-emerald-500/30' : 'text-deep-brown'
                                                        }`}>
                                                        {task.task}
                                                    </p>
                                                </div>

                                                {/* Automated Handshake Proof Render */}
                                                {task.isStaffSync && task.photoProof && (
                                                    <div className="ml-9 border-t border-emerald-200/50 pt-3 mt-1">
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); setSelectedProof(task.photoProof); setProofModalOpen(true); }}
                                                            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-emerald-700 hover:text-emerald-800 bg-emerald-100/50 px-3 py-1.5 rounded-lg border border-emerald-200/50 transition-all hover:bg-emerald-200/50 hover:shadow-sm w-fit"
                                                        >
                                                            <CheckCircle2 className="w-3.5 h-3.5" /> View Photo Proof
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>

                                </div>
                            );
                        })}
                    </div>

                </main>
            </div>

            {/* Proof Lightbox Modal */}
            {proofModalOpen && selectedProof && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-brown/90 backdrop-blur-md" onClick={() => setProofModalOpen(false)}>
                    <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
                        <button
                            onClick={() => setProofModalOpen(false)}
                            className="absolute -top-12 right-0 text-white/50 hover:text-white transition-colors uppercase text-xs tracking-[0.2em] font-bold flex items-center gap-2"
                        >
                            Close Image
                        </button>
                        <div className="rounded-[2.5rem] overflow-hidden border-2 border-emerald-500/30 shadow-2xl bg-black">
                            <img src={selectedProof} alt="Staff Execution Proof" className="w-full h-auto max-h-[85vh] object-contain" />
                            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                                <div className="flex items-center gap-2 text-emerald-400">
                                    <CheckCircle2 className="w-5 h-5" />
                                    <span className="font-bold tracking-widest uppercase text-xs">Verified Staff Execution</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
