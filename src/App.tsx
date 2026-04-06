import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Offers from './components/Offers';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  useEffect(() => {
    // Smooth scroll for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor && anchor.hash && anchor.origin === window.location.origin) {
        e.preventDefault();
        const element = document.querySelector(anchor.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Testimonials />
        <Offers />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      
      {/* Sticky Book Now Button for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 p-4 md:hidden z-40 bg-gradient-to-t from-cream to-transparent">
        <button
          onClick={() => document.getElementById('booking')?.scrollIntoView()}
          className="w-full bg-luxury-dark text-white py-4 rounded-2xl font-bold tracking-widest uppercase luxury-shadow"
        >
          BOOK NOW
        </button>
      </div>
    </div>
  );
}
