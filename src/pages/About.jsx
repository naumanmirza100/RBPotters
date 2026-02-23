import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import Card from '@/components/Card';
import { Leaf, Globe, Lightbulb, Users, Palette, Sparkles, User } from 'lucide-react';

const About = ({ id }) => {
  const teamMembers = [
    {
      name: "Nauman",
      role: "Lead Researcher & Creative Director",
      bio: "Spearheading the transition from traditional craft to sustainable bio-design.",
      icon: <User className="w-6 h-6 text-purple-600" />
    },
    {
      name: "Ustad Rahim's Lineage",
      role: "Master Artisans",
      bio: "The hands and soul behind every piece, carrying 60 years of generational knowledge.",
      icon: <Palette className="w-6 h-6 text-blue-600" />
    }
  ];

  return (
    <section id={id} className="py-24 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading 
          title="About Us" 
          subtitle="Innovation meets tradition in everything we do"
          gradient={true}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 max-w-4xl mx-auto text-center"
        >
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
            <span className="font-bold text-slate-900">Heritage Craft Research</span> evolved from the legacy of Royal Blue Potters.
            We are not just a pottery studio; we are a living laboratory. 
            By blending 8+ years of dedicated hands-on research with centuries-old techniques, 
            we are redefining what it means to be an artisan in the 21st century.
          </p>
        </motion.div>

        {/* Team Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="bg-slate-50 rounded-2xl p-8 flex items-start gap-6 hover:shadow-lg transition-all border border-transparent hover:border-purple-100">
                <div className="bg-white p-4 rounded-full shadow-sm">
                  {member.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                  <p className="text-purple-600 text-sm font-semibold uppercase tracking-wider mb-3">{member.role}</p>
                  <p className="text-slate-600 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-8 bg-gradient-to-br from-purple-50 to-white border-purple-100">
            <Leaf className="w-8 h-8 text-purple-600 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">Sustainable Future</h3>
            <p className="text-slate-600 text-sm">Pioneering plant-based alternatives to animal products.</p>
          </Card>
          <Card className="p-8 bg-gradient-to-br from-blue-50 to-white border-blue-100">
            <Globe className="w-8 h-8 text-blue-600 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">Global Connection</h3>
            <p className="text-slate-600 text-sm">Bridging the gap between rural artisans and global markets.</p>
          </Card>
          <Card className="p-8 bg-gradient-to-br from-indigo-50 to-white border-indigo-100">
            <Sparkles className="w-8 h-8 text-indigo-600 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">Digital Preservation</h3>
            <p className="text-slate-600 text-sm">Archiving patterns and techniques for posterity.</p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;