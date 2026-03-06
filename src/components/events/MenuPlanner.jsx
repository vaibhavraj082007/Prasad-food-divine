import React, { useState, useEffect } from 'react';
import { Utensils, IndianRupee, Plus, X } from 'lucide-react';

export const MenuPlanner = ({ data, onUpdate, guestCount = 0 }) => {
    const { menu_package, menu_details, per_plate_cost } = data;

    const handlePackageChange = (pkg) => {
        onUpdate({ ...data, menu_package: pkg });
    };

    const handleCostChange = (e) => {
        onUpdate({ ...data, per_plate_cost: parseInt(e.target.value) || 0 });
    };

    const addDish = (category) => {
        const updatedDetails = { ...menu_details };
        updatedDetails[category] = [...(updatedDetails[category] || []), ''];
        onUpdate({ ...data, menu_details: updatedDetails });
    };

    const updateDish = (category, index, value) => {
        const updatedDetails = { ...menu_details };
        updatedDetails[category][index] = value;
        onUpdate({ ...data, menu_details: updatedDetails });
    };

    const removeDish = (category, index) => {
        const updatedDetails = { ...menu_details };
        updatedDetails[category] = updatedDetails[category].filter((_, i) => i !== index);
        onUpdate({ ...data, menu_details: updatedDetails });
    };

    const totalCost = per_plate_cost * (guestCount || 0);

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Package Selection */}
            <div className="grid grid-cols-3 gap-4">
                {['Veg', 'Non-Veg', 'Jain'].map((pkg) => (
                    <button
                        key={pkg}
                        onClick={() => handlePackageChange(pkg)}
                        className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${menu_package === pkg
                            ? 'border-deep-brown bg-deep-brown text-white shadow-lg'
                            : 'border-rich-gold/20 bg-white/50 text-deep-brown hover:border-rich-gold'
                            }`}
                    >
                        <Utensils className={`w-6 h-6 ${menu_package === pkg ? 'text-rich-gold' : 'text-deep-brown/60'}`} />
                        <span className="font-bold text-sm">{pkg}</span>
                    </button>
                ))}
            </div>

            {/* Dish Lists */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {['starters', 'main_course', 'desserts'].map((category) => (
                    <div key={category} className="glass p-5 rounded-2xl border-rich-gold/20">
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="font-heading font-bold text-deep-brown capitalize">
                                {category.replace('_', ' ')}
                            </h4>
                            <button
                                onClick={() => addDish(category)}
                                className="p-1 rounded-full bg-rich-gold/10 text-rich-gold hover:bg-rich-gold hover:text-white transition-colors"
                                title="Add dish"
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-2">
                            {(menu_details[category] || []).length === 0 && (
                                <p className="text-xs text-gray-400 italic">No dishes added yet.</p>
                            )}
                            {menu_details[category]?.map((dish, index) => (
                                <div key={index} className="flex gap-2">
                                    <input
                                        type="text"
                                        value={dish}
                                        onChange={(e) => updateDish(category, index, e.target.value)}
                                        placeholder="Dish name..."
                                        className="flex-1 text-sm bg-white/70 border-none rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-rich-gold"
                                    />
                                    <button
                                        onClick={() => removeDish(category, index)}
                                        className="text-gray-400 hover:text-red-500 transition-colors"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Calculator Section */}
            <div className="bg-deep-brown text-white p-6 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/10 rounded-2xl">
                        <IndianRupee className="w-8 h-8 text-rich-gold" />
                    </div>
                    <div>
                        <p className="text-white/60 text-xs font-semibold uppercase tracking-wider">Per Plate Cost</p>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-xl font-bold">₹</span>
                            <input
                                type="number"
                                value={per_plate_cost}
                                onChange={handleCostChange}
                                className="bg-transparent border-b-2 border-white/20 focus:border-rich-gold outline-none w-24 text-2xl font-bold"
                            />
                        </div>
                    </div>
                </div>

                <div className="text-center md:text-right">
                    <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-1">
                        Total for {guestCount} Guests
                    </p>
                    <h2 className="text-4xl font-heading font-bold">
                        ₹{totalCost.toLocaleString('en-IN')}
                    </h2>
                </div>
            </div>
        </div>
    );
};
