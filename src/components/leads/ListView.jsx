import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Edit2, Search, Filter, Trash2 } from 'lucide-react';
import { ConfirmModal } from '../common/ConfirmModal';
import { IndianRupee, CheckCircle2 } from 'lucide-react';

export const ListView = ({ leads, onDelete, onStatusChange }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [confirmDelete, setConfirmDelete] = useState({ isOpen: false, leadId: null });

    const filteredLeads = leads.filter(lead =>
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.includes(searchTerm)
    );

    return (
        <div className="bg-white flex flex-col h-full border border-rich-gold/10 rounded-[2.5rem] shadow-2xl shadow-deep-brown/[0.03] overflow-hidden">
            <ConfirmModal
                isOpen={confirmDelete.isOpen}
                onClose={() => setConfirmDelete({ isOpen: false, leadId: null })}
                onConfirm={() => onDelete(confirmDelete.leadId)}
                title="Remove Lead?"
                message="Are you sure you want to delete this lead? This action cannot be undone and will remove all associated history."
            />
            {/* Toolbar */}
            <div className="p-6 border-b border-rich-gold/5 flex flex-wrap gap-6 justify-between items-center bg-ivory/50">
                <div className="relative flex-1 min-w-[240px] max-w-lg">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-rich-gold/40 h-4 w-4" />
                    <input
                        type="text"
                        placeholder="Search by name or phone..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-6 py-3.5 bg-white border border-rich-gold/10 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-deep-brown focus:outline-none focus:ring-2 focus:ring-rich-gold/10 transition-all placeholder:text-gray-300"
                    />
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2.5 px-5 py-3.5 bg-white border border-rich-gold/10 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] text-deep-brown hover:bg-deep-brown hover:text-ivory transition-all duration-300 shadow-sm">
                        <Filter className="h-4 w-4" /> Filter Pipeline
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="flex-1 overflow-auto custom-scrollbar">
                <table className="w-full text-left border-collapse min-w-[900px]">
                    <thead className="sticky top-0 bg-white/90 backdrop-blur-md z-10 border-b border-rich-gold/5 shadow-sm">
                        <tr className="text-deep-brown/40 text-[9px] font-bold uppercase tracking-[0.3em]">
                            <th className="px-8 py-5">Client Profile</th>
                            <th className="px-8 py-5">Contact Node</th>
                            <th className="px-8 py-5">Event Topology</th>
                            <th className="px-8 py-5">Status</th>
                            <th className="px-8 py-5 text-right">Operational Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-rich-gold/5">
                        {filteredLeads.map((lead) => (
                            <tr key={lead.id} className="hover:bg-ivory/40 transition-colors group">
                                <td className="px-8 py-6">
                                    <div className="font-heading font-bold text-deep-brown text-sm group-hover:text-rich-gold transition-colors">{lead.name}</div>
                                    <div className="text-[9px] font-bold text-gray-300 uppercase tracking-widest mt-1.5 flex items-center gap-1.5">
                                        <div className="w-1 h-1 bg-rich-gold/30 rounded-full" />
                                        ID: {lead.id.substring(0, 8)}
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-[10px] font-bold text-deep-brown/60 tracking-widest uppercase">{lead.phone}</td>
                                <td className="px-8 py-6">
                                    <div className="text-[10px] font-bold text-deep-brown uppercase tracking-widest">{lead.event_type}</div>
                                    <div className="text-[9px] font-bold text-gray-400 mt-1.5 uppercase tracking-tighter">
                                        {lead.date ? new Date(lead.date).toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' }) : 'TBD'} • {lead.guest_count} pax
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <span className="inline-flex items-center px-3 py-1.5 border border-rich-gold/10 rounded-full text-[9px] font-bold uppercase tracking-widest text-deep-brown/70 bg-white shadow-sm">
                                        {lead.status}
                                    </span>
                                    {(lead.status === 'Advance Paid' || localStorage.getItem('paymentStatus') === 'completed') && (
                                        <div className="mt-2 inline-flex items-center gap-1 bg-green-500/10 text-green-600 text-[8px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border border-green-500/20">
                                            <IndianRupee className="w-3 h-3" /> PAYMENT VERIFIED
                                        </div>
                                    )}
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <div className="flex justify-end gap-2 items-center">
                                        {lead.status !== 'Approved' && lead.status !== 'Converted' && (
                                            <button
                                                onClick={() => onStatusChange && onStatusChange(lead.id, 'Approved')}
                                                disabled={!(lead.status === 'Advance Paid' || localStorage.getItem('paymentStatus') === 'completed')}
                                                className="mr-2 px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-widest transition-all disabled:opacity-50 disabled:bg-gray-100 disabled:text-gray-400 bg-rich-gold text-deep-brown hover:bg-deep-brown hover:text-white flex items-center gap-1 shadow-sm"
                                            >
                                                <CheckCircle2 className="w-3 h-3" /> Approve
                                            </button>
                                        )}
                                        <button className="p-2.5 text-deep-brown hover:bg-rich-gold rounded-xl transition-all duration-300 shadow-sm border border-rich-gold/5" title="Call">
                                            <Phone className="w-3.5 h-3.5" />
                                        </button>
                                        <button className="p-2.5 text-deep-brown hover:bg-rich-gold rounded-xl transition-all duration-300 shadow-sm border border-rich-gold/5" title="WhatsApp">
                                            <MessageCircle className="w-3.5 h-3.5" />
                                        </button>
                                        <button className="p-2.5 text-rich-gold hover:bg-deep-brown rounded-xl transition-all duration-300 shadow-sm border border-rich-gold/5" title="Edit">
                                            <Edit2 className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                            onClick={() => setConfirmDelete({ isOpen: true, leadId: lead.id })}
                                            className="p-2.5 text-red-400 hover:bg-red-500 hover:text-white rounded-xl transition-all duration-300 shadow-sm border border-red-100"
                                            title="Delete"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {filteredLeads.length === 0 && (
                            <tr>
                                <td colSpan="6" className="px-8 py-20 text-center">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">No leads found matching your criteria.</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
