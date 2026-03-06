import React, { useState, useEffect } from 'react';
import { X, MapPin, Clock, Users, IndianRupee, ClipboardList, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ConfirmModal } from '../common/ConfirmModal';

export const DayViewPopup = ({ date, bookings, onClose, onDelete }) => {
    const [confirmDelete, setConfirmDelete] = useState({ isOpen: false, bookingId: null });

    if (!date) return null;

    const formattedDate = new Date(date).toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-deep-brown/40 backdrop-blur-md animate-[fadeIn_0.3s_ease-out]">
            <ConfirmModal
                isOpen={confirmDelete.isOpen}
                onClose={() => setConfirmDelete({ isOpen: false, bookingId: null })}
                onConfirm={() => onDelete(confirmDelete.bookingId)}
                title="Cancel Event?"
                message="This will permanently de-synchronize the event and release the venue slot. This action cannot be undone."
            />
            <div className="bg-white border border-rich-gold/20 rounded-[2.5rem] shadow-2xl w-full max-w-md overflow-hidden animate-[scaleIn_0.4s_ease-out] shadow-deep-brown/40">
                {/* Header */}
                <div className="px-8 py-6 border-b border-rich-gold/5 flex justify-between items-center bg-ivory/50">
                    <div>
                        <h3 className="text-xl font-heading font-bold text-deep-brown uppercase tracking-tight">Timeline Snapshot</h3>
                        <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">{formattedDate}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-deep-brown hover:bg-white rounded-xl transition-all duration-300"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Bookings List */}
                <div className="p-8 max-h-[60vh] overflow-y-auto space-y-6 custom-scrollbar">
                    {bookings.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">No luxury events scheduled.</p>
                        </div>
                    ) : (
                        bookings.map((booking) => (
                            <div key={booking.id} className="p-6 bg-ivory/40 border border-rich-gold/10 rounded-2xl relative overflow-hidden group hover:shadow-xl hover:shadow-deep-brown/[0.03] transition-all duration-300">
                                <div className="absolute top-0 left-0 w-1.5 h-full bg-rich-gold"></div>

                                <h4 className="font-heading font-bold text-deep-brown text-sm mb-4 flex justify-between items-start">
                                    {booking.event_name}
                                    <span className="text-[9px] font-bold uppercase tracking-widest bg-white px-2 py-1 rounded-full border border-rich-gold/10 text-rich-gold shadow-sm">
                                        {booking.status}
                                    </span>
                                </h4>

                                <div className="grid grid-cols-2 gap-y-4">
                                    <div className="flex items-center text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                                        <MapPin className="w-3.5 h-3.5 mr-2.5 text-rich-gold/40" />
                                        {booking.hall_name}
                                    </div>
                                    <div className="flex items-center text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                                        <Clock className="w-3.5 h-3.5 mr-2.5 text-rich-gold/40" />
                                        {booking.time_slot}
                                    </div>
                                    <div className="flex items-center text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                                        <Users className="w-3.5 h-3.5 mr-2.5 text-rich-gold/40" />
                                        {booking.guest_count} pax
                                    </div>
                                    <div className="flex items-center text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                                        <IndianRupee className="w-3 h-3 mr-2.5" />
                                        {(booking.advance_amount / 1000).toFixed(0)}k Dep.
                                    </div>
                                </div>

                                <div className="mt-6 pt-5 border-t border-rich-gold/5 flex justify-between items-center">
                                    <button
                                        onClick={() => setConfirmDelete({ isOpen: true, bookingId: booking.id })}
                                        className="text-[9px] font-bold uppercase tracking-widest text-red-400 hover:text-red-500 transition-all duration-300 flex items-center gap-2 px-3 py-1.5 hover:bg-red-50 rounded-lg"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                        De-sync
                                    </button>
                                    <Link
                                        to={`/events/${booking.id}`}
                                        className="flex items-center gap-2.5 text-[9px] font-bold uppercase tracking-widest text-deep-brown hover:text-rich-gold transition-all duration-300 px-3 py-1.5 hover:bg-white rounded-lg border border-transparent hover:border-rich-gold/10"
                                    >
                                        <ClipboardList className="w-3.5 h-3.5" />
                                        Blueprint
                                    </Link>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                <div className="px-8 py-6 bg-ivory/20 border-t border-rich-gold/5 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-8 py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] text-deep-brown hover:bg-white rounded-xl transition-all duration-300 border border-transparent hover:border-rich-gold/10"
                    >
                        Close Snapshot
                    </button>
                </div>
            </div>
        </div>
    );
};
