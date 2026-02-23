import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ title, subtitle, gradient = false, center = true }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${center ? 'text-center' : ''}`}
    >
      <h2
        className={`text-3xl md:text-5xl font-bold mb-4 tracking-tight ${
          gradient
            ? 'bg-gradient-to-r from-purple-800 to-purple-600 bg-clip-text text-transparent'
            : 'text-slate-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">{subtitle}</p>}
      
      {center && (
        <div className="w-24 h-1 bg-gradient-to-r from-purple-200 to-purple-400 mx-auto mt-6 rounded-full opacity-50"></div>
      )}
    </motion.div>
  );
};

export default SectionHeading;