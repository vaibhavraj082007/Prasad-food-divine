import React, { useState, useEffect } from 'react';
import { CreditCard, Wallet, Landmark, QrCode, CheckCircle2, Lock, X } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export const PaymentGateway = ({ data, updateBooking, onNext, onPrev, isCustomerPortal }) => {
    const { isManagerApproved } = useAuth();
    const [mode, setMode] = useState(data.payment.mode || '');
    const [selectedBank, setSelectedBank] = useState('');
    const [showQRModal, setShowQRModal] = useState(false);
    const [localIsApproved, setLocalIsApproved] = useState(false);
    const [paymentStep, setPaymentStep] = useState('initial'); // 'initial', 'executing', 'done'

    // Retrieve the real total from memory
    const grandTotal = Number(localStorage.getItem('bookingTotal')) || 300900;

    const [payAmount, setPayAmount] = useState(grandTotal); // Default to full amount

    // Dynamic Balance Calculation
    const pendingBalance = grandTotal - payAmount;

    // Watch localStorage for bookingStatus
    useEffect(() => {
        const checkApproval = () => {
            const status = localStorage.getItem('bookingStatus');
            if (status === 'approved') {
                setLocalIsApproved(true);
            } else if (!status || status === 'draft') {
                setLocalIsApproved(false);
                setMode('');
                setShowQRModal(false);
            }
        };
        checkApproval();
        const intervalId = setInterval(checkApproval, 2000);
        return () => clearInterval(intervalId);
    }, []);

    // Auto Unlock QR
    useEffect(() => {
        if ((isManagerApproved || localIsApproved) && isCustomerPortal) {
            setMode('qr');
            setShowQRModal(true);
        }
    }, [isManagerApproved, localIsApproved, isCustomerPortal]);

    const modes = [
        { id: 'cash', name: 'Cash', icon: Wallet },
        { id: 'card', name: 'Card/POS', icon: CreditCard },
        { id: 'neft', name: 'NEFT/RTGS', icon: Landmark },
        { id: 'qr', name: 'UPI QR Code', icon: QrCode },
    ];

    const handleExecutePayment = () => {
        // Enforce basic validation
        if (payAmount <= 0 || payAmount > grandTotal) {
            toast.error("Please enter a valid payment amount.", { duration: 3000 });
            return;
        }

        if (mode === 'qr') {
            setShowQRModal(true);
            setPaymentStep('done');
            return;
        }

        updateBooking('payment', {
            mode,
            amountPaid: payAmount,
            pending: pendingBalance
        });

        // Exact User Request Logic for Storage
        localStorage.setItem('grandTotal', grandTotal.toString());
        localStorage.setItem('amountPaid', payAmount.toString());
        localStorage.setItem('pendingBalance', pendingBalance.toString());
        localStorage.setItem('paymentStatus', pendingBalance > 0 ? 'partial_complete' : 'done');

        updateBooking('status', pendingBalance > 0 ? 'Partially Paid' : 'Paid in Full');

        toast.success(pendingBalance > 0 ? `Advance of ₹${payAmount.toLocaleString()} Recorded!` : 'Payment Successful! Enjoy your event.', {
            duration: 4000,
            icon: pendingBalance > 0 ? '💰' : '🎉'
        });

        setPaymentStep('done');
    };

    const goToTracker = () => {
        setShowQRModal(false);
        localStorage.setItem('paymentStatus', 'completed');
        // Trigger the APPROVAL REQUEST state for the next step (Quotation)
        localStorage.setItem('pending', 'true');
        toast.success('Payment Recorded! Requesting Approval...');

        // Final Persistence
        localStorage.setItem('lastPaidAmount', payAmount ? payAmount.toString() : grandTotal.toString());
        localStorage.setItem('currentBalanceDue', pendingBalance.toString());

        // Final Navigation
        setTimeout(() => {
            updateBooking('status', pendingBalance > 0 ? 'Partially Paid' : 'Paid in Full');
            onNext(); // Progresses Wizard to Step 5 (Tracker)
        }, 1500);
    };

    // Removed the Manager Approval Lock here because Payment happens first now!

    return (
        <div className="animate-[fadeIn_0.5s_ease-out] max-w-5xl mx-auto space-y-8">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-heading font-bold text-deep-brown mb-2">Process Payment</h2>
                <p className="text-sm font-body text-deep-brown/60">Record advance or full settlement for the event.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Payment Overview */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-deep-brown text-ivory p-6 rounded-3xl shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-rich-gold/20 rounded-full blur-[30px] -mr-10 -mt-10" />

                        <span className="text-xs font-bold tracking-widest text-rich-gold uppercase mb-2 block">GRAND TOTAL</span>
                        <h3 className="text-3xl font-heading font-bold mb-8">₹{grandTotal.toLocaleString('en-IN')}</h3>

                        <div className="space-y-4">
                            <div className="flex justify-between items-end border-b border-ivory/10 pb-2">
                                <span className="text-sm text-ivory/70">Amount to Pay</span>
                                <span className="font-bold text-green-400">₹{Number(payAmount || grandTotal).toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between items-end">
                                <span className="text-sm text-ivory/70">REMAINING DUE</span>
                                <span className="font-bold text-red-400">₹{pendingBalance.toLocaleString('en-IN')}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Payment Form */}
                <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-deep-brown/10 shadow-sm relative">
                    <h3 className="text-lg font-heading font-bold text-deep-brown mb-6">Select Payment Mode</h3>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                        {modes.map(m => (
                            <div
                                key={m.id}
                                onClick={() => {
                                    setMode(m.id);
                                    if (m.id === 'qr') setShowQRModal(true);
                                }}
                                className={`flex flex-col items-center justify-center p-4 border-2 rounded-2xl cursor-pointer transition-all ${mode === m.id ? 'border-rich-gold bg-rich-gold/10 shadow-md' : 'border-deep-brown/10 hover:border-rich-gold/40'}`}
                            >
                                <m.icon className={`w-6 h-6 mb-3 ${mode === m.id ? 'text-rich-gold' : 'text-deep-brown/50'}`} />
                                <span className={`text-xs font-bold tracking-wider uppercase text-center ${mode === m.id ? 'text-deep-brown' : 'text-deep-brown/60'}`}>{m.name}</span>
                            </div>
                        ))}
                    </div>

                    {mode === 'card' && (
                        <div className="mb-8 animate-[fadeIn_0.3s_ease-out]">
                            <label className="block text-xs font-bold text-deep-brown/60 uppercase tracking-widest mb-3">Select Your Bank</label>
                            <select
                                value={selectedBank}
                                onChange={(e) => setSelectedBank(e.target.value)}
                                className="w-full bg-white border-2 border-deep-brown/20 rounded-xl px-4 py-3 text-deep-brown font-bold focus:border-rich-gold outline-none appearance-none"
                            >
                                <option value="">-- Choose a Bank --</option>
                                <option value="sbi">SBI</option>
                                <option value="pnb">PNB</option>
                                <option value="hdfc">HDFC</option>
                                <option value="icici">ICICI</option>
                                <option value="axis">Axis Bank</option>
                            </select>
                        </div>
                    )}

                    {mode === 'neft' && (
                        <div className="mb-8 p-6 bg-deep-brown/5 rounded-2xl border border-deep-brown/10 text-left animate-[fadeIn_0.3s_ease-out]">
                            <h4 className="font-bold text-deep-brown mb-4 border-b border-deep-brown/10 pb-2">Company Bank Details</h4>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between"><span className="text-deep-brown/60">Account Name:</span><span className="font-bold">Prasad Food Divine</span></div>
                                <div className="flex justify-between"><span className="text-deep-brown/60">A/C No:</span><span className="font-bold">9876543210</span></div>
                                <div className="flex justify-between"><span className="text-deep-brown/60">IFSC Code:</span><span className="font-bold uppercase">PFD0001234</span></div>
                                <div className="flex justify-between"><span className="text-deep-brown/60">Branch:</span><span className="font-bold">Kalyan</span></div>
                            </div>
                        </div>
                    )}

                    <div className="mb-8">
                        <label className="block text-xs font-bold text-deep-brown/60 uppercase tracking-widest mb-3">Amount to Pay</label>
                        <div className="relative">
                            <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-heading font-bold text-deep-brown/50">₹</span>
                            <input
                                type="number"
                                value={payAmount === 0 ? '' : payAmount}
                                onChange={(e) => {
                                    const val = parseInt(e.target.value);
                                    if (isNaN(val)) {
                                        setPayAmount(0);
                                    } else if (val > grandTotal) {
                                        setPayAmount(grandTotal);
                                    } else {
                                        setPayAmount(val);
                                    }
                                }}
                                className="w-full bg-deep-brown/5 border border-deep-brown/10 rounded-xl pl-12 pr-6 py-4 text-2xl font-heading font-bold text-deep-brown outline-none focus:border-rich-gold/50 focus:bg-white transition-all"
                                placeholder="Enter advance amount"
                                max={grandTotal}
                                min={1}
                            />
                        </div>
                        <p className="text-[10px] uppercase tracking-widest text-deep-brown/40 mt-2 font-bold text-right pt-1">Max Total: ₹{grandTotal.toLocaleString()}</p>
                    </div>

                    <div className="flex justify-between pt-6 border-t border-deep-brown/10">
                        <button onClick={onPrev} className="px-8 py-3 rounded-full font-bold tracking-widest text-xs uppercase text-deep-brown/60 border-2 border-deep-brown/20 hover:bg-deep-brown hover:text-ivory transition-all">Back</button>

                        {paymentStep === 'initial' ? (
                            <button
                                onClick={handleExecutePayment}
                                disabled={!mode || (mode === 'card' && !selectedBank)}
                                className="flex items-center gap-2 px-10 py-4 rounded-full font-bold tracking-widest text-sm uppercase bg-rich-gold text-deep-brown shadow-gold hover:-translate-y-1 hover:shadow-xl transition-all disabled:opacity-50 disabled:hover:translate-y-0"
                            >
                                <CheckCircle2 className="w-5 h-5" /> Execute Payment
                            </button>
                        ) : (
                            <button
                                onClick={goToTracker}
                                className="flex items-center gap-2 px-10 py-4 rounded-full font-bold tracking-widest text-sm uppercase bg-green-600 text-white animate-pulse shadow-lg hover:shadow-xl hover:bg-green-700 transition-all hover:-translate-y-1"
                            >
                                <CheckCircle2 className="w-5 h-5" /> DONE PAYMENT
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* QR Code Modal */}
            {showQRModal && (
                <div className="fixed inset-0 z-50 bg-ivory/90 backdrop-blur-sm flex items-center justify-center p-4 animate-[fadeIn_0.3s_ease-out]">
                    <div className="bg-white p-8 rounded-[2rem] shadow-2xl relative max-w-sm w-full text-center border border-deep-brown/10 overflow-hidden">
                        <button onClick={() => setShowQRModal(false)} className="absolute top-4 right-4 text-deep-brown/40 hover:text-deep-brown transition-colors z-10">
                            <X className="w-6 h-6" />
                        </button>
                        <div className="absolute top-0 left-0 w-full bg-rich-gold text-deep-brown py-2 font-bold text-[10px] tracking-[0.2em] uppercase text-center shadow-sm">
                            Prasad Food Divine
                        </div>

                        <h3 className="text-xl font-heading font-bold text-deep-brown mt-8 mb-6 text-center">Scan to Pay</h3>

                        <div className="w-56 h-56 mx-auto bg-white p-2 rounded-2xl border-4 border-deep-brown/10 shadow-lg relative flex items-center justify-center group hover:border-rich-gold/50 transition-colors">
                            <img
                                src="/assets/qr-code.png"
                                alt="UPI QR Code"
                                className="w-full h-full object-contain mix-blend-multiply opacity-90 group-hover:opacity-100 transition-opacity"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.parentElement.innerHTML = '<div class="text-deep-brown/40 flex flex-col items-center"><svg class="w-12 h-12 mb-2 animate-pulse" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg><span class="animate-pulse">Contacting Payment Server...</span></div>';
                                }}
                            />
                        </div>

                        <p className="mt-8 text-xs text-deep-brown/60 font-body leading-relaxed">Supports GPay, PhonePe, Paytm, and all UPI apps.</p>
                        <button
                            onClick={() => {
                                setShowQRModal(false);
                                setPaymentStep('done');
                            }}
                            className="mt-6 w-full py-3 bg-deep-brown text-ivory rounded-xl font-bold text-sm tracking-widest uppercase hover:bg-black transition-colors shadow-lg"
                        >
                            Done Scanning
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
