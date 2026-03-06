import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import { FloatingPetals } from './components/FloatingPetals';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { LeadsPage } from './pages/LeadsPage';
import { BookingsPage } from './pages/BookingsPage';
import { EventPlanningPage } from './pages/EventPlanningPage';
import { BillingPage } from './pages/BillingPage';
import { AnalyticsDashboard } from './pages/AnalyticsDashboard';
import { InventoryPage } from './pages/InventoryPage';
import { StaffManagementPage } from './pages/StaffManagementPage';
import { PricingControlPage } from './pages/PricingControlPage';
import { BranchesPage } from './pages/BranchesPage';
import { ReportsPage } from './pages/ReportsPage';
import { CustomerPortal } from './pages/CustomerPortal';
import { TasksPage } from './pages/TasksPage';
import { NotFound } from './pages/NotFound';
import { AssignVendorsPage } from './pages/AssignVendorsPage';
import { EventChecklistPage } from './pages/EventChecklistPage';
import { GenerateInvoicePage } from './pages/GenerateInvoicePage';
import { PaymentTrackerPage } from './pages/PaymentTrackerPage';
import { BookingWizardPage } from './pages/BookingWizardPage';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoadingSpinner } from './components/common/LoadingStates';
import ErrorBoundary from './components/ErrorBoundary';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { role, isAuthenticated, loading } = useAuth();

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-ivory">
      <LoadingSpinner label="Authenticating Presence..." />
    </div>
  );

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(role)) {
    // Smart redirect based on role if unauthorized for a specific page
    if (role === 'Owner') return <Navigate to="/dashboard" replace />;
    if (role === 'Manager') return <Navigate to="/manager/leads" replace />;
    if (role === 'Staff') return <Navigate to="/staff/booking-portal" replace />;
    if (role === 'Customer') return <Navigate to="/portal" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Master Dashboard (Owner) */}
            <Route path="/dashboard" element={
              <ProtectedRoute allowedRoles={['Owner']}>
                <DashboardPage />
              </ProtectedRoute>
            } />

            {/* Operational Leads (Manager Only) */}
            <Route path="/manager/leads" element={
              <ProtectedRoute allowedRoles={['Manager']}>
                <LeadsPage />
              </ProtectedRoute>
            } />
            <Route path="/leads" element={<Navigate to="/manager/leads" replace />} />

            {/* Manager Only Routes */}
            <Route path="/bookings" element={
              <ProtectedRoute allowedRoles={['Manager']}>
                <BookingsPage />
              </ProtectedRoute>
            } />

            <Route path="/events/:bookingId" element={
              <ProtectedRoute allowedRoles={['Manager']}>
                <EventPlanningPage />
              </ProtectedRoute>
            } />

            <Route path="/billing" element={
              <ProtectedRoute allowedRoles={['Owner', 'Manager']}>
                <BillingPage />
              </ProtectedRoute>
            } />
            <Route path="/billing/:bookingId" element={
              <ProtectedRoute allowedRoles={['Owner', 'Manager']}>
                <BillingPage />
              </ProtectedRoute>
            } />

            <Route path="/inventory" element={
              <ProtectedRoute allowedRoles={['Manager']}>
                <InventoryPage />
              </ProtectedRoute>
            } />

            <Route path="/manager/vendors" element={
              <ProtectedRoute allowedRoles={['Manager']}>
                <AssignVendorsPage />
              </ProtectedRoute>
            } />

            <Route path="/manager/checklist" element={
              <ProtectedRoute allowedRoles={['Manager']}>
                <EventChecklistPage />
              </ProtectedRoute>
            } />

            <Route path="/manager/invoice" element={
              <ProtectedRoute allowedRoles={['Manager']}>
                <GenerateInvoicePage />
              </ProtectedRoute>
            } />

            <Route path="/manager/payments" element={
              <ProtectedRoute allowedRoles={['Manager']}>
                <PaymentTrackerPage />
              </ProtectedRoute>
            } />

            {/* Owner Only Routes */}
            <Route path="/analytics" element={
              <ProtectedRoute allowedRoles={['Owner']}>
                <AnalyticsDashboard />
              </ProtectedRoute>
            } />

            <Route path="/branches" element={
              <ProtectedRoute allowedRoles={['Owner']}>
                <BranchesPage />
              </ProtectedRoute>
            } />

            <Route path="/staff" element={
              <ProtectedRoute allowedRoles={['Owner']}>
                <StaffManagementPage />
              </ProtectedRoute>
            } />

            <Route path="/pricing" element={
              <ProtectedRoute allowedRoles={['Owner']}>
                <PricingControlPage />
              </ProtectedRoute>
            } />

            <Route path="/reports" element={
              <ProtectedRoute allowedRoles={['Owner']}>
                <ReportsPage />
              </ProtectedRoute>
            } />

            {/* Staff Routes */}
            <Route path="/tasks" element={
              <ProtectedRoute allowedRoles={['Staff']}>
                <TasksPage />
              </ProtectedRoute>
            } />

            <Route path="/staff/booking-portal" element={
              <ProtectedRoute allowedRoles={['Staff']}>
                <BookingWizardPage />
              </ProtectedRoute>
            } />

            {/* Customer Routes */}
            <Route path="/portal" element={
              <ProtectedRoute allowedRoles={['Customer']}>
                <CustomerPortal />
              </ProtectedRoute>
            } />
            <Route path="/portal/:bookingId" element={<CustomerPortal />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
