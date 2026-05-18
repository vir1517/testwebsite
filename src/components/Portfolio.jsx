import React from 'react';
import { motion } from 'framer-motion';

const gallery = [
  "/images/about.jpg",
  "/images/portfolio1.jpg",
  "/images/service3.jpg",
  "/images/service1.jpg"
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 lg:py-40 bg-slate-50 relative overflow-hidden">
      
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 mb-16 lg:mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-brand-primary font-semibold mb-6 block">Our Facilities</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-medium text-slate-900 leading-[1.1] tracking-tight">
            A Space Designed <br/>
            <span className="italic text-slate-500 font-light">for Healing.</span>
          </h2>
        </div>
      </div>

      {/* Edge to Edge Gallery Container */}
      <div className="w-full flex overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-12">
        {/* Placeholder for first padding */}
        <div className="min-w-[24px] lg:min-w-[calc((100vw-1200px)/2)] shrink-0"></div>
        
        <div className="flex gap-4 sm:gap-8">
          {gallery.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: idx * 0.1 }}
              className="w-[85vw] sm:w-[60vw] lg:w-[45vw] shrink-0 snap-center aspect-[4/3] bg-slate-200 overflow-hidden relative group"
            >
              <img 
                src={img} 
                alt={`Clinic Facility ${idx + 1}`} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[2s] ease-out"
              />
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>

        {/* Placeholder for last padding */}
        <div className="min-w-[24px] lg:min-w-[calc((100vw-1200px)/2)] shrink-0"></div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </section>
  );
};

export default Portfolio;
