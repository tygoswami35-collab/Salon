import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-tan/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-5" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border-gold/20 text-gold mb-8"
        >
          <Sparkles size={16} />
          <span className="text-xs font-bold tracking-[0.2em] uppercase">The Ultimate Luxury Experience</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-serif font-bold leading-tight mb-6"
        >
          Luxury Salon & <br />
          <span className="text-gold italic">Spa Experience</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-luxury-dark/80 mb-10 font-light leading-relaxed"
        >
          Rediscover your inner beauty and peace. Our world-class stylists and therapists 
          are dedicated to providing you with an unparalleled journey of relaxation and care.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => document.getElementById('booking')?.scrollIntoView()}
            className="group relative px-8 py-4 bg-luxury-dark text-white rounded-full overflow-hidden transition-all duration-300 hover:pr-12"
          >
            <span className="relative z-10 font-medium tracking-wide">BOOK APPOINTMENT</span>
            <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300" />
          </button>
          
          <button
            onClick={() => document.getElementById('services')?.scrollIntoView()}
            className="px-8 py-4 glass rounded-full font-medium tracking-wide hover:bg-white transition-all duration-300"
          >
            VIEW SERVICES
          </button>
        </motion.div>
      </div>

      {/* Floating 3D-like elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-[10%] hidden lg:block"
      >
        <div className="w-24 h-24 glass rounded-2xl flex items-center justify-center luxury-shadow">
          <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full bg-gold" />
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -5, 0],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-[10%] hidden lg:block"
      >
        <div className="w-32 h-32 glass rounded-full flex items-center justify-center luxury-shadow">
          <div className="w-16 h-16 rounded-full border-2 border-gold/30 border-dashed animate-spin-slow" />
        </div>
      </motion.div>
    </section>
  );
}
