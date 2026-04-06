import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Award, Users, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-cream relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden luxury-shadow">
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1200"
                alt="Salon Interior"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 glass rounded-3xl p-8 luxury-shadow z-20 hidden md:block">
              <div className="text-gold mb-4">
                <Award size={40} />
              </div>
              <h4 className="text-xl font-bold mb-2">Award Winning</h4>
              <p className="text-sm text-luxury-dark/70">Recognized for excellence in beauty and customer care since 2015.</p>
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/10 rounded-full blur-2xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Where Beauty Meets <br />
              <span className="text-gold italic">Excellence</span>
            </h2>
            <p className="text-luxury-dark/80 text-lg mb-8 leading-relaxed font-light">
              Lumina was founded on the principle that beauty is more than skin deep. 
              We provide a sanctuary where you can escape the noise of the world and 
              immerse yourself in a world of luxury, quality, and care.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {[
                { icon: <ShieldCheck className="text-gold" />, text: 'Highest Hygiene Standards' },
                { icon: <Users className="text-gold" />, text: 'Certified Professionals' },
                { icon: <CheckCircle2 className="text-gold" />, text: 'Premium Products Only' },
                { icon: <Award className="text-gold" />, text: 'Personalized Experience' },
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3">
                  {item.icon}
                  <span className="font-medium text-luxury-dark/90">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="p-8 glass rounded-3xl luxury-shadow border-gold/10">
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100"
                  alt="Lead Stylist"
                  className="w-16 h-16 rounded-full object-cover border-2 border-gold"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h5 className="font-bold">Elena Vance</h5>
                  <p className="text-sm text-gold font-medium uppercase tracking-widest">Master Stylist & Founder</p>
                </div>
              </div>
              <p className="text-luxury-dark/60 italic text-sm">
                "Our mission is to make every client feel like the best version of themselves. 
                Luxury is not just a service, it's a feeling we cultivate."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
