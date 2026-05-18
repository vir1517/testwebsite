import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-24 pb-12 lg:pt-0 lg:pb-0 flex items-center bg-white overflow-hidden">
      <div className="max-w-[1400px] w-full mx-auto px-6 lg:px-12 flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-0">
        
        {/* Text Content - Left Side */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full lg:w-5/12 flex flex-col justify-center relative z-10 py-10 lg:py-0"
        >
          <div className="w-12 h-[1px] bg-brand-primary mb-8 hidden lg:block"></div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-display font-medium text-slate-900 leading-[1.05] tracking-tight mb-8">
            Mira <br/>
            <span className="italic text-slate-500 font-light">Aesthetic</span><br/>
            Clinic.
          </h1>
          
          <p className="text-slate-600 text-lg md:text-xl font-light leading-relaxed max-w-md mb-12">
            State-of-the-art dermatological and aesthetic treatments in Noida. Experience personalized clinical care designed to enhance your natural beauty.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <a 
              href="#consultation" 
              className="bg-slate-900 text-white px-10 py-5 rounded-none hover:bg-brand-primary transition-colors duration-300 font-medium text-sm tracking-widest uppercase"
            >
              Book Consultation
            </a>
            <a 
              href="#services" 
              className="text-slate-900 border-b border-slate-900 pb-1 font-medium text-sm uppercase tracking-widest hover:text-brand-primary hover:border-brand-primary transition-colors duration-300"
            >
              Explore Treatments
            </a>
          </div>
        </motion.div>

        {/* Image Content - Right Side */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          className="w-full lg:w-7/12 h-[50vh] lg:h-screen relative"
        >
          <div className="absolute inset-0 lg:left-12 lg:top-28 lg:bottom-12 overflow-hidden bg-slate-100 rounded-3xl lg:rounded-none">
            <img 
              src="/images/hero.jpg" 
              alt="Mira Aesthetic Clinic Interior" 
              className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-[2s] ease-out"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
