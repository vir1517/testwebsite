import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, PlayCircle } from 'lucide-react';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0 w-full h-[120%]"
        style={{ 
          y: y1,
          backgroundImage: 'url("https://lh3.googleusercontent.com/gps-cs-s/APNQkAEohUe9Su7L_TU9DFMZEnFA_F1JEu0zsrY96XHFs1gXfgDE31w1BID49ZqP-F-bgYG7MyDmKpbtDogQfwA_c2IE_Zff2hJPyweeD30cQQ4AjpaK6sa1QW89QYRRmoBN2H1-2w_GJToiEt8=s1600")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black"></div>
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 text-center px-4 w-full max-w-6xl mx-auto mt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="backdrop-blur-md bg-black/20 p-10 md:p-16 rounded-3xl border border-white/10 shadow-[0_0_100px_rgba(212,175,55,0.15)]"
        >
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-brand-gold/30 bg-brand-gold/10 backdrop-blur-sm">
            <span className="text-brand-gold tracking-widest uppercase text-[10px] sm:text-xs font-semibold">
              Premium Interior & Real Estate Solutions • Greater Noida
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-[1.1] mb-6">
            Sandesh <br className="hidden sm:block"/>
            <span className="text-gradient drop-shadow-[0_0_20px_rgba(212,175,55,0.5)]">Interiors</span> <br className="block sm:hidden"/>
            <span className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-300 block mt-2 md:mt-4">& Real Estate</span>
          </h1>
          
          <p className="text-gray-300 text-lg md:text-2xl max-w-3xl mx-auto mb-10 font-light leading-relaxed">
            Premium interior design, general contracting, and real estate solutions. We transform spaces with unmatched craftsmanship.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="https://wa.me/919811098071?text=Hi%20Sandesh%20Interiors,%20I%20would%20like%20to%20book%20a%20consultation." 
              target="_blank" rel="noreferrer"
              className="bg-brand-gold hover:bg-yellow-500 text-black px-10 py-5 rounded-full font-bold text-lg transition-all flex items-center gap-2 group w-full sm:w-auto justify-center hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-105"
            >
              Chat on WhatsApp
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#portfolio" 
              className="backdrop-blur-sm bg-white/5 border border-white/20 hover:bg-white/10 text-white px-10 py-5 rounded-full font-semibold text-lg transition-all w-full sm:w-auto justify-center flex items-center gap-3 hover:scale-105"
            >
              <PlayCircle className="w-6 h-6 text-brand-gold" />
              Watch Our Work
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Glow Effects */}
      <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-brand-gold/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-blue-900/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none"></div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <div className="w-8 h-14 border-2 border-white/30 rounded-full flex justify-center p-1.5 backdrop-blur-sm bg-white/5">
          <div className="w-1.5 h-3 bg-brand-gold rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
