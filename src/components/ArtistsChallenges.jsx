import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, HeartHandshake, TrendingUp } from 'lucide-react';

const ArtistsChallenges = () => {
  return (
    <section className="relative py-24 bg-slate-900 overflow-hidden">
      {/* Font Injection */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Poppins:wght@300;400;500;600&display=swap');
        `}
      </style>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />
      
      {/* Geometric Accents */}
      <div className="absolute top-20 left-10 w-20 h-1 bg-gradient-to-r from-purple-500 to-transparent opacity-50" />
      <div className="absolute bottom-20 right-10 w-20 h-1 bg-gradient-to-l from-purple-500 to-transparent opacity-50" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & Visuals */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-6 backdrop-blur-sm">
                <AlertCircle size={16} />
                <span style={{ fontFamily: "'Poppins', sans-serif" }}>Critical Insight</span>
              </div>

              <h2 
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Common Problem <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-purple-400">
                  faced by our Artists
                </span>
              </h2>

              {/* Abstract decorative cards */}
              <div className="relative mt-12 hidden md:block h-64">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="absolute top-0 left-0 bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl w-64 shadow-xl z-20"
                >
                  <div className="flex items-center gap-3 mb-3 text-purple-300">
                    <HeartHandshake size={24} />
                    <span className="font-semibold text-sm font-poppins">Fair Trade Gap</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full mb-2">
                    <div className="h-full w-1/3 bg-purple-500 rounded-full"></div>
                  </div>
                  <p className="text-xs text-slate-400">Limited market access</p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="absolute top-24 left-32 bg-gradient-to-br from-purple-600 to-blue-700 p-6 rounded-2xl w-64 shadow-2xl z-30"
                >
                  <div className="flex items-center gap-3 mb-3 text-white">
                    <TrendingUp size={24} />
                    <span className="font-semibold text-sm font-poppins">Our Solution</span>
                  </div>
                  <p className="text-xs text-purple-100 leading-relaxed">
                    Connecting heritage skills to conscious, design-driven global economies.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Text Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 md:p-12 rounded-3xl relative group hover:bg-white/10 transition-colors duration-500"
            >
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-tr-3xl transition-opacity group-hover:opacity-100 opacity-50"></div>

              <div className="relative z-10">
                <p 
                  className="text-lg md:text-xl text-slate-300 leading-loose font-light"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  <span className="text-purple-300 font-medium text-2xl float-left mr-3 mt-[-6px]" style={{ fontFamily: "'Playfair Display', serif" }}>M</span>
                  any skilled artisans live in rural areas with limited access to education, technology, or global markets. They struggle to represent themselves or adapt their heritage skills to modern platforms. As a result, their product is being sold a lot but they are never recognised in the way they should be, and their craft remains underutilized and disconnected from international demand. For decades, the master artisans of Multan have struggled with diminishing returns, exploitative middlemen, and health hazards associated with traditional glazing methods. Without direct access to global markets or modern safety equipment, many are forced to abandon their ancestral craft, leading to a rapid decline in this centuries-old heritage. We aim to bridge this gap connecting traditional artisans with global opportunities gradually from our region, by aligning their skills to the interests and product needs of today's conscious, design-driven economies.
                </p>
              </div>

              {/* Subtle bottom line */}
              <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent mt-8"></div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ArtistsChallenges;