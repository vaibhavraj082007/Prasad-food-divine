import React, { Component } from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

export class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Dashboard Error Caught:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-ivory p-6">
                    <div className="glass-card p-10 border-rich-gold/30 text-center max-w-lg shadow-2xl">
                        <div className="w-20 h-20 bg-rich-gold/5 rounded-full flex items-center justify-center mx-auto mb-6">
                            <AlertTriangle className="w-10 h-10 text-rich-gold animate-bounce" />
                        </div>
                        <h2 className="text-2xl font-heading font-bold text-deep-brown mb-4">Aesthetics Interrupted</h2>
                        <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                            We encountered a minor turbulence in the luxury experience. Don't worry, your data is safe.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-8 py-3 bg-deep-brown text-white rounded-xl font-bold uppercase tracking-widest text-[10px] flex items-center gap-2 mx-auto hover:shadow-xl hover:-translate-y-0.5 transition-all"
                        >
                            <RefreshCcw className="w-4 h-4" />
                            Restore Master Control
                        </button>
                        {process.env.NODE_ENV === 'development' && (
                            <pre className="mt-8 p-4 bg-black/5 rounded-lg text-left text-xs overflow-auto max-h-40">
                                {this.state.error?.toString()}
                            </pre>
                        )}
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
