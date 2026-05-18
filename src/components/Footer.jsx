import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-20 pb-10 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-1/3 h-64 bg-brand-primary/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6 tracking-wide leading-tight">
              Mira <span className="text-brand-primary">Aesthetic</span> <br/>
              <span className="text-xl sm:text-2xl text-slate-400">Clinic</span>
            </h2>
            <p className="text-slate-400 mb-8 text-base leading-relaxed font-light">
              Advanced dermatological treatments, hair restoration, and clinical aesthetics in Noida.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-brand-primary hover:text-white hover:scale-110 transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-brand-primary hover:text-white hover:scale-110 transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm border-b border-slate-700 pb-3 inline-block">Quick Links</h4>
            <ul className="space-y-4 text-base font-light">
              <li><a href="#about" className="text-slate-400 hover:text-brand-primary hover:translate-x-1 inline-block transition-all">About Us</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-brand-primary hover:translate-x-1 inline-block transition-all">Treatments</a></li>
              <li><a href="#portfolio" className="text-slate-400 hover:text-brand-primary hover:translate-x-1 inline-block transition-all">Our Clinic</a></li>
              <li><a href="#consultation" className="text-slate-400 hover:text-brand-primary hover:translate-x-1 inline-block transition-all">Book Consultation</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm border-b border-slate-700 pb-3 inline-block">Treatments</h4>
            <ul className="space-y-4 text-base font-light text-slate-400">
              <li>Skin & Anti-Aging</li>
              <li>Hair & Scalp Care</li>
              <li>Body Contouring</li>
              <li>Laser Hair Removal</li>
              <li>Clinical Aesthetics</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm border-b border-slate-700 pb-3 inline-block">Contact Us</h4>
            <ul className="space-y-5 text-base font-light">
              <li className="flex items-start gap-4 text-slate-400">
                <MapPin className="w-6 h-6 text-brand-primary shrink-0" />
                <span className="leading-relaxed">Upper Ground 25, Antriksh Golf City Market, Sector 150, Noida, UP 201304</span>
              </li>
              <li className="flex items-center gap-4 text-slate-400">
                <Phone className="w-6 h-6 text-brand-primary shrink-0" />
                <span>+91 87555 65853</span>
              </li>
              <li className="flex items-center gap-4 text-slate-400">
                <Mail className="w-6 h-6 text-brand-primary shrink-0" />
                <span>contact@miraclinic.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500 font-light">
          <p>&copy; {new Date().getFullYear()} Mira Aesthetic Skin & Hair Clinic. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
