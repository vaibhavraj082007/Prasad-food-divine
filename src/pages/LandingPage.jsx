import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { BanquetGallery } from '../components/BanquetGallery';
import { TestimonialSlider } from '../components/TestimonialSlider';
import { ExcellenceGrid } from '../components/ExcellenceGrid';
import { SilkBackground } from '../components/SilkBackground';
import { OurLocations } from '../components/OurLocations';
import { useAuth } from '../context/AuthContext';

export const LandingPage = () => {
    const { isAuthenticated, loading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        // Removed auto-redirect to allow users to see the landing page
    }, [isAuthenticated, loading, navigate]);

    if (loading) return null;

    return (
        <>
            {/* Animated Silk Wave Background */}
            <SilkBackground />

            <div className="relative z-10 flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow flex flex-col gap-20 md:gap-32 pt-20 pb-20">
                    <HeroSection />
                    <BanquetGallery />
                    <div className="max-w-4xl mx-auto w-full px-6">
                        <div className="h-px w-full bg-gradient-to-r from-transparent via-rich-gold/20 to-transparent" />
                    </div>
                    <ExcellenceGrid />
                    <OurLocations />
                    <TestimonialSlider />
                </main>
            </div>
        </>
    );
};
