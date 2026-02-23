import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Award, 
  Users, 
  Clock, 
  Palette, 
  Leaf, 
  ArrowRight,
  Gem,
  Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutUs = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="purple-theme min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative w-full py-32 md:py-48 overflow-hidden bg-purple-gradient">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-900 opacity-20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-purple-100 text-sm font-semibold tracking-wider mb-6 border border-white/20 backdrop-blur-sm">
              SINCE 1985
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight drop-shadow-lg">
              Crafting Soulful <br/> <span className="italic font-serif text-purple-200">Ceramics</span>
            </h1>
            <p className="text-xl md:text-2xl text-purple-100 max-w-2xl mx-auto leading-relaxed font-light">
              Where ancestral heritage meets modern artistry in every curve and glaze.
            </p>
          </motion.div>
        </div>
        
        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 transform translate-y-1">
          <svg viewBox="0 0 1440 320" className="w-full h-auto text-white fill-current">
            <path d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      {/* 2. Mission & Vision */}
      <section className="py-20 md:py-32 bg-purple-soft relative">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
          >
            {/* Vision Card */}
            <motion.div 
              variants={fadeInUp}
              className="bg-white p-10 rounded-3xl shadow-lg border border-purple-100 hover:shadow-purple-lg transition-all duration-500 group"
            >
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-purple-600 transition-all duration-300">
                <Gem size={32} className="text-purple-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-3xl font-bold text-purple-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                To be the global beacon of sustainable ceramic art, revitalizing the ancient blue pottery of Multan while setting new standards for ethical craftsmanship and modern design innovation.
              </p>
            </motion.div>

            {/* Mission Card */}
            <motion.div 
              variants={fadeInUp}
              className="bg-white p-10 rounded-3xl shadow-lg border border-purple-100 hover:shadow-purple-lg transition-all duration-500 group"
            >
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-purple-600 transition-all duration-300">
                <Sparkles size={32} className="text-purple-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-3xl font-bold text-purple-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                We dedicate ourselves to preserving heritage techniques through education, empowering local artisans with fair trade practices, and delivering timeless beauty to homes worldwide.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. Heritage & History */}
      <section className="py-20 md:py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="purple-frame relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1698256179114-30758b66f70d" 
                alt="Historical Pottery Workshop January 2014" 
                className="w-full h-auto rounded-xl object-cover shadow-2xl z-10 relative"
              />
              <div className="absolute -bottom-6 -right-6 bg-purple-600 text-white p-4 rounded-lg shadow-xl z-20 max-w-xs hidden md:block">
                <p className="text-sm font-medium italic">"The foundation of our legacy - Workshop, January 2014"</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h4 className="text-purple-600 font-bold uppercase tracking-widest mb-2">Our Roots</h4>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-serif">
                A Legacy Etched in <span className="text-purple-600">Clay</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Founded in the heart of Multan, our journey began with a simple wheel and a profound respect for the "Kashigari" tradition. What started as a small family workshop in 2014 has blossomed into a sanctuary for artisans.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                We honor the centuries-old recipes of quartz and copper oxide that give our pottery its distinctive azure hue, while constantly innovating to ensure durability for the modern home.
              </p>
              <div className="h-1 w-24 bg-purple-200 rounded-full"></div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="py-20 md:py-32 bg-purple-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">Our Core Values</h2>
            <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { icon: <Heart size={28} />, title: "Passion", desc: "We pour our heart into every piece, ensuring it carries a soul." },
              { icon: <Award size={28} />, title: "Quality", desc: "Uncompromising standards for durability and finish." },
              { icon: <Users size={28} />, title: "Community", desc: "Empowering artisans and supporting local families." },
              { icon: <Leaf size={28} />, title: "Sustainability", desc: "Eco-friendly materials and ethical production processes." }
            ].map((value, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-purple-lg hover:-translate-y-2 transition-all duration-300 border border-purple-100"
              >
                <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6 text-purple-600">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. Craftsmanship Journey */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">The Art of Creation</h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">From raw earth to finished masterpiece, every step is a testament to patience and skill.</p>
          </div>

          <div className="relative">
            {/* Center Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-purple-100 transform -translate-x-1/2"></div>

            {[
              { 
                step: "01", 
                title: "Clay Preparation", 
                desc: "Sourcing the finest clay from the riverbeds, cleaning, and kneading it to perfection to remove air pockets.",
                align: "left"
              },
              { 
                step: "02", 
                title: "Molding & Shaping", 
                desc: "Master potters shape the clay on the wheel, their hands guided by generations of muscle memory.",
                align: "right"
              },
              { 
                step: "03", 
                title: "Hand Painting", 
                desc: "Artists use fine brushes made from squirrel hair to paint intricate floral and geometric patterns.",
                align: "left"
              },
              { 
                step: "04", 
                title: "Glazing & Firing", 
                desc: "The pottery is dipped in our signature glaze and fired at 1000°C to achieve that glass-like finish.",
                align: "right"
              }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center mb-16 relative ${item.align === 'right' ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Content Side */}
                <div className={`w-full md:w-1/2 px-6 ${item.align === 'right' ? 'md:pl-16 text-left' : 'md:pr-16 md:text-right text-left'}`}>
                  <span className="text-6xl font-bold text-purple-100 absolute -top-10 opacity-50 select-none z-0">
                    {item.step}
                  </span>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-purple-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-purple-600 rounded-full border-4 border-white shadow-md z-20 hidden md:block"></div>

                {/* Empty Side for spacing */}
                <div className="w-full md:w-1/2 px-6 hidden md:block"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call to Action */}
      <section className="py-24 bg-purple-gradient text-white text-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diamond-upholstery.png')] opacity-10"></div>
        <div className="container mx-auto relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 font-serif">Experience the Magic of Blue Pottery</h2>
            <p className="text-xl md:text-2xl text-purple-100 mb-10 leading-relaxed">
              Whether you're a collector, a designer, or an admirer of beauty, there is a piece of Multan waiting for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/what-we-do')}
                className="bg-white text-purple-700 font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-2xl hover:bg-purple-50 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Explore Collections <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => window.scrollTo(0,0)}
                className="bg-transparent border-2 border-white text-white font-bold py-4 px-10 rounded-full hover:bg-white/10 transition-all duration-300"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default AboutUs;