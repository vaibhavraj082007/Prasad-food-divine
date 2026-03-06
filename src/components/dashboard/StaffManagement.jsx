import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Shield, Building, MoreVertical, Mail, Phone, Trash2, Edit2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

export const StaffManagement = () => {
    const [managers, setManagers] = useState([
        { id: 1, name: 'Vaibhav Tripathi', email: 'vaibhav@divine.com', phone: '+91 98765 43210', branch: 'Thane', role: 'Regional Manager', status: 'Active' },
        { id: 2, name: 'Priya Sharma', email: 'priya.s@divine.com', phone: '+91 98765 43211', branch: 'Kalyan', role: 'Senior Planner', status: 'Active' },
        { id: 3, name: 'Aniket Deshmukh', email: 'aniket.d@divine.com', phone: '+91 98765 43212', branch: 'Navi Mumbai', role: 'Operations Lead', status: 'On Leave' },
    ]);

    const handleDelete = (id) => {
        setManagers(prev => prev.filter(m => m.id !== id));
        toast.success('Manager access revoked successfully.');
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-10 border border-rich-gold/10 shadow-2xl h-full flex flex-col rounded-[2.5rem] shadow-deep-brown/[0.03]"
        >
            <div className="flex justify-between items-center mb-12">
                <div>
                    <h3 className="text-2xl font-heading font-bold text-deep-brown flex items-center gap-2">
                        <div className="w-1.5 h-6 bg-rich-gold rounded-full" />
                        Executive Hierarchy
                    </h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-2 font-body">Branch Manager Permissions</p>
                </div>
                <button className="px-6 py-3 bg-rich-gold text-deep-brown rounded-2xl hover:bg-deep-brown hover:text-ivory transition-all duration-300 active:scale-95 shadow-xl shadow-deep-brown/10 flex items-center gap-2 border border-rich-gold/20 group">
                    <UserPlus className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] hidden lg:inline">Assign Manager</span>
                </button>
            </div>

            <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {(managers || []).map((manager, idx) => (
                    <motion.div
                        key={manager?.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="p-6 bg-ivory/20 rounded-[2rem] border border-rich-gold/10 hover:border-rich-gold/30 hover:bg-white hover:shadow-2xl hover:shadow-deep-brown/[0.05] transition-all group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="flex bg-white rounded-xl shadow-lg border border-rich-gold/10 p-1.5">
                                <button className="p-2 text-rich-gold hover:bg-ivory rounded-lg transition-colors"><Edit2 className="w-3.5 h-3.5" /></button>
                                <button
                                    onClick={() => handleDelete(manager?.id)}
                                    className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-[1.25rem] bg-deep-brown flex items-center justify-center text-ivory shadow-xl overflow-hidden shrink-0 border-2 border-rich-gold/20 p-0.5">
                                <img src={`https://ui-avatars.com/api/?name=${manager?.name}&background=3D1E0B&color=D4AF37&bold=true`} className="w-full h-full object-cover rounded-[1rem]" alt={manager?.name} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="font-heading font-bold text-deep-brown text-xl truncate group-hover:text-rich-gold transition-colors">{manager?.name}</h4>
                                <div className="flex flex-wrap items-center gap-y-1 gap-x-6 mt-2">
                                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.1em] flex items-center gap-2">
                                        <Shield className="w-3.5 h-3.5 text-rich-gold" /> {manager?.role}
                                    </p>
                                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.1em] flex items-center gap-2">
                                        <Building className="w-3.5 h-3.5 text-rich-gold" /> {manager?.branch} Node
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 pt-5 border-t border-rich-gold/5 grid grid-cols-2 gap-6">
                            <div className="flex items-center gap-2.5 text-[10px] font-bold text-gray-400 truncate font-body">
                                <Mail className="w-3.5 h-3.5 text-rich-gold/40 shrink-0" />
                                {manager?.email}
                            </div>
                            <div className="flex items-center justify-end gap-2.5 text-[10px] font-bold text-gray-400 font-body">
                                <Phone className="w-3.5 h-3.5 text-rich-gold/40 shrink-0" />
                                {manager?.phone}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};
