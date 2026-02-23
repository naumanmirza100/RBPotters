import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Clock, User, Tag, Share2, Home, ChevronRight, Quote } from 'lucide-react';
import { getBlogPostBySlug, getRelatedPosts, getAdjacentPosts } from '@/lib/blogData';
import BlogCard from '@/components/BlogCard';
import FullWidthSection from '@/components/FullWidthSection';
import { PotteryDivider, GeometricPattern, CornerDecoration } from '@/components/PotteryDecorations';
import { cn } from '@/lib/utils';

const BlogPostDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  
  const post = getBlogPostBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) return null;

  const relatedPosts = getRelatedPosts(post.id);
  const { prev, next } = getAdjacentPosts(post.id);

  return (
    <article className="min-h-screen bg-pottery-cream font-body text-pottery-charcoal selection:bg-pottery-terracotta-light selection:text-white">
      
      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-pottery-terracotta-DEFAULT origin-left z-50"
        style={{ scaleX }}
      />

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-pottery-stone-light/20 transition-all">
        <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
           <Link to="/blog" className="flex items-center gap-2 text-pottery-stone-dark hover:text-pottery-terracotta-dark transition-colors font-bold text-sm uppercase tracking-wider group">
             <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
             Back to Journal
           </Link>
           <div className="flex items-center gap-2 text-sm text-pottery-stone-DEFAULT font-heading-sub italic">
              <span className="hidden md:inline">Reading:</span>
              <span className="font-bold text-pottery-charcoal truncate max-w-[200px]">{post.title}</span>
           </div>
        </div>
      </nav>

      {/* Immersive Hero Section */}
      <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-pottery-charcoal">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1696425371517-ef6f2054d98b"
            alt={post.title}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pottery-charcoal via-transparent to-transparent opacity-90" />
          <div className="absolute inset-0 bg-pottery-amber-dark/20 mix-blend-overlay" />
        </div>

        <GeometricPattern className="text-white opacity-5" />

        <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 border border-white/30 text-white text-xs font-bold uppercase tracking-[0.2em] mb-8 bg-white/5 backdrop-blur-sm">
              {post.category}
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading-main font-bold text-4xl md:text-6xl lg:text-7xl text-pottery-cream-light mb-8 leading-[1.1] tracking-tight"
          >
            {post.title}
          </motion.h1>

          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.4 }}
             className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-pottery-cream/80 font-heading-sub italic text-lg"
          >
             <div className="flex items-center gap-3">
                <img src={post.author?.avatar} alt={post.author?.name} className="w-10 h-10 rounded-full border border-white/20" />
                <span>{post.author?.name}</span>
             </div>
             <div className="w-1.5 h-1.5 rounded-full bg-pottery-amber-light" />
             <span>{post.date}</span>
             <div className="w-1.5 h-1.5 rounded-full bg-pottery-amber-light" />
             <span>{post.readTime}</span>
          </motion.div>
        </div>
      </section>

      {/* Main Content Area */}
      <FullWidthSection background="cream" className="pt-24 pb-0">
        <div className="max-w-3xl mx-auto">
          {/* Dropcap Introduction */}
          <div 
            className="prose prose-lg prose-stone max-w-none 
            prose-headings:font-heading-main prose-headings:font-bold prose-headings:text-pottery-charcoal
            prose-p:text-pottery-charcoal-light prose-p:font-body prose-p:leading-8 prose-p:text-lg
            prose-a:text-pottery-terracotta-dark prose-a:no-underline hover:prose-a:text-pottery-amber-dark prose-a:transition-colors prose-a:font-bold
            prose-blockquote:border-l-4 prose-blockquote:border-pottery-amber-DEFAULT prose-blockquote:bg-white prose-blockquote:py-8 prose-blockquote:px-10 prose-blockquote:shadow-sm prose-blockquote:font-heading-sub prose-blockquote:italic prose-blockquote:text-xl prose-blockquote:text-pottery-charcoal prose-blockquote:my-12 prose-blockquote:not-italic
            prose-img:rounded-sm prose-img:shadow-xl prose-img:my-12 prose-img:w-full
            prose-strong:text-pottery-charcoal prose-strong:font-bold
            prose-ul:list-square prose-ul:marker:text-pottery-amber-dark
            
            first-letter:float-left first-letter:text-6xl first-letter:font-heading-main first-letter:font-bold first-letter:text-pottery-terracotta-DEFAULT first-letter:mr-4 first-letter:mt-[-8px]
            "
            dangerouslySetInnerHTML={{ 
                __html: post.content.replace(/<p class="lead/g, '<p class="lead text-2xl font-heading-sub font-light leading-relaxed text-pottery-charcoal/90 mb-12"') 
            }}
          />

          {/* Tags */}
          <div className="mt-16 pt-8 border-t border-pottery-stone-light/20 flex flex-wrap gap-3">
             {post.tags.map((tag, i) => (
                 <span key={i} className="px-4 py-2 bg-white border border-pottery-stone-light/30 text-pottery-stone-dark text-sm font-bold uppercase tracking-wider hover:border-pottery-terracotta-DEFAULT hover:text-pottery-terracotta-dark transition-colors cursor-default">
                     #{tag}
                 </span>
             ))}
          </div>
          
          {/* Share Buttons */}
          <div className="flex items-center gap-4 mt-8">
              <span className="font-heading-sub italic text-pottery-stone-dark">Share this story:</span>
              <button className="p-2 rounded-full bg-pottery-stone-light/10 text-pottery-charcoal hover:bg-pottery-amber-light hover:text-white transition-colors"><Share2 size={18} /></button>
              {/* Add more social icons as needed */}
          </div>
        </div>
      </FullWidthSection>
      
      <PotteryDivider />

      {/* Author Section */}
      <FullWidthSection background="stone" pattern={true}>
         <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-white p-8 md:p-12 shadow-lg border-t-4 border-pottery-amber-dark relative overflow-hidden">
            <CornerDecoration position="top-right" />
            <div className="w-32 h-32 shrink-0 rounded-full overflow-hidden border-4 border-pottery-cream shadow-md">
                <img src={post.author?.avatar} alt={post.author?.name} className="w-full h-full object-cover" />
            </div>
            <div className="text-center md:text-left">
                <span className="text-xs font-bold uppercase tracking-widest text-pottery-amber-dark mb-2 block">About the Author</span>
                <h3 className="font-heading-main font-bold text-2xl text-pottery-charcoal mb-4">{post.author?.name}</h3>
                <p className="text-pottery-stone-dark font-body leading-relaxed mb-6">{post.author?.bio}</p>
                <button className="text-sm font-bold uppercase tracking-widest border-b-2 border-pottery-terracotta-DEFAULT pb-0.5 hover:text-pottery-terracotta-DEFAULT transition-colors">
                    View Full Profile
                </button>
            </div>
         </div>
      </FullWidthSection>

      {/* Related Posts */}
      <FullWidthSection background="white">
         <div className="mb-12 text-center">
            <h2 className="font-heading-main font-bold text-3xl md:text-4xl text-pottery-charcoal mb-4">Related Insights</h2>
            <div className="w-16 h-1 bg-pottery-amber-DEFAULT mx-auto" />
         </div>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {relatedPosts.map((post, i) => (
                 <BlogCard key={post.id} post={post} index={i} />
             ))}
         </div>
      </FullWidthSection>

      {/* Navigation Footer */}
      <div className="grid grid-cols-1 md:grid-cols-2">
          {prev ? (
             <Link to={`/blog/${prev.slug}`} className="group relative h-48 md:h-64 overflow-hidden flex items-center justify-center text-center p-8 bg-pottery-charcoal border-r border-white/10">
                <div className="absolute inset-0 opacity-40 group-hover:opacity-30 transition-opacity bg-cover bg-center" style={{ backgroundImage: `url(${prev.featuredImage})` }} />
                <div className="relative z-10">
                   <span className="block text-xs font-bold text-pottery-amber-light uppercase tracking-widest mb-3 group-hover:-translate-x-2 transition-transform duration-300">← Previous Story</span>
                   <h4 className="font-heading-main font-bold text-xl md:text-3xl text-white max-w-sm mx-auto">{prev.title}</h4>
                </div>
             </Link>
          ) : <div className="bg-pottery-charcoal" />}

          {next ? (
             <Link to={`/blog/${next.slug}`} className="group relative h-48 md:h-64 overflow-hidden flex items-center justify-center text-center p-8 bg-pottery-charcoal">
                <div className="absolute inset-0 opacity-40 group-hover:opacity-30 transition-opacity bg-cover bg-center" style={{ backgroundImage: `url(${next.featuredImage})` }} />
                <div className="relative z-10">
                   <span className="block text-xs font-bold text-pottery-amber-light uppercase tracking-widest mb-3 group-hover:translate-x-2 transition-transform duration-300">Next Story →</span>
                   <h4 className="font-heading-main font-bold text-xl md:text-3xl text-white max-w-sm mx-auto">{next.title}</h4>
                </div>
             </Link>
          ) : <div className="bg-pottery-charcoal" />}
      </div>
    </article>
  );
};

export default BlogPostDetail;