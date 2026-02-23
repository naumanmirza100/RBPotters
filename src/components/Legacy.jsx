import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import Card from '@/components/Card';
import { History, Award, PenTool, Globe, Calendar, ArrowRight } from 'lucide-react';

const Legacy = ({ id }) => {
  const timelineEvents = [
    {
      year: '1960',
      title: 'Foundation',
      description: 'Established in the heart of Multan by Master Artisan Ustad Rahim, dedicating the workshop to the preservation of Kashi Gari.'
    },
    {
      year: '1985',
      title: 'Expansion',
      description: 'Second generation introduces Camel Skin craft (Naqashi) to the workshop, expanding the repertoire beyond pottery.'
    },
    {
      year: '2015',
      title: 'Global Recognition',
      description: 'Awarded the UNESCO Seal of Excellence for Handicrafts, marking a turning point for international visibility.'
    },
    {
      year: '2023',
      title: 'Research Evolution',
      description: 'Rebranded as Heritage Craft Research to focus on sustainable material innovation and bio-design integration.'
    }
  ];

  return (
    <section id={id} className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-5">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-purple-900 blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-64 h-64 rounded-full bg-blue-900 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <SectionHeading 
          title="Our Legacy" 
          subtitle="From a humble workshop in Multan to a global research hub"
          gradient={true}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16 items-start">
          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-purple-200"></div>
            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex items-start gap-8 group"
                >
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-white border-4 border-purple-100 flex items-center justify-center text-purple-700 font-bold shadow-md z-10 group-hover:border-purple-600 group-hover:scale-110 transition-all duration-300">
                    {event.year}
                  </div>
                  <div className="pt-2">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-purple-700 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                      {event.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-6">
             <div className="bg-purple-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4">A Tradition of Excellence</h3>
                  <p className="text-purple-100 mb-6 leading-relaxed">
                    For over six decades, we have remained the custodians of Multan's artistic soul. 
                    Our workshop has trained over 200 apprentices, ensuring that the secrets of 
                    blue pottery and camel skin crafting are not lost to time.
                  </p>
                  <div className="flex items-center gap-2 text-purple-300 font-medium">
                    <Globe size={18} />
                    <span>Exhibited in 12+ Countries</span>
                  </div>
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500 rounded-full blur-2xl opacity-30"></div>
             </div>

             <div className="grid grid-cols-2 gap-6">
               <Card className="p-6 flex flex-col items-center text-center bg-white border-slate-100 hover:border-purple-200">
                  <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 mb-4">
                    <PenTool size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">Hand-Thrown</h4>
                  <p className="text-xs text-slate-500">Authentic techniques</p>
               </Card>
               <Card className="p-6 flex flex-col items-center text-center bg-white border-slate-100 hover:border-purple-200">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-4">
                    <Award size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">Certified</h4>
                  <p className="text-xs text-slate-500">UNESCO Recognized</p>
               </Card>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Legacy;