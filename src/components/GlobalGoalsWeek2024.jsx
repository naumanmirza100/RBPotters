import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Users, Award, ExternalLink } from 'lucide-react';

const GlobalGoalsWeek2024 = () => {
  return (
    <section className="relative overflow-hidden bg-white rounded-3xl shadow-xl border border-slate-100 mb-24">
      {/* Embed Font Styles */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Poppins:wght@300;400;500;600&display=swap');
        `}
      </style>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-purple-100/50 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-blue-100/50 to-transparent rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="relative z-10 px-6 py-12 md:py-16 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-purple-200">
                Global Recognition
              </span>
              <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-blue-100 flex items-center gap-1">
                <Globe size={12} /> Liverpool, UK
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>
              Global Goals Week <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">2024 Liverpool</span>
            </h2>

            <div className="space-y-6 text-slate-600 text-lg font-light leading-relaxed" style={{ fontFamily: "'Poppins', sans-serif" }}>
              <p>
                In September 2024, I had the distinct privilege of representing Heritage Craft Research at <strong className="text-slate-900 font-medium">Global Goals Week in Liverpool</strong>. This pivotal gathering brought together international change-makers, policymakers, and innovators dedicated to accelerating progress on the United Nations Sustainable Development Goals.
              </p>
              
              <p>
                Our participation underscored a deep commitment to <strong className="text-purple-700 font-medium">SDG 12 (Responsible Consumption & Production)</strong> and <strong className="text-purple-700 font-medium">SDG 8 (Decent Work & Economic Growth)</strong>. It was a profound opportunity to demonstrate how traditional craftsmanship, when viewed through a research-led lens, can become a powerful vehicle for sustainable economic development.
              </p>

              <div className="bg-gradient-to-r from-slate-50 to-white p-6 rounded-xl border border-slate-100 shadow-sm mt-6">
                <p className="text-sm md:text-base text-slate-700 italic">
                  "The event opened doors for global networking and collaboration, validating our mission to build a green creative economy that honors both our cultural heritage and the planet's future."
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
               <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                  <Users size={16} className="text-purple-500" />
                  <span>Global Networking</span>
               </div>
               <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                  <Award size={16} className="text-purple-500" />
                  <span>UN SDG Alignment</span>
               </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative order-1 lg:order-2 group"
          >
            {/* Background Accent Card */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl transform rotate-3 scale-105 opacity-20 group-hover:rotate-6 transition-transform duration-500"></div>
            
            {/* Main Image Container */}
            <div className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 z-10 transition-opacity duration-300 group-hover:opacity-40"></div>
              
              <img 
                src="https://horizons-cdn.hostinger.com/0bc935b3-19b6-4766-b38b-1a39caa550aa/377c805b1d677ad83b0ba2160ae723b3.png" 
                alt="Global Goals Week 2024 Liverpool Group Photo" 
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 z-20">
                <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg shadow-lg border border-white/50">
                   <p className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-1">Event</p>
                   <p className="text-sm font-semibold text-purple-700">Liverpool Climate Week</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default GlobalGoalsWeek2024;