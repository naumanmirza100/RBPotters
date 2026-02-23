import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import Badge from '@/components/Badge';
import { Leaf, Globe, Sparkles, Users, Beaker, ChevronDown, ChevronUp, ArrowRight, Microscope, Recycle } from 'lucide-react';

const ResearchCard = ({ area, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`rounded-2xl border transition-all duration-300 flex flex-col group overflow-hidden ${isOpen ? 'shadow-2xl ring-1 ring-purple-100' : 'shadow-md hover:shadow-xl bg-white'}`}
    >
      <div 
        className={`p-8 cursor-pointer transition-colors duration-300 ${isOpen ? 'bg-purple-50/50' : 'bg-white'}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-start justify-between mb-6">
          <div className={`p-3 rounded-xl transition-colors duration-300 ${isOpen ? 'bg-purple-600 text-white' : 'bg-purple-50 text-purple-600 group-hover:bg-purple-100'}`}>
            {area.icon}
          </div>
          <Badge variant={area.status === 'Active' ? 'success' : 'default'}>{area.status}</Badge>
        </div>

        <div className="flex justify-between items-center">
          <h3 className="font-bold text-xl text-slate-900 group-hover:text-purple-700 transition-colors leading-tight">
            {area.title}
          </h3>
          <button className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-purple-600' : 'text-slate-400'}`}>
            <ChevronDown size={20} />
          </button>
        </div>
        
        <p className="text-slate-600 mt-4 leading-relaxed text-sm line-clamp-2">
          {area.shortDesc}
        </p>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="border-t border-purple-100 bg-white"
          >
            <div className="p-8 pt-6 space-y-6">
              <div>
                <h4 className="text-xs font-bold text-purple-600 uppercase tracking-wider mb-2">Research Focus</h4>
                <p className="text-slate-700 leading-relaxed text-sm">
                  {area.focus}
                </p>
              </div>
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Sparkles size={12} className="text-yellow-500" />
                  Expected Impact
                </h4>
                <p className="text-slate-600 text-sm italic">
                  "{area.impact}"
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const ResearchInnovation = ({ id }) => {
  const researchAreas = [
    {
      icon: <Leaf className="w-6 h-6" />,
      title: "Bio-Material Alternatives",
      status: "Active",
      shortDesc: "Replacing animal hide with plant cellulose and mycelium composites.",
      focus: "We are experimenting with bacterial cellulose and fungal mycelium to replicate the strength, translucency, and texture of camel skin. This allows for vegan-friendly 'skin' lamps that honor the aesthetic without the ethical concerns.",
      impact: "Zero-cruelty lighting products with a 90% lower carbon footprint than traditional leather processing."
    },
    {
      icon: <Microscope className="w-6 h-6" />,
      title: "Eco-Glaze Formulations",
      status: "Testing",
      shortDesc: "Developing lead-free, low-energy glazes from local minerals.",
      focus: "Traditional blue pottery glazes often require high firing temperatures or contain harmful fluxes. Our lab is formulating new glaze recipes using locally sourced agricultural ash and non-toxic oxides that mature at lower kiln temperatures.",
      impact: "Safer working conditions for artisans and a significant reduction in kiln energy consumption."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Collaborative Design",
      status: "Ongoing",
      shortDesc: "Web-based tools for global co-creation of bespoke pottery.",
      focus: "Building a bridge between international designers and Multani craftsmen. We are developing a digital platform that translates modern 3D designs into technical instructions that traditional potters can execute accurately.",
      impact: "Empowering artisans with higher-value custom orders while preserving their traditional hand-skills."
    },
    {
      icon: <Recycle className="w-6 h-6" />,
      title: "Circular Clay Economy",
      status: "Concept",
      shortDesc: "Reclaiming waste material for zero-waste production cycles.",
      focus: "Investigating methods to crush and recycle fired pottery shards (grog) back into the fresh clay body, increasing structural integrity and reducing raw material extraction from riverbeds.",
      impact: "Reduction of production waste by up to 40% and preservation of local river ecosystems."
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "AR Heritage Storytelling",
      status: "Beta",
      shortDesc: "Embedded digital narratives within physical craft objects.",
      focus: "Using Augmented Reality markers hidden within pattern motifs. When viewed through a smartphone app, the pottery 'speaks', revealing the history of the pattern, the artisan's biography, and the cultural significance of the piece.",
      impact: "Transforming static decorative objects into interactive educational tools that preserve oral histories."
    }
  ];

  return (
    <section id={id} className="py-24 bg-gradient-to-b from-white to-purple-50/30">
      <div className="container mx-auto px-4 max-w-7xl">
        <SectionHeading 
          title="R&D Lab & Innovation" 
          subtitle="Where ancestral wisdom meets modern material science"
          gradient={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {researchAreas.map((area, index) => (
            <ResearchCard key={index} area={area} index={index} />
          ))}
          
          {/* Call to Action Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="rounded-2xl border-2 border-dashed border-purple-200 bg-purple-50/50 p-8 flex flex-col items-center justify-center text-center hover:bg-white hover:shadow-lg transition-all duration-300 min-h-[350px]"
          >
            <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mb-6">
              <Beaker size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Join Our Research</h3>
            <p className="text-slate-600 mb-8 max-w-xs text-sm">
              Are you a material scientist or bio-designer? We are open to academic and industrial partnerships.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 text-purple-700 font-bold hover:text-purple-900 transition-colors"
            >
              Propose Collaboration <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ResearchInnovation;