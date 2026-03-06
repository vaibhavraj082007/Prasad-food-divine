import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HallGallery } from './HallGallery';
import { MenuSelector } from './MenuSelector';
import { Quotation } from './Quotation';
import { PaymentGateway } from './PaymentGateway';
import { EventTracker } from './EventTracker';
import { ChevronRight, Check, WifiOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';
import { supabase } from '../../lib/supabase';

const steps = [
    { id: 1, name: 'Hall Selection' },
    { id: 2, name: 'Vendors & Menu' },
    { id: 3, name: 'Payment' },
    { id: 4, name: 'Quotation & Approval' },
    { id: 5, name: 'Live Event Tracker' }
];

export const BookingWizard = ({ isCustomerPortal = false, externalStep, onStepChange }) => {
    const { isApproved, pendingApproval } = useAuth();
    const hasShownToast = useRef(false);
    const [currentStep, setCurrentStep] = useState(() => {
        const status = localStorage.getItem('bookingStatus');
        const forcedStep = localStorage.getItem('bookingStep');
        if (forcedStep) {
            return parseInt(forcedStep);
        }
        if (status === 'approved') return 5;
        const savedData = localStorage.getItem('savedBookingData');
        if (savedData) {
            try {
                const parsed = JSON.parse(savedData);
                if (parsed.pendingApproval) return 4;
            } catch (e) {
                console.error('Failed to parse savedBookingData for initial step');
            }
        }
        return 1;
    });
    const [bookingData, setBookingData] = useState({
        hall: null,
        eventDate: '',
        vendors: [],
        menu: { type: 'Vegetarian', cuisine: '', pricePerPlate: 0 },
        guests: 100,
        status: 'Draft', // Draft, Pending Approval, Approved, Paid
        payment: { amountPaid: 0, pending: 0, mode: '' }
    });

    const updateBooking = (field, value) => {
        setBookingData(prev => ({ ...prev, [field]: value }));
    };

    // Initial Load of Data
    useEffect(() => {
        const savedData = localStorage.getItem('savedBookingData');
        if (savedData) {
            try {
                const parsed = JSON.parse(savedData);
                // Ensure default values exist if parsing old structure
                setBookingData({ ...bookingData, ...parsed });
            } catch (e) {
                console.error('Failed to parse savedBookingData');
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Persist Data Automatically
    useEffect(() => {
        localStorage.setItem('savedBookingData', JSON.stringify(bookingData));
    }, [bookingData]);

    // 🔒 State Lockdown: Force step on mount and handle approval handshake
    useEffect(() => {
        const checkStateLock = () => {
            const savedStep = localStorage.getItem('bookingStep');
            const status = localStorage.getItem('bookingStatus');

            // 1. Mandatory Approval Lock (Step 5)
            if (status === 'approved') {
                if (currentStep !== 5) {
                    setCurrentStep(5);
                    if (!hasShownToast.current) {
                        toast.success('Booking Approved! Proceed to Live Tracker.', { icon: '🎉' });
                        hasShownToast.current = true;
                    }
                }
                return;
            }

            // 2. Navigation Persistence (Step 2/3)
            if (savedStep && currentStep === 1) {
                setCurrentStep(parseInt(savedStep));
            }
        };

        checkStateLock();
        const interval = setInterval(checkStateLock, 2000);
        return () => clearInterval(interval);
    }, [currentStep]);

    // Sync with external navigation
    useEffect(() => {
        if (externalStep) {
            setCurrentStep(externalStep);
        }
    }, [externalStep]);

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    return (
        <div className="space-y-8">
            {/* Top Navigation Bar / Progress Tracker */}
            <div className="bg-white/40 backdrop-blur-md rounded-[2rem] p-6 md:p-8 border border-white/50 shadow-sm overflow-x-auto">
                <nav aria-label="Progress" className="relative">
                    {/* The Connecting Track / Line */}
                    <div className="absolute top-[15px] left-10 right-10 h-[2px] bg-deep-brown/10 z-0 hidden sm:block">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                            className="h-full bg-rich-gold transition-all duration-500"
                        />
                    </div>

                    <ol role="list" className="relative z-10 flex items-center justify-between w-full">
                        {steps.map((step, stepIdx) => (
                            <li key={step.name} className="flex flex-col items-center">
                                <div className="flex flex-col items-center group cursor-default">
                                    <div
                                        className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all duration-300 shadow-sm
                                        ${currentStep > step.id ? 'bg-rich-gold border-rich-gold text-deep-brown' :
                                                currentStep === step.id ? 'bg-white border-rich-gold text-rich-gold ring-4 ring-rich-gold/10' :
                                                    'bg-white border-deep-brown/20 text-deep-brown/30'}`}
                                    >
                                        {currentStep > step.id ? (
                                            <Check className="h-4 w-4" aria-hidden="true" strokeWidth={3} />
                                        ) : (
                                            <span className="text-[10px] font-bold">
                                                {step.id}
                                            </span>
                                        )}
                                    </div>
                                    <span className={`mt-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${currentStep >= step.id ? 'text-deep-brown' : 'text-deep-brown/30'}`}>
                                        {step.name}
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ol>
                </nav>
            </div>

            {/* Wizard Content container */}
            <div className="glass-card bg-ivory/80 backdrop-blur-md border border-deep-brown/10 shadow-lg p-6 md:p-8 rounded-[2rem] min-h-[500px]">
                {currentStep === 1 && (
                    <HallGallery
                        data={bookingData.hall}
                        eventDate={bookingData.eventDate}
                        onSelect={(hall, date) => {
                            updateBooking('hall', hall);
                            updateBooking('eventDate', date);
                            localStorage.setItem('bookingStep', '2');
                            nextStep();
                        }}
                    />
                )}
                {currentStep === 2 && (
                    <MenuSelector
                        data={bookingData}
                        updateBooking={updateBooking}
                        onNext={nextStep}
                        onPrev={prevStep}
                    />
                )}
                {currentStep === 3 && (
                    <PaymentGateway
                        data={bookingData}
                        updateBooking={updateBooking}
                        onNext={nextStep}
                        onPrev={prevStep}
                        isCustomerPortal={isCustomerPortal}
                    />
                )}
                {currentStep === 4 && (
                    <Quotation
                        data={bookingData}
                        updateBooking={updateBooking}
                        onNext={nextStep}
                        onPrev={prevStep}
                        isCustomerPortal={isCustomerPortal}
                    />
                )}
                {currentStep === 5 && (
                    <EventTracker
                        data={{ ...bookingData, isCustomerPortal }}
                    />
                )}
            </div>
        </div>
    );
};

