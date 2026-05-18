import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 lg:py-40 bg-slate-50 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {/* Massive Typography Quote */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-24 lg:mb-32"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] font-display font-medium text-slate-900 leading-[1.1] tracking-tight max-w-4xl">
            "True aesthetic beauty is the harmony of <span className="italic text-slate-500 font-light">advanced science</span> and personalized clinical care."
          </h2>
        </motion.div>

        {/* Content & Image Overlap */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-16 relative">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full lg:w-5/12 z-10 lg:-mb-12"
          >
            <div className="bg-white p-10 lg:p-14 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] border border-slate-100">
              <span className="text-[10px] uppercase tracking-widest text-brand-primary font-semibold mb-6 block">Our Philosophy</span>
              <p className="text-slate-600 text-lg leading-relaxed mb-6 font-light">
                At Mira Aesthetic Skin & Hair Clinic, we believe in a medical approach to aesthetics. Our treatments are rooted in science, utilizing FDA-approved technology and performed by top-tier dermatologists in Noida.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed font-light mb-8">
                Whether you are seeking hair restoration, anti-aging solutions, or body contouring, our focus is entirely on delivering safe, effective, and transformative results tailored specifically to you.
              </p>
              <div className="grid grid-cols-2 gap-8 border-t border-slate-100 pt-8">
                <div>
                  <p className="text-3xl font-display font-medium text-slate-900 mb-1">FDA</p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Approved Tech</p>
                </div>
                <div>
                  <p className="text-3xl font-display font-medium text-slate-900 mb-1">10k+</p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Happy Patients</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="w-full lg:w-8/12 lg:absolute right-0 top-0 lg:-translate-y-24"
          >
            <div className="aspect-[16/10] overflow-hidden bg-slate-200">
              <img 
                src="/images/about.jpg" 
                alt="Mira Clinic Consulting Office" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
