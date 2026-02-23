import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  Target, 
  Microscope, 
  Leaf, 
  CheckCircle2, 
  Info,
  Layers
} from 'lucide-react';
import SDGBadge from './SDGBadge';

const StatusBadge = ({ status }) => {
  const styles = {
    Active: 'bg-green-100 text-green-700 border-green-200 shadow-green-100',
    Ongoing: 'bg-blue-100 text-blue-700 border-blue-200 shadow-blue-100',
    Concept: 'bg-purple-100 text-purple-700 border-purple-200 shadow-purple-100',
    Beta: 'bg-orange-100 text-orange-700 border-orange-200 shadow-orange-100'
  };

  return (
    <span className={`px-4 py-1.5 rounded-full text-sm font-bold border shadow-sm uppercase tracking-wider ${styles[status] || styles.Ongoing}`}>
      {status}
    </span>
  );
};

const ResearchDomainDetail = ({ domain, isExpanded, onToggle }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden group
        ${isExpanded ? 'shadow-2xl ring-1 ring-purple-100 border-purple-200' : 'shadow-lg hover:shadow-xl border-slate-100'}
      `}
      id={`domain-${domain.id}`}
    >
      <div 
        onClick={onToggle}
        className="p-6 md:p-8 cursor-pointer relative z-10"
      >
        <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
          <div className="flex-1 space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              <StatusBadge status={domain.status} />
              <span className="text-slate-500 font-semibold tracking-wide text-sm flex items-center gap-2">
                 <Layers size={16} className="text-purple-400"/> {domain.category}
              </span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 group-hover:text-purple-800 transition-colors">
              {domain.title}
            </h2>
            
            <p className="text-lg text-slate-600 leading-relaxed max-w-3xl">
              {domain.objective}
            </p>
          </div>

          <motion.button
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className={`p-3 rounded-full transition-colors shrink-0 hidden md:block ${isExpanded ? 'bg-purple-100 text-purple-600' : 'bg-slate-50 text-slate-400 group-hover:bg-purple-50 group-hover:text-purple-500'}`}
          >
            <ChevronDown size={24} />
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "circOut" }}
            className="overflow-hidden bg-slate-50/50"
          >
            <div className="p-6 md:p-8 border-t border-slate-100">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-12">
                
                {/* Section 1: Research Focus */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="flex items-center gap-3 text-lg font-bold text-slate-900 mb-4">
                    <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                      <Microscope size={20} />
                    </div>
                    Research Focus
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {domain.focus}
                  </p>
                </div>

                {/* Section 2: Key Benefits */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="flex items-center gap-3 text-lg font-bold text-slate-900 mb-4">
                    <div className="p-2 bg-green-100 rounded-lg text-green-600">
                      <Target size={20} />
                    </div>
                    Key Benefits
                  </h3>
                  <ul className="space-y-3">
                    {domain.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-700">
                        <CheckCircle2 size={18} className="text-green-500 mt-1 shrink-0" />
                        <span className="leading-snug">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Section 3: Global Impact (Full Width on mobile, span on large) */}
                <div className="lg:col-span-2 bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-100">
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="flex-1">
                      <h3 className="flex items-center gap-3 text-lg font-bold text-slate-900 mb-4">
                        <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                          <Leaf size={20} />
                        </div>
                        Global Impact & SDGs
                      </h3>
                      <p className="text-slate-700 mb-6 italic border-l-4 border-blue-300 pl-4 py-1 bg-white/50 rounded-r-lg">
                        "{domain.impactStatement}"
                      </p>
                    </div>
                    
                    <div className="flex-1">
                       <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Sustainable Development Goals</h4>
                       <div className="flex flex-wrap gap-3">
                          {domain.sdgs.map((sdg) => (
                            <SDGBadge key={sdg.id} sdg={sdg.id} label={sdg.label} className="text-sm py-2 px-4" />
                          ))}
                       </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ResearchDomainDetail;