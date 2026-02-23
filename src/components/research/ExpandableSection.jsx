import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const ExpandableSection = ({ title, children, defaultExpanded = false }) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="border border-purple-100 rounded-lg overflow-hidden mb-4 bg-white shadow-sm hover:shadow-md transition-shadow">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          "w-full flex items-center justify-between p-4 text-left transition-colors duration-200",
          isExpanded ? "bg-[#EDE9FE] text-[#7C3AED]" : "bg-white text-slate-700 hover:bg-slate-50"
        )}
      >
        <span className="font-bold font-heading-sub text-lg">{title}</span>
        <ChevronDown 
          size={20} 
          className={cn(
            "transition-transform duration-300",
            isExpanded ? "transform rotate-180 text-[#7C3AED]" : "text-slate-400"
          )} 
        />
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-4 md:p-6 bg-white border-t border-purple-50 text-slate-600 leading-relaxed font-body">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ExpandableSection;