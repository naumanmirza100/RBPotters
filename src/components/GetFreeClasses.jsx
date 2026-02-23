import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/Button';
import { Check, Calendar, Phone, Sparkles } from 'lucide-react';

const GetFreeClasses = ({ onOpenModal }) => {
  const images = [
    "https://images.unsplash.com/photo-1596768453353-af35826c90a5",
    "https://images.unsplash.com/photo-1673449295940-96cb4d0e17da",
    "https://images.unsplash.com/photo-1694364784306-fa077b2798bd",
    "https://images.unsplash.com/photo-1675104684943-deb55cb9b972"
  ];

  const features = [
    "Blue Pottery making",
    "Camel skin lamp creation",
    "Glaze techniques",
    "Surface design",
    "Eco-conscious product development"
  ];

  return (
    <section className="py-24 px-4 relative overflow-hidden bg-white">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-50 to-transparent opacity-60 z-0" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#7c3aed]/5 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7c3aed]/10 text-[#7c3aed] font-bold text-sm mb-6 border border-[#7c3aed]/20">
              <Sparkles size={16} />
              <span>Community Initiative</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Free Artisan Training <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7c3aed] to-purple-800">
                & Skill Building
              </span>
            </h2>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Join us for immersive, hands-on physical classes and workshops led by <strong className="text-slate-900">Nauman Mirza</strong> and our master artisan team. Whether you're a beginner, an apprentice, or a skilled worker looking to scale, these sessions are designed to empower the next generation of craftspeople.
            </p>

            <div className="space-y-4 mb-10">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-[#7c3aed]/10 text-[#7c3aed]">
                    <Check size={16} strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="bg-slate-50 border border-purple-100 rounded-2xl p-6 mb-8 relative overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#7c3aed]" />
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm text-[#7c3aed]">
                  <Calendar size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Weekly Weekend Classes</h4>
                  <p className="text-sm text-slate-600 mb-3">
                    Held regularly EVERY WEEKENDS in Multan. Open for all skill levels.
                  </p>
                  <p className="text-xs font-semibold text-[#7c3aed] flex items-center gap-1.5">
                    <Phone size={14} /> 
                    Get in touch to learn, create, and grow with us
                  </p>
                </div>
              </div>
            </div>

            <Button 
              onClick={onOpenModal}
              className="w-full sm:w-auto bg-[#7c3aed] hover:bg-[#6d28d9] text-white px-8 py-4 text-lg shadow-xl shadow-purple-500/20"
            >
              Get Free Classes
            </Button>
          </motion.div>

          {/* Image Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4 md:gap-6 relative"
          >
            <div className="space-y-4 md:space-y-6 mt-12">
              <div className="rounded-2xl overflow-hidden shadow-2xl h-64 relative group">
                <div className="absolute inset-0 bg-[#7c3aed]/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={images[0]} 
                  alt="Pottery Craft" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-2xl h-48 relative group">
                <div className="absolute inset-0 bg-[#7c3aed]/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={images[1]} 
                  alt="Artisan Work" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
            </div>
            <div className="space-y-4 md:space-y-6">
              <div className="rounded-2xl overflow-hidden shadow-2xl h-48 relative group">
                <div className="absolute inset-0 bg-[#7c3aed]/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={images[2]} 
                  alt="Ceramic Details" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-2xl h-64 relative group">
                <div className="absolute inset-0 bg-[#7c3aed]/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={images[3]} 
                  alt="Workshop" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
            </div>

            {/* Floating Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl z-20 border border-white/50 text-center">
              <span className="block text-3xl font-black text-[#7c3aed]">100%</span>
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">Free of Cost</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GetFreeClasses;