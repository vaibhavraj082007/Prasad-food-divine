import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Send, Printer } from 'lucide-react';

export const InvoiceGenerator = ({ booking }) => {
    if (!booking) return null;

    const subtotal = booking.total_amount || 0;
    const gst = subtotal * 0.18;
    const total = subtotal + gst;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-10 md:p-12 border border-rich-gold/20 rounded-[3rem] shadow-2xl overflow-hidden relative"
        >
            <div className="absolute top-0 right-0 w-40 h-40 bg-rich-gold/5 rounded-full -mr-20 -mt-20 blur-3xl" />

            <div className="flex justify-between items-start mb-12 relative z-10">
                <div>
                    <h2 className="text-3xl font-heading font-bold text-deep-brown tracking-tight mb-1">INVOICE</h2>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.4em]">#INV-{booking.id?.slice(0, 8).toUpperCase()}</p>
                </div>
                <div className="text-right">
                    <p className="text-sm font-heading font-bold text-deep-brown">PRASAD FOOD DIVINE</p>
                    <p className="text-[10px] text-rich-gold font-bold uppercase tracking-widest mt-1">Luxury Events Ledger</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-10 mb-12 relative z-10">
                <div className="space-y-4">
                    <div>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Bill To</p>
                        <p className="font-heading font-bold text-deep-brown">{booking.client_name || 'Valued Patron'}</p>
                        <p className="text-xs text-deep-brown/60">{booking.client_email || 'patron@example.com'}</p>
                    </div>
                </div>
                <div className="text-right space-y-4">
                    <div>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Event Date</p>
                        <p className="font-heading font-bold text-deep-brown">
                            {booking.event_date ? new Date(booking.event_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : 'TBD'}
                        </p>
                    </div>
                </div>
            </div>

            <div className="border-t border-rich-gold/10 pt-8 mb-8 relative z-10">
                <table className="w-full">
                    <thead>
                        <tr className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                            <th className="pb-4 text-left">Description</th>
                            <th className="pb-4 text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm font-body">
                        <tr className="border-b border-rich-gold/5">
                            <td className="py-4 text-deep-brown font-medium">Banqueting Services & Catering</td>
                            <td className="py-4 text-right text-deep-brown font-bold">₹{subtotal.toLocaleString('en-IN')}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="flex justify-end relative z-10">
                <div className="w-64 space-y-3">
                    <div className="flex justify-between text-xs font-bold text-deep-brown/60 uppercase tracking-widest">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-deep-brown/60 uppercase tracking-widest">
                        <span>GST (18%)</span>
                        <span>₹{gst.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-lg font-heading font-bold text-deep-brown border-t border-rich-gold/20 pt-3 mt-2">
                        <span>Total Due</span>
                        <span className="text-rich-gold">₹{total.toLocaleString('en-IN')}</span>
                    </div>
                </div>
            </div>

            <div className="mt-12 flex gap-4 relative z-10">
                <button className="flex-1 py-4 bg-rich-gold text-deep-brown rounded-2xl font-body font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-deep-brown hover:text-ivory transition-colors shadow-lg">
                    <Send className="w-3.5 h-3.5" /> Dispatch Invoice
                </button>
                <button className="px-6 py-4 bg-white border border-rich-gold/30 text-deep-brown rounded-2xl hover:bg-rich-gold/5 transition-colors">
                    <Download className="w-4 h-4" />
                </button>
                <button className="px-6 py-4 bg-white border border-rich-gold/30 text-deep-brown rounded-2xl hover:bg-rich-gold/5 transition-colors">
                    <Printer className="w-4 h-4" />
                </button>
            </div>
        </motion.div>
    );
};
