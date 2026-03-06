import React, { useState, useEffect } from 'react';
import { X, Calendar as CalendarIcon, Users, IndianRupee, AlertTriangle, CheckCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

export const AddBookingModal = ({ isOpen, onClose, onBookingAdded }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [leads, setLeads] = useState([]);
    const [conflict, setConflict] = useState(null); // null, 'checking', or conflict object
    const [formData, setFormData] = useState({
        lead_id: '',
        event_name: '',
        event_date: '',
        hall_name: 'Hall A',
        time_slot: 'Morning',
        advance_amount: '',
        guest_count: ''
    });

    useEffect(() => {
        if (isOpen) {
            fetchLeads();
        }
    }, [isOpen]);

    // Check for conflicts whenever date, hall, or slot changes
    useEffect(() => {
        if (formData.event_date && formData.hall_name && formData.time_slot) {
            checkConflict();
        } else {
            setConflict(null);
        }
    }, [formData.event_date, formData.hall_name, formData.time_slot]);

    const fetchLeads = async () => {
        try {
            const { data, error } = await supabase
                .from('leads')
                .select('id, name')
                .neq('status', 'Converted') // Only show unconverted leads
                .order('name');

            if (error) throw error;
            setLeads(data || []);
        } catch (error) {
            console.error('Error fetching leads:', error);
        }
    };

    const checkConflict = async () => {
        setConflict('checking');
        try {
            // Logic:
            // If Morning: Conflict if any Booking for Date/Hall with 'Morning' or 'Full Day'
            // If Evening: Conflict if any Booking for Date/Hall with 'Evening' or 'Full Day'
            // If Full Day: Conflict if any Booking for Date/Hall for any slot

            let query = supabase
                .from('bookings')
                .select('id, event_name, time_slot')
                .eq('event_date', formData.event_date)
                .eq('hall_name', formData.hall_name);

            if (formData.time_slot === 'Morning') {
                query = query.in('time_slot', ['Morning', 'Full Day']);
            } else if (formData.time_slot === 'Evening') {
                query = query.in('time_slot', ['Evening', 'Full Day']);
            }
            // If 'Full Day', we check all slots (which is the base query)

            const { data, error } = await query;

            if (error) throw error;

            if (data && data.length > 0) {
                setConflict(data[0]);
            } else {
                setConflict(null);
            }
        } catch (error) {
            console.error('Error checking conflict:', error);
            setConflict(null);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (conflict && conflict !== 'checking') {
            toast.error('Cannot save: Hall conflict detected.');
            return;
        }

        setIsSubmitting(true);

        try {
            // 1. Create the booking
            const { data: bookingData, error: bookingError } = await supabase
                .from('bookings')
                .insert([
                    {
                        lead_id: formData.lead_id || null,
                        event_name: formData.event_name,
                        event_date: formData.event_date,
                        hall_name: formData.hall_name,
                        time_slot: formData.time_slot,
                        advance_amount: formData.advance_amount ? parseInt(formData.advance_amount) : 0,
                        guest_count: formData.guest_count ? parseInt(formData.guest_count) : null,
                        status: 'Confirmed'
                    }
                ])
                .select();

            if (bookingError) throw bookingError;

            // 2. Update the Lead status to 'Converted'
            if (formData.lead_id) {
                const { error: updateError } = await supabase
                    .from('leads')
                    .update({ status: 'Converted', updated_at: new Date().toISOString() })
                    .eq('id', formData.lead_id);

                if (updateError) console.error('Error converting lead:', updateError);
            }

            toast.success('Booking confirmed successfully!');
            onBookingAdded(bookingData[0]);
            onClose();

            // Reset form
            setFormData({
                lead_id: '', event_name: '', event_date: '', hall_name: 'Hall A', time_slot: 'Morning', advance_amount: '', guest_count: ''
            });

        } catch (error) {
            console.error('Error adding booking:', error);
            toast.error('Failed to confirm booking.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-deep-brown/40 backdrop-blur-md animate-[fadeIn_0.3s_ease-out]">
            <div className="bg-white border border-rich-gold/20 rounded-[3rem] shadow-2xl w-full max-w-lg overflow-hidden animate-[slideUp_0.4s_ease-out] shadow-deep-brown/40">

                {/* Header */}
                <div className="px-10 py-6 border-b border-rich-gold/5 flex justify-between items-center bg-ivory/50">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-6 bg-rich-gold rounded-full" />
                        <h2 className="text-xl font-heading font-bold text-deep-brown uppercase tracking-tight">Secure Venue Slot</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-deep-brown hover:bg-white rounded-xl transition-all duration-300"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-10">

                    <div className="space-y-6">

                        {/* Lead Selection */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Link to Lead (Optional)</label>
                            <select name="lead_id" value={formData.lead_id} onChange={handleChange} className="w-full px-5 py-3.5 bg-gray-50 border border-rich-gold/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 outline-none transition-all appearance-none cursor-pointer">
                                <option value="">-- Associate a Lead --</option>
                                {leads.map(lead => (
                                    <option key={lead.id} value={lead.id}>{lead.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Event Name *</label>
                            <input required name="event_name" value={formData.event_name} onChange={handleChange} type="text" className="w-full px-5 py-3.5 bg-gray-50 border border-rich-gold/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 outline-none transition-all placeholder:text-gray-300" placeholder="e.g. Sharma Wedding" />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Booking Date *</label>
                                <input required name="event_date" value={formData.event_date} onChange={handleChange} type="date" className="w-full px-5 py-3.5 bg-gray-50 border border-rich-gold/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 outline-none transition-all" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Venue Hall</label>
                                <select name="hall_name" value={formData.hall_name} onChange={handleChange} className="w-full px-5 py-3.5 bg-gray-50 border border-rich-gold/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 outline-none transition-all appearance-none cursor-pointer">
                                    <option value="Hall A">Hall A (Grand)</option>
                                    <option value="Hall B">Hall B (Royal)</option>
                                    <option value="Lawn">Lawn (Celestial)</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Time Slot Matrix</label>
                            <div className="grid grid-cols-3 gap-3">
                                {['Morning', 'Evening', 'Full Day'].map((slot) => (
                                    <button
                                        key={slot}
                                        type="button"
                                        onClick={() => setFormData(prev => ({ ...prev, time_slot: slot }))}
                                        className={`py-3.5 px-3 text-[9px] font-bold uppercase tracking-widest rounded-2xl border transition-all duration-300 ${formData.time_slot === slot
                                            ? 'bg-rich-gold text-deep-brown border-deep-brown shadow-xl shadow-deep-brown/20 -translate-y-0.5'
                                            : 'bg-white text-gray-400 border-rich-gold/5 hover:border-rich-gold/20'
                                            }`}
                                    >
                                        {slot}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Conflict Warning */}
                        {conflict && conflict !== 'checking' && (
                            <div className="p-5 bg-red-50 rounded-3xl border border-red-100 flex items-start gap-4 animate-pulse">
                                <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                                <div className="text-[10px] font-bold text-red-900 uppercase tracking-widest leading-relaxed">
                                    Slot Occupied
                                    <p className="mt-2 text-red-700/70 font-medium normal-case tracking-normal leading-relaxed">This venue is already synchronized for <strong>{conflict.time_slot}</strong> ({conflict.event_name}). Please modify parameters.</p>
                                </div>
                            </div>
                        )}

                        {!conflict && formData.event_date && (
                            <div className="p-5 bg-emerald-50 rounded-3xl border border-emerald-100 flex items-center gap-4">
                                <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                                <p className="text-[10px] font-bold text-emerald-900 uppercase tracking-widest">Temporal Slot Available</p>
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-6 pt-2">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Guest Matrix</label>
                                <div className="relative">
                                    <Users className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-rich-gold/40" />
                                    <input name="guest_count" value={formData.guest_count} onChange={handleChange} type="number" className="w-full pl-14 pr-5 py-3.5 bg-gray-50 border border-rich-gold/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 outline-none transition-all placeholder:text-gray-300" placeholder="500" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Retainer Deposit</label>
                                <div className="relative">
                                    <IndianRupee className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-rich-gold/40" />
                                    <input name="advance_amount" value={formData.advance_amount} onChange={handleChange} type="number" className="w-full pl-14 pr-5 py-3.5 bg-gray-50 border border-rich-gold/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 outline-none transition-all placeholder:text-gray-300" placeholder="5L" />
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Footer Actions */}
                    <div className="flex gap-4 justify-end pt-10 border-t border-rich-gold/5 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-deep-brown hover:bg-ivory rounded-2xl transition-all duration-300"
                        >
                            Decline
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting || (conflict && conflict !== 'checking')}
                            className="px-10 py-4 text-[10px] font-bold uppercase tracking-[0.3em] text-ivory bg-deep-brown rounded-2xl shadow-2xl shadow-deep-brown/20 hover:bg-deep-brown hover:text-ivory hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 border border-rich-gold/20"
                        >
                            {isSubmitting ? 'Synchronizing...' : 'Commit Event'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};
