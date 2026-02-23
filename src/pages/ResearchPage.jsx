import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, FlaskConical } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import ResearchDomainDetail from '@/components/ResearchDomainDetail';
import { researchData } from '@/lib/researchData';
import Button from '@/components/Button';

const ResearchPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    // Check for ID query param to expand and scroll
    const params = new URLSearchParams(location.search);
    const id = params.get('id');
    
    if (id) {
      const numericId = parseInt(id, 10);
      setExpandedId(numericId);
      
      // Allow time for render before scroll
      setTimeout(() => {
        const element = document.getElementById(`domain-${numericId}`);
        if (element) {
          const headerOffset = 100;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 300);
    }
  }, [location]);

  const handleToggle = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Hero Section */}
      <div className="relative bg-slate-900 pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
           <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-b from-purple-500/20 to-transparent rounded-full blur-3xl transform scale-150" />
           <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-t from-blue-500/20 to-transparent rounded-full blur-3xl transform scale-150" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <button 
            onClick={() => navigate('/what-we-do')}
            className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Back to What We Do
          </button>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm font-bold mb-6 border border-purple-500/30">
              <FlaskConical size={18} /> Research & Innovation
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-100 to-slate-300">
              Pioneering the Future of Craft
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed max-w-2xl">
              Our dedicated R&D division bridges the gap between ancient wisdom and modern science, creating sustainable solutions for the next millennium.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 -mt-10 relative z-20">
        <div className="flex flex-col gap-8">
          {researchData.map((domain, index) => (
            <motion.div
              key={domain.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ResearchDomainDetail 
                domain={domain} 
                isExpanded={expandedId === domain.id} 
                onToggle={() => handleToggle(domain.id)}
              />
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Footer CTA */}
      <div className="container mx-auto px-6 mt-24 text-center">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">Want to collaborate on research?</h3>
        <p className="text-slate-600 mb-8">We are always open to academic and industrial partnerships.</p>
        <Button onClick={() => navigate('/?section=contact')}>
          Contact Research Team
        </Button>
      </div>
    </div>
  );
};

export default ResearchPage;