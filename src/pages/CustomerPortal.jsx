import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FloatingPetals } from '../components/FloatingPetals';
import { BookingWizard } from '../components/booking-wizard/BookingWizard';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Menu, X, Sparkles, User, LogOut, ClipboardList, CalendarClock, IndianRupee, Users, ShieldCheck, Clock, Send, PhoneCall } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Toaster, toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export const CustomerPortal = () => {
    const { bookingId } = useParams();
    const navigate = useNavigate();
    const { logout, isApproved, pendingApproval } = useAuth();
    const [showHub, setShowHub] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [chatInput, setChatInput] = useState('');
    const [externalStep, setExternalStep] = useState(null);
    const [localBooking, setLocalBooking] = useState(null);
    const [data, setData] = useState({
        booking: null,
        planning: null,
        payments: []
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (showHub) {
            const saved = localStorage.getItem('savedBookingData');
            if (saved) {
                try {
                    setLocalBooking(JSON.parse(saved));
                } catch (e) { }
            }
        }
    }, [showHub]);

    useEffect(() => {
        fetchPortalData();
    }, [bookingId]);

    const [dbError, setDbError] = useState(false);

    const fetchPortalData = async () => {
        if (!bookingId) {
            setIsLoading(false);
            return;
        }
        setIsLoading(true);
        setDbError(false);
        try {
            const [bookingRes, planningRes, paymentsRes] = await Promise.all([
                supabase.from('bookings').select('*, leads(name, phone)').eq('id', bookingId).single(),
                supabase.from('event_planning').select('*').eq('booking_id', bookingId).single(),
                supabase.from('payments').select('*').eq('booking_id', bookingId)
            ]);

            if (bookingRes.error || planningRes.error || paymentsRes.error) {
                throw new Error('Supabase Fetch Error');
            }

            setData({
                booking: bookingRes.data,
                planning: planningRes.data || null,
                payments: paymentsRes.data || []
            });
        } catch (error) {
            console.error('Error fetching portal data:', error);
            setDbError(true);
            toast.error('Connection Lost. Attempting to reconnect to live servers...', {
                icon: '📶',
                duration: 5000
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleQuickAction = (step) => {
        if (step === 'call') {
            toast('Calling Branch Manager...', { icon: '📞', duration: 3000 });
        } else if (step === 'reset') {
            // Explicit Force reset for new booking
            localStorage.clear();
            localStorage.setItem('bookingStep', '1');
            setExternalStep(1);
            setIsChatOpen(false);
            toast.success('System Reset. Starting Fresh...', { icon: '✨' });
            setTimeout(() => window.location.reload(), 500);
        } else if (step === 1) {
            // Force Hall Selection
            localStorage.removeItem('bookingStatus');
            localStorage.setItem('bookingStep', '1');
            setExternalStep(1);
            setIsChatOpen(false);
            toast.success('Opening Hall Selection...', { icon: '🏨' });
            setTimeout(() => setExternalStep(null), 100);
        } else {
            setExternalStep(step);
            setTimeout(() => setExternalStep(null), 100);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    // Celebration Hub Helpers
    const getDaysRemaining = () => {
        if (!localBooking?.eventDate) return null;
        const target = new Date(localBooking.eventDate);
        const today = new Date();
        const diff = target - today;
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
    };

    const daysRemaining = getDaysRemaining();

    // Financial Calculations
    const perPlate = data.planning?.per_plate_cost || 800;
    const guestCount = data.booking?.guest_count || 0;
    const foodTotal = perPlate * guestCount;
    const addOnsTotal = (data.planning?.addon_services || []).reduce((sum, s) => sum + 5000, 0);
    const totalAmount = (foodTotal + addOnsTotal) * 1.18;
    const totalPaid = (data.payments?.reduce((sum, p) => sum + p.amount, 0) || 0) + (data.booking?.advance_amount || 0);
    const balanceDue = totalAmount - totalPaid;

    if (dbError && !data.booking) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-ivory p-8 text-center">
                <WifiOff className="w-12 h-12 text-rich-gold/40 mb-6" />
                <h2 className="text-2xl font-heading font-bold text-deep-brown mb-2">Aesthetics Interrupted</h2>
                <p className="text-sm font-body text-deep-brown/60 mb-8 max-w-xs">Connecting to live servers for total synchronization... This usually takes a moment.</p>
                <button
                    onClick={fetchPortalData}
                    className="px-8 py-3 bg-rich-gold text-deep-brown rounded-full font-bold text-[10px] uppercase tracking-widest shadow-lg hover:-translate-y-1 transition-all"
                >
                    Retry Connection
                </button>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-ivory">
                <motion.div
                    animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="flex flex-col items-center gap-4"
                >
                    <div className="w-16 h-16 border-4 border-rich-gold/20 border-t-rich-gold rounded-full animate-spin"></div>
                    <p className="text-[10px] font-bold text-deep-brown uppercase tracking-[0.4em] animate-pulse">
                        {dbError ? "Connecting to live servers..." : "Syncing Portal..."}
                    </p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-ivory text-deep-brown font-body relative overflow-x-hidden selection:bg-rich-gold/20">
            <Toaster position="top-right" />
            <FloatingPetals />

            {/* Luxury Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-8 md:px-16 flex justify-between items-center transition-all bg-white/60 backdrop-blur-2xl border-b border-rich-gold/10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-deep-brown rounded-full flex items-center justify-center shadow-2xl border border-rich-gold/30">
                        <span className="text-rich-gold font-heading font-bold text-lg">P</span>
                    </div>
                    <span className="font-heading font-bold text-xl tracking-tight uppercase">PRASAD FOOD <span className="text-rich-gold">DIVINE</span></span>
                </div>
                <div className="flex items-center gap-4 sm:gap-8">
                    <button
                        onClick={() => setShowHub(true)}
                        className="flex items-center gap-3 px-5 py-2.5 bg-rich-gold text-deep-brown rounded-full font-bold shadow-lg hover:-translate-y-1 transition-all"
                    >
                        <ClipboardList className="w-5 h-5" />
                        <span className="hidden md:inline text-xs uppercase tracking-widest">My Celebration Hub</span>
                    </button>
                    <div className="hidden lg:flex items-center gap-4 px-5 py-2.5 bg-white/80 rounded-2xl border border-rich-gold/10 shadow-sm">
                        <User className="w-4 h-4 text-rich-gold" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{data.booking?.leads?.name || 'Customer'}</span>
                    </div>
                    <button onClick={handleLogout} className="p-3 bg-white/80 rounded-full border border-rich-gold/10 shadow-sm hover:bg-ivory hover:text-red-600 transition-all text-deep-brown duration-300">
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-8 pt-40 pb-40 relative z-10 w-full">
                <div className="mb-12">
                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-deep-brown mb-4">Your Grand Celebration</h1>
                    <p className="font-body text-deep-brown/60 text-sm md:text-base font-medium max-w-2xl">
                        Welcome to your personal portal. Finalize your hall, select your divine menu, choose your elite vendors, and securely manage your payments.
                    </p>
                </div>

                <BookingWizard isCustomerPortal={true} externalStep={externalStep} />

                {/* Prasad Divine AI WhatsApp Button */}
                <motion.button
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsChatOpen(!isChatOpen)}
                    className="fixed bottom-10 right-8 md:right-12 z-50 flex items-center gap-3 px-6 py-4 bg-[#25D366] text-white rounded-full shadow-2xl font-bold tracking-wide group"
                >
                    <div className="relative flex items-center justify-center">
                        <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
                        {!isChatOpen && <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-[#25D366] animate-ping" />}
                    </div>
                    <span className="hidden md:inline">Chat with Prasad Divine AI</span>
                    <span className="md:hidden">AI Chat</span>
                </motion.button>

                {/* Prasad Divine AI Chat Window */}
                <AnimatePresence>
                    {isChatOpen && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="fixed bottom-28 right-8 md:right-12 w-[340px] h-[500px] bg-white rounded-3xl shadow-2xl overflow-hidden z-50 border border-deep-brown/10 flex flex-col"
                        >
                            {/* Chat Header */}
                            <div className="bg-[#075e54] text-white p-4 flex items-center justify-between shadow-md z-10">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold text-lg border border-white/30 text-white">P</div>
                                    <div>
                                        <h4 className="font-bold text-sm tracking-wide">Prasad Divine AI</h4>
                                        <p className="text-[10px] text-white/80 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Online</p>
                                    </div>
                                </div>
                                <button onClick={() => setIsChatOpen(false)} className="text-white/80 hover:text-white transition-colors"><X className="w-6 h-6" /></button>
                            </div>

                            {/* Chat Flow */}
                            <div className="p-4 bg-[#e5ddd5] flex-1 overflow-y-auto space-y-4 shadow-inner relative" style={{ backgroundImage: 'url("https://w0.peakpx.com/wallpaper/744/547/HD-wallpaper-whatsapp-bg-pattren.jpg")', backgroundBlendMode: 'overlay', backgroundSize: 'cover' }}>
                                {/* AI Greeting */}
                                <div className="flex gap-2">
                                    <div className="w-8 h-8 rounded-full bg-white text-deep-brown flex flex-col items-center justify-center font-bold shrink-0 shadow-sm border border-deep-brown/10 mt-1">
                                        P
                                    </div>
                                    <div className="bg-white p-3 rounded-2xl rounded-tl-none text-sm text-deep-brown shadow-sm w-[85%] relative">
                                        Namaste! I am Prasad Divine, your personal celebration assistant. How may I help you today?
                                        <div className="text-[9px] text-right text-deep-brown/40 mt-1 font-medium">Just now</div>
                                    </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="flex flex-col gap-2 pl-10 pr-2 pb-2">
                                    <button onClick={() => handleQuickAction('reset')} className="bg-white text-xs p-3 rounded-xl text-left border-2 border-red-100 hover:bg-red-50 text-red-600 transition-colors shadow-sm font-bold flex items-center gap-2">
                                        ✨ Start New Booking
                                    </button>
                                    <button onClick={() => handleQuickAction(1)} className="bg-white text-xs p-3 rounded-xl text-left border border-deep-brown/10 hover:bg-rich-gold/10 text-deep-brown transition-colors shadow-sm font-bold flex items-center gap-2">
                                        🏨 Book a Hall
                                    </button>
                                    <button onClick={() => handleQuickAction(2)} className="bg-white text-xs p-3 rounded-xl text-left border border-deep-brown/10 hover:bg-rich-gold/10 text-deep-brown transition-colors shadow-sm font-bold flex items-center gap-2">
                                        📸 Book Vendors
                                    </button>
                                    <button onClick={() => handleQuickAction(4)} className="bg-white text-xs p-3 rounded-xl text-left border border-deep-brown/10 hover:bg-rich-gold/10 text-deep-brown transition-colors shadow-sm font-bold flex items-center gap-2">
                                        💳 Payment Issues
                                    </button>
                                    <button onClick={() => handleQuickAction(5)} className="bg-white text-xs p-3 rounded-xl text-left border border-deep-brown/10 hover:bg-rich-gold/10 text-deep-brown transition-colors shadow-sm font-bold flex items-center gap-2">
                                        📅 Check Event Status
                                    </button>
                                    <button onClick={() => handleQuickAction('call')} className="bg-white text-xs p-3 rounded-xl text-left border border-deep-brown/10 hover:bg-rich-gold/10 text-deep-brown transition-colors shadow-sm font-bold flex items-center gap-2">
                                        📞 Speak to Branch Manager
                                    </button>
                                </div>
                            </div>

                            {/* Chat Input */}
                            <div className="p-3 bg-gray-100 flex items-center gap-2 border-t border-gray-200">
                                <input
                                    type="text"
                                    placeholder="Type your message here..."
                                    value={chatInput}
                                    onChange={(e) => setChatInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            setChatInput('');
                                            toast('Our AI is currently assisting other guests, please select an option above.', { icon: '🤖' });
                                        }
                                    }}
                                    className="flex-1 bg-white border border-gray-300 rounded-full px-4 py-3 text-sm focus:outline-none focus:border-[#075e54] shadow-inner text-deep-brown"
                                />
                                <button
                                    onClick={() => {
                                        setChatInput('');
                                        toast('Our AI is currently assisting other guests, please select an option above.', { icon: '🤖' });
                                    }}
                                    className="w-12 h-12 bg-[#075e54] text-white rounded-full flex items-center justify-center shrink-0 hover:bg-[#128c7e] transition-colors shadow-md"
                                >
                                    <Send className="w-5 h-5 ml-1 pr-0.5" />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <footer className="text-center pt-32 border-t border-rich-gold/5">
                    <p className="text-rich-gold font-heading text-xl italic opacity-80 tracking-wide">"Your celebration, our divine responsibility."</p>
                    <div className="mt-8 flex flex-col items-center gap-2">
                        <p className="text-[11px] font-bold text-deep-brown uppercase tracking-[0.5em]">PRASAD FOOD DIVINE</p>
                        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.3em]">Excellence in Hospitality & Banquet Management</p>
                    </div>
                </footer>
            </main>

            {/* Background Decor */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-rich-gold/5 rounded-full blur-[180px] translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-deep-brown/5 rounded-full blur-[150px] -translate-x-1/2 translate-y-1/2" />
            </div>

            {/* My Celebration Hub Modal */}
            <AnimatePresence>
                {showHub && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-ivory/90 backdrop-blur-sm flex justify-end"
                    >
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="w-full max-w-md bg-white h-full shadow-2xl border-l border-rich-gold/20 flex flex-col overflow-y-auto relative"
                        >
                            <div className="p-8 border-b border-deep-brown/10 sticky top-0 bg-white/90 backdrop-blur-md z-10 flex justify-between items-center">
                                <div>
                                    <h2 className="text-2xl font-heading font-bold text-deep-brown">My Celebration Hub</h2>
                                    <p className="text-xs font-body text-deep-brown/60 uppercase tracking-widest mt-1">Status & Summary</p>
                                </div>
                                <button onClick={() => setShowHub(false)} className="p-2 hover:bg-deep-brown/5 rounded-full transition-colors text-deep-brown/60 hover:text-deep-brown">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="p-8 space-y-8 flex-1">
                                {/* Booking Status */}
                                <div>
                                    <h3 className="text-sm font-heading font-bold text-deep-brown mb-4 uppercase tracking-widest border-b border-deep-brown/10 pb-2">Live Booking Status</h3>
                                    {isApproved ? (
                                        <div className="flex items-center gap-4 bg-green-50 p-4 rounded-2xl border border-green-200">
                                            <div className="p-3 bg-green-500 text-white rounded-xl shadow-lg"><ShieldCheck className="w-6 h-6" /></div>
                                            <div>
                                                <p className="font-bold text-green-900">Approved & Confirmed</p>
                                                <p className="text-xs text-green-700 mt-1">The Manager has approved your booking.</p>
                                            </div>
                                        </div>
                                    ) : pendingApproval ? (
                                        <div className="flex items-center gap-4 bg-amber-50 p-4 rounded-2xl border border-amber-200">
                                            <div className="p-3 bg-amber-500 text-white rounded-xl shadow-lg animate-pulse"><Clock className="w-6 h-6" /></div>
                                            <div>
                                                <p className="font-bold text-amber-900">Awaiting Approval</p>
                                                <p className="text-xs text-amber-700 mt-1">Pending Manager review for quotation.</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-200">
                                            <div className="p-3 bg-gray-400 text-white rounded-xl shadow-lg"><ClipboardList className="w-6 h-6" /></div>
                                            <div>
                                                <p className="font-bold text-gray-900">Draft Stage</p>
                                                <p className="text-xs text-gray-600 mt-1">Complete the wizard to request approval.</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Event Countdown */}
                                {isApproved && localBooking?.eventDate && daysRemaining !== null && (
                                    <div>
                                        <h3 className="text-sm font-heading font-bold text-deep-brown mb-4 uppercase tracking-widest border-b border-deep-brown/10 pb-2">Event Countdown</h3>
                                        <div className="bg-deep-brown text-ivory p-6 rounded-2xl relative overflow-hidden shadow-xl text-center">
                                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-rich-gold/20 blur-2xl rounded-full"></div>
                                            <CalendarClock className="w-8 h-8 mx-auto text-rich-gold mb-2" />
                                            <div className="font-heading font-bold text-5xl text-rich-gold tracking-tight">{daysRemaining > 0 ? daysRemaining : 0}</div>
                                            <div className="text-sm tracking-widest uppercase font-bold text-ivory/80 mt-1">Days to Go</div>
                                            <div className="text-xs text-ivory/50 mt-4 border-t border-ivory/10 pt-4">Your grand day is approaching!</div>
                                        </div>
                                    </div>
                                )}

                                {/* Financial Summary */}
                                <div>
                                    <h3 className="text-sm font-heading font-bold text-deep-brown mb-4 uppercase tracking-widest border-b border-deep-brown/10 pb-2">Financial Snapshot</h3>
                                    <div className="space-y-3 bg-ivory p-6 rounded-2xl border border-rich-gold/20">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-deep-brown/60">Grand Total</span>
                                            <span className="font-bold text-deep-brown">₹{((localBooking?.payment?.amountPaid || 0) + (localBooking?.payment?.pending || 0)).toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-deep-brown/60">Amount Paid</span>
                                            <span className="font-bold text-green-600">₹{(localBooking?.payment?.amountPaid || 0).toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between items-center pt-3 border-t border-deep-brown/10">
                                            <span className="font-bold text-deep-brown uppercase tracking-widest text-xs">Balance Due</span>
                                            <span className="font-bold text-rich-gold text-xl">₹{(localBooking?.payment?.pending || 0).toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Assigned Vendors */}
                                <div>
                                    <h3 className="text-sm font-heading font-bold text-deep-brown mb-4 uppercase tracking-widest border-b border-deep-brown/10 pb-2">Assigned Service Team</h3>
                                    {localBooking?.vendors?.length > 0 ? (
                                        <div className="space-y-3">
                                            {localBooking.vendors.map((v, i) => (
                                                <div key={i} className="flex justify-between items-center p-3 bg-deep-brown/5 rounded-xl border border-deep-brown/10">
                                                    <div className="flex items-center gap-3">
                                                        <Users className="w-4 h-4 text-rich-gold" />
                                                        <span className="font-bold text-sm text-deep-brown">{v.name}</span>
                                                    </div>
                                                    <span className="text-[10px] uppercase font-bold tracking-widest text-deep-brown/60">Selected</span>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-deep-brown/60 italic text-center p-4 bg-deep-brown/5 rounded-xl">No vendors assigned yet.</p>
                                    )}
                                </div>
                            </div>

                            <div className="p-8 border-t border-deep-brown/10 bg-ivory text-center">
                                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-deep-brown/40">Powered by Prasad Food Divine</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
