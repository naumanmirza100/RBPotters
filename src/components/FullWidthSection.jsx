import React from 'react';
import { cn } from '@/lib/utils';
import { GeometricPattern } from './PotteryDecorations';

const FullWidthSection = ({ 
  children, 
  className, 
  background = 'cream', // cream, stone, white, dark, amber
  pattern = false,
  containerClass
}) => {
  const bgColors = {
    cream: 'bg-pottery-cream text-pottery-charcoal',
    stone: 'bg-pottery-stone-DEFAULT/10 text-pottery-charcoal',
    white: 'bg-white text-pottery-charcoal',
    dark: 'bg-pottery-charcoal text-pottery-cream-light',
    amber: 'bg-pottery-amber-dark text-white',
    terracotta: 'bg-pottery-terracotta-dark text-white'
  };

  return (
    <section className={cn(
      "w-full relative overflow-hidden py-16 md:py-24 transition-colors duration-300",
      bgColors[background],
      className
    )}>
      {pattern && (
        <GeometricPattern className={cn(
          "text-current",
          background === 'dark' || background === 'amber' || background === 'terracotta' ? 'opacity-5' : 'opacity-[0.03]'
        )} />
      )}
      
      <div className={cn("container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10", containerClass)}>
        {children}
      </div>
    </section>
  );
};

export default FullWidthSection;