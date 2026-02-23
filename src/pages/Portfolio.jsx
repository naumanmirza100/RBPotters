import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';
import Badge from '@/components/Badge';
import { ArrowUpRight } from 'lucide-react';

const Portfolio = ({ id }) => {
  const items = [
    {
      id: 1,
      title: 'Azure Dinner Set',
      category: 'Tableware',
      description: 'Hand-painted 36-piece dinner set featuring the classic "Kashi" floral motifs. Lead-free glaze.',
      image: 'https://images.unsplash.com/photo-1691438000323-f0dc17c29d9d',
      tags: ['Food Safe', 'Hand Painted']
    },
    {
      id: 2,
      title: 'Celestial Vase Collection',
      category: 'Decor',
      description: 'A modern interpretation of the traditional amphora shape, featuring geometric Islamic patterns.',
      image: 'https://images.unsplash.com/photo-1698768195190-27c6ecf8cc52',
      tags: ['Limited Edition', 'Decorative']
    },
    {
      id: 3,
      title: 'Luminous Heritage Lamp',
      category: 'Lighting',
      description: 'Our flagship sustainable lamp made from ethically sourced parchment with intricate hand-painted frescoes.',
      image: 'https://images.unsplash.com/photo-1673449295940-96cb4d0e17da',
      tags: ['Eco-Friendly', 'Warm Light']
    },
    {
      id: 4,
      title: 'Royal Blue Tiles',
      category: 'Architectural',
      description: 'Custom ceramic tiles designed for a boutique hotel lobby, blending durability with delicate art.',
      image: 'https://images.unsplash.com/photo-1614466441454-48c84e0b83ac',
      tags: ['Custom Order', 'Interior']
    },
    {
      id: 5,
      title: 'The Modern Tea Service',
      category: 'Tableware',
      description: 'Ergonomic tea set design merging Japanese minimalism with Multani patterns.',
      image: 'https://images.unsplash.com/photo-1596768453353-af35826c90a5',
      tags: ['Fusion Design', 'Best Seller']
    },
    {
      id: 6,
      title: 'Installation: River Clay',
      category: 'Art Piece',
      description: 'A large-scale installation piece commissioned for the Arts Council, celebrating river Indus.',
      image: 'https://images.unsplash.com/photo-1689696184182-edec056ac4c8',
      tags: ['Commission', 'Art']
    }
  ];

  return (
    <section id={id} className="py-24 px-4 bg-white">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading 
          title="Curated Work" 
          subtitle="A selection of our finest traditional and contemporary pieces"
          gradient={true}
        />

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 bg-white"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/60 transition-all duration-500 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Button variant="outline" className="border-white text-white hover:bg-white hover:text-purple-900 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    View Details
                  </Button>
                </div>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 z-20">
                  <Badge className="bg-white/90 backdrop-blur-sm text-slate-900 border-none shadow-sm">
                    {item.category}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-purple-700 transition-colors">
                    {item.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-purple-600 transition-colors" />
                </div>
                <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50 px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
           <Button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
             Request Full Catalogue
           </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;