import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Star, CheckCircle } from 'lucide-react';

const stats = [
  { icon: <Users className="w-8 h-8 text-brand-gold"/>, value: "110K+", label: "Facebook Followers" },
  { icon: <Award className="w-8 h-8 text-brand-gold"/>, value: "36.8K+", label: "YouTube Subs" },
  { icon: <Star className="w-8 h-8 text-brand-gold"/>, value: "4.7/5", label: "Google Rating" },
  { icon: <CheckCircle className="w-8 h-8 text-brand-gold"/>, value: "500+", label: "Projects Delivered" }
];

const About = () => {
  return (
    <section id="about" className="py-32 bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-gold/10 via-black to-black opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden relative shadow-[0_0_50px_rgba(212,175,55,0.15)] group">
              <img 
                src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAH8u-GsDm1C3gYA1CksYpVqdN3bRkRDMwxTKXfij2fnZj8EqUBcq2OrbwTGhdPtOvqLNa4DHaJbXK-MPhyH-Cza-lYyPe8aW77nnLcSBuOQluIhSIaDy_1GGjyo-VjOveaBZlOj=s1600" 
                alt="Luxury Living Room Interior" 
                className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500"></div>
            </div>
            
            {/* Floating Glass Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-8 -right-8 backdrop-blur-xl bg-white/10 p-8 rounded-3xl border border-white/20 shadow-2xl hidden md:block"
            >
              <p className="text-brand-gold font-display text-5xl font-bold mb-2">10+</p>
              <p className="text-white font-medium tracking-wide">Years of<br/>Excellence</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-brand-gold"></div>
              <h2 className="text-brand-gold tracking-widest uppercase text-sm font-semibold">About Us</h2>
            </div>
            
            <h3 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">
              Visionary Design by <br/> <span className="text-gradient">Vipin Rajput</span>
            </h3>
            
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed mb-12">
              <p>
                Based in Greater Noida, Woodona Interior is a premier turnkey home solutions company. We specialize in creating bespoke, luxurious, and highly functional spaces tailored to your lifestyle.
              </p>
              <p>
                From concept to execution, our expert team ensures a seamless journey, bringing your dream home to reality with unmatched quality and precision.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="backdrop-blur-md bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-brand-gold/50 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="p-3 bg-brand-gold/10 rounded-xl">
                      {stat.icon}
                    </div>
                    <div className="text-3xl font-bold text-white">{stat.value}</div>
                  </div>
                  <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
