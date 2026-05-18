import React from 'react';
import { motion } from 'framer-motion';
import { Home, Grid, LayoutTemplate, Hammer, Map, Layers } from 'lucide-react';

const services = [
  { icon: <Home className="w-8 h-8"/>, title: "Interior Design", desc: "Residential and commercial interior design tailored to your specific needs." },
  { icon: <Hammer className="w-8 h-8"/>, title: "Construction", desc: "General contracting and construction services with uncompromising quality." },
  { icon: <Map className="w-8 h-8"/>, title: "Realty & Real Estate", desc: "Expert guidance in finding and acquiring the perfect property." },
  { icon: <Grid className="w-8 h-8"/>, title: "Modular Kitchens", desc: "Modern, highly functional kitchens and custom almirahs." },
  { icon: <LayoutTemplate className="w-8 h-8"/>, title: "Wall Panels & Louvers", desc: "Premium 3D panels, tor panels, and louvers for stunning accent walls." },
  { icon: <Layers className="w-8 h-8"/>, title: "Flooring & Ceilings", desc: "LVT flooring tiles and intricate grid wooden ceiling designs." }
];

const Services = () => {
  return (
    <section id="services" className="py-32 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-brand-gold tracking-widest uppercase text-sm font-semibold mb-4">Our Expertise</h2>
          <h3 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
            Comprehensive <span className="text-gradient">Solutions</span>
          </h3>
          <p className="text-gray-400 text-xl font-light">
            We deliver uncompromising quality across a wide range of interior design services. Let our experts craft every corner of your home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="backdrop-blur-sm bg-white/[0.02] p-10 rounded-3xl border border-white/5 hover:border-brand-gold/30 hover:bg-white/[0.04] transition-all duration-500 group"
            >
              <div className="text-brand-gold mb-8 bg-gradient-to-br from-brand-gold/20 to-transparent w-20 h-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_rgba(212,175,55,0.1)]">
                {service.icon}
              </div>
              <h4 className="text-2xl font-display font-bold text-white mb-4 group-hover:text-brand-gold transition-colors">{service.title}</h4>
              <p className="text-gray-400 text-lg leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
