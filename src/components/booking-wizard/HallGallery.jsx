import React, { useState, useEffect } from 'react';
import { Users, Building, ShieldCheck, AlertCircle, XCircle, Calendar } from 'lucide-react';

export const HallGallery = ({ data, eventDate, onSelect }) => {
    const [selectedDate, setSelectedDate] = useState(eventDate || '');
    const [blockedDates, setBlockedDates] = useState([]);
    const [globalAvailability, setGlobalAvailability] = useState({});

    useEffect(() => {
        const fetchAvailability = () => {
            const saved = localStorage.getItem('adminBlockedDates');
            if (saved) setBlockedDates(JSON.parse(saved));

            const globalData = localStorage.getItem('globalAvailabilityData');
            if (globalData) setGlobalAvailability(JSON.parse(globalData));
        };

        fetchAvailability();
        window.addEventListener('globalAvailabilityUpdated', fetchAvailability);

        return () => window.removeEventListener('globalAvailabilityUpdated', fetchAvailability);
    }, []);

    const masterBookings = [
        { hall_id: 'navi', event_date: '2026-03-05', status: 'Booked' },
        { hall_id: 'thane', event_date: '2026-03-08', status: 'Booked' },
        { hall_id: 'kalyan', event_date: '2026-03-15', status: 'Moderate' },
        { hall_id: 'borivali', event_date: '2026-03-20', status: 'Booked' },
        { hall_id: 'vashi', event_date: '2026-03-24', status: 'Booked' },
        { hall_id: 'chembur', event_date: '2026-03-29', status: 'Booked' },
    ];

    const branchNameMap = {
        'kalyan': 'Kalyan Grand',
        'thane': 'Thane Palace',
        'navi': 'Navi Mumbai',
        'borivali': 'Borivali Heights',
        'vashi': 'Vashi Emerald',
        'chembur': 'Chembur Classic'
    };

    const getDynamicStatus = (hallId) => {
        const branchName = branchNameMap[hallId];
        const customRules = globalAvailability[branchName];

        // 1. Check Owner Manual Overrides First
        if (customRules && customRules.status !== 'AVAILABLE') {
            if (customRules.untilDate) {
                const overrideEndDateStr = new Date(customRules.untilDate).toISOString().split('T')[0];
                if (selectedDate && selectedDate <= overrideEndDateStr) {
                    return customRules.status; // 'BOOKED' or 'MAINTENANCE'
                }
            } else {
                return customRules.status;
            }
        }

        // 2. Check Standard Date Logic
        if (!selectedDate) return 'Available';
        if (blockedDates.includes(selectedDate)) return 'Booked';

        const booking = masterBookings.find(b => b.event_date === selectedDate && b.hall_id === hallId);
        if (booking) return booking.status;

        return 'Available';
    };

    const halls = [
        { id: 'kalyan', name: 'Grand Regency Palace', capacity: '1000 - 1500', basePrice: 150000, status: getDynamicStatus('kalyan'), image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800' },
        { id: 'thane', name: 'Imperial Gold Suite', capacity: '800 - 1200', basePrice: 120000, status: getDynamicStatus('thane'), image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800' },
        { id: 'navi', name: 'Mahogany Majestic', capacity: '1500 - 2000', basePrice: 180000, status: getDynamicStatus('navi'), image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800' },
        { id: 'borivali', name: 'Celestial Ivory Hall', capacity: '500 - 800', basePrice: 90000, status: getDynamicStatus('borivali'), image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800' },
        { id: 'vashi', name: 'The Golden Leaf', capacity: '400 - 600', basePrice: 80000, status: getDynamicStatus('vashi'), image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800' },
        { id: 'chembur', name: 'Palace of Divine', capacity: '600 - 1000', basePrice: 100000, status: getDynamicStatus('chembur'), image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800' },
    ];

    const getStatusIcon = (status) => {
        switch (status.toUpperCase()) {
            case 'AVAILABLE': return <ShieldCheck className="w-4 h-4" />;
            case 'MODERATE': return <AlertCircle className="w-4 h-4" />;
            case 'BOOKED':
            case 'MAINTENANCE': return <XCircle className="w-4 h-4" />;
            default: return null;
        }
    };

    const getStatusStyles = (status) => {
        switch (status.toUpperCase()) {
            case 'AVAILABLE': return 'bg-green-100 text-green-800 border-green-200 shadow-[0_0_15px_rgba(34,197,94,0.4)]';
            case 'MODERATE': return 'bg-orange-100 text-orange-800 border-orange-200 shadow-[0_0_15px_rgba(249,115,22,0.4)]';
            case 'MAINTENANCE': return 'bg-amber-100 text-amber-800 border-amber-200 shadow-[0_0_15px_rgba(251,191,36,0.4)]';
            case 'BOOKED': return 'bg-red-100 text-red-800 border-red-200 shadow-[0_0_15px_rgba(239,68,68,0.4)]';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="animate-[fadeIn_0.5s_ease-out]">
            <div className="mb-8">
                <h2 className="text-2xl font-heading font-bold text-deep-brown mb-2">Select Banquet Hall</h2>
                <p className="text-sm font-body text-deep-brown/60 mb-6">Choose an available hall for the required date to begin booking.</p>

                <div className="max-w-md bg-white p-4 rounded-2xl border-2 border-rich-gold/20 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-rich-gold/10 rounded-xl">
                        <Calendar className="w-5 h-5 text-rich-gold" />
                    </div>
                    <div className="flex-1">
                        <label className="block text-xs font-bold text-deep-brown/60 uppercase tracking-widest mb-1">Event Date</label>
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="w-full bg-transparent text-deep-brown font-bold outline-none"
                            required
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {halls.map((hall) => {
                    const isAvailable = hall.status.toUpperCase() === 'AVAILABLE';
                    const isSelected = data?.id === hall.id;

                    return (
                        <div
                            key={hall.id}
                            onClick={() => {
                                if (isAvailable) {
                                    if (!selectedDate) {
                                        alert("Please select an Event Date first.");
                                        return;
                                    }
                                    onSelect(hall, selectedDate);
                                }
                            }}
                            className={`
                                relative rounded-2xl border-2 transition-all duration-300 overflow-hidden flex flex-col group
                                ${isAvailable ? 'cursor-pointer hover:-translate-y-2' : 'cursor-not-allowed opacity-85'}
                                ${isSelected ? 'border-rich-gold shadow-[0_10px_40px_rgba(212,175,55,0.2)]' : 'border-deep-brown/10 bg-white hover:border-rich-gold/40 hover:shadow-2xl'}
                            `}
                        >
                            {/* Image Section */}
                            <div className="relative w-full h-56 overflow-hidden">
                                <img
                                    src={hall.image}
                                    alt={hall.name}
                                    className={`w-full h-full object-cover transition-transform duration-700 ${isAvailable && !isSelected ? 'group-hover:scale-105' : ''}`}
                                />
                                {/* Overlay Gradient for better text readability if needed later, or just aesthetic */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                                {/* Absolutely Positioned Badge */}
                                <div className={`absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider backdrop-blur-md ${getStatusStyles(hall.status)}`}>
                                    {getStatusIcon(hall.status)}
                                    {hall.status === 'Moderate' ? 'Almost Booked' : hall.status}
                                </div>

                                {/* Building Icon Overlap */}
                                <div className={`absolute -bottom-6 left-6 p-4 rounded-2xl shadow-xl backdrop-blur-md border border-white/20 z-10 
                                    ${isSelected ? 'bg-rich-gold text-deep-brown' : 'bg-white/90 text-deep-brown'}`}>
                                    <Building className="w-6 h-6" />
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className={`p-6 pt-10 flex-1 flex flex-col ${isSelected ? 'bg-rich-gold/5' : ''}`}>
                                <h3 className="text-xl font-heading font-bold text-deep-brown mb-4">{hall.name}</h3>

                                <div className="space-y-3 mb-6 flex-1">
                                    <div className="flex items-center gap-3 text-sm text-deep-brown/80 font-body">
                                        <div className="p-2 bg-deep-brown/5 rounded-lg"><Users className="w-4 h-4 text-rich-gold" /></div>
                                        <span>Capacity: <strong className="text-deep-brown">{hall.capacity}</strong> pax</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-deep-brown/80 font-body">
                                        <div className="p-2 bg-deep-brown/5 rounded-lg"><span className="font-bold text-rich-gold text-xs tracking-widest">BASE</span></div>
                                        <span className="font-bold text-lg text-deep-brown">₹{hall.basePrice.toLocaleString()}<span className="text-xs text-deep-brown/50 font-normal">/day</span></span>
                                    </div>
                                </div>

                                {isAvailable && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation(); // Avoid double trigger if both button and div have handlers
                                            if (!selectedDate) {
                                                alert("Please select an Event Date first.");
                                                return;
                                            }
                                            onSelect(hall, selectedDate);
                                        }}
                                        className={`w-full py-4 mt-auto rounded-xl font-bold tracking-widest text-xs uppercase transition-all shadow-md
                                            ${isSelected ? 'bg-deep-brown text-rich-gold shadow-gold hover:bg-black' : 'bg-rich-gold/10 text-deep-brown hover:bg-rich-gold hover:shadow-gold'}`}
                                    >
                                        {isSelected ? 'SELECTED FOR EVENT' : 'Select Hall'}
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
