import React, { useState, useEffect } from 'react';
import { Music, Flower2, Camera, UserCheck, Briefcase, ExternalLink } from 'lucide-react';

const SERVICES = [
    { id: 'dj', name: 'DJ Service', icon: Music },
    { id: 'decoration', name: 'Decoration', icon: Flower2 },
    { id: 'photography', name: 'Photography & Film', icon: Camera },
    { id: 'catering_staff', name: 'Catering Staff', icon: UserCheck },
];

export const VendorAssignment = ({ data, onUpdate }) => {
    const { addon_services = [] } = data;

    const toggleService = (serviceId) => {
        const exists = addon_services.find(s => s.id === serviceId);
        if (exists) {
            onUpdate({
                ...data,
                addon_services: addon_services.filter(s => s.id !== serviceId)
            });
        } else {
            onUpdate({
                ...data,
                addon_services: [...addon_services, { id: serviceId, type: 'Internal', vendor_name: '' }]
            });
        }
    };

    const updateService = (serviceId, field, value) => {
        onUpdate({
            ...data,
            addon_services: addon_services.map(s =>
                s.id === serviceId ? { ...s, [field]: value } : s
            )
        });
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {SERVICES.map((service) => {
                const assigned = addon_services.find(s => s.id === service.id);
                const Icon = service.icon;

                return (
                    <div
                        key={service.id}
                        className={`p-6 rounded-3xl border-2 transition-all duration-300 ${assigned
                            ? 'border-rose-gold bg-white shadow-lg'
                            : 'border-white bg-white/30 opacity-70 grayscale-[0.5]'
                            }`}
                    >
                        <div className="flex justify-between items-center mb-6">
                            <div className="flex items-center gap-3">
                                <div className={`p-3 rounded-2xl ${assigned ? 'bg-rich-gold text-white' : 'bg-gray-100 text-gray-400'}`}>
                                    <Icon className="w-6 h-6" />
                                </div>
                                <h4 className="font-heading font-bold text-deep-brown">{service.name}</h4>
                            </div>
                            <input
                                type="checkbox"
                                checked={!!assigned}
                                onChange={() => toggleService(service.id)}
                                className="w-5 h-5 accent-deep-brown rounded-md"
                            />
                        </div>

                        {assigned && (
                            <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
                                <div className="flex bg-ivory p-1 rounded-xl">
                                    {['Internal', 'Third-Party'].map((type) => (
                                        <button
                                            key={type}
                                            onClick={() => updateService(service.id, 'type', type)}
                                            className={`flex-1 py-2 px-3 text-xs font-bold rounded-lg transition-all ${assigned.type === type
                                                ? 'bg-deep-brown text-white shadow-sm'
                                                : 'text-deep-brown/60 hover:text-deep-brown'
                                                }`}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>

                                <div className="relative">
                                    {assigned.type === 'Internal' ? (
                                        <div className="flex items-center gap-2 p-3 bg-white border border-rich-gold/20 rounded-xl text-xs text-gray-600">
                                            <Briefcase className="w-4 h-4 text-rich-gold" />
                                            Assigning PRASAD FOOD DIVINE In-house Team
                                        </div>
                                    ) : (
                                        <div className="relative">
                                            <ExternalLink className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rich-gold" />
                                            <input
                                                type="text"
                                                value={assigned.vendor_name}
                                                onChange={(e) => updateService(service.id, 'vendor_name', e.target.value)}
                                                placeholder="Vendor Name / Agency..."
                                                className="w-full pl-10 pr-4 py-3 bg-white border border-rich-gold/20 focus:border-rich-gold rounded-xl outline-none text-xs transition-all"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};
