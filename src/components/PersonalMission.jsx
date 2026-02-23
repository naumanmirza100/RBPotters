import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Globe, Sparkles, TrendingUp } from 'lucide-react';

const PersonalMission = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 rounded-3xl mb-24 shadow-2xl border border-slate-100 font-sans">
      {/* Embed Font Styles within component to ensure they load */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Poppins:wght@300;400;500;600&display=swap');
        `}
      </style>

      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />
      
      {/* Content Container */}
      <div className="relative z-10 px-6 py-16 md:py-24 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-purple-100 shadow-sm mb-8">
               <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
              </span>
              <span className="text-sm font-semibold tracking-wide text-purple-900 uppercase">Visionary Leadership</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-slate-900 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Meet <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-purple-600 to-blue-600">Nauman Mirza</span> (NOMS)
            </h1>
            
            <h2 className="text-xl md:text-2xl font-medium text-slate-600 tracking-wide" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Heritage Craft Researcher & Artisan Entrepreneur
            </h2>
          </div>

          {/* Mission Text */}
          <div className="relative bg-white/60 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/60 shadow-xl mb-20">
            <div className="absolute -top-6 -left-6 text-9xl text-purple-100 opacity-50 font-serif select-none">"</div>
            
            <div className="space-y-6 text-lg md:text-xl text-slate-700 leading-relaxed font-light" style={{ fontFamily: "'Poppins', sans-serif" }}>
              <p>
                I am Nauman Mirza (NOMS) a heritage craft researcher and artisan entrepreneur pioneering the academic and global expansion of Multani Blue Pottery. As the first in my family and artisan network to pursue this craft through a research-led lens, I aim to build a sustainable creative business abroad through teaching, workshops, and innovation.
              </p>
              
              <p>
                My work blends centuries-old techniques with design thinking, sustainability, and community-driven enterprise. We also lead the development of vegan-friendly, cruelty-free alternatives to traditional camel skin products for lighting and décor.
              </p>

              <div className="py-4 border-l-4 border-purple-500 pl-6 my-8 bg-purple-50/50 rounded-r-xl">
                <p className="font-normal text-slate-800">
                  The effort will support my vision <strong className="text-purple-700 font-semibold">Sustainable Development Goal 12 (Responsible Consumption and Production)</strong>, as Vegan-friendly, cruelty-free camel skin alternatives, Handcrafted, low-waste production methods including Sustainable materials and ethical artisan practices championing eco-conscious heritage.
                </p>
              </div>

              <div className="py-4 border-l-4 border-blue-500 pl-6 my-8 bg-blue-50/50 rounded-r-xl">
                <p className="font-normal text-slate-800">
                  <strong className="text-blue-700 font-semibold">(SDG 8 – Decent Work & Economic Growth)</strong><br/>
                  By preserving endangered craft skills and creating dignified artisan jobs, my research & business will contribute to sustainable local economies and creative industries.
                </p>
              </div>

              <p>
                My mission aligns values in cultural preservation responsibly, ethical craft, and green creative economies for greener world.
              </p>
            </div>
          </div>

          {/* Pillar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: SDG 12 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl border-t-4 border-purple-500 transition-all duration-300 flex flex-col h-full"
            >
              <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors duration-300">
                <Leaf className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Responsible Production
              </h3>
              <p className="text-sm text-slate-600 mb-4 font-medium uppercase tracking-wider text-purple-700">SDG 12 Goal</p>
              <ul className="space-y-3 mt-auto">
                <li className="flex items-start gap-2 text-slate-600 text-sm font-light">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                  <span>Vegan-friendly alternatives</span>
                </li>
                <li className="flex items-start gap-2 text-slate-600 text-sm font-light">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                  <span>Low-waste production</span>
                </li>
                <li className="flex items-start gap-2 text-slate-600 text-sm font-light">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                  <span>Ethical artisan practices</span>
                </li>
              </ul>
            </motion.div>

            {/* Card 2: Cultural Preservation */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl border-t-4 border-blue-500 transition-all duration-300 flex flex-col h-full"
            >
               <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                <Globe className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Cultural Preservation
              </h3>
              <p className="text-sm text-slate-600 mb-4 font-medium uppercase tracking-wider text-blue-700">Heritage Focus</p>
              <ul className="space-y-3 mt-auto">
                <li className="flex items-start gap-2 text-slate-600 text-sm font-light">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                  <span>Championing heritage crafts</span>
                </li>
                <li className="flex items-start gap-2 text-slate-600 text-sm font-light">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                  <span>Blending tradition & innovation</span>
                </li>
                <li className="flex items-start gap-2 text-slate-600 text-sm font-light">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                  <span>Knowledge transfer</span>
                </li>
              </ul>
            </motion.div>

            {/* Card 3: Green Creative Economy */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl border-t-4 border-emerald-500 transition-all duration-300 flex flex-col h-full"
            >
               <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors duration-300">
                <TrendingUp className="w-7 h-7 text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Green Creative Economy
              </h3>
              <p className="text-sm text-slate-600 mb-4 font-medium uppercase tracking-wider text-emerald-700">SDG 8 Goal</p>
              <ul className="space-y-3 mt-auto">
                <li className="flex items-start gap-2 text-slate-600 text-sm font-light">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span>Decent Work & Economic Growth</span>
                </li>
                <li className="flex items-start gap-2 text-slate-600 text-sm font-light">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span>Dignified artisan jobs</span>
                </li>
                <li className="flex items-start gap-2 text-slate-600 text-sm font-light">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span>Sustainable local economies</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PersonalMission;