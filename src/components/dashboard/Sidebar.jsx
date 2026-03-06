import React, { useState, useEffect } from 'react';
import { Home, Users, CalendarDays, Receipt, Package, Building2, LayoutDashboard, Settings2, BarChart3, Users2, ShieldCheck, MapPin, ClipboardList, PartyPopper, Store, ClipboardCheck, ReceiptText, Wallet, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const Sidebar = () => {
    const location = useLocation();
    const { role } = useAuth();

    const getNavItems = () => {
        const lowerRole = role?.toLowerCase();

        if (lowerRole === 'owner') {
            return [
                { name: 'Master Dashboard', icon: LayoutDashboard, path: '/dashboard' },
                { name: 'Branches', icon: MapPin, path: '/branches' },
                { name: 'Payment Report', icon: Receipt, path: '/billing' },
                { name: 'Staff Management', icon: Users2, path: '/staff' },
                { name: 'Pricing Control', icon: Settings2, path: '/pricing' },
            ];
        }

        if (lowerRole === 'staff') {
            return [
                { name: 'Direct Assignments', icon: ClipboardList, path: '/tasks' },
                { name: 'Event Execution', icon: Sparkles, path: '/staff/booking-portal' },
            ];
        }

        if (lowerRole === 'customer') {
            return [
                { name: 'My Portal', icon: PartyPopper, path: '/portal' },
            ];
        }

        // Manager View
        return [
            { name: 'Leads', icon: Users, path: '/manager/leads' },
            { name: 'Bookings', icon: CalendarDays, path: '/bookings' },
            { name: 'Billing', icon: Receipt, path: '/billing' },
            { name: 'Assign Vendors', icon: Store, path: '/manager/vendors' },
            { name: 'Inventory', icon: Package, path: '/inventory' },
            { name: 'Event Checklist', icon: ClipboardCheck, path: '/manager/checklist' },
            { name: 'Generate Invoice', icon: ReceiptText, path: '/manager/invoice' },
            { name: 'Payment Tracker', icon: Wallet, path: '/manager/payments' },
        ];
    };

    const navItems = getNavItems();

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 glass border-r border-rich-gold/10 flex flex-col z-40 bg-ivory/95">

            {/* Sidebar Header / Logo */}
            <div className="p-6 pb-8 border-b border-rich-gold/5 flex flex-col items-center justify-center">
                <Link to="/" className="text-xl font-heading font-bold text-deep-brown flex flex-col items-center gap-1 transition-transform hover:scale-105">
                    <span className="text-rich-gold tracking-[0.2em] text-[10px] uppercase font-bold">The Royal Standard</span>
                    PRASAD FOOD <span className="text-rich-gold">DIVINE</span>
                </Link>
                <div className="mt-4 flex items-center gap-1.5 px-3 py-1 bg-rich-gold/10 rounded-full border border-rich-gold/20">
                    <ShieldCheck className="w-3 h-3 text-rich-gold" />
                    <span className="text-[9px] font-bold uppercase tracking-widest text-deep-brown/60">
                        {role === 'Owner' ? 'System Owner' : 'Executive Manager'}
                    </span>
                </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 overflow-y-auto py-8 px-4 space-y-2">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-medium transition-all duration-300 ${isActive
                                ? 'bg-rich-gold text-deep-brown shadow-xl shadow-rich-gold/20 font-bold border border-rich-gold/50'
                                : 'text-deep-brown/70 hover:bg-rich-gold/10 hover:text-deep-brown'
                                }`}
                        >
                            <item.icon className={`h-5 w-5 ${isActive ? 'text-deep-brown animate-pulse' : 'text-deep-brown/40'}`} />
                            <span className="tracking-wide">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Footer Area */}
            <div className="p-6 border-t border-rich-gold/5 text-center">
                <p className="text-[9px] text-deep-brown/40 font-bold uppercase tracking-[0.3em]">
                    PRASAD FOOD DIVINE
                </p>
                <p className="text-[7px] text-rich-gold mt-1 font-bold uppercase tracking-widest">
                    Luxury Management Suite
                </p>
            </div>
        </aside>
    );
};
