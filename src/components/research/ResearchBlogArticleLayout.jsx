import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, Share2, Printer, BarChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import TableOfContents from '@/components/research/TableOfContents';

const ResearchBlogArticleLayout = ({ post, tocItems, children }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [activeSection, setActiveSection] = useState('');
  const [imageLoaded, setImageLoaded] = useState(false);

  // Setup intersection observer for TOC
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -66% 0px' }
    );

    const headings = document.querySelectorAll('h2, h3');
    headings.forEach((heading) => observer.observe(heading));

    return () => observer.disconnect();
  }, [children]);

  if (!post) return null;

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-purple-100 selection:text-purple-900">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#7C3AED] origin-left z-50"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 transition-all no-print">
        <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <Link 
            to="/research-blog" 
            className="flex items-center gap-2 text-slate-500 hover:text-[#7C3AED] transition-colors font-bold text-sm uppercase tracking-wider group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Research
          </Link>
          <div className="flex items-center gap-4">
             <button 
                onClick={() => window.print()} 
                className="p-2 text-slate-400 hover:text-[#7C3AED] transition-colors"
                title="Print Article"
             >
                <Printer size={18} />
             </button>
             <button 
                className="p-2 text-slate-400 hover:text-[#7C3AED] transition-colors"
                title="Share Article"
             >
                <Share2 size={18} />
             </button>
          </div>
        </div>
      </nav>

      {/* Header Section (Title & Meta) */}
      <header className="relative bg-[#1F2937] text-white py-16 md:py-20 overflow-hidden no-print-bg">
        {/* Subtle background blur for mood */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#1F2937] via-[#1F2937]/90 to-[#1F2937]" />
           <img 
            src={post.featuredImage}
            alt=""
            className="w-full h-full object-cover opacity-10 blur-xl"
            aria-hidden="true"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-200 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
            {post.category}
          </div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading-main font-bold text-3xl md:text-5xl lg:text-6xl mb-8 leading-tight text-white"
          >
            {post.title}
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap items-center justify-center gap-6 text-slate-300 text-sm font-medium"
          >
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              {post.date}
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              {post.readTime}
            </div>
            <div className="flex items-center gap-2 px-2 py-1 bg-white/10 rounded">
              <BarChart size={16} />
              {post.difficulty}
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content Container */}
      <div className="container mx-auto px-4 py-8 md:py-12">
        
        {/* Hero Image Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative w-full max-w-5xl mx-auto mb-12 rounded-xl overflow-hidden shadow-xl"
        >
          <div className={`aspect-[16/9] md:aspect-[21/9] w-full bg-slate-100 ${!imageLoaded ? 'animate-pulse' : ''}`}>
             <img 
               src={post.featuredImage} 
               alt={`Featured image for ${post.title}`}
               className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
               onLoad={() => setImageLoaded(true)}
               loading="lazy"
             />
          </div>
          {/* Optional Caption or Credit could go here */}
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar (TOC) */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <TableOfContents items={tocItems} activeId={activeSection} />
            </div>
          </aside>

          {/* Article Body */}
          <main className="flex-grow max-w-3xl lg:mx-0 mx-auto article-content">
             {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ResearchBlogArticleLayout;