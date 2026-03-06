import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-ivory flex flex-col items-center justify-center p-8 text-center">
                    <div className="p-8 bg-white/40 backdrop-blur-md rounded-3xl border border-rich-gold/20 shadow-2xl max-w-md w-full">
                        <h1 className="text-2xl font-heading font-bold text-deep-maroon mb-4">Aesthetics Interrupted</h1>
                        <p className="text-sm text-deep-brown/60 mb-6 px-4">
                            We encountered a minor luxury synchronization error. Please try refreshing to restore full elegance.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            className="w-full py-3 bg-rich-gold text-deep-brown font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-transform"
                        >
                            Refresh Portal
                        </button>
                        <details className="mt-8 text-[10px] text-deep-brown/30 uppercase tracking-widest text-left cursor-pointer">
                            <summary>Technical Details</summary>
                            <pre className="mt-2 whitespace-pre-wrap">{this.state.error?.toString()}</pre>
                        </details>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
