import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, Filter, ChevronDown } from 'lucide-react';
import BlogCard from '@/components/BlogCard';
import { blogPosts } from '@/lib/blogData';
import FullWidthSection from '@/components/FullWidthSection';
import { PotteryDivider, GeometricPattern } from '@/components/PotteryDecorations';
import { cn } from '@/lib/utils';

const BlogPage = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(blogPosts.flatMap(post => post.category ? [post.category] : []).filter(Boolean))];

  const filteredPosts = filter === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === filter);

  // Separate featured post (latest) and the rest
  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-pottery-cream font-body selection:bg-pottery-amber-light selection:text-pottery-charcoal">
      
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1651509245172-d7fe5545f9b9"
            alt="Pottery Workshop"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-pottery-charcoal/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-pottery-charcoal via-transparent to-transparent opacity-90" />
        </div>

        <div className="relative z-10 text-center container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-pottery-cream/10 backdrop-blur-md border border-pottery-cream/20 text-pottery-cream-light text-sm font-bold mb-8 tracking-widest uppercase shadow-lg"
          >
            <Sparkles size={14} className="text-pottery-amber-light" />
            <span>The Artisan's Journal</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading-main font-bold text-5xl md:text-7xl lg:text-8xl text-pottery-cream-light mb-6 tracking-tight drop-shadow-lg"
          >
            Stories from <br className="hidden md:block" /> <span className="text-pottery-amber-light italic font-heading-sub">the Kiln</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-pottery-cream/90 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Exploring the intersection of Multani tradition, modern material science, and sustainable innovation.
          </motion.p>
        </div>
      </section>

      {/* Filter Section */}
      <div className="sticky top-0 z-40 bg-pottery-cream/95 backdrop-blur-md border-b border-pottery-stone-light/20 shadow-sm transition-all duration-300">
        <div className="container mx-auto px-4 py-4 md:py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Desktop Filters */}
            <div className="hidden md:flex items-center gap-8 overflow-x-auto no-scrollbar pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "text-sm font-bold uppercase tracking-widest transition-all relative py-2",
                    filter === cat 
                      ? 'text-pottery-terracotta-dark' 
                      : 'text-pottery-stone-dark hover:text-pottery-charcoal'
                  )}
                >
                  {cat}
                  {filter === cat && (
                    <motion.div 
                      layoutId="activeFilter"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-pottery-terracotta-dark"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Mobile Filter Dropdown */}
            <div className="md:hidden w-full relative group">
              <button className="w-full flex items-center justify-between px-4 py-3 bg-white border border-pottery-stone-light/30 rounded-lg text-pottery-charcoal font-bold text-sm uppercase tracking-wider">
                <span>Filter: {filter}</span>
                <ChevronDown size={16} />
              </button>
              {/* Dropdown implementation would go here for mobile */}
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-64 group">
              <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-pottery-stone-dark group-focus-within:text-pottery-terracotta-dark transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="w-full pl-8 pr-4 py-2 bg-transparent border-b border-pottery-stone-light/30 focus:border-pottery-terracotta-dark focus:outline-none text-pottery-charcoal placeholder:text-pottery-stone-DEFAULT transition-all font-body text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Featured Post Section */}
      {featuredPost && (
        <FullWidthSection background="stone" pattern={true}>
          <div className="mb-12">
            <h2 className="font-heading-main font-bold text-3xl md:text-4xl text-pottery-charcoal mb-4">Latest Insight</h2>
            <div className="w-24 h-1 bg-pottery-amber-dark" />
          </div>
          <BlogCard post={featuredPost} index={0} featured={true} />
        </FullWidthSection>
      )}

      <PotteryDivider />

      {/* Main Grid Section */}
      <FullWidthSection background="white">
        <div className="mb-12 flex items-center justify-between">
            <h2 className="font-heading-main font-bold text-3xl md:text-4xl text-pottery-charcoal">
                Recent Stories
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {remainingPosts.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index + 1} />
          ))}
        </div>
        
        {filteredPosts.length === 0 && (
            <div className="text-center py-24">
                <div className="w-20 h-20 bg-pottery-stone-light/20 rounded-full flex items-center justify-center mx-auto mb-6 text-pottery-stone-dark">
                    <Search size={32} />
                </div>
                <h3 className="text-2xl font-heading-main font-bold text-pottery-charcoal mb-3">No stories found</h3>
                <p className="text-pottery-stone-dark font-body">Try adjusting your search or category filter to explore our archive.</p>
                <button 
                    onClick={() => setFilter('All')}
                    className="mt-8 px-8 py-3 bg-pottery-amber-dark text-white font-bold uppercase tracking-widest hover:bg-pottery-terracotta-dark transition-colors rounded-sm"
                >
                    View All Stories
                </button>
            </div>
        )}
      </FullWidthSection>

      {/* Call to Action */}
      <FullWidthSection background="amber" className="text-center" pattern={true}>
        <div className="max-w-3xl mx-auto py-12">
           <Sparkles size={32} className="mx-auto text-pottery-cream-light mb-6 opacity-80" />
           <h2 className="font-heading-main font-bold text-4xl md:text-5xl text-white mb-6">Join the Movement</h2>
           <p className="text-xl text-pottery-cream/90 mb-10 font-light leading-relaxed">
             Subscribe to our newsletter to receive weekly updates on sustainable pottery innovation and artisan stories.
           </p>
           <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
             <input 
               type="email" 
               placeholder="Enter your email address" 
               className="flex-1 px-6 py-4 bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:bg-white/20 transition-all rounded-sm backdrop-blur-sm"
             />
             <button className="px-8 py-4 bg-pottery-cream-light text-pottery-amber-dark font-bold uppercase tracking-widest hover:bg-white transition-colors rounded-sm shadow-lg">
               Subscribe
             </button>
           </div>
        </div>
      </FullWidthSection>

    </div>
  );
};

export default BlogPage;