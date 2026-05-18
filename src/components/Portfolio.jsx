import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "Premium Living Space",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAG1v4UQCr3BWq6-s87aNS4-kgSPLSUP6HIKd1hBP9LsslJLUCipFW_nI7e7ApSzbU73LqCQHzPn4aFoTG8l-6AWrq5fT5xs-FRo-mkPURfcrMoTihCNZ3MECjhMS8m3ATusyJHITqcXyxFt=s1600",
    category: "Living Room Design",
    colSpan: "md:col-span-2 lg:col-span-1"
  },
  {
    title: "Modern Modular Kitchen",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHDcyNaVAKqo8BfYfWrCJGnDm1DTioFOsJtoim3kq07zYTOLl9dsZCCRtxkBAhK8INHo8tP4PPxFtCsQQowGTp8HKnGWBuGtHVNMkvvynW86ZOs2TtQM8oSxTqM_vA4ycCPdiSDCyJ3SJ6E=s1600",
    category: "Kitchen Design",
    colSpan: "md:col-span-1"
  },
  {
    title: "Elegant Wall Panels",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGEQq7ExTVurog73CRXwE1tmiHCs1VXeLJSc8lH3smJOCYsiTyYjcYzoa60NPKnQfLuF5ZUwE9zfMVhN3zQGccq2N4lL0Lo60piXVX_qMCurY2orNP1-Qz0fHtOdnmd3btDszQOWQ=s1600",
    category: "Interior Accents",
    colSpan: "md:col-span-1"
  },
  {
    title: "Custom Wooden Ceilings",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGziDhh0Le_Iw8lE_RrpVs7HtmrH_cwlKP1_ftXDELu6hywNxzIqAYyL1446O5Rz2zbdAGk2eB7-MO9fhCHU3dm2A08b8eHKI3EmxieCpYQvkO_D0HjaMQJx5tmy_gtWn0Bdy2qkWWxBwHA=s1600",
    category: "Ceiling Design",
    colSpan: "md:col-span-2 lg:col-span-1"
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-32 bg-black relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-brand-gold/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-6 md:gap-8">
          <div className="max-w-3xl">
            <h2 className="text-brand-gold tracking-widest uppercase text-sm font-semibold mb-4">Our Portfolio</h2>
            <h3 className="text-5xl md:text-6xl font-display font-bold text-white leading-tight">
              A Glimpse of <br/> Our <span className="text-gradient drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">Masterpieces</span>
            </h3>
          </div>
          <a 
            href="#consultation" 
            className="text-white hover:text-brand-gold font-semibold flex items-center gap-3 pb-2 border-b-2 border-brand-gold hover:border-white transition-all text-lg group"
          >
            Book a Consultation 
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
