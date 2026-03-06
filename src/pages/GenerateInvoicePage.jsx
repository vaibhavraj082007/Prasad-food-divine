import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopBar } from '../components/dashboard/TopBar';
import { ReceiptText, Download, Send, Printer } from 'lucide-react';

export const GenerateInvoicePage = () => {
    const [clientName, setClientName] = useState('');
    const [packageSelected, setPackageSelected] = useState('Platinum Royal');
    const [guests, setGuests] = useState(500);
    const [showPreview, setShowPreview] = useState(false);

    const basePrice = packageSelected === 'Platinum Royal' ? 1200000 : packageSelected === 'Gold Premium' ? 850000 : 500000;
    const gstAmount = basePrice * 0.18;
    const totalAmount = basePrice + gstAmount;

    return (
        <div className="min-h-screen text-deep-brown flex font-body">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-64 z-10 w-[calc(100%-16rem)] max-h-screen overflow-hidden">
                <TopBar />

                <main className="flex-1 p-10 overflow-y-auto">
                    <div className="mb-10">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-white rounded-2xl border border-rich-gold/20 shadow-sm">
                                <ReceiptText className="w-6 h-6 text-rich-gold" />
                            </div>
                            <h1 className="text-4xl font-heading font-bold text-deep-brown tracking-tight">Generate Invoice</h1>
                        </div>
                        <p className="text-deep-brown/50 font-bold uppercase tracking-[0.2em] text-[10px] ml-16 font-body">
                            Auto-generate GST-compliant bills for client events
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Input Form */}
                        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-deep-brown/5 border border-rich-gold/10 h-fit">
                            <h2 className="text-xl font-heading font-bold text-deep-brown mb-6">Client Details</h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-deep-brown/60 mb-2">Client Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-gray-50 border border-gray-200 text-deep-brown text-sm rounded-xl focus:ring-rich-gold focus:border-rich-gold block p-3 transition-colors"
                                        placeholder="Enter client name"
                                        value={clientName}
                                        onChange={(e) => setClientName(e.target.value)}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-deep-brown/60 mb-2">Package</label>
                                        <select
                                            value={packageSelected}
                                            onChange={(e) => setPackageSelected(e.target.value)}
                                            className="w-full bg-gray-50 border border-gray-200 text-deep-brown text-sm rounded-xl focus:ring-rich-gold focus:border-rich-gold block p-3 transition-colors"
                                        >
                                            <option>Platinum Royal</option>
                                            <option>Gold Premium</option>
                                            <option>Silver Standard</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-deep-brown/60 mb-2">Expected Guests</label>
                                        <input
                                            type="number"
                                            className="w-full bg-gray-50 border border-gray-200 text-deep-brown text-sm rounded-xl focus:ring-rich-gold focus:border-rich-gold block p-3 transition-colors"
                                            value={guests}
                                            onChange={(e) => setGuests(parseInt(e.target.value) || 0)}
                                        />
                                    </div>
                                </div>

                                <button
                                    onClick={() => setShowPreview(true)}
                                    className="w-full mt-8 bg-deep-brown hover:bg-deep-brown hover:text-ivory text-ivory font-bold rounded-xl text-sm px-5 py-4 transition-colors uppercase tracking-widest"
                                >
                                    Preview Invoice
                                </button>
                            </div>
                        </div>

                        {/* Invoice Preview */}
                        {showPreview ? (
                            <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border-2 border-rich-gold/20 h-fit relative overflow-hidden">
                                {/* Watermark */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                                    <span className="text-8xl font-heading font-bold text-deep-brown tracking-tighter transform -rotate-45">PRASAD FOOD DIVINE</span>
                                </div>

                                <div className="relative z-10">
                                    <div className="flex justify-between items-start border-b border-gray-200 pb-8 mb-8">
                                        <div>
                                            <h3 className="text-2xl font-heading font-bold text-deep-brown tracking-tight">TAX INVOICE</h3>
                                            <p className="text-xs text-deep-brown/60 font-bold uppercase tracking-widest mt-2">{new Date().toLocaleDateString()}</p>
                                        </div>
                                        <div className="text-right text-xs text-deep-brown/60 font-medium">
                                            <p className="font-bold uppercase tracking-widest text-deep-brown mb-1">Company Details</p>
                                            <p>Prasad Food Divine</p>
                                            <p>GSTIN: 27AABCP1234Q1Z5</p>
                                            <p>Mumbai, Maharashtra</p>
                                        </div>
                                    </div>

                                    <div className="mb-8 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-deep-brown/40 mb-1">Billed To</p>
                                        <p className="text-lg font-bold text-deep-brown">{clientName || '_______________'}</p>
                                    </div>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex justify-between text-sm items-center py-2 border-b border-dashed border-gray-200">
                                            <span className="text-deep-brown/80">Event Package: {packageSelected} (x{guests} Pax)</span>
                                            <span className="font-bold text-deep-brown">₹{basePrice.toLocaleString('en-IN')}</span>
                                        </div>
                                        <div className="flex justify-between text-sm items-center py-2 border-b border-dashed border-gray-200">
                                            <span className="text-deep-brown/80">CGST (9%)</span>
                                            <span className="text-deep-brown/80">₹{(gstAmount / 2).toLocaleString('en-IN')}</span>
                                        </div>
                                        <div className="flex justify-between text-sm items-center py-2 border-b border-dashed border-gray-200">
                                            <span className="text-deep-brown/80">SGST (9%)</span>
                                            <span className="text-deep-brown/80">₹{(gstAmount / 2).toLocaleString('en-IN')}</span>
                                        </div>
                                    </div>

                                    <div className="bg-rich-gold text-deep-brown p-6 rounded-2xl flex justify-between items-center mb-8">
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-1">Total Amount</p>
                                            <p className="text-2xl font-heading font-bold tracking-tight">₹{totalAmount.toLocaleString('en-IN')}</p>
                                        </div>
                                        <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20 text-xs font-bold uppercase tracking-widest">
                                            Pending
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        <button className="flex-1 bg-white border border-gray-200 hover:border-rich-gold text-deep-brown font-bold rounded-xl text-sm px-4 py-3 transition-colors uppercase tracking-widest flex items-center justify-center gap-2">
                                            <Download className="w-4 h-4" /> PDF
                                        </button>
                                        <button className="flex-1 bg-white border border-gray-200 hover:border-rich-gold text-deep-brown font-bold rounded-xl text-sm px-4 py-3 transition-colors uppercase tracking-widest flex items-center justify-center gap-2">
                                            <Printer className="w-4 h-4" /> Print
                                        </button>
                                        <button className="flex-[2] bg-rich-gold hover:bg-yellow-600 text-ivory font-bold rounded-xl text-sm px-4 py-3 transition-colors uppercase tracking-widest flex items-center justify-center gap-2">
                                            <Send className="w-4 h-4" /> Send to Client
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-gray-50 p-10 rounded-[2.5rem] border-2 border-dashed border-gray-200/60 flex flex-col items-center justify-center h-full min-h-[500px] text-center">
                                <ReceiptText className="w-16 h-16 text-gray-300 mb-4" />
                                <h3 className="text-xl font-heading font-bold text-deep-brown/60 mb-2">No Preview Available</h3>
                                <p className="text-sm border-b text-deep-brown/40 border-deep-brown/20 pb-0.5">Fill the form and click Preview to generate slip</p>
                            </div>
                        )}
                    </div>

                </main>
            </div>
        </div>
    );
};
