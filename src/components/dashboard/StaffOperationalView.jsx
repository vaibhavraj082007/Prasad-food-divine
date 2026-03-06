import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, Package, Truck, Calendar, CheckCircle2, AlertTriangle, Info, Sparkles } from 'lucide-react';
import { StaffTaskProofModal } from './StaffTaskProofModal';

export const StaffOperationalView = ({ currentBranch }) => {
    const [isApproved, setIsApproved] = useState(false);
    const [isPaid, setIsPaid] = useState(false);
    const [resourceTab, setResourceTab] = useState('raw');
    const [bookedDate, setBookedDate] = useState('');
    const [bookedBranchName, setBookedBranchName] = useState('');

    // Mission Control Tasks State
    const [eventTasks, setEventTasks] = useState([]);
    const [modalData, setModalData] = useState({ isOpen: false, task: null });

    useEffect(() => {
        const checkStatus = () => {
            setIsApproved(localStorage.getItem('bookingStatus') === 'approved');
            setIsPaid(localStorage.getItem('payment_status') === 'done');
            setBookedDate(localStorage.getItem('bookedDate') || '');
            setBookedBranchName(localStorage.getItem('bookedBranch') || '');
        };
        checkStatus();

        // Load staff queue tasks
        const loadQueue = () => {
            const queue = JSON.parse(localStorage.getItem('staff_event_queue') || '[]');
            setEventTasks(queue);
        };
        loadQueue();

        const interval = setInterval(checkStatus, 2000);

        window.addEventListener('staff_queue_updated', loadQueue);

        return () => {
            clearInterval(interval);
            window.removeEventListener('staff_queue_updated', loadQueue);
        };
    }, []);

    const handleCompleteTask = (taskId, photoData) => {
        const queue = JSON.parse(localStorage.getItem('staff_event_queue') || '[]');
        const updatedQueue = queue.map(t =>
            t.id === taskId ? { ...t, status: 'completed', photoProof: photoData } : t
        );
        localStorage.setItem('staff_event_queue', JSON.stringify(updatedQueue));
        setEventTasks(updatedQueue);
        window.dispatchEvent(new Event('staff_queue_updated')); // Alert other tabs if needed
    };

    const bookedDay = bookedDate ? new Date(bookedDate).getDate() : null;

    const getBranchInventory = (branch) => {
        const inventories = {
            'Kalyan': { raw: { status: 'Full', rice: '500 kg', spices: '50 kg', veg: '85 kg' }, assets: { seats: '1500 chairs', plates: 1500, chafing: 50, cutlery: 3000 }, logistics: { sound: 'On-Site' } },
            'Thane': { raw: { status: 'Medium', rice: '200 kg', spices: '25 kg', veg: '45 kg' }, assets: { seats: '800 chairs', plates: 800, decors: 'Imperial Gold Elements', cutlery: 2000 }, logistics: { sound: 'Maintenance' } },
            'Vashi': { raw: { status: 'Low', rice: '50 kg', spices: '5 kg', veg: '12 kg' }, assets: { seats: '200 chairs', plates: 200, chafing: 10, cutlery: 500 }, logistics: { sound: 'In-Transit' } },
            'Default': { raw: { status: 'Avg', rice: '120 kg', spices: '18 kg', veg: '45 kg' }, assets: { seats: '400 chairs', plates: 400, chafing: 20, cutlery: 1000 }, logistics: { sound: 'Pending' } }
        };
        return inventories[branch] || inventories['Default'];
    };

    const currentInventory = getBranchInventory(currentBranch);

    return (
        <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
            {/* 1. Live Work Notifications */}
            <section className="bg-white p-6 rounded-3xl border border-deep-brown/10 shadow-sm relative overflow-hidden">
                <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="w-5 h-5 text-rich-gold" />
                    <h2 className="text-lg font-heading font-bold text-deep-brown">Event Execution Queue</h2>
                </div>
                {isApproved || eventTasks.length > 0 ? (
                    <div className="space-y-4">
                        {/* Dynamic Automated Handshake Tasks */}
                        {eventTasks.map((task, idx) => (
                            <motion.div
                                key={task.id}
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: idx * 0.1 }}
                                className={`flex items-start gap-4 p-5 rounded-2xl border-2 shadow-lg relative overflow-hidden group transition-all duration-300 ${task.status === 'completed'
                                        ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                                        : 'bg-ivory text-deep-brown border-rich-gold/30 hover:border-rich-gold hover:shadow-rich-gold/10'
                                    }`}
                            >
                                <div className={`absolute top-0 left-0 w-1.5 h-full ${task.status === 'completed' ? 'bg-emerald-500' : 'bg-rich-gold'}`}></div>

                                <div className="mt-1 shrink-0">
                                    {task.status === 'completed' ? (
                                        <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                                    ) : (
                                        <ClipboardList className="w-6 h-6 text-rich-gold" />
                                    )}
                                </div>

                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="font-heading font-black text-sm tracking-widest uppercase">{task.type}</h3>
                                        <span className={`text-[9px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest animate-pulse ${task.status === 'completed' ? 'bg-emerald-200 text-emerald-800' : 'bg-green-500 text-white'
                                            }`}>
                                            {task.status === 'completed' ? 'EXECUTED' : 'LIVE'}
                                        </span>
                                    </div>
                                    <p className="text-xs font-medium leading-relaxed opacity-80 mb-4">{task.details}</p>

                                    <div className="flex items-center gap-4 border-t border-black/5 pt-4 mt-2">
                                        {task.status === 'completed' ? (
                                            <div className="flex items-center gap-4 w-full">
                                                {task.photoProof && (
                                                    <div className="w-20 h-14 rounded-lg overflow-hidden border-2 border-emerald-200 shadow-sm shrink-0">
                                                        <img src={task.photoProof} alt="Proof" className="w-full h-full object-cover" />
                                                    </div>
                                                )}
                                                <div>
                                                    <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">Execution Verified</p>
                                                    <p className="text-[9px] text-emerald-600/70 mt-0.5 font-bold">Proof submitted to Manager Dashboard</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => setModalData({ isOpen: true, task })}
                                                className="px-6 py-2.5 bg-deep-brown text-ivory rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-black transition-all shadow-md group-hover:shadow-lg flex items-center gap-2"
                                            >
                                                <Camera className="w-3.5 h-3.5" />
                                                Complete Work
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}

                        {/* Static Fallback Alerts (Legacy System) */}
                        {bookedDate && (currentBranch === 'All Branches' || bookedBranchName.includes(currentBranch)) && (
                            <motion.div
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                className="flex items-start gap-4 p-4 bg-emerald-100 text-emerald-900 rounded-xl border-2 border-emerald-300 shadow-lg relative overflow-hidden group"
                            >
                                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                                <CheckCircle2 className="w-6 h-6 mt-0.5 text-emerald-600 animate-bounce" />
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-heading font-black text-sm tracking-widest uppercase italic">NEW WORK ORDER</h3>
                                        <span className="bg-emerald-500 text-white text-[8px] px-2 py-0.5 rounded-full animate-pulse">LIVE</span>
                                    </div>
                                    <p className="text-xs font-bold">Manager Approved for {bookedBranchName} on {bookedDate}. Initialize crew setup immediately.</p>
                                </div>
                            </motion.div>
                        )}
                        {['All Branches', 'Kalyan'].includes(currentBranch) && (
                            <div className="flex items-start gap-4 p-4 bg-amber-50 text-amber-800 rounded-xl border border-amber-200">
                                <AlertTriangle className="w-5 h-5 mt-0.5 min-w-[20px]" />
                                <div>
                                    <h3 className="font-bold text-sm tracking-widest uppercase mb-1">HIGH PRIORITY ({currentBranch === 'All Branches' ? 'Kalyan' : currentBranch}): Floral Decoration Inspection</h3>
                                    <p className="text-xs opacity-80">Verify orchid quality and centerpiece placement before guest arrival.</p>
                                </div>
                            </div>
                        )}
                        {['All Branches', 'Thane'].includes(currentBranch) && (
                            <div className="flex items-start gap-4 p-4 bg-rose-50 text-rose-800 rounded-xl border border-rose-200">
                                <AlertTriangle className="w-5 h-5 mt-0.5 min-w-[20px]" />
                                <div>
                                    <h3 className="font-bold text-sm tracking-widest uppercase mb-1">CRITICAL ALERT ({currentBranch === 'All Branches' ? 'Thane' : currentBranch}): Catering Staff Shortage</h3>
                                    <p className="text-xs opacity-80">Reassign 3 waiters from prep to live counter immediately.</p>
                                </div>
                            </div>
                        )}
                        {['All Branches', 'Vashi'].includes(currentBranch) && (
                            <div className="flex items-start gap-4 p-4 bg-purple-50 text-purple-800 rounded-xl border border-purple-200">
                                <CheckCircle2 className="w-5 h-5 mt-0.5 min-w-[20px]" />
                                <div>
                                    <h3 className="font-bold text-sm tracking-widest uppercase mb-1">MAIN TASK ({currentBranch === 'All Branches' ? 'Vashi' : currentBranch}): Soundcheck DJ Setup</h3>
                                    <p className="text-xs opacity-80">Acoustic panel testing and mic battery check required.</p>
                                </div>
                            </div>
                        )}
                        {!['All Branches', 'Kalyan', 'Thane', 'Vashi'].includes(currentBranch) && (
                            <div className="flex items-center justify-center p-8 border-dashed border-2 border-deep-brown/10 rounded-xl text-deep-brown/40">
                                <p className="font-bold tracking-widest uppercase text-[10px]">No active work orders for {currentBranch} today.</p>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="flex items-center justify-center p-8 border-2 border-dashed border-deep-brown/10 rounded-xl text-deep-brown/40">
                        <p className="font-bold tracking-widest uppercase text-xs">Waiting for Manager Approval to release tasks...</p>
                    </div>
                )}
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 2. Food Resource Inventory */}
                <section className="bg-white p-6 rounded-3xl border border-deep-brown/10 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <Package className="w-5 h-5 text-rich-gold" />
                            <h2 className="text-lg font-heading font-bold text-deep-brown">Resource Inventory</h2>
                        </div>
                        <span className="text-[10px] font-bold tracking-widest uppercase text-deep-brown/50 bg-deep-brown/5 px-3 py-1 rounded-full">{currentBranch}</span>
                    </div>

                    <div className="flex gap-2 mb-6">
                        <button onClick={() => setResourceTab('raw')} className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-xl transition-colors ${resourceTab === 'raw' ? 'bg-deep-brown text-ivory' : 'bg-deep-brown/5 text-deep-brown/60 hover:bg-deep-brown/10'}`}>
                            Raw Materials
                        </button>
                        <button onClick={() => setResourceTab('assets')} className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-xl transition-colors ${resourceTab === 'assets' ? 'bg-deep-brown text-ivory' : 'bg-deep-brown/5 text-deep-brown/60 hover:bg-deep-brown/10'}`}>
                            Serving Assets
                        </button>
                    </div>

                    <div className="space-y-3">
                        {resourceTab === 'raw' ? (
                            <>
                                <div className="flex justify-between items-center p-3 border-b border-deep-brown/10">
                                    <span className="text-sm font-bold text-deep-brown">Stock Status</span>
                                    <span className={`text-sm font-bold ${currentInventory.raw.status === 'Low' ? 'text-rose-600' : 'text-emerald-600'}`}>{currentInventory.raw.status}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 border-b border-deep-brown/10">
                                    <span className="text-sm font-bold text-deep-brown">Rice (Premium)</span>
                                    <span className="text-sm font-bold text-emerald-600">{currentInventory.raw.rice}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 border-b border-deep-brown/10">
                                    <span className="text-sm font-bold text-deep-brown">Assorted Spices</span>
                                    <span className="text-sm font-bold text-emerald-600">{currentInventory.raw.spices}</span>
                                </div>
                                <div className="flex justify-between items-center p-3">
                                    <span className="text-sm font-bold text-deep-brown">Fresh Vegetables</span>
                                    <span className="text-sm font-bold text-emerald-600">{currentInventory.raw.veg}</span>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="flex justify-between items-center p-3 border-b border-deep-brown/10">
                                    <span className="text-sm font-bold text-deep-brown">Event Seating</span>
                                    <span className="text-sm font-bold text-emerald-600">{currentInventory.assets.seats}</span>
                                </div>
                                {currentInventory.assets.decors && (
                                    <div className="flex justify-between items-center p-3 border-b border-deep-brown/10 mb-1 bg-gradient-to-r from-rich-gold/10 to-transparent rounded-lg">
                                        <span className="text-sm font-bold text-deep-brown">Exclusive Decor</span>
                                        <span className="text-sm font-bold text-rich-gold">{currentInventory.assets.decors}</span>
                                    </div>
                                )}
                                <div className="flex justify-between items-center p-3 border-b border-deep-brown/10">
                                    <span className="text-sm font-bold text-deep-brown">Dining Plates</span>
                                    <span className="text-sm font-bold text-emerald-600">{currentInventory.assets.plates} units</span>
                                </div>
                                <div className="flex justify-between items-center p-3">
                                    <span className="text-sm font-bold text-deep-brown">Cutlery Sets</span>
                                    <span className="text-sm font-bold text-emerald-600">{currentInventory.assets.cutlery} units</span>
                                </div>
                            </>
                        )}
                    </div>
                </section>

                {/* 3. Logistics & Execution Tracking */}
                <section className="bg-white p-6 rounded-3xl border border-deep-brown/10 shadow-sm flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <Truck className="w-5 h-5 text-rich-gold" />
                            <h2 className="text-lg font-heading font-bold text-deep-brown">Logistics Tracking</h2>
                        </div>
                        <div className="flex justify-between items-center p-3 mb-4 rounded-xl border border-deep-brown/10 bg-ivory">
                            <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">Financial Sync ({currentBranch === 'All Branches' ? 'Global' : 'Local'})</span>
                            {['All Branches', 'Kalyan', 'Vashi', 'Thane'].includes(currentBranch) ? (
                                <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${isPaid ? 'bg-emerald-200 text-emerald-800' : 'bg-rose-200 text-rose-800'}`}>
                                    {isPaid ? 'Payment: DONE' : 'Payment: PENDING'}
                                </span>
                            ) : (
                                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-gray-200 text-gray-600 rounded-full">N/A</span>
                            )}
                        </div>
                        <div className="p-5 rounded-2xl border-2 border-deep-brown/10 bg-ivory/30 mb-6">
                            <h3 className="font-heading font-bold text-lg mb-4">Vendor Arrival Status</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="font-bold text-deep-brown opacity-80">Decorator:</span>
                                    <span className={`px-3 py-1 rounded-full font-bold uppercase tracking-widest text-[10px] ${currentBranch === 'Vashi' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                                        {currentBranch === 'Vashi' ? 'Delayed' : 'On-Site'}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="font-bold text-deep-brown opacity-80">Caterer:</span>
                                    <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full font-bold uppercase tracking-widest text-[10px]">In-Transit</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="font-bold text-deep-brown opacity-80">Sound & Lighting:</span>
                                    <span className={`px-3 py-1 rounded-full font-bold uppercase tracking-widest text-[10px] ${currentInventory.logistics.sound === 'Maintenance' ? 'bg-orange-100 text-orange-800' : currentInventory.logistics.sound === 'In-Transit' ? 'bg-amber-100 text-amber-800' : currentInventory.logistics.sound === 'On-Site' ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-800'}`}>
                                        {currentInventory.logistics.sound}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-5 bg-rich-gold/10 rounded-2xl border border-rich-gold/20 flex justify-between items-center mt-auto">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-widest text-deep-brown/60 mb-1 block">Execution Date</span>
                            <span className="text-xl font-heading font-bold text-deep-brown">
                                {currentBranch === 'Kalyan' ? 'March 1st, 2026' : currentBranch === 'Vashi' ? 'March 5th, 2026' : currentBranch === 'Thane' ? 'March 8th, 2026' : 'March 5th, 2026'}
                            </span>
                        </div>
                        <AlertTriangle className="w-8 h-8 text-rich-gold opacity-50" />
                    </div>
                </section>
            </div>

            {/* 4. Vendor Availability Calendar */}
            <section className="bg-white p-6 rounded-3xl border border-deep-brown/10 shadow-sm">
                <div className="flex items-center gap-2 mb-6">
                    <Calendar className="w-5 h-5 text-rich-gold" />
                    <h2 className="text-lg font-heading font-bold text-deep-brown">Vendor Availability Calendar</h2>
                </div>

                <div className="space-y-6">
                    {['DJ & Sound', 'Catering Team', 'Floral Decorators', 'Photography & Video', 'Security Personnel'].map((vendorType) => (
                        <div key={vendorType} className="border border-deep-brown/10 rounded-2xl overflow-hidden shadow-sm">
                            <div className="bg-deep-brown text-ivory p-3 px-5 flex justify-between items-center">
                                <span className="font-bold tracking-widest text-xs uppercase">{vendorType}</span>
                                <span className="text-[10px] opacity-70 tracking-widest uppercase">March 2026 - {currentBranch}</span>
                            </div>
                            <div className="p-4 overflow-x-auto custom-scrollbar bg-ivory/10">
                                <div className="flex gap-2 min-w-max pb-2">
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(day => {
                                        // Dynamic calendar based on branch (all vendors sync to branch events)
                                        let isBusy = false;
                                        const matchesBookedBranch = bookedBranchName.includes(currentBranch) || currentBranch === 'All Branches' || bookedBranchName === 'All Branches';

                                        if (isApproved && day === bookedDay && matchesBookedBranch) {
                                            isBusy = true;
                                        } else if (currentBranch === 'Kalyan') {
                                            if (vendorType === 'DJ & Sound') isBusy = day >= 1 && day <= 4;
                                            else if (vendorType === 'Catering Team') isBusy = day === 3 || day === 6 || day === 9;
                                            else if (vendorType === 'Floral Decorators') isBusy = day >= 2 && day <= 5;
                                            else if (vendorType === 'Photography & Video') isBusy = day === 2 || day === 4;
                                            else isBusy = day === 1 || day === 8; // Security
                                        } else if (currentBranch === 'Vashi') {
                                            if (vendorType === 'DJ & Sound') isBusy = day >= 5 && day <= 10;
                                            else if (vendorType === 'Catering Team') isBusy = day >= 1 && day <= 7;
                                            else if (vendorType === 'Floral Decorators') isBusy = day === 8 || day === 9;
                                            else if (vendorType === 'Photography & Video') isBusy = day === 6 || day === 7;
                                            else isBusy = day >= 5 && day <= 7; // Security
                                        } else if (currentBranch === 'Thane') {
                                            if (vendorType === 'DJ & Sound') isBusy = day === 1 || day === 7 || day === 8;
                                            else if (vendorType === 'Catering Team') isBusy = day === 1 || day === 7 || day === 8;
                                            else if (vendorType === 'Floral Decorators') isBusy = day === 5 || day === 6;
                                            else if (vendorType === 'Photography & Video') isBusy = day === 3 || day === 8 || day === 9;
                                            else isBusy = day === 7 || day === 8; // Security
                                        } else if (currentBranch === 'All Branches') {
                                            isBusy = day === 5 || day === 6;
                                        }

                                        return (
                                            <div key={day} className={`w-16 h-20 rounded-xl flex flex-col items-center justify-center border-2 transition-all group relative cursor-pointer ${isBusy ? 'bg-red-600 border-red-700 text-white shadow-lg shadow-red-500/30' : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:scale-105'}`}>
                                                <span className="text-[10px] font-bold opacity-50 mb-1">Mar</span>
                                                <span className="text-xl font-heading font-bold mb-1">{day}</span>
                                                <div className={`w-2 h-2 rounded-full ${isBusy ? 'bg-white animate-pulse' : 'bg-emerald-500'}`} />

                                                {/* Details tooltip */}
                                                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-48 bg-deep-brown text-ivory p-3 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 pointer-events-none">
                                                    <div className="flex items-center gap-2 mb-2 pb-2 border-b border-ivory/10">
                                                        <Info className="w-4 h-4 text-rich-gold" />
                                                        <span className="text-[10px] font-bold uppercase tracking-widest">{isBusy ? 'Occupied' : 'Free'}</span>
                                                    </div>
                                                    <p className="text-[10px] leading-relaxed">
                                                        {isBusy ? `${vendorType} is booked for an event at ${currentBranch === 'All Branches' ? 'multiple branches' : currentBranch}.` : `${vendorType} is available for new bookings in ${currentBranch}.`}
                                                    </p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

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
