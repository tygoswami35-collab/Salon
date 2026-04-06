import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Phone, Sparkles, MessageCircle } from 'lucide-react';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a server
    alert('Booking request sent! We will contact you shortly.');
  };

  const handleWhatsApp = () => {
    const message = `Hi Lumina, I'd like to book an appointment for ${formData.service || 'a service'} on ${formData.date || 'a specific date'}. My name is ${formData.name}.`;
    window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="booking" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-stretch gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 bg-luxury-dark text-white p-10 md:p-16 rounded-[3rem] luxury-shadow relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 relative z-10">
              Book Your <br />
              <span className="text-gold italic">Experience</span>
            </h2>
            <p className="text-white/60 mb-10 font-light leading-relaxed relative z-10">
              Ready for a transformation? Fill out the form or reach out via WhatsApp 
              for instant booking. Our concierge will confirm your slot within 30 minutes.
            </p>

            <div className="space-y-6 relative z-10">
              <button
                onClick={handleWhatsApp}
                className="w-full flex items-center justify-center space-x-3 bg-[#25D366] text-white py-4 rounded-2xl font-bold hover:scale-[1.02] transition-transform"
              >
                <MessageCircle size={24} />
                <span>BOOK VIA WHATSAPP</span>
              </button>
              
              <div className="flex items-center space-x-4 p-6 glass border-white/10 rounded-2xl">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center text-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-widest">Call for Inquiry</p>
                  <p className="text-xl font-bold">+1 (234) 567-890</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:w-1/2 glass p-10 md:p-16 rounded-[3rem] luxury-shadow border-gold/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-luxury-dark/50 ml-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={18} />
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full bg-cream border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-gold/50 outline-none transition-all"
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-luxury-dark/50 ml-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={18} />
                    <input
                      type="tel"
                      required
                      placeholder="+1 (234) 567-890"
                      className="w-full bg-cream border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-gold/50 outline-none transition-all"
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-luxury-dark/50 ml-2">Select Service</label>
                <div className="relative">
                  <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={18} />
                  <select
                    required
                    className="w-full bg-cream border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-gold/50 outline-none transition-all appearance-none"
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option value="">Select a service</option>
                    <option value="Hair Styling">Hair Styling</option>
                    <option value="Luxury Makeup">Luxury Makeup</option>
                    <option value="Spa & Massage">Spa & Massage</option>
                    <option value="Skincare">Skincare</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-luxury-dark/50 ml-2">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={18} />
                    <input
                      type="date"
                      required
                      className="w-full bg-cream border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-gold/50 outline-none transition-all"
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-luxury-dark/50 ml-2">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={18} />
                    <input
                      type="time"
                      required
                      className="w-full bg-cream border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-gold/50 outline-none transition-all"
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-luxury-dark text-white py-5 rounded-2xl font-bold tracking-widest uppercase hover:bg-gold transition-all duration-300 luxury-shadow"
              >
                CONFIRM BOOKING
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
