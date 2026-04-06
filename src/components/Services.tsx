import React from 'react';
import { motion } from 'motion/react';
import { Scissors, Sparkles, Flower2, Heart } from 'lucide-react';

const services = [
  {
    title: 'Hair Styling',
    description: 'Expert cuts, coloring, and treatments tailored to your unique style.',
    icon: <Scissors className="w-8 h-8" />,
    price: 'From $45',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
    category: 'Hair'
  },
  {
    title: 'Luxury Makeup',
    description: 'Professional makeup for weddings, events, or a glamorous night out.',
    icon: <Sparkles className="w-8 h-8" />,
    price: 'From $60',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800',
    category: 'Makeup'
  },
  {
    title: 'Spa & Massage',
    description: 'Deep relaxation treatments to rejuvenate your body and mind.',
    icon: <Flower2 className="w-8 h-8" />,
    price: 'From $80',
    image: 'https://images.unsplash.com/photo-1544161515-4af6b1d46152?auto=format&fit=crop&q=80&w=800',
    category: 'Spa'
  },
  {
    title: 'Skincare',
    description: 'Advanced facials and skin treatments for a radiant, healthy glow.',
    icon: <Heart className="w-8 h-8" />,
    price: 'From $70',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800',
    category: 'Skincare'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold mb-4"
          >
            Our Premium <span className="text-gold">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-luxury-dark/70 max-w-xl mx-auto font-light"
          >
            Experience the pinnacle of beauty and wellness with our curated selection 
            of luxury treatments.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-cream rounded-3xl overflow-hidden luxury-shadow"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-gold mb-6 luxury-shadow group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-luxury-dark/70 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-gold font-bold">{service.price}</span>
                  <button className="text-xs font-bold tracking-widest uppercase hover:text-gold transition-colors">
                    Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
