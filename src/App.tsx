/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { CalendarDays } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { ServicesGrid } from './components/ServicesGrid';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { BookingSection } from './components/BookingSection';
import { Testimonials } from './components/Testimonials';
import { TeamSection } from './components/TeamSection';
import { OfferSection } from './components/OfferSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-base selection:bg-primary/20 selection:text-primary">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <ServicesGrid />
        <WhyChooseUs />
        <Gallery />
        <BookingSection />
        <Testimonials />
        <TeamSection />
        <OfferSection />
      </main>

      <Footer />

      {/* Mobile Fixed Booking Button */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 md:hidden w-[90%] max-w-sm"
      >
        <a 
          href="#book"
          className="bg-espresso text-base flex items-center justify-center gap-3 py-4 rounded-full font-bold shadow-2xl ring-4 ring-primary/20 active:scale-95 transition-all"
        >
          <CalendarDays className="w-5 h-5 text-highlight" />
          <span>📅 BOOK NOW</span>
        </a>
      </motion.div>

      {/* Smooth Scroll Utility Styling */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
