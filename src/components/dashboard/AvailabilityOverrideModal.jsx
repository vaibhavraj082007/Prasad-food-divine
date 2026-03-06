import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar as CalendarIcon, Clock, AlertCircle } from 'lucide-react';

export const AvailabilityOverrideModal = ({ isOpen, onClose, branchData, onSave }) => {
    const [status, setStatus] = useState(branchData?.status || 'AVAILABLE');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');

    useEffect(() => {
        if (isOpen && branchData) {
            setStatus(branchData.status);
            if (branchData.untilDate) {
                const d = new Date(branchData.untilDate);
                setDate(d.toISOString().split('T')[0]);
                setTime(d.toTimeString().split(' ')[0].slice(0, 5));
            } else {
                setDate('');
                setTime('');
            }
        }
    }, [isOpen, branchData]);

    const handleSave = () => {
        if (!branchData) return;

        let untilDate = null;
        if ((status === 'BOOKED' || status === 'MAINTENANCE') && date && time) {
            untilDate = new Date(`${date}T${time}`).toISOString();
        }

        const data = {
            branch: branchData.name || branchData.branch,
            status,
            untilDate
        };

        onSave(data);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-deep-brown/40 backdrop-blur-sm"
                    onClick={onClose}
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative bg-white rounded-3xl w-full max-w-md shadow-2xl border border-rich-gold/20 overflow-hidden z-10"
                >
                    <div className="p-6 border-b border-deep-brown/10 flex justify-between items-center bg-ivory/50">
                        <div>
                            <h2 className="text-xl font-heading font-bold text-deep-brown">Availability Override</h2>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-deep-brown/50 mt-1">
                                {branchData?.name || branchData?.branch}
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white rounded-full transition-colors"
                        >
                            <X className="w-5 h-5 text-deep-brown/60" />
                        </button>
                    </div>

                    <div className="p-6 space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-deep-brown/60 mb-3">
                                Operation Status
                            </label>
                            <div className="grid grid-cols-3 gap-3">
                                {['AVAILABLE', 'BOOKED', 'MAINTENANCE'].map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => setStatus(s)}
                                        className={`py-3 px-2 rounded-xl text-[10px] font-bold tracking-wider transition-all border ${status === s
                                                ? s === 'AVAILABLE' ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-inner'
                                                    : s === 'BOOKED' ? 'bg-rose-50 border-rose-500 text-rose-700 shadow-inner'
                                                        : 'bg-amber-50 border-amber-500 text-amber-700 shadow-inner'
                                                : 'bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100'
                                            }`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <AnimatePresence>
                            {status !== 'AVAILABLE' && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="space-y-4 overflow-hidden"
                                >
                                    <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-100 flex items-start gap-3">
                                        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                                        <p className="text-[10px] font-bold text-amber-800 leading-relaxed uppercase tracking-widest">
                                            This will override standard bookings and block the hall globally until the specified time.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-[10px] font-bold uppercase tracking-widest text-deep-brown/60 mb-2 flex items-center gap-2">
                                                <CalendarIcon className="w-3.5 h-3.5" /> Until Date
                                            </label>
                                            <input
                                                type="date"
                                                value={date}
                                                onChange={(e) => setDate(e.target.value)}
                                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-rich-gold focus:ring-1 focus:ring-rich-gold font-medium text-deep-brown"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-bold uppercase tracking-widest text-deep-brown/60 mb-2 flex items-center gap-2">
                                                <Clock className="w-3.5 h-3.5" /> Until Time
                                            </label>
                                            <input
                                                type="time"
                                                value={time}
                                                onChange={(e) => setTime(e.target.value)}
                                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-rich-gold focus:ring-1 focus:ring-rich-gold font-medium text-deep-brown"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="p-6 border-t border-deep-brown/10 bg-ivory/30 flex justify-end gap-3">
                        <button
                            onClick={onClose}
                            className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest text-deep-brown/60 hover:bg-deep-brown/5 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={status !== 'AVAILABLE' && (!date || !time)}
                            className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest bg-rich-gold text-deep-brown hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none"
                        >
                            Apply Override
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};
