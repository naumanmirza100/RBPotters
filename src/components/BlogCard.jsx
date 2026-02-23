import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

const BlogCard = ({ post, index, featured = false }) => {
  const navigate = useNavigate();

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className={cn(
        "group relative flex flex-col h-full bg-white overflow-hidden rounded-t-lg border-b-4 border-pottery-amber-DEFAULT shadow-sm hover:shadow-xl transition-all duration-500",
        featured ? "md:grid md:grid-cols-2 md:gap-8 bg-pottery-cream-light border-none shadow-lg" : ""
      )}
    >
      {/* Image Container */}
      <div className={cn(
        "relative overflow-hidden w-full",
        featured ? "h-64 md:h-full min-h-[300px]" : "aspect-[4/3]"
      )}>
        <div className="absolute inset-0 bg-gradient-to-t from-pottery-charcoal/80 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
        
        {/* Category Badge */}
        <span className="absolute top-4 left-4 z-20 px-4 py-1.5 bg-pottery-cream/95 backdrop-blur-sm text-pottery-terracotta-dark text-xs font-bold uppercase tracking-widest shadow-sm">
          {post.category}
        </span>

        <img 
          src={post.featuredImage} 
          alt={post.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
        />
      </div>

      {/* Content */}
      <div className={cn(
        "flex flex-col relative z-20",
        featured ? "p-8 md:p-12 justify-center" : "p-6 flex-1"
      )}>
        {/* Meta */}
        <div className="flex items-center gap-4 text-xs font-heading-sub font-medium text-pottery-stone-dark mb-4 uppercase tracking-wider">
          <span className="flex items-center gap-2">
            <Calendar size={14} className="text-pottery-amber-dark" />
            {post.date}
          </span>
          <span className="w-1 h-1 rounded-full bg-pottery-stone-light" />
          <span className="flex items-center gap-2">
            <Clock size={14} className="text-pottery-amber-dark" />
            {post.readTime}
          </span>
        </div>

        {/* Title */}
        <h3 className={cn(
          "font-heading-main font-bold text-pottery-charcoal group-hover:text-pottery-terracotta-dark transition-colors duration-300 leading-tight",
          featured ? "text-3xl md:text-4xl mb-6" : "text-xl md:text-2xl mb-3"
        )}>
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className={cn(
          "text-pottery-charcoal-light font-body leading-relaxed",
          featured ? "text-lg mb-8 line-clamp-4" : "text-sm mb-6 line-clamp-3 flex-1"
        )}>
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="mt-auto pt-4 border-t border-pottery-stone-light/20 flex items-center justify-between">
           <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full overflow-hidden border border-pottery-stone-light">
               {post.author?.avatar ? (
                 <img src={post.author.avatar} alt={post.author.name} className="w-full h-full object-cover" />
               ) : (
                 <div className="w-full h-full bg-pottery-amber-light flex items-center justify-center text-pottery-charcoal text-xs font-bold">
                   {post.author?.name?.charAt(0) || 'A'}
                 </div>
               )}
             </div>
             <span className="text-xs font-bold text-pottery-charcoal/70 uppercase tracking-wide">{post.author?.name}</span>
           </div>

           <button 
             onClick={() => navigate(`/blog/${post.slug}`)}
             className="inline-flex items-center gap-2 text-sm font-bold text-pottery-amber-dark hover:text-pottery-terracotta-dark transition-colors group/btn font-heading-sub uppercase tracking-wider"
           >
             Read Story
             <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
           </button>
        </div>
      </div>
    </motion.article>
  );
};

export default BlogCard;