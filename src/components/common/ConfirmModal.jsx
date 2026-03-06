import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

export const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, confirmText = 'Delete', type = 'danger' }) => {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-0">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-deep-brown/10 backdrop-blur-sm"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl border border-rich-gold/10 overflow-hidden"
                >
                    {/* Accent Glow */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-rich-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="flex flex-col items-center text-center">
                        <div className={`p-4 rounded-3xl ${type === 'danger' ? 'bg-red-50 text-red-500' : 'bg-rich-gold/10 text-rich-gold'} mb-6`}>
                            <AlertTriangle className="w-8 h-8" />
                        </div>

                        <h3 className="text-2xl font-heading font-bold text-deep-brown mb-3">{title}</h3>
                        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                            {message}
                        </p>

                        <div className="flex w-full gap-4">
                            <button
                                onClick={onClose}
                                className="flex-1 py-4 bg-gray-50 text-gray-400 rounded-2xl font-bold uppercase text-[10px] tracking-widest hover:bg-gray-100 transition-all border border-gray-100"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    onConfirm();
                                    onClose();
                                }}
                                className={`flex-1 py-4 text-white rounded-2xl font-bold uppercase text-[10px] tracking-widest transition-all shadow-lg ${type === 'danger' ? 'bg-red-500 hover:bg-red-600 shadow-red-200' : 'bg-deep-brown hover:opacity-90 shadow-rich-gold/20'
                                    }`}
                            >
                                {confirmText}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};
