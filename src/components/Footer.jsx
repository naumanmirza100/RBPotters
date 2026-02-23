import React from 'react';
import { Mail, Phone, MapPin, ArrowUp, Heart, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
    { name: 'What We Do', path: '/what-we-do' },
    { name: 'Research', path: '/research' },
    { name: 'Research Blog', path: '/research-blog' },
    { name: 'Blog', path: '/blog' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 py-16 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
         <div className="absolute -right-20 top-20 w-96 h-96 bg-purple-500 rounded-full blur-[100px]"></div>
         <div className="absolute -left-20 bottom-20 w-96 h-96 bg-blue-500 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-2 font-heading-main">Heritage Craft Research</h3>
            <p className="text-xs text-[#7C3AED] font-bold mb-6 uppercase tracking-wider">Royal Blue Potters</p>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Reviving the soul of Multan through sustainable innovation. 
              We blend ancestral techniques with modern bio-design to create a future for craft.
            </p>
            
            {/* Made in UK Badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-800 rounded-lg border border-slate-700 shadow-sm mt-2">
              <span className="text-2xl">🇬🇧</span>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-400 leading-none">Made in</span>
                <span className="text-sm font-bold text-white leading-tight">United Kingdom</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 font-heading-sub">Explore</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    onClick={() => window.scrollTo(0,0)}
                    className="text-sm hover:text-[#7C3AED] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 font-heading-sub">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#7C3AED] mt-1 flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white">Headquarters</span>
                  <span className="text-sm text-slate-400">Multan, Pakistan</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#7C3AED] flex-shrink-0" />
                <a href="mailto:nauman@royalbluepotters.com" className="text-sm hover:text-white transition-colors">nauman@royalbluepotters.com</a>
              </li>
              <li className="flex items-center gap-3 group">
                <Phone size={18} className="text-[#7C3AED] flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <a 
                  href="tel:+447466436417" 
                  className="text-sm font-bold text-slate-300 hover:text-[#7C3AED] hover:scale-105 transition-all duration-300 origin-left"
                >
                  +44 7466 436417
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 font-heading-sub">Stay Updated</h4>
            <p className="text-sm text-slate-400 mb-4">Subscribe to our newsletter for research updates and new collection drops.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[#7C3AED] transition-colors"
              />
              <button className="bg-[#7C3AED] text-white text-sm font-bold py-2 rounded-lg hover:bg-[#6D28D9] transition-colors shadow-lg shadow-purple-900/20">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © {currentYear} Heritage Craft Research. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-600 flex items-center gap-1">
              Crafted with <Heart size={10} className="text-red-500 fill-red-500" /> globally
            </span>
            <button 
              onClick={scrollToTop}
              className="p-3 bg-white/5 hover:bg-[#7C3AED] text-white rounded-full transition-all"
              aria-label="Scroll to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;