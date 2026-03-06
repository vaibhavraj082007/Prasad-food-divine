import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { motion, AnimatePresence } from 'framer-motion';
import { Store, CheckCircle2, ChevronRight, Palette, Sparkles, Music, Camera, ChefHat, Trash2, Clock } from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';

const VENDOR_DB = [
    { id: 'v1', category: 'Decoration', title: 'Premium Floral Mandap Decor', description: 'Complete stage setup with imported orchids and led backdrops.', price: 15000, icon: Palette },
    { id: 'v2', category: 'Decoration', title: 'Minimalist Boho Aesthetic', description: 'Pampas grass, warm fairy lights, and draped fabrics.', price: 8000, icon: Palette },
    { id: 'v3', category: 'Decoration', title: 'Royal Heritage Set', description: 'Heavy gold pillars, velvet drapes, and chandelier lighting.', price: 25000, icon: Palette },
    { id: 'v4', category: 'Cleaning', title: 'Pre/Post Event Deep Clean', description: 'Vacuum, sanitize, and complete floor buffing.', price: 4000, icon: Trash2 },
    { id: 'v5', category: 'Cleaning', title: 'Dedicated Restroom Attendants', description: '2 staff members ensuring cleanliness throughout the event.', price: 1500, icon: Sparkles },
    { id: 'v6', category: 'Waiters', title: 'Silver Service Team (10 pax)', description: 'Trained professional waiters in formal uniform.', price: 8000, icon: ChefHat },
    { id: 'v7', category: 'Waiters', title: 'Support Staff (5 pax)', description: 'Table clearance and basic serving assistance.', price: 3000, icon: ChefHat },
    { id: 'v8', category: 'DJ', title: 'Elite Corporate Audio Set', description: 'Subtle background music, high-quality Mics, and sound mixer.', price: 6000, icon: Music },
    { id: 'v9', category: 'DJ', title: 'Club-Level Baarat Setup', description: 'DJ, 4 Top Speakers, 2 Subwoofers, and moving head lights.', price: 18000, icon: Music },
    { id: 'v10', category: 'Catering', title: 'Live Chaat Counter', description: '3 dedicated stalls including Pani Puri, Tikki, and Pav Bhaji.', price: 12000, icon: Store },
    { id: 'v11', category: 'Catering', title: 'Premium Dessert Counter', description: 'Live Jalebi, Waffle station, and assorted premium ice creams.', price: 15000, icon: Store },
    { id: 'v12', category: 'Photography', title: 'Cinematic Drone Photography', description: '1 Drone pilot, 1 Candid Photographer, short film edit.', price: 35000, icon: Camera },
    { id: 'v13', category: 'Photography', title: 'Traditional Cover', description: '2 traditional videographers and 1 traditional photographer.', price: 15000, icon: Camera },
    { id: 'v14', category: 'DJ', title: 'Basic Sound System', description: '2 Speakers and 1 Mic for speeches and light music.', price: 3500, icon: Music },
    { id: 'v15', category: 'Waiters', title: 'VIP Platter Service (4 pax)', description: 'Exclusive servers for VIP/Bride-Groom tables.', price: 5000, icon: ChefHat },
];

