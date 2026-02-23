import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { List, ChevronRight, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

const TableOfContents = ({ items, isMobile = false }) => {
  const [activeId, setActiveId] = useState('');
  const [isExpanded, setIsExpanded] = useState(!isMobile);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px' }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [items]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 120; // Adjusted for sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveId(id);
      if (isMobile) setIsExpanded(false);
    }
  };

  return (
    <div className={cn(
      "bg-white rounded-lg shadow-sm border border-purple-100 transition-all duration-300",
      isMobile ? "w-full mb-8" : "w-64 sticky top-32"
    )}>
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full p-4 md:p-6 md:pb-4 text-[#7C3AED]"
      >
        <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-xs">
          <List size={16} />
          <span>Contents</span>
        </div>
        {isMobile && <Menu size={16} />}
      </button>

      <AnimatePresence>
        {(isExpanded || !isMobile) && (
          <motion.ul 
            initial={isMobile ? { height: 0, opacity: 0 } : false}
            animate={isMobile ? { height: 'auto', opacity: 1 } : false}
            exit={isMobile ? { height: 0, opacity: 0 } : false}
            className="space-y-1 p-4 pt-0 md:p-6 md:pt-0"
          >
            {items.map((item, index) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "w-full text-left py-2 px-3 text-sm rounded-md transition-all duration-200 flex items-center justify-between group",
                    activeId === item.id 
                      ? "bg-[#EDE9FE] text-[#7C3AED] font-bold pl-4 border-l-2 border-[#7C3AED]" 
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-50 pl-4 border-l-2 border-transparent"
                  )}
                >
                  <span className="truncate flex items-center gap-2">
                    <span className="text-xs opacity-50 font-mono">{index + 1}.</span>
                    {item.title}
                  </span>
                  {activeId === item.id && (
                    <motion.div layoutId="activeDot" className="text-[#7C3AED]">
                      <ChevronRight size={14} />
                    </motion.div>
                  )}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TableOfContents;