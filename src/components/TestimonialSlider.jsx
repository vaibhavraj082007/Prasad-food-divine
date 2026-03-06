import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
    { name: "Rajesh K.", review: "Flawless management for my daughter's wedding. Everything was handled with such grace.", rating: 5 },
    { name: "Meera V.", review: "The food was the talk of the town! PRASAD FOOD DIVINE truly lives up to its name.", rating: 5 },
    { name: "Aniket S.", review: "Seamless booking process. The software they use is so intuitive and transparent.", rating: 5 },
    { name: "Priya M.", review: "Transparent billing made life so easy. No hidden costs, just pure professionalism.", rating: 5 },
    { name: "Sanjay T.", review: "The venue was stunning, and the staff were incredibly attentive. Highly recommended!", rating: 5 },
    { name: "Vikram R.", review: "Exemplary service from start to finish. They turned our vision into a masterpiece.", rating: 5 },
    { name: "Sneha D.", review: "Best catering in Kalyan! The variety and quality of dishes were unmatched.", rating: 5 },
    { name: "Rahul G.", review: "A truly luxurious experience. The attention to detail in the decor was breathtaking.", rating: 5 },
    { name: "Anita B.", review: "The client portal made tracking our payments and menu so simple. Great tech!", rating: 5 },
    { name: "Deepak N.", review: "Very professional team. They managed a crowd of 1000 without a single glitch.", rating: 5 },
    { name: "Kavita P.", review: "Our engagement ceremony was magical. Thank you for the wonderful memories.", rating: 5 },
    { name: "Amit H.", review: "Efficient scheduling and great communication. The event manager was a life-saver.", rating: 5 },
    { name: "Sunita L.", review: "High-quality ingredients and authentic taste. Prasad Food is our first choice now.", rating: 5 },
    { name: "Rohan J.", review: "The multi-branch consistency is impressive. We've booked at Thane and Navi Mumbai.", rating: 5 },
    { name: "Neha W.", review: "Stress-free planning! I could focus on my wedding while they handled the rest.", rating: 5 }
];

export const TestimonialSlider = () => {
    return (
        <section id="reviews" className="py-24 bg-ivory/50 overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
                <span className="text-rich-gold font-body font-bold uppercase tracking-[0.3em] text-xs mb-4 block">
                    Voices of Excellence
                </span>
                <h2 className="text-4xl md:text-5xl font-heading font-bold text-deep-brown">
                    What Our Guests Say
                </h2>
            </div>

            <div className="flex space-x-8 animate-scroll whitespace-nowrap px-4">
                {[...testimonials, ...testimonials].map((t, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -5 }}
                        className="inline-block w-[350px] whitespace-normal glass-card p-8 border-rich-gold/10 bg-white/40 shadow-xl"
                    >
                        <div className="flex gap-1 mb-4">
                            {[...Array(t.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-rich-gold text-rich-gold" />
                            ))}
                        </div>
                        <p className="text-deep-brown/80 font-body italic mb-6 leading-relaxed">
                            "{t.review}"
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-deep-brown/10 flex items-center justify-center font-heading font-bold text-deep-brown">
                                {t.name[0]}
                            </div>
                            <div>
                                <h4 className="font-heading font-bold text-deep-brown leading-none">{t.name}</h4>
                                <p className="text-[10px] text-rich-gold font-bold uppercase tracking-widest mt-1">Verified Client</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-scroll {
                    animation: scroll 40s linear infinite;
                }
                .animate-scroll:hover {
                    animation-play-state: paused;
                }
            `}} />
        </section>
    );
};
