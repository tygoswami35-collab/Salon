import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function Offers() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-luxury-dark rounded-[4rem] p-10 md:p-20 overflow-hidden text-center"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10" />
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-gold/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block text-gold mb-8"
            >
              <Sparkles size={64} />
            </motion.div>
            
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
              Exclusive <span className="text-gold italic">Summer Package</span>
            </h2>
            
            <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Get 20% OFF on our Signature Spa & Facial combo. 
              Limited time offer for our first 50 bookings this month.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <div className="glass border-white/20 px-8 py-4 rounded-2xl">
                <span className="text-white/50 text-xs uppercase tracking-widest block mb-1">Use Code</span>
                <span className="text-2xl font-bold text-gold">LUMINA20</span>
              </div>
              
              <button
                onClick={() => document.getElementById('booking')?.scrollIntoView()}
                className="bg-gold text-white px-10 py-5 rounded-full font-bold tracking-widest uppercase hover:bg-white hover:text-gold transition-all duration-300 luxury-shadow"
              >
                CLAIM OFFER NOW
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
