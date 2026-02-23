import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '@/components/Button';

const slides = [
  {
    id: 1,
    image: "https://horizons-cdn.hostinger.com/0bc935b3-19b6-4766-b38b-1a39caa550aa/3517afa97f0a84a877161f14276dff9b.png",
    heading: "THE ART & SCIENCE OF POTTERY.",
    subtitle: "Handcrafted Tradition Meets Modern Innovation.",
    alt: "Artisan pottery collage showing tradition and science",
    headingColor: "text-[#D4A574]", // Gold
    subtitleColor: "text-[#F5F1E8]", // Cream
    hasButton: false,
    hasDefaultButtons: true
  },
  {
    id: 2,
    image: "https://horizons-cdn.hostinger.com/0bc935b3-19b6-4766-b38b-1a39caa550aa/3fc7e5da368701063bb821cd3b6df3a5.png",
    heading: "MULTANI KASHI: A LEGACY REBORN.",
    subtitle: "From lab to kiln to market, the timeless art of luxury blue pottery.",
    alt: "Split view of traditional artisan and modern scientist",
    headingColor: "text-white",
    subtitleColor: "text-gray-200",
    hasButton: true,
    buttonText: "DISCOVER THE COLLECTION",
    buttonLink: "portfolio",
    hasDefaultButtons: false
  },
  {
    id: 3,
    image: "https://horizons-cdn.hostinger.com/0bc935b3-19b6-4766-b38b-1a39caa550aa/b20f82d8c806fb7e954e03d447274fda.png",
    heading: "HERITAGE & INNOVATION: CRAFTING SUSTAINABLE LUXURY.",
    subtitle: "Bridging Traditional Craftsmanship with Modern Science.",
    alt: "Artisans working with pottery in warm lighting",
    headingColor: "text-white",
    subtitleColor: "text-gray-200",
    hasButton: false,
    hasDefaultButtons: true
  }
];

const HeroSlider = ({ onOpenBooking }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
  }, []);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 6000); // 6 seconds interval
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, nextSlide]);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'Escape') setIsPaused((prev) => !prev);
  };

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      id="home"
      className="relative w-full h-[85vh] min-h-[600px] overflow-hidden bg-pottery-charcoal group outline-none"
      role="region"
      aria-label="Hero Image Slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          className="absolute inset-0 w-full h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Base Image */}
          <img
            src={slides[currentIndex].image}
            alt={slides[currentIndex].alt}
            className="w-full h-full object-cover"
          />

          {/* Layered Overlays */}
          {/* 1. Dark Charcoal Overlay - Readability */}
          <div className="absolute inset-0 bg-[#2C2C2C] opacity-40 mix-blend-multiply" />
          
          {/* 2. Warm Amber Tint - Theme Matching */}
          <div className="absolute inset-0 bg-[#B8860B] opacity-15 mix-blend-overlay" />
          
          {/* 3. Vignette & Depth */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
          
          {/* 4. Bottom Gradient for Text Pop */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
        </motion.div>
      </AnimatePresence>

      {/* Content Layer */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center">
        <div className="max-w-5xl mx-auto space-y-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${currentIndex}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <h1 className={cn(
                "font-heading-main font-bold text-4xl md:text-6xl lg:text-7xl leading-tight drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] mb-4 tracking-tight",
                slides[currentIndex].headingColor
              )}>
                {slides[currentIndex].heading}
              </h1>
            </motion.div>
            
            <motion.div
              key={`sub-${currentIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            >
              <p className={cn(
                "font-body text-lg md:text-xl lg:text-2xl font-light tracking-wide drop-shadow-md max-w-3xl mx-auto",
                slides[currentIndex].subtitleColor
              )}>
                {slides[currentIndex].subtitle}
              </p>
            </motion.div>

            <motion.div
              key={`btn-${currentIndex}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="pt-8 flex flex-col sm:flex-row gap-4 justify-center"
            >
              {slides[currentIndex].hasButton ? (
                 <Button 
                   onClick={() => handleScrollTo('portfolio')}
                   variant="primary" 
                   size="lg"
                   className="shadow-xl shadow-black/30 border-[#D4A574] hover:bg-[#B8860B] hover:text-white text-[#2C2C2C] bg-[#D4A574] font-semibold tracking-wide"
                 >
                   {slides[currentIndex].buttonText}
                 </Button>
              ) : (
                <>
                  <Button 
                    onClick={() => handleScrollTo('research')}
                    variant="primary" 
                    size="lg"
                    className="shadow-xl shadow-black/30 border-[#D4A574] hover:bg-[#D4A574] hover:text-[#2C2C2C] text-[#2C2C2C] bg-[#E8B86B]"
                  >
                    Discover Our Craft
                  </Button>
                  <Button 
                    onClick={() => handleScrollTo('contact')}
                    variant="outline"
                    size="lg"
                    className="shadow-xl text-[#F5F1E8] border-[#F5F1E8] hover:bg-[#F5F1E8] hover:text-[#2C2C2C]"
                  >
                    Contact Us
                  </Button>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        {/* Left Arrow */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-auto hidden md:block">
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "rgba(205, 92, 92, 0.9)" }}
            whileTap={{ scale: 0.95 }}
            onClick={prevSlide}
            className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-lg transition-colors hover:border-[#CD5C5C]"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={32} />
          </motion.button>
        </div>

        {/* Right Arrow */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-auto hidden md:block">
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "rgba(205, 92, 92, 0.9)" }}
            whileTap={{ scale: 0.95 }}
            onClick={nextSlide}
            className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-lg transition-colors hover:border-[#CD5C5C]"
            aria-label="Next Slide"
          >
            <ChevronRight size={32} />
          </motion.button>
        </div>

        {/* Bottom Dots */}
        <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-6 pointer-events-auto">
          <div className="flex gap-3 bg-black/30 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={cn(
                  "h-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#CD5C5C] focus:ring-offset-2 focus:ring-offset-black",
                  index === currentIndex 
                    ? "bg-[#CD5C5C] w-10" 
                    : "bg-white/50 w-3 hover:bg-white"
                )}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentIndex ? "true" : "false"}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;