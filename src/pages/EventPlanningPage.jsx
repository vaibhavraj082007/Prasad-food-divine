import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { MenuPlanner } from '../components/events/MenuPlanner';
import { VendorAssignment } from '../components/events/VendorAssignment';
import { ExecutionTracker } from '../components/events/ExecutionTracker';
import { FloatingPetals } from '../components/FloatingPetals';
import { Utensils, Briefcase, ClipboardList, Save, ArrowLeft, Calendar as CalendarIcon, MapPin, IndianRupee } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Toaster, toast } from 'react-hot-toast';

export const EventPlanningPage = () => {
    const { bookingId } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('menu'); // menu, vendors, execution
    const [booking, setBooking] = useState(null);
    const [planningData, setPlanningData] = useState({
        menu_package: 'Veg',
        menu_details: { starters: [], main_course: [], desserts: [] },
        per_plate_cost: 800,
        addon_services: [],
        execution_checklist: [
            { item: "Hall Decoration Complete", completed: false },
            { item: "Catering Ready", completed: false },
            { item: "Guest Welcome Active", completed: false }
        ]
    });
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        fetchData();
    }, [bookingId]);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            // 1. Fetch Booking Details
            const { data: bookingData, error: bookingError } = await supabase
                .from('bookings')
                .select('*, leads(name, phone)')
                .eq('id', bookingId)
                .single();

            if (bookingError) throw bookingError;
            setBooking(bookingData);

            // 2. Fetch Planning Data if exists
            const { data: planData, error: planError } = await supabase
                .from('event_planning')
                .select('*')
                .eq('booking_id', bookingId)
                .single();

            if (planData) {
                setPlanningData(planData);
            } else if (planError && planError.code !== 'PGRST116') {
                throw planError;
            }
        } catch (error) {
            console.error('Error fetching data:', error);
            toast.error('Failed to load event details.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdate = (newData) => {
        setPlanningData(newData);
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const { error } = await supabase
                .from('event_planning')
                .upsert({
                    booking_id: bookingId,
                    ...planningData,
                    updated_at: new Date().toISOString()
                }, { onConflict: 'booking_id' });

            if (error) throw error;
            toast.success('Event plan saved successfully!');
        } catch (error) {
            console.error('Error saving plan:', error);
            toast.error('Failed to save changes.');
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-ivory">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-deep-brown"></div>
            </div>
        );
    }

    const tabs = [
        { id: 'menu', label: 'Menu Planner', icon: Utensils },
        { id: 'vendors', label: 'Vendors & Add-ons', icon: Briefcase },
        { id: 'execution', label: 'Live Tracker', icon: ClipboardList },
    ];

    return (
        <div className="min-h-screen text-deep-brown flex">
            <Toaster position="top-right" />
            <Sidebar />

            <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)]">
                <TopBar />

                <main className="flex-1 p-8 overflow-y-auto">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => navigate('/bookings')}
                                className="p-3 bg-white hover:bg-ivory rounded-2xl shadow-sm border border-rich-gold/20 text-deep-brown transition-all"
                            >
                                <ArrowLeft className="w-5 h-5" />
                            </button>
                            <div>
                                <h1 className="text-3xl font-heading font-bold flex items-center gap-3">
                                    Event Planning: <span className="text-rich-gold">{booking?.event_name}</span>
                                </h1>
                                <div className="flex items-center gap-4 mt-1 text-xs text-gray-500 font-medium">
                                    <span className="flex items-center gap-1"><CalendarIcon className="w-3 h-3" /> {new Date(booking?.event_date).toLocaleDateString()}</span>
                                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {booking?.hall_name}</span>
                                    <span className="text-deep-brown/40">•</span>
                                    <span>{booking?.leads?.name} ({booking?.leads?.phone})</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={() => navigate(`/billing/${bookingId}`)}
                                className="bg-white text-deep-brown border border-rich-gold/20 px-6 py-3 rounded-2xl font-bold shadow-md hover:shadow-lg hover:-translate-y-1 transition-all flex items-center gap-2"
                            >
                                <IndianRupee className="w-5 h-5 text-rich-gold" />
                                View Finance
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={isSaving}
                                className="bg-deep-brown text-white px-8 py-3 rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-2 disabled:opacity-50"
                            >
                                {isSaving ? <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white" /> : <Save className="w-5 h-5" />}
                                Save Changes
                            </button>
                        </div>
                    </div>

                    <div className="max-w-5xl">
                        {/* Tabs */}
                        <div className="flex gap-2 p-1.5 bg-white/40 backdrop-blur-md rounded-2xl border border-rich-gold/10 mb-8 max-w-2xl">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex-1 flex items-center justify-center gap-3 py-3 px-6 rounded-xl text-sm font-bold transition-all ${isActive
                                            ? 'bg-white shadow-lg text-deep-brown ring-1 ring-rich-gold/20'
                                            : 'text-deep-brown/50 hover:text-deep-brown'
                                            }`}
                                    >
                                        <Icon className={`w-5 h-5 ${isActive ? 'text-rich-gold' : 'text-gray-300'}`} />
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Tab Content */}
                        <div className="min-h-[500px]">
                            {activeTab === 'menu' && (
                                <MenuPlanner
                                    data={planningData}
                                    onUpdate={handleUpdate}
                                    guestCount={booking?.guest_count}
                                />
                            )}
                            {activeTab === 'vendors' && (
                                <VendorAssignment
                                    data={planningData}
                                    onUpdate={handleUpdate}
                                />
                            )}
                            {activeTab === 'execution' && (
                                <ExecutionTracker
                                    data={planningData}
                                    onUpdate={handleUpdate}
                                />
                            )}
                        </div>
                    </div>
                </main>
            </div>

            <div className="opacity-10 fixed inset-0 pointer-events-none z-0">
                <FloatingPetals />
            </div>
        </div>
    );
};
