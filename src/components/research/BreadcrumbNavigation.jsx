import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const BreadcrumbNavigation = ({ category, title }) => {
  return (
    <nav className="flex items-center space-x-2 text-sm text-slate-500 mb-6 font-medium">
      <Link to="/" className="hover:text-[#7C3AED] transition-colors flex items-center">
        <Home size={14} />
      </Link>
      
      <ChevronRight size={14} className="text-slate-300" />
      
      <Link to="/research-blog" className="hover:text-[#7C3AED] transition-colors">
        Research Blog
      </Link>
      
      {category && (
        <>
          <ChevronRight size={14} className="text-slate-300" />
          <span className="text-slate-700">{category}</span>
        </>
      )}
      
      {title && (
        <>
          <ChevronRight size={14} className="text-slate-300" />
          <span className="text-[#7C3AED] font-bold truncate max-w-[200px] md:max-w-xs">
            {title}
          </span>
        </>
      )}
    </nav>
  );
};

export default BreadcrumbNavigation;