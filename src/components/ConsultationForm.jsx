import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';

const ConsultationForm = () => {
  return (
    <section id="consultation" className="py-32 bg-black relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[80%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-gold/15 via-black to-black opacity-60"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="backdrop-blur-xl bg-white/[0.03] p-8 sm:p-12 md:p-20 rounded-[3rem] border border-white/10 shadow-[0_0_80px_rgba(212,175,55,0.1)] relative overflow-hidden"
        >
          {/* Decorative Corner Gradients */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-brand-gold/20 blur-[100px] rounded-full"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-900/20 blur-[100px] rounded-full"></div>

          <div className="relative z-10">
            <h2 className="text-brand-gold tracking-widest uppercase text-sm font-semibold mb-6">Let's Connect</h2>
            <h3 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-8 leading-tight">
              Ready to Build Your <br className="hidden md:block" />
              <span className="text-gradient drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]">Dream Home?</span>
            </h3>
            
            <p className="text-gray-300 text-xl md:text-2xl font-light max-w-2xl mx-auto mb-16 leading-relaxed">
              Skip the forms. Talk directly to our design experts. 
              Call us now or start a chat on WhatsApp for an instant consultation.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8">
              <a 
                href="https://wa.me/919811098071?text=Hi%20Sandesh%20Interiors,%20I%20would%20like%20to%20discuss%20my%20interior%20project." 
                target="_blank" rel="noreferrer"
                className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebd5a] text-white px-6 py-4 sm:px-10 sm:py-6 rounded-full font-bold text-lg sm:text-xl transition-all flex items-center justify-center gap-3 sm:gap-4 hover:shadow-[0_0_40px_rgba(37,211,102,0.4)] hover:scale-105 group"
              >
                <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8 group-hover:scale-110 transition-transform" />
                Chat on WhatsApp
              </a>
              
              <a 
                href="tel:+919811098071" 
                className="w-full sm:w-auto backdrop-blur-md bg-white/5 border border-white/20 hover:bg-white/10 hover:border-brand-gold text-white px-6 py-4 sm:px-10 sm:py-6 rounded-full font-bold text-lg sm:text-xl transition-all flex items-center justify-center gap-3 sm:gap-4 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:scale-105 group"
              >
                <Phone className="w-6 h-6 sm:w-8 sm:h-8 text-brand-gold group-hover:rotate-12 transition-transform" />
                +91 98110 98071
              </a>
            </div>
            
            <p className="mt-10 text-gray-500 font-medium tracking-wide">Available Mon-Sun, 9:00 AM - 5:00 PM</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ConsultationForm;
