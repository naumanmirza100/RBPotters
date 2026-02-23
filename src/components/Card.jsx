import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, hover = true, className = '' }) => {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -5 } : {}}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;