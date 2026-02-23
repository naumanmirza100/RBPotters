import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, ArrowRight, BarChart, ImageOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const ResearchBlogCard = ({ post, index }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="group flex flex-col h-full bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-purple-50"
    >
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-white/95 backdrop-blur-sm rounded-full text-xs font-bold text-[#7C3AED] uppercase tracking-wider shadow-sm border border-purple-100">
          {post.category}
        </div>
        
        {!imgError ? (
          <img 
            src={post.featuredImage} 
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-50">
            <div className="flex flex-col items-center gap-2">
              <ImageOff size={24} />
              <span className="text-xs font-medium">Image unavailable</span>
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#1F2937]/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        
        {/* Difficulty Badge */}
        <div className="absolute bottom-4 right-4 z-10 flex items-center gap-1 text-[10px] font-bold text-white bg-black/40 px-2 py-1 rounded backdrop-blur-sm">
          <BarChart size={12} />
          {post.difficulty}
        </div>
      </div>

      <div className="flex flex-col flex-grow p-6">
        <div className="flex items-center gap-4 text-xs font-medium text-slate-500 mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {post.date}
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {post.readTime}
          </span>
        </div>

        <h3 className="font-heading-main text-xl font-bold text-[#1F2937] mb-3 group-hover:text-[#7C3AED] transition-colors line-clamp-2">
          {post.title}
        </h3>

        <p className="text-slate-600 text-sm line-clamp-3 mb-6 flex-grow leading-relaxed">
          {post.excerpt}
        </p>

        <div className="pt-4 border-t border-purple-50 mt-auto flex items-center justify-end">
          <Link 
            to={`/research-blog/${post.slug}`}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#EDE9FE] text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white transition-colors shadow-sm"
          >
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default ResearchBlogCard;