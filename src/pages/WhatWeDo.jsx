import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import SectionHeading from '@/components/SectionHeading';
import PersonalMission from '@/components/PersonalMission';
import GlobalGoalsWeek2024 from '@/components/GlobalGoalsWeek2024';
import ResearchDomains from '@/components/ResearchDomains';
import { 
  History, 
  Hammer, 
  Users, 
  Newspaper, 
  Globe, 
  AlertCircle, 
  Lightbulb, 
  Target, 
  Home,
  ChevronRight,
  Check
} from 'lucide-react';
import Button from '@/components/Button';

const WhatWeDo = () => {
  const navigate = useNavigate();

  const sections = [
    {
      icon: <History className="w-8 h-8 text-purple-600" />,
      title: "Historical Significance",
      content: "Multan, known as the 'City of Saints,' has been a center of ceramic arts for centuries. The tradition of Kashi Gari (blue pottery) was introduced by artisans accompanying Muslim conquerors from Central Asia. Our lineage traces back to these master craftsmen who adorned the shrines of Multan with intricate blue tiles.",
      points: [
        "Origins dating back to the 12th century Central Asian influence",
        "Traditional use in shrine architecture and restoration",
        "Unique distinct blue color derived from cobalt oxide",
        "Evolution from architectural tiles to functional tableware"
      ]
    },
    {
      icon: <Hammer className="w-8 h-8 text-purple-600" />,
      title: "Traditional Making Process",
      content: "Our production process remains faithful to the ancient techniques while adhering to modern quality standards. Every piece begins with locally sourced river clay and quartz, hand-thrown on a potter's wheel, and fired in traditional kilns. The distinctive blue patterns are hand-painted by skilled Naqashs (artists) without the use of stencils.",
      points: [
        "Hand-kneaded clay mixture comprising quartz stone and glass",
        "Wheel-thrown shaping by master potters",
        "Sun-drying followed by initial bisque firing",
        "Freehand painting (Naqashi) using natural oxides",
        "Double-firing process for durability and glaze finish"
      ]
    },
    {
      icon: <Users className="w-8 h-8 text-purple-600" />,
      title: "Recognized Artisans & Institutions",
      content: "Heritage Craft Research is home to award-winning artisans whose work has been recognized by UNESCO and the World Crafts Council. Our workshop serves as a training ground for the next generation, ensuring the survival of these endangered skills.",
      points: [
        "UNESCO Seal of Excellence awardees",
        "Collaboration with National College of Arts (NCA)",
        "Training programs for over 50 apprentices annually",
        "Partnerships with Punjab Small Industries Corporation"
      ]
    },
    {
      icon: <Newspaper className="w-8 h-8 text-purple-600" />,
      title: "Publications & Media Coverage",
      content: "Our efforts to modernize and preserve Multani craftsmanship have been documented in various national and international media outlets. These features highlight our role in bridging the gap between traditional craft and contemporary design.",
      points: [
        "Featured in Architectural Digest Pakistan",
        "Documentary coverage by BBC Urdu",
        "Case studies in academic journals on sustainable craft",
        "Exhibitions at the Lok Virsa Heritage Museum"
      ]
    },
    {
      icon: <Globe className="w-8 h-8 text-purple-600" />,
      title: "National & International Reach",
      content: "While rooted in Multan, our blue pottery and camel skin lamps have found homes across the globe. We export to collectors and retailers who value ethical craftsmanship and cultural heritage.",
      points: [
        "Exports to USA, UK, UAE, and Germany",
        "Regular participation in Dubai Expo and Ambiente Frankfurt",
        "Online presence serving global direct-to-consumer market",
        "Collaborations with international interior designers"
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-24 pb-16">
      {/* Breadcrumb & Navigation */}
      <div className="container mx-auto px-6 mb-8">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <button onClick={() => navigate('/')} className="hover:text-purple-600 flex items-center gap-1 transition-colors">
            <Home size={14} /> Home
          </button>
          <ChevronRight size={14} />
          <span className="text-purple-700 font-medium">What We Do</span>
        </div>
      </div>

      {/* Personal Mission Section */}
      <div className="container mx-auto px-6">
        <PersonalMission />
      </div>
      
      {/* Research Domains Section */}
      <ResearchDomains />

      {/* Global Goals Week Section */}
      <div className="container mx-auto px-6 mt-16">
        <GlobalGoalsWeek2024 />
      </div>

      {/* Existing Sections */}
      <div className="container mx-auto px-6 max-w-7xl mt-24">
        <div className="text-center mb-16">
          <SectionHeading 
            title="Our Heritage & Process" 
            subtitle="Exploring the depth of Multan's ceramic traditions and our path to innovation."
            gradient={true}
          />
        </div>

        {/* Heritage Image Section Added */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 rounded-2xl overflow-hidden shadow-2xl border-4 border-purple-100 group relative"
        >
          <img 
            src="https://horizons-cdn.hostinger.com/0bc935b3-19b6-4766-b38b-1a39caa550aa/748c3d9ddea3efe31972b5da259e1f2f.png" 
            alt="Apprentice learning pottery techniques in 2014" 
            className="w-full h-[500px] object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F2937]/90 via-transparent to-transparent opacity-100" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
            <div className="max-w-4xl mx-auto text-center">
              <p className="font-heading-sub italic text-xl md:text-2xl leading-relaxed opacity-95 drop-shadow-md">
                "January 2014 - My very first day at the workshop after school. I joined under the supervision of our in-house master craftsperson, beginning my journey into the heritage craft of pottery."
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-16">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-slate-100"
            >
              <div className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-shrink-0 p-4 bg-purple-50 rounded-2xl text-purple-600">
                    {section.icon}
                  </div>
                  
                  <div className="flex-grow">
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                      {section.title}
                    </h2>
                    
                    <p className="text-slate-600 text-lg leading-relaxed mb-8">
                      {section.content}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {section.points.map((point, idx) => (
                        <div key={idx} className="flex items-start gap-3 group">
                          <div className="mt-1 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-colors">
                            <Check size={12} className="text-green-700" />
                          </div>
                          <span className="text-slate-700 font-medium">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Problems & Gaps Section */}
      <div className="container mx-auto px-6 max-w-7xl mt-24 mb-16">
         <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-200">
            <div className="flex flex-col md:flex-row gap-12 items-center">
               <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm font-bold mb-4 border border-red-200">
                    <AlertCircle size={16} /> The Challenge
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-6">Why Innovation is Necessary</h3>
                  <p className="text-slate-600 text-lg leading-relaxed mb-6">
                    Despite its rich history, the craft faces significant challenges. The lack of innovation, dwindling number of master artisans, and environmental concerns regarding glazing materials threaten the industry's future.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-slate-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Use of toxic lead-based glazes in traditional methods
                    </li>
                    <li className="flex items-center gap-3 text-slate-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> High energy consumption of traditional wood-fired kilns
                    </li>
                    <li className="flex items-center gap-3 text-slate-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Exploitative middle-men structures reducing artisan income
                    </li>
                    <li className="flex items-center gap-3 text-slate-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Animal cruelty concerns in traditional camel skin leather
                    </li>
                  </ul>
               </div>
               <div className="flex-1 w-full">
                  <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
                      <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <Target className="text-purple-600" /> Strategic Goals
                      </h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                          <p className="font-semibold text-purple-900">Institute of Blue Pottery</p>
                          <p className="text-sm text-purple-700 mt-1">Establishing formal education to preserve techniques.</p>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                          <p className="font-semibold text-blue-900">Carbon Neutral by 2030</p>
                          <p className="text-sm text-blue-700 mt-1">Transitioning to renewable energy kilns.</p>
                        </div>
                        <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                          <p className="font-semibold text-green-900">Bio-Lab Expansion</p>
                          <p className="text-sm text-green-700 mt-1">Scaling mycelium-based lamp production.</p>
                        </div>
                      </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      <div className="container mx-auto px-6 mt-20 text-center">
        <div className="bg-slate-900 rounded-3xl p-12 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">Ready to be part of our journey?</h2>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
              Whether you are a researcher, designer, or patron of the arts, there is a place for you in our mission to revive heritage craft.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => navigate('/?section=contact')} variant="primary" size="lg">
                Contact Us
              </Button>
              <Button onClick={() => navigate('/')} variant="outline" size="lg">
                Return Home
              </Button>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600 rounded-full blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>
        </div>
      </div>
    </div>
  );
};

export default WhatWeDo;