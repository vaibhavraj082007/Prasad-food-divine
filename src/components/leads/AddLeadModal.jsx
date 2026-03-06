import React, { useState, useEffect } from 'react';
import { X, Calendar as CalendarIcon, Users, IndianRupee } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

export const AddLeadModal = ({ isOpen, onClose, onLeadAdded }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        event_type: 'Wedding',
        date: '',
        guest_count: '',
        budget: '',
        follow_up_date: '',
        branch: 'Kalyan'
    });

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const { data, error } = await supabase
                .from('leads')
                .insert([
                    {
                        name: formData.name,
                        phone: formData.phone,
                        event_type: formData.event_type,
                        date: formData.date || null,
                        guest_count: formData.guest_count ? parseInt(formData.guest_count) : null,
                        budget: formData.budget ? parseInt(formData.budget) : null,
                        follow_up_date: formData.follow_up_date || null,
                        branch: formData.branch,
                        status: 'New Inquiry',
                        ai_score: 'Medium' // Default score
                    }
                ])
                .select();

            if (error) throw error;

            toast.success('Lead added successfully!');
            onLeadAdded(data[0]); // Pass new lead back to parent
            onClose(); // Close modal

            // Reset form
            setFormData({
                name: '', phone: '', event_type: 'Wedding', date: '', guest_count: '', budget: '', follow_up_date: '', branch: 'Kalyan'
            });

        } catch (error) {
            console.error('Error adding lead:', error);
            toast.error('Failed to add lead.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-deep-brown/40 backdrop-blur-md animate-[fadeIn_0.3s_ease-out]">
            <div className="bg-white border border-rich-gold/20 rounded-[3rem] shadow-2xl w-full max-w-lg overflow-hidden animate-[slideUp_0.4s_ease-out] shadow-deep-brown/40">

                {/* Header */}
                <div className="px-10 py-6 border-b border-rich-gold/5 flex justify-between items-center bg-ivory/50">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-6 bg-rich-gold rounded-full" />
                        <h2 className="text-xl font-heading font-bold text-deep-brown uppercase tracking-tight">Add New Lead</h2>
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

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 font-body">Client Name *</label>
                            <input required name="name" value={formData.name} onChange={handleChange} type="text" className="w-full px-5 py-3.5 bg-gray-50 border border-rich-gold/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 focus:border-rich-gold/20 outline-none transition-all placeholder:text-gray-300" placeholder="e.g. Rahul Patil" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 font-body">Phone Number *</label>
                            <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" className="w-full px-5 py-3.5 bg-gray-50 border border-rich-gold/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 focus:border-rich-gold/20 outline-none transition-all placeholder:text-gray-300" placeholder="+91 xxxxx xxxxx" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 font-body">Event Type</label>
                            <select name="event_type" value={formData.event_type} onChange={handleChange} className="w-full px-5 py-3.5 bg-gray-50 border border-rich-gold/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 focus:border-rich-gold/20 outline-none transition-all appearance-none cursor-pointer">
                                <option value="Wedding">Wedding</option>
                                <option value="Reception">Reception</option>
                                <option value="Birthday Party">Birthday Party</option>
                                <option value="Corporate Event">Corporate Event</option>
                                <option value="Anniversary">Anniversary</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 font-body">Target Branch</label>
                            <select name="branch" value={formData.branch} onChange={handleChange} className="w-full px-5 py-3.5 bg-gray-50 border border-rich-gold/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 focus:border-rich-gold/20 outline-none transition-all appearance-none cursor-pointer">
                                <option value="Kalyan">Kalyan Hub</option>
                                <option value="Thane">Thane Node</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2 mb-6">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 font-body">Preferred Event Date</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                                <CalendarIcon className="h-4 w-4 text-rich-gold/40" />
                            </div>
                            <input name="date" value={formData.date} onChange={handleChange} type="date" className="w-full pl-14 pr-5 py-3.5 bg-gray-50 border border-rich-gold/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 focus:border-rich-gold/20 outline-none transition-all" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 font-body">Guest Count</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                                    <Users className="h-4 w-4 text-rich-gold/40" />
                                </div>
                                <input name="guest_count" value={formData.guest_count} onChange={handleChange} type="number" min="0" className="w-full pl-14 pr-5 py-3.5 bg-gray-50 border border-rich-gold/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 focus:border-rich-gold/20 outline-none transition-all placeholder:text-gray-300" placeholder="e.g. 500" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 font-body">Estimated Budget</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                                    <IndianRupee className="h-4 w-4 text-rich-gold/40" />
                                </div>
                                <input name="budget" value={formData.budget} onChange={handleChange} type="number" min="0" step="10000" className="w-full pl-14 pr-5 py-3.5 bg-gray-50 border border-rich-gold/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 focus:border-rich-gold/20 outline-none transition-all placeholder:text-gray-300" placeholder="e.g. 5L" />
                            </div>
                        </div>
                    </div>

                    {/* Hackathon Feature */}
                    <div className="p-6 bg-ivory rounded-3xl border border-rich-gold/10 mb-8 relative group overflow-hidden">
                        <div className="absolute -bottom-2 -right-2 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <CalendarIcon className="w-12 h-12 text-rich-gold" />
                        </div>
                        <div className="space-y-3 relative">
                            <label className="text-[10px] font-bold text-deep-brown uppercase tracking-widest flex items-center gap-2">
                                AI Scheduler: Next Follow-up
                                <span className="bg-rich-gold text-deep-brown text-[8px] uppercase font-bold px-2 py-0.5 rounded-full shadow-sm">Autonomous</span>
                            </label>
                            <input name="follow_up_date" value={formData.follow_up_date} onChange={handleChange} type="datetime-local" className="w-full px-5 py-3.5 bg-white border border-rich-gold/10 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:ring-4 focus:ring-rich-gold/5 outline-none transition-all" />
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex gap-4 justify-end pt-8 border-t border-rich-gold/5">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-deep-brown hover:bg-ivory rounded-2xl transition-all duration-300"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-10 py-4 text-[10px] font-bold uppercase tracking-[0.3em] text-ivory bg-deep-brown rounded-2xl shadow-2xl shadow-deep-brown/20 hover:bg-deep-brown hover:text-ivory hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 border border-rich-gold/20"
                        >
                            {isSubmitting ? 'Synchronizing...' : 'Commit Lead'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};
