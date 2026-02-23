import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, AlertTriangle, CheckCircle, ChevronDown, ChevronUp, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

// CalloutBox Component
export const CalloutBox = ({ variant = 'info', title, content }) => {
  const variants = {
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-500',
      icon: <Info className="text-blue-500 flex-shrink-0" size={24} />,
      titleColor: 'text-blue-900'
    },
    warning: {
      bg: 'bg-amber-50',
      border: 'border-amber-500',
      icon: <AlertTriangle className="text-amber-500 flex-shrink-0" size={24} />,
      titleColor: 'text-amber-900'
    },
    success: {
      bg: 'bg-green-50',
      border: 'border-green-500',
      icon: <CheckCircle className="text-green-500 flex-shrink-0" size={24} />,
      titleColor: 'text-green-900'
    }
  };

  const style = variants[variant] || variants.info;

  return (
    <div className={cn("rounded-r-lg border-l-4 p-6 my-8 transition-all duration-300 hover:shadow-md", style.bg, style.border)}>
      <div className="flex items-start gap-4">
        {style.icon}
        <div>
          {title && <h4 className={cn("font-bold mb-2 text-lg", style.titleColor)}>{title}</h4>}
          <p className="text-slate-700 leading-relaxed">{content}</p>
        </div>
      </div>
    </div>
  );
};

// ComparisonTable Component
export const ComparisonTable = ({ headers, rows }) => {
  return (
    <div className="w-full overflow-x-auto rounded-lg shadow-sm border border-slate-200 my-8 bg-white">
      <table className="w-full text-left border-collapse min-w-[600px]">
        <thead>
          <tr>
            {headers.map((header, i) => (
              <th key={i} className="px-6 py-4 text-sm font-bold uppercase tracking-wider whitespace-nowrap bg-[#7C3AED] text-white first:rounded-tl-lg last:rounded-tr-lg">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="even:bg-slate-50 hover:bg-purple-50/50 transition-colors border-b border-slate-100 last:border-0">
              {row.map((cell, j) => (
                <td key={j} className="px-6 py-4 text-sm font-body text-slate-700">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// ExpandableSection Component
export const ExpandableSection = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-6 py-4 text-left bg-slate-50 hover:bg-slate-100 transition-colors focus:outline-none"
      >
        <span className="font-bold text-slate-800 text-lg">{title}</span>
        {isOpen ? <ChevronUp className="text-slate-500" /> : <ChevronDown className="text-slate-500" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-6 border-t border-slate-200 text-slate-700 leading-relaxed bg-white">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// PullQuote Component
export const PullQuote = ({ children }) => {
  return (
    <blockquote className="relative my-12 p-8 text-center">
      <Quote className="absolute top-0 left-0 text-purple-200 transform -scale-x-100" size={48} />
      <p className="font-heading-main font-bold italic text-2xl md:text-3xl text-slate-800 leading-relaxed relative z-10 px-6">
        {children}
      </p>
      <Quote className="absolute bottom-0 right-0 text-purple-200" size={48} />
    </blockquote>
  );
};

export const AuthorBio = ({ author }) => (
  <div className="flex items-center gap-4 p-6 bg-slate-50 rounded-xl border border-slate-100">
    <img 
      src={author.avatar} 
      alt={author.name} 
      className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm"
    />
    <div>
      <h4 className="font-bold text-slate-900">{author.name}</h4>
      <p className="text-sm text-purple-600 font-medium mb-1">{author.role}</p>
      <p className="text-sm text-slate-600">{author.bio}</p>
    </div>
  </div>
);

export const ReferencesSection = () => (
  <div className="mt-8 pt-8 border-t border-slate-200">
    <h4 className="font-bold text-slate-900 mb-4">References & Further Reading</h4>
    <p className="text-sm text-slate-500 italic">References available upon request.</p>
  </div>
);