import React from 'react';

export const PotteryDivider = ({ className }) => (
  <div className={`w-full flex items-center justify-center py-8 text-[#7C3AED] ${className}`}>
    <div className="h-px bg-current w-full max-w-[100px] md:max-w-[200px] opacity-30" />
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-4 text-current">
      <path d="M12 2L14.5 9.5H22L16 14L18.5 21.5L12 17L5.5 21.5L8 14L2 9.5H9.5L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <div className="h-px bg-current w-full max-w-[100px] md:max-w-[200px] opacity-30" />
  </div>
);

export const GeometricPattern = ({ className }) => (
  <div className={`absolute inset-0 opacity-10 pointer-events-none overflow-hidden ${className}`}>
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="pottery-geo" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 20L20 0L40 20L20 40Z" fill="none" stroke="currentColor" strokeWidth="1"/>
          <circle cx="20" cy="20" r="5" fill="currentColor"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pottery-geo)"/>
    </svg>
  </div>
);

export const CornerDecoration = ({ position = "top-left", className }) => {
  const rotation = {
    "top-left": "rotate(0)",
    "top-right": "rotate(90)",
    "bottom-right": "rotate(180)",
    "bottom-left": "rotate(270)",
  }[position];

  return (
    <svg 
      width="100" 
      height="100" 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={`absolute ${position === 'top-left' ? 'top-0 left-0' : 
                  position === 'top-right' ? 'top-0 right-0' : 
                  position === 'bottom-right' ? 'bottom-0 right-0' : 
                  'bottom-0 left-0'} pointer-events-none z-10 text-[#7C3AED]/30 ${className}`}
      style={{ transform: rotation }}
    >
      <path d="M0 0H100V10C50 10 10 50 10 100H0V0Z" fill="currentColor"/>
    </svg>
  );
};