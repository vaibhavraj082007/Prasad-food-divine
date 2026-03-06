import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { CalendarView } from '../components/bookings/CalendarView';
import { AddBookingModal } from '../components/bookings/AddBookingModal';
import { DayViewPopup } from '../components/bookings/DayViewPopup';
import { FloatingPetals } from '../components/FloatingPetals';
import { Plus } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Toaster, toast } from 'react-hot-toast';
import { LoadingSpinner } from '../components/common/LoadingStates';
import { useAuth } from '../context/AuthContext';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

export const BookingsPage = () => {
    const { role: userRole, loading } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [dayPopupDate, setDayPopupDate] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentBranch, setCurrentBranch] = useState('All Branches');

    const [blockedDates, setBlockedDates] = useState(() => {
        const saved = localStorage.getItem('adminBlockedDates');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('adminBlockedDates', JSON.stringify(blockedDates));
    }, [blockedDates]);

    const staticBookings = [
        { id: 'sb-1', event_name: 'Kapoor Wedding', event_date: '2026-03-05', hall_name: 'Navi Mumbai Majestic', status: 'Confirmed' },
        { id: 'sb-2', event_name: 'Corporate Gala', event_date: '2026-03-08', hall_name: 'Thane Palace', status: 'Confirmed' },
        { id: 'sb-3', event_name: 'Iyer Engagement', event_date: '2026-03-15', hall_name: 'Kalyan Grand', status: 'Pending' },
        { id: 'sb-4', event_name: 'Malhotra Reception', event_date: '2026-03-20', hall_name: 'Borivali Heights', status: 'Confirmed' },
        { id: 'sb-5', event_name: 'Saira Banu Anniversary', event_date: '2026-03-24', hall_name: 'Vashi Emerald', status: 'Confirmed' },
        { id: 'sb-6', event_name: 'Deshmukh Sangeet', event_date: '2026-03-29', hall_name: 'Chembur Classic', status: 'Confirmed' },
    ];

    useEffect(() => {
        if (!loading) fetchBookings();
    }, [currentBranch, loading]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <LoadingSpinner label="Synchronizing your luxury calendar..." />
        </div>
    );

    const fetchBookings = async () => {
        setIsLoading(true);
        try {
            let query = supabase.from('bookings').select('*').order('event_date', { ascending: true });

            if (currentBranch !== 'All Branches') {
                query = query.eq('branch', currentBranch);
            }

            const { data, error } = await query;

            if (error) {
                console.warn('DB Fetch failed, falling back to static data');
                setBookings(staticBookings);
            } else {
                setBookings([...(data || []), ...staticBookings]);
            }
        } catch (error) {
            console.error('Error fetching bookings:', error);
            toast.error('Sync failed, viewing local data.');
            setBookings(staticBookings);
        } finally {
            setIsLoading(false);
        }
    };

    const handleBranchChange = (branch) => {
        setCurrentBranch(branch);
    };

    const handleBookingAdded = (newBooking) => {
        setBookings(prev => [...prev, newBooking]);
        fetchBookings();
    };

    const handleDeleteBooking = async (bookingId) => {
        try {
            const { error } = await supabase
                .from('bookings')
                .delete()
                .eq('id', bookingId);

            if (error) throw error;
            setBookings(prev => prev.filter(b => b.id !== bookingId));
            toast.success('Event de-synchronized successfully.');
            setDayPopupDate(null);
        } catch (error) {
            console.error('Error deleting booking:', error);
            toast.error('Failed to cancel event.');
        }
    };

    const getCalendarEvents = () => {
        const events = [...bookings];
        blockedDates.forEach(date => {
            events.push({
                id: `blocked-${date}`,
                event_name: 'Blocked for Maintenance',
                event_date: date,
                hall_name: 'All Halls',
                status: 'Blocked'
            });
        });
        return events;
    };

    const handleDateClick = (dateStr) => {
        if (userRole === 'owner' || userRole === 'manager' || userRole === 'admin') {
            const dateBookings = getCalendarEvents().filter(b => b.event_date === dateStr);
            if (dateBookings.length === 0) {
                if (window.confirm("Block Date for Maintenance/Private Event?")) {
                    setBlockedDates(prev => [...prev, dateStr]);
                    toast.success('Date blocked successfully.');
                    return;
                }
            } else if (dateBookings.length === 1 && dateBookings[0].status === 'Blocked') {
                if (window.confirm("Unblock this date?")) {
                    setBlockedDates(prev => prev.filter(d => d !== dateStr));
                    toast.success('Date unblocked.');
                    return;
                }
            }
        }
        setDayPopupDate(dateStr);
    };

    return (
        <ErrorBoundary>
            <div className="min-h-screen text-deep-brown selection:bg-rich-gold/20 flex">
                <Toaster position="top-right" />

                <Sidebar />

                <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)] overflow-hidden">
                    <TopBar
                        currentBranch={currentBranch}
                        onBranchChange={handleBranchChange}
                        userRole={userRole}
                    />

                    <main className="flex-1 p-10 flex flex-col h-[calc(100vh-5rem)]">
                        <div className="flex justify-between items-center mb-10">
                            <div className="flex items-center gap-4">
                                <div className="w-2 h-10 bg-rich-gold rounded-full" />
                                <div>
                                    <h1 className="text-4xl font-heading font-bold text-deep-brown uppercase tracking-tight">Booking Matrix</h1>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mt-2 ml-1">Orchestrating premium venue availability & confirmed events.</p>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="px-8 py-4 bg-rich-gold text-deep-brown rounded-2xl font-bold text-[10px] uppercase tracking-[0.3em] shadow-2xl shadow-deep-brown/20 hover:bg-deep-brown hover:text-ivory hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 border border-rich-gold/20"
                            >
                                <Plus className="w-4 h-4" /> Secure Slot
                            </button>
                        </div>

                        <div className="flex-1 overflow-hidden relative bg-white border border-rich-gold/10 rounded-[3rem] shadow-2xl shadow-deep-brown/[0.03] overflow-y-auto p-8">
                            {isLoading ? (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <LoadingSpinner label="Visualizing the timeline..." />
                                </div>
                            ) : (
                                <CalendarView
                                    bookings={getCalendarEvents()}
                                    onDateClick={handleDateClick}
                                />
                            )}
                        </div>
                    </main>
                </div>

                <AddBookingModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onBookingAdded={handleBookingAdded}
                />

                <DayViewPopup
                    date={dayPopupDate}
                    bookings={bookings.filter(b => b.event_date === dayPopupDate) || []}
                    onClose={() => setDayPopupDate(null)}
                    onDelete={handleDeleteBooking}
                />
            </div>
        </ErrorBoundary>
    );
};
