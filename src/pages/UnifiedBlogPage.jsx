
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, BookOpen, FlaskConical, Sparkles } from 'lucide-react';
import BlogCard from '@/components/BlogCard';
import ResearchBlogCard from '@/components/research/ResearchBlogCard';
import { blogPosts } from '@/lib/blogData';
import { getResearchBlogPosts } from '@/lib/ResearchBlogData';
import { cn } from '@/lib/utils';

const UnifiedBlogPage = () => {
  const [activeTab, setActiveTab] = useState('regular');
  const [searchQuery, setSearchQuery] = useState('');
  const [researchPosts, setResearchPosts] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setResearchPosts(getResearchBlogPosts());
  }, []);

  const filteredRegularPosts = blogPosts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredResearchPosts = researchPosts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentPosts = activeTab === 'regular' ? filteredRegularPosts : filteredResearchPosts;

  return (
    <div className="min-h-screen bg-[#F3E8FF] font-sans selection:bg-[#A78BFA] selection:text-white">
      
      {/* Hero Section */}
      <section className="relative w-full py-32 md:py-40 overflow-hidden bg-gradient-to-br from-[#7C3AED] to-[#4C1D95]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-900 opacity-20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-100 text-sm font-bold tracking-widest uppercase shadow-lg mb-8"
          >
            <Sparkles size={14} className="text-purple-300" />
            <span>Discover & Learn</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading-main font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-6 tracking-tight drop-shadow-md"
          >
            The Artisan's <span className="text-purple-200 italic font-serif">Journal</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-purple-100/90 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Dive into the stories of heritage, and explore the cutting-edge scientific research shaping the future of sustainable ceramics.
          </motion.p>
        </div>
        
        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 transform translate-y-1">
          <svg viewBox="0 0 1440 120" className="w-full h-auto text-[#F3E8FF] fill-current preserve-3d">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Controls: Search & Tabs */}
      <div className="sticky top-[72px] md:top-[88px] z-40 bg-[#F3E8FF]/90 backdrop-blur-xl border-b border-purple-200 shadow-sm transition-all py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Tabs */}
          <div className="flex bg-white rounded-full p-1 shadow-sm border border-purple-100 w-full md:w-auto">
            <button
              onClick={() => setActiveTab('regular')}
              className={cn(
                "flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300",
                activeTab === 'regular' 
                  ? "bg-[#7C3AED] text-white shadow-md" 
                  : "text-slate-500 hover:text-[#7C3AED] hover:bg-purple-50"
              )}
            >
              <BookOpen size={16} />
              <span className="whitespace-nowrap">Stories & News</span>
            </button>
            <button
              onClick={() => setActiveTab('research')}
              className={cn(
                "flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300",
                activeTab === 'research' 
                  ? "bg-[#7C3AED] text-white shadow-md" 
                  : "text-slate-500 hover:text-[#7C3AED] hover:bg-purple-50"
              )}
            >
              <FlaskConical size={16} />
              <span className="whitespace-nowrap">R&D Publications</span>
            </button>
          </div>

          {/* Search */}
          <div className="relative w-full md:w-80 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 group-focus-within:text-[#7C3AED] transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search articles..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-purple-100 rounded-full focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-200 focus:outline-none text-slate-700 placeholder:text-slate-400 transition-all text-sm shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Grid Section */}
      <section className="py-16 md:py-24 container mx-auto px-4 min-h-[500px]">
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          >
            {currentPosts.map((post, index) => (
              <div key={post.id} className="relative h-full group">
                {activeTab === 'research' && (
                  <div className="absolute -top-3 -right-3 z-20 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg transform rotate-6">
                    RESEARCH
                  </div>
                )}
                {activeTab === 'regular' ? (
                  <div className="h-full bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-purple-50">
                     <BlogCard post={post} index={index} featured={false} />
                  </div>
                ) : (
                  <ResearchBlogCard post={post} index={index} />
                )}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {currentPosts.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 bg-white/50 rounded-3xl border border-dashed border-purple-200"
          >
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 text-purple-400">
              <Search size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">No articles found</h3>
            <p className="text-slate-500 max-w-md mx-auto">We couldn't find any articles matching your search. Try using different keywords or browsing the other tab.</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-8 px-6 py-2.5 bg-[#7C3AED] text-white font-bold rounded-full hover:bg-[#5B21B6] transition-colors shadow-md hover:shadow-lg"
            >
              Clear Search
            </button>
          </motion.div>
        )}
      </section>
    </div>
  );
};

export default UnifiedBlogPage;
