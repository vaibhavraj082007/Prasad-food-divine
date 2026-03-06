import React, { useState, useEffect } from 'react';
import { Calculator, Send, Lock, FileText, Clock, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Quotation = ({ data, updateBooking, onNext, onPrev, isCustomerPortal }) => {
    const { isManagerApproved, setIsManagerApproved, isApprovalRequested, setIsApprovalRequested, setDemoBookingDate, setDemoBookingHall } = useAuth();
    const [isSimulatingApproval, setIsSimulatingApproval] = useState(false);
    const [isWaitingForApproval, setIsWaitingForApproval] = useState(isApprovalRequested && !isManagerApproved);

    // Initial check to see if we arrived here from Payment with a pending request
    useEffect(() => {
        if (localStorage.getItem('pending') === 'true' && !isManagerApproved) {
            setIsApprovalRequested(true);
            setIsWaitingForApproval(true);
        }
    }, [isManagerApproved, setIsApprovalRequested]);

    // Auto-Progress to Payment once Manager Approves
    useEffect(() => {
        if (isWaitingForApproval && isManagerApproved) {
            setIsWaitingForApproval(false);
            onNext();
        }
    }, [isManagerApproved, isWaitingForApproval, onNext]);

    // Prevent Page Refresh / Navigation during Approval
    useEffect(() => {
        const handleBeforeUnload = (e) => {
            if (isWaitingForApproval) {
                e.preventDefault();
                e.returnValue = ''; // Required for some browsers
            }
        };

        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, [isWaitingForApproval]);

    const baseCost = data.hall?.basePrice || 0;
    const vendorsTotal = data.vendors.reduce((sum, v) => sum + v.price, 0);
    const cateringTotal = (data.menu?.pricePerPlate || 0) * (data.guests || 0);
    const grandTotal = baseCost + vendorsTotal + cateringTotal;
    const tax = grandTotal * 0.18; // 18% GST
    const finalAmount = grandTotal + tax;

    const [status, setStatus] = useState(data.status); // Draft, Pending Approval, Approved

    const handleSendForApproval = () => {
        setStatus('Pending Approval');
        updateBooking('status', 'Pending Approval');
        updateBooking('payment', { ...data.payment, pending: finalAmount });
        setIsApprovalRequested(true);
        localStorage.setItem('pending', 'true');
        localStorage.setItem('bookingTotal', finalAmount.toString()); // Save for Payment sync
        setIsWaitingForApproval(true);
        if (data.eventDate) {
            setDemoBookingDate(data.eventDate);
            setDemoBookingHall(data.hall?.name || 'Any Hall');
        }
    };

    // ONLY FOR DEMO: Allow quick approval 
    const handleMockApprove = () => {
        setIsSimulatingApproval(true);
        setTimeout(() => {
            setStatus('Approved');
            updateBooking('status', 'Approved');
            setIsManagerApproved(true);
            setIsApprovalRequested(false);
            localStorage.removeItem('pending');
            localStorage.setItem('manager_status', 'approved');
            localStorage.setItem('bookingStatus', 'approved');

            // --- STAFF MISSION CONTROL: GLOBAL HANDSHAKE ---
            // When manager approves, push this event to the Staff's Queue
            const eventDate = localStorage.getItem('bookedDate') || 'TBD';
            const eventHall = localStorage.getItem('bookedBranch') || 'Unassigned Hall';

            const existingQueue = JSON.parse(localStorage.getItem('staff_event_queue') || '[]');

            // Generate a unique ID for this specific event task
            const newTaskId = `evt_${Date.now()}`;

            const newStaffTask = {
                id: newTaskId,
                type: 'Customer Booking Execution',
                details: `Full setup required for ${eventHall} on ${eventDate}. Ensure all resources are allocated.`,
                status: 'pending',
                photoProof: null,
                timestamp: new Date().toISOString()
            };

            const updatedQueue = [...existingQueue, newStaffTask];
            localStorage.setItem('staff_event_queue', JSON.stringify(updatedQueue));

            // We also fire an event so active tabs can update immediately if needed
            window.dispatchEvent(new Event('staff_queue_updated'));
            // ------------------------------------------------

            toast.success('Quotation Approved. Customer will be notified.', { icon: '✅' });
            localStorage.setItem('bookingTotal', finalAmount.toString()); // Ensure it's saved on approval
            setIsSimulatingApproval(false);
        }, 1500);
    };

    if (isWaitingForApproval) {
        return (
            <div className="fixed inset-0 z-50 bg-ivory/90 backdrop-blur-md flex flex-col items-center justify-center animate-[fadeIn_0.3s_ease-out]">
                <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-rich-gold/20 flex flex-col items-center max-w-md text-center">
                    <div className="relative mb-6">
                        <div className="absolute inset-0 bg-rich-gold/20 rounded-full animate-ping"></div>
                        <div className="relative bg-rich-gold text-white p-6 rounded-full shadow-lg">
                            <Clock className="w-12 h-12 animate-pulse" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-heading font-bold text-deep-brown mb-3">Request Sent</h2>
                    <p className="text-deep-brown/70 font-body mb-8">Awaiting Manager Approval. Please do not refresh or leave this page.</p>

                    <button
                        onClick={handleMockApprove}
                        disabled={isSimulatingApproval}
                        className="text-[10px] font-bold text-deep-brown/40 border border-deep-brown/20 px-4 py-2 rounded uppercase tracking-widest hover:bg-rich-gold/20 hover:text-deep-brown transition-all"
                    >
                        {isSimulatingApproval ? 'Approving...' : '(Demo: Simulate Manager Approval)'}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-[fadeIn_0.5s_ease-out] space-y-8 max-w-4xl mx-auto">
            <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center p-4 bg-rich-gold/10 rounded-full mb-4">
                    <Calculator className="w-8 h-8 text-rich-gold" />
                </div>
                <h2 className="text-3xl font-heading font-bold text-deep-brown mb-2">Final Quotation</h2>
                <p className="text-sm font-body text-deep-brown/60">
                    {isCustomerPortal
                        ? 'Review the costs carefully. Payment is complete, requesting Manager approval to finalize.'
                        : 'Review the costs carefully before requesting Manager approval.'}
                </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-deep-brown/10 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-rich-gold/5 blur-[40px] rounded-full pointer-events-none" />

                <h3 className="text-xl font-heading font-bold text-deep-brown border-b border-deep-brown/10 pb-4 mb-6">Cost Breakdown</h3>

                <div className="space-y-4 font-body text-deep-brown/80">
                    <div className="flex justify-between items-center bg-deep-brown/5 p-4 rounded-xl">
                        <div>
                            <span className="block font-bold text-deep-brown">{data.hall?.name || 'Hall Selection'}</span>
                            <span className="text-xs text-deep-brown/60">Base Rental</span>
                        </div>
                        <span className="font-bold">₹{baseCost.toLocaleString()}</span>
                    </div>

                    <div className="flex justify-between items-center bg-deep-brown/5 p-4 rounded-xl">
                        <div>
                            <span className="block font-bold text-deep-brown">Catering: {data.menu?.cuisine || 'None'}</span>
                            <span className="text-xs text-deep-brown/60">{data.guests} Guests × ₹{data.menu?.pricePerPlate}/plate</span>
                        </div>
                        <span className="font-bold">₹{cateringTotal.toLocaleString()}</span>
                    </div>

                    <div className="bg-deep-brown/5 p-4 rounded-xl">
                        <div className="flex justify-between items-center mb-2">
                            <span className="block font-bold text-deep-brown">Assigned Vendors</span>
                            <span className="font-bold">₹{vendorsTotal.toLocaleString()}</span>
                        </div>
                        {data.vendors.length > 0 ? (
                            <ul className="text-xs text-deep-brown/60 space-y-1 ml-4 mt-2 list-disc">
                                {data.vendors.map(v => (
                                    <li key={v.id} className="flex justify-between">
                                        <span>{v.name}</span>
                                        <span>₹{v.price.toLocaleString()}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-xs text-deep-brown/40 italic">No external vendors assigned</p>
                        )}
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-deep-brown/10">
                        <span className="font-bold">Subtotal</span>
                        <span className="font-bold">₹{grandTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-deep-brown/60">
                        <span>GST (18%)</span>
                        <span>₹{tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center pt-4 mt-2 border-t border-deep-brown/10 text-xl text-deep-brown">
                        <span className="font-heading font-bold">Grand Total</span>
                        <span className="font-heading font-bold text-rich-gold">₹{finalAmount.toLocaleString()}</span>
                    </div>
                </div>

                {!isManagerApproved && !isApprovalRequested && (
                    <div className="mt-10 pt-8 border-t border-deep-brown/10 flex flex-col items-center">
                        <button
                            onClick={handleSendForApproval}
                            className="flex items-center gap-3 px-10 py-4 bg-deep-brown text-ivory rounded-full font-bold tracking-widest text-sm uppercase transition-all hover:bg-black hover:scale-[1.02] shadow-2xl"
                        >
                            <Lock className="w-5 h-5 text-rich-gold" />
                            {isCustomerPortal ? 'Request Manager Approval' : 'Send to Manager for Approval'}
                        </button>
                    </div>
                )}



                {isManagerApproved && (
                    <div className="mt-10 pt-8 border-t border-deep-brown/10 text-center animate-[fadeInUp_0.5s_ease-out]">
                        <div className="inline-flex items-center gap-3 px-8 py-4 bg-green-100 text-green-800 rounded-2xl border border-green-200 mb-6 shadow-sm">
                            <ShieldCheck className="w-6 h-6" />
                            <span className="font-bold tracking-wide">Booking Approved! Event Confirmed.</span>
                        </div>
                        <div>
                            <button
                                onClick={onNext}
                                className="px-10 py-4 bg-rich-gold text-deep-brown rounded-full font-bold tracking-widest text-sm uppercase transition-all shadow-gold hover:-translate-y-1 hover:shadow-xl"
                            >
                                Continue to Tracker
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {!isManagerApproved && !isApprovalRequested && (
                <div className="flex justify-between pt-4">
                    <button onClick={onPrev} className="px-8 py-3 rounded-full font-bold tracking-widest text-xs uppercase text-deep-brown/60 border-2 border-deep-brown/20 hover:bg-deep-brown hover:text-ivory transition-all">Back</button>
                </div>
            )}
        </div>
    );
};
