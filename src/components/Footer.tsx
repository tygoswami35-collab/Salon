import React from 'react';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-luxury-dark text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-6">
            <h3 className="text-3xl font-serif font-bold tracking-tighter">
              LUMINA<span className="text-gold">.</span>
            </h3>
            <p className="text-white/60 font-light leading-relaxed">
              Experience the pinnacle of luxury and care. Our sanctuary is designed 
              to provide you with the ultimate beauty and wellness journey.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-gold">Quick Links</h4>
            <ul className="space-y-4 text-white/60 font-light">
              {['Home', 'Services', 'About', 'Gallery', 'Reviews', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="hover:text-gold transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-gold">Opening Hours</h4>
            <ul className="space-y-4 text-white/60 font-light">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span>09:00 - 20:00</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span>10:00 - 18:00</span>
              </li>
              <li className="flex justify-between text-gold">
                <span>Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-gold">Newsletter</h4>
            <p className="text-white/60 font-light mb-6">Subscribe to get special offers and beauty tips.</p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Your email"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 w-full focus:outline-none focus:border-gold transition-colors"
              />
              <button className="bg-gold text-white px-6 py-3 rounded-xl font-bold hover:bg-white hover:text-gold transition-all">
                JOIN
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 text-sm font-light">
          <p>© 2026 Lumina Luxury Salon & Spa. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