export const AssignVendorsPage = () => {
    const [assignedVendors, setAssignedVendors] = useState(() => {
        const saved = localStorage.getItem('assignedWorkOrders');
        return saved ? JSON.parse(saved) : [];
    });
    const [activeCategory, setActiveCategory] = useState('All');

    useEffect(() => {
        const handleStorageChange = (e) => {
            if (e.key === 'assignedWorkOrders') {
                const newOrders = JSON.parse(e.newValue || '[]');

                // Compare to trigger toasts for newly completed tasks
                newOrders.forEach(newOrder => {
                    if (newOrder.status === 'Completed') {
                        const oldOrder = assignedVendors.find(v => v.id === newOrder.id);
                        if (!oldOrder || oldOrder.status !== 'Completed') {
                            toast.success(`Work Order: ${newOrder.vendorName} Completed!`, {
                                icon: '✅',
                                duration: 4000
                            });
                        }
                    }
                });
                setAssignedVendors(newOrders);
            }
        };

        const handleCustomEvent = () => {
            const saved = localStorage.getItem('assignedWorkOrders');
            if (saved) setAssignedVendors(JSON.parse(saved));
        };

        window.addEventListener('storage', handleStorageChange);
        window.addEventListener('workOrdersUpdated', handleCustomEvent);
        return () => {
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('workOrdersUpdated', handleCustomEvent);
        };
    }, [assignedVendors]);

    const categories = ['All', ...new Set(VENDOR_DB.map(v => v.category))];

    const toggleVendor = (vendor) => {
        setAssignedVendors(prev => {
            const exists = prev.find(v => v.id === vendor.id);
            let next;
            if (exists) {
                next = prev.filter(v => v.id !== vendor.id);
            } else {
                next = [...prev, { id: vendor.id, vendorName: vendor.title, category: vendor.category, status: 'Pending' }];
            }
            localStorage.setItem('assignedWorkOrders', JSON.stringify(next));
            window.dispatchEvent(new Event('workOrdersUpdated')); // Custom event for same-tab updates
            return next;
        });
    };

    const filteredVendors = activeCategory === 'All'
        ? VENDOR_DB
        : VENDOR_DB.filter(v => v.category === activeCategory);

    return (
        <div className="min-h-screen text-deep-brown flex font-body">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)] max-h-screen overflow-hidden">
                <TopBar />
                <Toaster position="top-right" />
                <main className="flex-1 p-10 overflow-y-auto">
                    <div className="mb-10">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-white rounded-2xl border border-rich-gold/20 shadow-sm">
                                <Store className="w-6 h-6 text-rich-gold" />
                            </div>
                            <h1 className="text-4xl font-heading font-bold text-deep-brown tracking-tight">Assign Vendors</h1>
                        </div>
                        <p className="text-deep-brown/50 font-bold uppercase tracking-[0.2em] text-[10px] ml-16 font-body">
                            Select external partners for the upcoming event
                        </p>
                    </div>

                    {/* Category Filter */}
                    <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap border ${activeCategory === cat
                                    ? 'bg-rich-gold text-deep-brown border-deep-brown shadow-lg'
                                    : 'bg-white text-deep-brown/60 border-rich-gold/20 hover:border-rich-gold/50'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Vendor Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
                        <AnimatePresence>
                            {filteredVendors.map((vendor, index) => {
                                const assignedOrder = assignedVendors.find(v => v.id === vendor.id);
                                const isAssigned = !!assignedOrder;
                                const isCompleted = assignedOrder?.status === 'Completed';

                                return (
                                    <motion.div
                                        key={vendor.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.2, delay: index * 0.03 }}
                                        className={`p-6 rounded-[2rem] bg-white transition-all duration-300 relative overflow-hidden group border-2 ${isAssigned
                                            ? isCompleted ? 'border-emerald-500 shadow-xl shadow-emerald-500/10' : 'border-rich-gold shadow-lg shadow-rich-gold/10'
                                            : 'border-rich-gold/10 hover:border-rich-gold/30 hover:shadow-xl'
                                            }`}
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div className={`p-3 rounded-2xl ${isAssigned ? (isCompleted ? 'bg-emerald-50' : 'bg-rich-gold/10') : 'bg-gray-50 group-hover:bg-rich-gold/5'} transition-colors`}>
                                                <vendor.icon className={`h-5 w-5 ${isAssigned ? (isCompleted ? 'text-emerald-500' : 'text-rich-gold') : 'text-deep-brown/40 group-hover:text-rich-gold'}`} />
                                            </div>
                                            <span className="text-[10px] font-bold text-deep-brown/40 uppercase tracking-widest px-3 py-1 bg-gray-50 rounded-full">
                                                {vendor.category}
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-heading font-bold text-deep-brown mb-2 leading-tight">
                                            {vendor.title}
                                        </h3>
                                        <p className="text-xs text-deep-brown/60 font-medium mb-6 leading-relaxed line-clamp-2">
                                            {vendor.description}
                                        </p>

                                        <div className="flex items-center justify-between mt-auto">
                                            <div>
                                                <p className="text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-0.5">Price Per Day</p>
                                                <p className="text-lg font-heading font-bold text-deep-brown">
                                                    ₹{vendor.price.toLocaleString('en-IN')}
                                                </p>
                                            </div>

                                            <button
                                                onClick={() => toggleVendor(vendor)}
                                                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${isAssigned
                                                    ? isCompleted
                                                        ? 'bg-emerald-500 text-white border border-emerald-600 shadow-lg shadow-emerald-500/20'
                                                        : 'bg-gray-100 text-gray-500 border border-gray-300'
                                                    : 'bg-rich-gold text-deep-brown hover:bg-deep-brown hover:text-ivory w-28 justify-center'
                                                    }`}
                                            >
                                                {isAssigned ? (
                                                    isCompleted ? (
                                                        <>
                                                            <CheckCircle2 className="w-4 h-4" /> Completed
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Clock className="w-4 h-4 text-gray-500" /> In Progress
                                                        </>
                                                    )
                                                ) : (
                                                    'Assign'
                                                )}
                                            </button>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>

                </main>
            </div>
        </div>
    );
};
