import React from 'react';

const Badge = ({ children, className = '', variant = 'default' }) => {
  const variants = {
    default: 'bg-purple-100 text-purple-700 border-purple-200',
    outline: 'bg-transparent border-purple-200 text-purple-700',
    dark: 'bg-slate-800 text-white border-slate-700',
    success: 'bg-green-100 text-green-700 border-green-200',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant] || variants.default} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;