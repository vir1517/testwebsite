import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
          
          <a href="#" className="flex flex-col">
            <span className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-none mb-1">Mira</span>
            <span className="text-[11px] sm:text-xs uppercase tracking-widest text-slate-500 font-medium">Aesthetic Clinic</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Philosophy</a>
            <a href="#services" className="text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Treatments</a>
            <a href="#portfolio" className="text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Facilities</a>
            <a href="#consultation" className="px-6 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-brand-primary transition-colors shadow-sm">
              Book Consultation
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-slate-900"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col items-center justify-center"
          >
            <button 
              className="absolute top-6 right-6 text-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>

            <div className="flex flex-col items-center gap-8 text-2xl font-display">
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-slate-800 hover:text-brand-primary transition-colors">Philosophy</a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-slate-800 hover:text-brand-primary transition-colors">Treatments</a>
              <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="text-slate-800 hover:text-brand-primary transition-colors">Facilities</a>
              <a href="#consultation" onClick={() => setMobileMenuOpen(false)} className="mt-8 px-8 py-3 rounded-full bg-slate-900 text-white text-lg font-sans font-medium hover:bg-brand-primary transition-colors shadow-lg">
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
