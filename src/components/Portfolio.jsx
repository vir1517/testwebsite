import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "Modern Sliding Wardrobe",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFwr0KeXB-fMszf47Z29EgOylLuqXTEMAQVcFrSVN6vVA4w9Pgdeoh4pE44EcjKX211AlrrITSRZsFn0IdRiuetby5Mak3wnmTWflcw_eb_vuJKt_SwRyLg6du6JRxVwVH3bXNa=s1600",
    category: "Bedroom Design",
    colSpan: "md:col-span-2 lg:col-span-1"
  },
  {
    title: "Premium Modular Kitchen",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGjO3K_G6t2lBCDQ0aVKZuo4UQJtvsjkQ-H1Z1RYI-qkTr6oIHagNkgQ779_adt_VnH3hyZIG-CMy7poOrAo0-AaRScpf6jWXK_8sAmbloHisxy3hse8dbpnNjgp4EDpokSgoJg=s1600",
    category: "Kitchen Design",
    colSpan: "md:col-span-1"
  },
  {
    title: "Kids Bedroom Setup",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEflPXSYetMObfI7xH74G9sgyG3Mqf7-PvsvJJCgkOC_EQvSxGE8Li_CK2pfPMsidr-m6LAqF4z5FHL3geQhERWZAPElYWs5O6NPCcvTBsoCvil2ImQQsmvSsDQadHIufGCV2Gw=s1600",
    category: "Kids Room",
    colSpan: "md:col-span-1"
  },
  {
    title: "Custom Green Wardrobe",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFDGD3igFDNn4ByHhifODnrbUeOZSd-ShKSRxKN8wR5j_8FRcqFpxPOgOO8bHogHjS_C1FTa8GDRr9xX48NvN2FN0BILVL-NztMoGl4V26Lysb6C3OsSvUVbzQLkY6OXVMQMh8=s1600",
    category: "Storage Solutions",
    colSpan: "md:col-span-2 lg:col-span-1"
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-32 bg-black relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-brand-gold/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-3xl">
            <h2 className="text-brand-gold tracking-widest uppercase text-sm font-semibold mb-4">Our Portfolio</h2>
            <h3 className="text-5xl md:text-6xl font-display font-bold text-white leading-tight">
              A Glimpse of <br/> Our <span className="text-gradient drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">Masterpieces</span>
            </h3>
          </div>
          <a 
            href="https://www.youtube.com/@WoodonaInterior" 
            target="_blank" rel="noreferrer" 
            className="text-white hover:text-brand-gold font-semibold flex items-center gap-3 pb-2 border-b-2 border-brand-gold hover:border-white transition-all text-lg group"
          >
            Watch on YouTube 
            <span className="transform group-hover:translate-x-2 transition-transform">&rarr;</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl aspect-[16/10] cursor-pointer shadow-2xl border border-white/5 ${project.colSpan}`}
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Glassmorphism Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-10 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                <div className="backdrop-blur-md bg-white/10 inline-block px-4 py-1.5 rounded-full border border-white/20 mb-4">
                  <p className="text-brand-gold text-xs font-bold tracking-wider uppercase">
                    {project.category}
                  </p>
                </div>
                <h4 className="text-3xl font-display font-bold text-white drop-shadow-lg">
                  {project.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Portfolio;
