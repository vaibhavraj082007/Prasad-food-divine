import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [role, setRole] = useState(localStorage.getItem('userRole') || null);
    const [loading, setLoading] = useState(true);

    // Global Demo State for Booking Approvals
    const [isManagerApproved, setIsManagerApproved] = useState(localStorage.getItem('isManagerApproved') === 'true');
    const [isApprovalRequested, setIsApprovalRequested] = useState(localStorage.getItem('pendingRequest') === 'true');
    const [demoBookingDate, setDemoBookingDate] = useState(localStorage.getItem('demoBookingDate') || null);
    const [demoBookingHall, setDemoBookingHall] = useState(localStorage.getItem('demoBookingHall') || null);

    // Aliases to not break other un-upgraded files
    const isApproved = isManagerApproved;
    const setIsApproved = setIsManagerApproved;
    const pendingApproval = isApprovalRequested;
    const setPendingApproval = setIsApprovalRequested;
    const hasPendingRequest = isApprovalRequested;
    const setHasPendingRequest = setIsApprovalRequested;

    // Persist to LocalStorage
    useEffect(() => {
        localStorage.setItem('isManagerApproved', isManagerApproved);
        localStorage.setItem('pendingRequest', isApprovalRequested);
        if (demoBookingDate) localStorage.setItem('demoBookingDate', demoBookingDate);
        if (demoBookingHall) localStorage.setItem('demoBookingHall', demoBookingHall);
    }, [isManagerApproved, isApprovalRequested, demoBookingDate, demoBookingHall]);

    useEffect(() => {
        // Simulate initial auth check
        const savedRole = localStorage.getItem('userRole');
        if (savedRole) {
            setRole(savedRole);
        }
        setLoading(false);
    }, []);

    const login = (userData, userRole) => {
        setUser(userData);
        setRole(userRole);
        localStorage.setItem('userRole', userRole);
    };

    const logout = () => {
        setUser(null);
        setRole(null);
        localStorage.removeItem('userRole');

        // Also clear demo booking states
        localStorage.removeItem('isManagerApproved');
        localStorage.removeItem('pendingRequest');
        localStorage.removeItem('demoBookingDate');
        localStorage.removeItem('demoBookingHall');
        localStorage.removeItem('savedBookingData');
        setIsManagerApproved(false);
        setIsApprovalRequested(false);
        setDemoBookingDate(null);
        setDemoBookingHall(null);
    };

    return (
        <AuthContext.Provider value={{
            user, role, login, logout, isAuthenticated: !!role, loading,
            isApproved, setIsApproved, pendingApproval, setPendingApproval,
            hasPendingRequest, setHasPendingRequest,
            isManagerApproved, setIsManagerApproved,
            isApprovalRequested, setIsApprovalRequested,
            demoBookingDate, setDemoBookingDate, demoBookingHall, setDemoBookingHall
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
