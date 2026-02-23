
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { useLocation, useNavigate } from 'react-router-dom';

const Header = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';
  
  const navIds = ['home', 'about', 'legacy', 'research', 'work', 'contact'];
  const activeSection = useScrollSpy(navIds, 150);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (link) => {
    setIsMobileMenuOpen(false);
    
    if (link.id === 'home') {
      // Special case for Home: always navigate to root
      navigate('/');
      window.scrollTo(0, 0);
    } else if (link.path) {
      // Direct route navigation
      navigate(link.path);
      window.scrollTo(0, 0);
    } else if (link.id) {
      // Scroll section navigation
      if (isHomePage) {
        const element = document.getElementById(link.id);
        if (element) {
          const headerOffset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      } else {
        navigate(`/?section=${link.id}`);
      }
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'What We Do', path: '/what-we-do' },
    { name: 'Legacy', id: 'legacy' },
    { name: 'Research', id: 'research' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || !isHomePage
          ? 'bg-white/90 backdrop-blur-md shadow-lg py-3 border-b border-purple-100' 
          : 'bg-transparent py-6'
      }`}
    >
      <nav className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a 
            href="/" 
            onClick={(e) => { e.preventDefault(); handleNavigation({ id: 'home' }); }} 
            className="group relative z-50"
          >
            <div className="flex flex-col">
              <span className={`text-xl md:text-2xl font-bold transition-colors duration-300 ${isScrolled || !isHomePage ? 'text-slate-900' : 'text-white'}`}>
                Heritage Craft Research
              </span>
              <span className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 ${isScrolled || !isHomePage ? 'text-purple-600' : 'text-purple-200'}`}>
                Royal Blue Potters
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              // Check if link is active
              const isActive = link.path ? location.pathname === link.path : (isHomePage && activeSection === link.id);
              
              // Special case for Blog to keep it active when viewing any article
              const isBlogActive = link.path === '/blog' && (location.pathname.startsWith('/blog') || location.pathname.startsWith('/research-blog'));
              
              const isCurrent = isActive || isBlogActive;

              return (
                <button
                  key={link.id || link.path}
                  onClick={() => handleNavigation(link)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full hover:bg-white/10 ${
                    isCurrent
                      ? (isScrolled || !isHomePage ? 'text-purple-700 bg-purple-50' : 'text-white bg-white/20')
                      : (isScrolled || !isHomePage ? 'text-slate-600 hover:text-purple-600' : 'text-white/80 hover:text-white')
                  }`}
                >
                  {link.name}
                  {isCurrent && (
                    <motion.div
                      layoutId="activeSection"
                      className={`absolute bottom-0 left-1/2 w-1 h-1 rounded-full -translate-x-1/2 mb-1 ${isScrolled || !isHomePage ? 'bg-purple-600' : 'bg-white'}`}
                    />
                  )}
                </button>
              );
            })}
            
            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenBooking}
              className="ml-4 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-bold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all flex items-center gap-2 group"
            >
              Get Free Classes
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden relative z-50 p-2 rounded-lg transition-colors ${
              isScrolled || !isHomePage ? 'text-slate-900 hover:bg-slate-100' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-0 left-0 right-0 bg-white shadow-2xl p-4 pt-24 pb-8 border-b border-purple-100 lg:hidden"
            >
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => {
                  const isActive = link.path ? location.pathname === link.path : (isHomePage && activeSection === link.id);
                  const isBlogActive = link.path === '/blog' && (location.pathname.startsWith('/blog') || location.pathname.startsWith('/research-blog'));
                  const isCurrent = isActive || isBlogActive;

                  return (
                    <button
                      key={link.id || link.path}
                      onClick={() => handleNavigation(link)}
                      className={`block w-full text-left px-4 py-3 text-base font-medium rounded-xl transition-colors ${
                        isCurrent
                          ? 'bg-purple-50 text-purple-700'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {link.name}
                    </button>
                  );
                })}
                
                <div className="pt-4 px-4">
                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenBooking();
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold shadow-md active:scale-95 transition-all flex justify-center items-center gap-2"
                  >
                    Get Free Classes
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;
