import React from 'react';
import { motion } from 'framer-motion';

const ConsultationForm = () => {
  return (
    <section id="consultation" className="bg-slate-900 relative overflow-hidden">
      <div className="flex flex-col lg:flex-row">
        
        {/* Left Side - Image */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="w-full lg:w-1/2 h-[50vh] lg:h-auto relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop" 
            alt="Medical Professional" 
            className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/10 via-slate-900/50 to-slate-900 lg:bg-gradient-to-t lg:from-slate-900/80 lg:to-transparent"></div>
        </motion.div>

        {/* Right Side - Content */}
        <div className="w-full lg:w-1/2 py-24 lg:py-40 px-6 lg:px-20 flex flex-col justify-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-[10px] uppercase tracking-widest text-teal-400 font-semibold mb-6 block">Take the First Step</span>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-white leading-[1.1] tracking-tight mb-8">
              Book Your <br/>
              <span className="italic text-slate-400 font-light">Consultation.</span>
            </h2>
            
            <p className="text-slate-400 text-lg font-light leading-relaxed mb-16 max-w-md">
              Connect with our expert dermatologists to discuss a personalized treatment plan tailored to your unique aesthetic goals.
            </p>

            {/* Aesthetic "Form" elements (visual only, acting as a CTA wrapper) */}
            <div className="space-y-8 mb-16 max-w-md">
              <div className="border-b border-slate-700 pb-2">
                <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">Phone</p>
                <p className="text-2xl font-light text-white">+91 87555 65853</p>
              </div>
              <div className="border-b border-slate-700 pb-2 flex justify-between items-end">
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">Hours</p>
                  <p className="text-lg font-light text-white">Mon & Thu-Sun: 10:30am - 8:30pm</p>
                </div>
                <p className="text-xs text-rose-400 uppercase tracking-widest mb-1">Closed Tue-Wed</p>
              </div>
            </div>

            <a 
              href="https://wa.me/918755565853?text=Hi%20Mira%20Aesthetic%20Clinic,%20I%20would%20like%20to%20discuss%20a%20treatment." 
              target="_blank" rel="noreferrer"
              className="inline-block bg-white text-slate-900 px-12 py-5 font-medium text-sm tracking-widest uppercase hover:bg-brand-primary hover:text-white transition-colors duration-300"
            >
              Start Chat via WhatsApp
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default ConsultationForm;
