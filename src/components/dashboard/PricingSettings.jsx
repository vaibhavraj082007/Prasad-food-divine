import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Settings2, IndianRupee, Save, Info, RefreshCw, Zap } from 'lucide-react';
import { toast } from 'react-hot-toast';

export const PricingSettings = () => {
    const [pricing, setPricing] = useState({
        perPlate: 800,
        djCost: 5000,
        decorBase: 15000,
        photography: 8000,
        gst: 18
    });

    const [isUpdating, setIsUpdating] = useState(false);

    const handleSave = () => {
        setIsUpdating(true);
        setTimeout(() => {
            setIsUpdating(false);
            toast.success('Global pricing updated successfully!');
        }, 1200);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 border border-rich-gold/10 shadow-2xl h-full flex flex-col rounded-[2rem] shadow-deep-brown/[0.02]"
        >
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h3 className="text-2xl font-heading font-bold text-deep-brown flex items-center gap-2">
                        <div className="w-1 h-6 bg-rich-gold rounded-full" />
                        Global Pricing
                    </h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-2 font-body">Master Tariff Control</p>
                </div>
                <div className="p-3 bg-ivory rounded-2xl border border-rich-gold/10">
                    <Settings2 className="w-6 h-6 text-rich-gold" />
                </div>
            </div>

            <div className="space-y-8 flex-1">
                <div className="p-6 bg-deep-brown rounded-[2rem] text-ivory shadow-xl relative overflow-hidden group">
                    <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-rich-gold/10 rounded-full group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
                    <Zap className="absolute top-4 right-4 w-5 h-5 text-rich-gold opacity-50" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-rich-gold/80 mb-3 font-body">Primary Tariff</p>
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-heading font-bold">₹{pricing.perPlate}</span>
                        <span className="text-xs font-bold text-rich-gold/40 uppercase tracking-widest">/ plate</span>
                    </div>
                    <div className="mt-6 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '75%' }}
                            className="h-full bg-rich-gold"
                        />
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] ml-1 flex justify-between font-body">
                            Veg / Standard Plate Cost
                            <span className="text-rich-gold">INR</span>
                        </label>
                        <div className="relative">
                            <div className="absolute left-5 top-1/2 -translate-y-1/2 w-8 h-8 bg-ivory rounded-lg flex items-center justify-center border border-rich-gold/10">
                                <IndianRupee className="w-4 h-4 text-rich-gold" />
                            </div>
                            <input
                                type="number"
                                value={pricing.perPlate}
                                onChange={(e) => setPricing({ ...pricing, perPlate: e.target.value })}
                                className="w-full pl-16 pr-6 py-4 bg-gray-50 border border-rich-gold/5 rounded-2xl text-deep-brown font-bold focus:ring-2 focus:ring-rich-gold/20 outline-none transition-all placeholder:text-gray-300"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] ml-1 font-body">DJ Services</label>
                            <input
                                type="number"
                                value={pricing.djCost}
                                onChange={(e) => setPricing({ ...pricing, djCost: e.target.value })}
                                className="w-full px-6 py-4 bg-gray-50 border border-rich-gold/5 rounded-2xl text-deep-brown font-bold focus:ring-2 focus:ring-rich-gold/20 outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] ml-1 font-body">Base Decor</label>
                            <input
                                type="number"
                                value={pricing.decorBase}
                                onChange={(e) => setPricing({ ...pricing, decorBase: e.target.value })}
                                className="w-full px-6 py-4 bg-gray-50 border border-rich-gold/5 rounded-2xl text-deep-brown font-bold focus:ring-2 focus:ring-rich-gold/20 outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="p-5 bg-amber-50 rounded-[1.5rem] border border-amber-100/50 flex gap-4 items-start text-amber-800">
                        <Info className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
                        <p className="text-[10px] font-bold uppercase tracking-wider leading-relaxed opacity-80 font-body">
                            Updating these values will affect all new bookings. existing confirmed invoices will remain locked to legacy rates.
                        </p>
                    </div>
                </div>
            </div>

            <button
                onClick={handleSave}
                disabled={isUpdating}
                className="mt-10 w-full py-5 bg-rich-gold text-deep-brown rounded-[1.5rem] font-bold uppercase tracking-[0.3em] text-[10px] shadow-2xl shadow-deep-brown/20 hover:bg-deep-brown hover:text-ivory transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 border border-rich-gold/20"
            >
                {isUpdating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {isUpdating ? 'Synchronizing Rates...' : 'Apply Global Changes'}
            </button>
        </motion.div>
    );
};
