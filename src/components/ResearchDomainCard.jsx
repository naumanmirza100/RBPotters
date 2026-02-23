import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Target, Microscope, Leaf, CheckCircle2, ArrowRight } from 'lucide-react';
import SDGBadge from './SDGBadge';
import { useNavigate } from 'react-router-dom';

const StatusBadge = ({ status }) => {
  const styles = {
    Active: 'bg-green-100 text-green-700 border-green-200',
    Ongoing: 'bg-blue-100 text-blue-700 border-blue-200',
    Concept: 'bg-purple-100 text-purple-700 border-purple-200',
    Beta: 'bg-orange-100 text-orange-700 border-orange-200'
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border uppercase tracking-wider ${styles[status] || styles.Ongoing}`}>
      {status}
    </span>
  );
};

const ResearchDomainCard = ({ domain, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleExplore = (e) => {
    e.stopPropagation();
    navigate(`/research?id=${domain.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`group relative bg-white rounded-2xl border transition-all duration-300 overflow-hidden
        ${isOpen ? 'shadow-xl ring-1 ring-purple-100 border-purple-200' : 'shadow-md hover:shadow-xl border-slate-100 hover:border-purple-100'}
      `}
    >
      {/* Card Header (Always Visible) */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="p-6 cursor-pointer relative z-10"
      >
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <StatusBadge status={domain.status} />
              <span className="text-slate-400 text-xs font-medium uppercase tracking-widest">{domain.category}</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 group-hover:text-purple-700 transition-colors">
              {domain.title}
            </h3>
            <p className="mt-2 text-slate-600 line-clamp-2 group-hover:text-slate-900 transition-colors">
              {domain.objective}
            </p>
          </div>
          
          <motion.div 
            animate={{ rotate: isOpen ? 180 : 0 }}
            className={`p-2 rounded-full transition-colors ${isOpen ? 'bg-purple-100 text-purple-600' : 'bg-slate-50 text-slate-400 group-hover:bg-purple-50 group-hover:text-purple-500'}`}
          >
            <ChevronDown size={20} />
          </motion.div>
        </div>
      </div>

      {/* Expandable Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden bg-slate-50/50"
          >
            <div className="p-6 pt-0 border-t border-slate-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                {/* Left Column: Focus & Technical */}
                <div className="space-y-6">
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                      <Microscope size={16} className="text-purple-600" /> Research Focus
                    </h4>
                    <p className="text-slate-700 leading-relaxed bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                      {domain.focus}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                      <Target size={16} className="text-purple-600" /> Key Impact
                    </h4>
                    <ul className="space-y-2">
                      {domain.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 size={16} className="text-green-500 mt-0.5 shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Column: Global Goals & Image/Context */}
                <div className="space-y-6 flex flex-col h-full justify-between">
                   <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                      <Leaf size={16} className="text-purple-600" /> Global Goals
                    </h4>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {domain.sdgs.map((sdg) => (
                        <SDGBadge key={sdg.id} sdg={sdg.id} label={sdg.label} />
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-100 to-indigo-50 rounded-xl p-5 border border-purple-100 mb-4">
                    <h5 className="text-purple-900 font-bold text-sm mb-2">Why this matters?</h5>
                    <p className="text-purple-800/80 text-sm leading-relaxed">
                      {domain.impactStatement}
                    </p>
                  </div>

                  {/* Explore More Button */}
                  <button
                    onClick={handleExplore}
                    className="w-full mt-auto flex items-center justify-center gap-2 bg-white hover:bg-purple-50 text-purple-700 font-bold py-3 px-6 rounded-xl border border-purple-200 hover:border-purple-300 transition-all shadow-sm hover:shadow-md group/btn"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Decorative gradient line at bottom on hover */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-500 transform origin-left transition-transform duration-500 ${isOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
    </motion.div>
  );
};

export default ResearchDomainCard;