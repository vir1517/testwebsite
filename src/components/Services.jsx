import React from 'react';
import { motion } from 'framer-motion';

const treatments = [
  {
    title: "Skin & Anti-Aging",
    desc: "Achieve a radiant, youthful glow with our advanced skin treatments. We specialize in medical-grade HydraFacials, Pico Laser therapy, and specialized chemical peels designed to target pigmentation, fine lines, and uneven texture.",
    features: ["HydraFacial MD", "Pico Laser", "Chemical Peels"],
    image: "/images/service1.jpg"
  },
  {
    title: "Hair Restoration",
    desc: "Reclaim your confidence with our clinically proven hair and scalp care solutions. Using cutting-edge PRP (Platelet-Rich Plasma), GFC, and stem cell therapies, we stimulate natural hair growth and improve scalp health.",
    features: ["PRP Therapy", "GFC Treatment", "Stem Cell Therapy"],
    image: "/images/service2.jpg"
  },
  {
    title: "Clinical Aesthetics",
    desc: "Refine and enhance your natural contours. Our expert dermatologists perform safe, minimally invasive procedures including premium dermal fillers, Botox, and advanced body contouring to sculpt your desired aesthetic.",
    features: ["Dermal Fillers", "Botox", "Body Contouring"],
    image: "/images/service3.jpg"
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 lg:py-40 bg-white relative">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        <div className="mb-20 lg:mb-32">
          <span className="text-[10px] uppercase tracking-widest text-brand-primary font-semibold mb-6 block">Our Expertise</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-medium text-slate-900 leading-[1.1] tracking-tight">
            Flagship <span className="italic text-slate-500 font-light">Treatments</span>
          </h2>
        </div>

        <div className="space-y-32">
          {treatments.map((treatment, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={idx} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-20`}>
                
                {/* Image */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1 }}
                  className="w-full lg:w-1/2"
                >
                  <div className="aspect-[4/5] lg:aspect-square overflow-hidden bg-slate-100 relative group">
                    <img 
                      src={treatment.image} 
                      alt={treatment.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[2s] ease-out"
                    />
                  </div>
                </motion.div>

                {/* Text */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="w-full lg:w-1/2"
                >
                  <h3 className="text-3xl sm:text-4xl font-display font-medium text-slate-900 mb-6">{treatment.title}</h3>
                  <p className="text-slate-600 text-lg font-light leading-relaxed mb-10 max-w-lg">
                    {treatment.desc}
                  </p>
                  
                  <ul className="space-y-4 mb-10">
                    {treatment.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-4 text-slate-800 font-medium text-sm tracking-wide uppercase">
                        <div className="w-8 h-[1px] bg-brand-primary"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a 
                    href="#consultation" 
                    className="inline-block border-b border-slate-900 pb-1 font-medium text-sm uppercase tracking-widest hover:text-brand-primary hover:border-brand-primary transition-colors duration-300"
                  >
                    Learn More & Book
                  </a>
                </motion.div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;
