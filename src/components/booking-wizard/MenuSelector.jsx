import React, { useState, useEffect } from 'react';
import { Utensils, Music, Camera, Sparkles, ChefHat } from 'lucide-react';

export const MenuSelector = ({ data, updateBooking, onNext, onPrev }) => {
    // Re-use mock vendor logic
    const vendorCategories = [
        { id: 'decor', name: 'Decoration', icon: Sparkles, options: [{ id: 'd1', name: 'Floral Mandap', price: 25000 }, { id: 'd2', name: 'Royal Setup', price: 45000 }] },
        { id: 'dj', name: 'DJ & Sound', icon: Music, options: [{ id: 'dj1', name: 'Basic PA', price: 5000 }, { id: 'dj2', name: 'Premium DJ & Lights', price: 15000 }] },
        { id: 'photo', name: 'Photography', icon: Camera, options: [{ id: 'p1', name: 'Standard Coverage', price: 20000 }, { id: 'p2', name: 'Cinematic + Drone', price: 55000 }] },
    ];
    const cuisineOptions = [
        { id: 'indian', name: 'Awadhi Indian Thali', veg: 1200, nonVeg: 1500 },
        { id: 'chinese', name: 'Pan-Asian / Chinese', veg: 1400, nonVeg: 1800 },
        { id: 'continental', name: 'Continental Buffet', veg: 1600, nonVeg: 2000 },
        { id: 'italian', name: 'Italian Gourmet', veg: 1500, nonVeg: 1900 },
    ];

    const [guestCount, setGuestCount] = useState(data.guests);

    const handleVendorToggle = (opt) => {
        const isSelected = data.vendors.find(v => v.id === opt.id);
        const newVendors = isSelected
            ? data.vendors.filter(v => v.id !== opt.id)
            : [...data.vendors, opt];
        updateBooking('vendors', newVendors);
    };

    const handleMenuTypeChange = (type) => {
        const newMenu = { ...data.menu, type };
        // recalc price if cuisine exists
        if (newMenu.cuisine) {
            const cuisine = cuisineOptions.find(c => c.name === newMenu.cuisine);
            newMenu.pricePerPlate = type === 'Vegetarian' ? cuisine.veg : cuisine.nonVeg;
        }
        updateBooking('menu', newMenu);
    };

    const handleCuisineSelect = (cuisine) => {
        const price = data.menu.type === 'Vegetarian' ? cuisine.veg : cuisine.nonVeg;
        updateBooking('menu', { ...data.menu, cuisine: cuisine.name, pricePerPlate: price });
    };

    return (
        <div className="animate-[fadeIn_0.5s_ease-out] space-y-10">
            <div>
                <h2 className="text-2xl font-heading font-bold text-deep-brown mb-2">Catering & Vendors</h2>
                <p className="text-sm font-body text-deep-brown/60">Finalize the guest count, menu type, and assign preferred vendors.</p>
            </div>

            {/* Menu Selection */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-deep-brown/10 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-rich-gold/20 text-deep-brown rounded-lg"><ChefHat className="w-5 h-5" /></div>
                    <h3 className="text-lg font-heading font-bold text-deep-brown">Catering Selection</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label className="block text-xs font-bold text-deep-brown/60 uppercase tracking-widest mb-3">Estimated Guests</label>
                        <input
                            type="number"
                            value={guestCount}
                            onChange={(e) => {
                                setGuestCount(Number(e.target.value));
                                updateBooking('guests', Number(e.target.value));
                            }}
                            className="w-full bg-deep-brown/5 border border-deep-brown/10 rounded-xl px-4 py-3 font-body font-bold text-deep-brown focus:ring-2 focus:ring-rich-gold outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-deep-brown/60 uppercase tracking-widest mb-3">Menu Type</label>
                        <div className="flex bg-deep-brown/5 p-1 rounded-xl">
                            <button
                                onClick={() => handleMenuTypeChange('Vegetarian')}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-bold tracking-wide transition-all ${data.menu.type === 'Vegetarian' ? 'bg-white shadow text-green-700' : 'text-deep-brown/60 hover:text-deep-brown'}`}
                            >
                                Vegetarian
                            </button>
                            <button
                                onClick={() => handleMenuTypeChange('Non-Vegetarian')}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-bold tracking-wide transition-all ${data.menu.type === 'Non-Vegetarian' ? 'bg-white shadow text-red-700' : 'text-deep-brown/60 hover:text-deep-brown'}`}
                            >
                                Non-Vegetarian
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {cuisineOptions.map(cuisine => {
                        const isSelected = data.menu.cuisine === cuisine.name;
                        const price = data.menu.type === 'Vegetarian' ? cuisine.veg : cuisine.nonVeg;
                        return (
                            <div
                                key={cuisine.id}
                                onClick={() => handleCuisineSelect(cuisine)}
                                className={`p-4 border-2 rounded-2xl cursor-pointer transition-all ${isSelected ? 'border-rich-gold bg-rich-gold/5' : 'border-deep-brown/10 hover:border-rich-gold/30'}`}
                            >
                                <h4 className="font-heading font-bold text-deep-brown mb-1">{cuisine.name}</h4>
                                <span className="text-sm font-body font-semibold text-rich-gold">₹{price}/plate</span>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Vendor Selection */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-deep-brown/10 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-rich-gold/20 text-deep-brown rounded-lg"><Sparkles className="w-5 h-5" /></div>
                    <h3 className="text-lg font-heading font-bold text-deep-brown">Assign Vendors</h3>
                </div>

                <div className="space-y-6">
                    {vendorCategories.map(cat => (
                        <div key={cat.id} className="border-b border-deep-brown/5 pb-4 last:border-0">
                            <h4 className="flex items-center gap-2 text-sm font-bold text-deep-brown/60 uppercase tracking-wider mb-4">
                                <cat.icon className="w-4 h-4" /> {cat.name}
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
                                {cat.options.map(opt => {
                                    const isSelected = !!data.vendors.find(v => v.id === opt.id);
                                    return (
                                        <div
                                            key={opt.id}
                                            onClick={() => handleVendorToggle(opt)}
                                            className={`flex justify-between items-center p-4 border rounded-xl cursor-pointer transition-all ${isSelected ? 'bg-deep-brown text-ivory border-deep-brown' : 'border-deep-brown/10 hover:border-rich-gold/50 text-deep-brown'}`}
                                        >
                                            <span className="font-bold">{opt.name}</span>
                                            <span className={`text-sm ${isSelected ? 'text-rich-gold' : 'text-deep-brown/60'}`}>₹{opt.price.toLocaleString()}</span>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex justify-between md:pt-4">
                <button onClick={onPrev} className="px-8 py-3 rounded-full font-bold tracking-widest text-xs uppercase text-deep-brown/60 border-2 border-deep-brown/20 hover:bg-deep-brown hover:text-ivory transition-all">Back</button>
                <button
                    onClick={() => {
                        // Calculate Grand Total for Payment step
                        const baseCost = data.hall?.basePrice || 0;
                        const vendorsTotal = data.vendors.reduce((sum, v) => sum + v.price, 0);
                        const cateringTotal = (data.menu?.pricePerPlate || 0) * (data.guests || 0);
                        const grandTotal = baseCost + vendorsTotal + cateringTotal;
                        const tax = grandTotal * 0.18;
                        const finalAmount = grandTotal + tax;
                        localStorage.setItem('bookingTotal', finalAmount.toString());
                        onNext();
                    }}
                    disabled={!data.menu.cuisine}
                    className="px-8 py-3 rounded-full font-bold tracking-widest text-xs uppercase bg-rich-gold text-deep-brown shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all disabled:opacity-50 disabled:hover:translate-y-0"
                >
                    Proceed to Payment
                </button>
            </div>
        </div>
    );
};
