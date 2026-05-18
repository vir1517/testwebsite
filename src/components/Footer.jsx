import React from 'react';
import { MapPin, Phone, Mail, Facebook, Youtube, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-1/3 h-64 bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6 tracking-wide leading-tight">
              Sandesh <span className="text-brand-gold">Interiors</span> <br/>
              <span className="text-xl sm:text-2xl text-gray-400">& Real Estate</span>
            </h2>
            <p className="text-gray-400 mb-8 text-base leading-relaxed font-light">
              Premium turnkey home solutions, construction, and real estate services. Making your dream spaces a reality.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-brand-gold hover:text-black hover:scale-110 transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-brand-gold hover:text-black hover:scale-110 transition-all duration-300">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-brand-gold hover:text-black hover:scale-110 transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm border-b border-brand-gold/30 pb-3 inline-block">Quick Links</h4>
            <ul className="space-y-4 text-base font-light">
              <li><a href="#about" className="text-gray-400 hover:text-brand-gold hover:translate-x-1 inline-block transition-all">About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-brand-gold hover:translate-x-1 inline-block transition-all">Our Services</a></li>
              <li><a href="#portfolio" className="text-gray-400 hover:text-brand-gold hover:translate-x-1 inline-block transition-all">Portfolio</a></li>
              <li><a href="#consultation" className="text-gray-400 hover:text-brand-gold hover:translate-x-1 inline-block transition-all">Contact Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm border-b border-brand-gold/30 pb-3 inline-block">Services</h4>
            <ul className="space-y-4 text-base font-light text-gray-400">
              <li>Interior Design</li>
              <li>Construction Services</li>
              <li>Realty & Real Estate</li>
              <li>Modular Kitchens</li>
              <li>Wall Panels & Louvers</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm border-b border-brand-gold/30 pb-3 inline-block">Contact Us</h4>
            <ul className="space-y-5 text-base font-light">
              <li className="flex items-start gap-4 text-gray-400">
                <MapPin className="w-6 h-6 text-brand-gold shrink-0" />
                <span className="leading-relaxed">H-12, Block H, Industrial Area, Surajpur Site 4, Greater Noida, UP 201315</span>
              </li>
              <li className="flex items-center gap-4 text-gray-400">
                <Phone className="w-6 h-6 text-brand-gold shrink-0" />
                <span>+91 98110 98071</span>
              </li>
              <li className="flex items-center gap-4 text-gray-400">
                <Mail className="w-6 h-6 text-brand-gold shrink-0" />
                <span>info@sandeshinteriors.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-500 font-light">
          <p>&copy; {new Date().getFullYear()} Sandesh Interiors & Real Estate. All rights reserved.</p>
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
