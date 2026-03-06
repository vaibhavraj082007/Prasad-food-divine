import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Lock, User, Crown, ChevronLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast, Toaster } from 'react-hot-toast';

export const LoginPage = () => {
    const { login } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleAuth = async (e) => {
        e.preventDefault();

        if (password !== '1234') {
            toast.error('Invalid password. Please use the universal password.', {
                duration: 4000,
                position: 'top-center',
                style: {
                    background: '#3D1E0B',
                    color: '#FAF5EF',
                    border: '1px solid #D4AF37'
                }
            });
            return;
        }

        setIsLoading(true);

        // Determine role and route based on email
        let formattedRole = 'Customer';
        let route = '/';

        switch (email.toLowerCase()) {
            case 'vaibhavtripathi589@gmail.com':
                formattedRole = 'Owner';
                route = '/dashboard';
                break;
            case 'admin1@gmail.com':
                formattedRole = 'Manager';
                route = '/manager/leads';
                break;
            case 'admin2@gmail.com':
                formattedRole = 'Staff';
                route = '/staff/booking-portal';
                break;
            case 'admin3@gmail.com':
                formattedRole = 'Customer';
                route = '/portal';
                break;
            default:
                formattedRole = 'Customer';
                route = '/portal'; // default fallback
        }

        // Mock login
        login({ email }, formattedRole);

        toast.success(`Access Granted. Welcome, ${formattedRole}.`, {
            style: { background: '#3D1E0B', color: '#FAF5EF', border: '1px solid #D4AF37' }
        });

        // Smart Redirect
        setTimeout(() => {
            navigate(route);
            setIsLoading(false);
        }, 800);
    };

    return (
        <div
            className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('/assets/banquet-bg.png')` }}
        >
            <Toaster />

            {/* Background Decorative Hall Overlay with BLUR */}
            <div className="fixed inset-0 z-0 bg-deep-brown/20 backdrop-blur-[10px]" />

            <Link to="/" className="absolute top-8 left-8 text-ivory hover:text-rich-gold transition-colors flex items-center gap-2 font-body font-bold tracking-widest text-xs z-20 bg-deep-brown/40 px-4 py-2 rounded-full backdrop-blur-sm">
                &larr; BACK TO WEBSITE
            </Link>

            <div className="w-full max-w-2xl p-8 md:p-12 border border-white/30 shadow-2xl rounded-[2.5rem] relative overflow-hidden z-10 bg-white/20 backdrop-blur-[5px]">

                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/20 rounded-full blur-[80px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-deep-brown/10 rounded-full blur-[80px] pointer-events-none" />

                <div className="text-center mb-12 relative z-10">
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-deep-brown mb-4">
                        PRASAD FOOD DIVINE
                    </h2>
                    <div className="w-24 h-0.5 bg-deep-brown mx-auto mb-6 opacity-60"></div>
                    <p className="text-sm font-body text-deep-brown uppercase tracking-[0.4em] font-bold">
                        Universal Access Portal
                    </p>
                </div>

                <div className="animate-[fadeInRight_0.5s_ease-out] max-w-md mx-auto relative z-10">
                    <form onSubmit={handleAuth} className="space-y-8">
                        <div className="space-y-3">
                            <label className="text-[10px] font-bold text-deep-brown/80 uppercase tracking-[0.3em] ml-2">Identity Signature (Email)</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-deep-brown/50 group-focus-within:text-deep-brown transition-colors" />
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-16 pr-6 py-5 bg-white/40 border border-white/50 rounded-2xl focus:ring-2 focus:ring-deep-brown/30 focus:border-deep-brown outline-none transition-all placeholder:text-deep-brown/40 text-deep-brown font-body font-medium"
                                    placeholder="Enter registered email"
                                    required
                                />
                            </div>
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-bold text-deep-brown/80 uppercase tracking-[0.3em] ml-2">Universal Code (Password)</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-deep-brown/50 group-focus-within:text-deep-brown transition-colors" />
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-16 pr-16 py-5 bg-white/40 border border-white/50 rounded-2xl focus:ring-2 focus:ring-deep-brown/30 focus:border-deep-brown outline-none transition-all placeholder:text-deep-brown/40 text-deep-brown font-body font-medium"
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-6 flex items-center text-deep-brown/50 hover:text-deep-brown transition-colors"
                                >
                                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-6 mt-8 bg-rich-gold text-deep-brown rounded-2xl font-body font-bold tracking-[0.3em] shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group disabled:opacity-70"
                        >
                            <span className="relative z-10">
                                {isLoading ? 'AUTHENTICATING...' : 'AUTHORIZED ENTRY'}
                            </span>
                            <div className="absolute inset-0 h-full w-full opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};
