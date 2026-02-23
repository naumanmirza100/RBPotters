import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import { getResearchBlogPosts } from '@/lib/ResearchBlogData';
import ResearchBlogCard from '@/components/research/ResearchBlogCard';
import { cn } from '@/lib/utils';

const ResearchBlogHome = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [posts, setPosts] = useState([]);
  
  useEffect(() => {
    window.scrollTo(0, 0);
    setPosts(getResearchBlogPosts());
  }, []);

  const categories = ['All', 'Sustainability', 'Materials Science', 'Testing Methods', 'R&D'];
  
  const filteredPosts = posts.filter(post => {
    const matchesCategory = filter === 'All' || post.category === filter;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white font-sans">
      
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1698256179114-30758b66f70d" 
            alt="Research Lab" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#7C3AED]/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1 mb-4 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-sm font-bold tracking-widest uppercase"
          >
            Research & Innovation
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading-main text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            Pioneering Sustainable <br /> Heritage Crafts
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-purple-100 max-w-2xl mx-auto font-light"
          >
            Scientific rigor meets traditional artistry. Explore our latest findings, methodologies, and sustainable material breakthroughs.
          </motion.p>
        </div>
      </section>

      {/* Filter & Search Section */}
      <div className="bg-white border-b border-purple-100 sticky top-0 z-30 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
              <Filter size={16} className="text-slate-400 mr-2 flex-shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 whitespace-nowrap",
                    filter === cat 
                      ? "bg-[#7C3AED] text-white shadow-md shadow-purple-500/20" 
                      : "bg-slate-50 text-slate-600 hover:bg-[#EDE9FE] hover:text-[#7C3AED]"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-64">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search research..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED] transition-all text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Grid Section */}
      <section className="py-20 bg-[#F3E8FF]/30 min-h-[600px]">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
             <h2 className="text-2xl font-bold text-[#1F2937] font-heading-main">
               Latest Publications
               <span className="ml-3 text-sm font-normal text-slate-500 font-sans bg-white px-2 py-1 rounded-full border border-slate-200">
                 {filteredPosts.length} Articles
               </span>
             </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <ResearchBlogCard key={post.id} post={post} index={index} />
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={32} className="text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-[#1F2937] mb-2">No results found</h3>
              <p className="text-slate-500">Try adjusting your search or filter criteria.</p>
              <button 
                onClick={() => { setFilter('All'); setSearchQuery(''); }}
                className="mt-6 text-[#7C3AED] font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

    </div>
  );
};

export default ResearchBlogHome;