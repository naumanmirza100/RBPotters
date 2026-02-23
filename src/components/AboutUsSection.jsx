import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const AboutUsSection = ({ id }) => {
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardHover = {
    rest: { scale: 1, boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" },
    hover: { 
      scale: 1.02, 
      boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)",
      transition: { duration: 0.3, ease: "easeInOut" }
    }
  };

  return (
    <section id={id} className="w-full flex flex-col font-sans text-[#1F2937]">
      
      {/* --- 1. Tagline Section --- */}
      <div className="w-full bg-[#EDE9FE] py-20 md:py-24 shadow-inner relative z-10">
        <div className="container mx-auto px-4 text-center">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="font-heading-main text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#7C3AED]"
          >
            "Innovation meets tradition
            <br />
            <span className="italic font-medium mt-4 block opacity-90">
              in everything we do"
            </span>
          </motion.h2>
        </div>
      </div>

      {/* --- 2. Main About Us Section --- */}
      <div className="w-full bg-white py-20 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col items-center"
          >
            <h2 className="font-heading-main font-bold text-3xl md:text-4xl text-[#7C3AED] mb-8 text-center">
              About Us
            </h2>
            <div className="bg-[#F3E8FF] rounded-xl shadow-md p-8 md:p-10 w-full border border-purple-100">
              <p className="font-body text-lg md:text-xl leading-[1.8] text-[#1F2937] text-center">
                Carrying the Legacy of Manzoor Blue Pottery Multan now active in Research Activities from past five+ years as first time in the history. Now with Heritage Craft Research by Royal blue Potters a subsidiary of Manzoor Blue Pottery 1960.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* --- 3. Heritage Section --- */}
      <div className="w-full bg-[#F3E8FF] py-20 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col items-center"
          >
            <h2 className="font-heading-main font-bold text-3xl md:text-4xl text-[#7C3AED] mb-8 text-center">
              Multani Blue Pottery Heritage
            </h2>
            <div className="bg-white rounded-xl shadow-md p-8 md:p-10 w-full border border-purple-50">
               <p className="font-body text-lg md:text-xl leading-[1.8] text-[#1F2937]">
                 Multani Blue Pottery is a centuries-old artisanal tradition rooted in the historic city of Multan, a cultural hub that blends Persian, Central Asian, and South Asian ceramic styles in distinctive cobalt blue and white ceramic ware. Known locally as Kashigari, this craft involves hand-mixing unique materials and applying intricate hand-painted motifs that have been passed down through generations.
               </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* --- 4. Legacy & Craftsmanship Section --- */}
      <div className="w-full bg-white py-20 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col items-center"
          >
            <h2 className="font-heading-main font-bold text-3xl md:text-4xl text-[#7C3AED] mb-8 text-center">
              Our Legacy & Craftsmanship
            </h2>
            <div className="bg-[#EDE9FE] rounded-xl shadow-md p-8 md:p-10 w-full border border-purple-100">
              <p className="font-body text-lg md:text-xl leading-[1.8] text-[#1F2937]">
                At Manzoor Blue Pottery estd 1960, each piece embodies this rich legacy from delicate plates and bowls to vases and decorative art handcrafted with dedication and artistic precision by our family artisans. Our reputation for vibrant blue glaze and detailed designs reflects not just beauty, but centuries of cultural continuity that lives through every piece we create.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* --- 5. Family Legacy Heading --- */}
      <div className="w-full bg-[#EDE9FE] py-24 text-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="container mx-auto px-4 max-w-4xl"
        >
          <h2 className="font-heading-main font-bold text-4xl md:text-6xl text-[#7C3AED] tracking-tight leading-tight drop-shadow-sm">
            Our Family, Our Craft, Our Future
          </h2>
        </motion.div>
      </div>

      {/* --- 6. Generational Knowledge Section --- */}
      <div className="w-full bg-white py-20 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col items-center"
          >
            <h2 className="font-heading-main font-bold text-3xl md:text-4xl text-[#7C3AED] mb-8 text-center">
              Generational Knowledge
            </h2>
            <div className="bg-[#F3E8FF] rounded-xl shadow-md p-8 md:p-10 w-full border border-purple-100 mb-12">
              <p className="font-body text-lg md:text-xl leading-[1.8] text-[#1F2937]">
                Our journey is deeply personal and generational. The techniques we practice today have been lovingly taught by fathers to sons and daughters, by uncles to nephews and nieces. This intergenerational transfer of knowledge ensures that the soul of Multani Blue Pottery—its colours, motifs, and handcrafted integrity—continues to thrive.
              </p>
            </div>

            {/* Added Heritage Image Section */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="w-full"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-purple-100 group">
                <img 
                  src="https://horizons-cdn.hostinger.com/0bc935b3-19b6-4766-b38b-1a39caa550aa/748c3d9ddea3efe31972b5da259e1f2f.png" 
                  alt="Early days at the workshop learning from master craftspeople" 
                  className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F2937]/90 via-transparent to-transparent opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                  <p className="font-heading-sub italic text-lg md:text-xl leading-relaxed opacity-95 text-center drop-shadow-md">
                    "January 2014 - My very first day at the workshop after school. I joined under the supervision of our in-house master craftsperson, beginning my journey into the heritage craft of pottery."
                  </p>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* --- 7. Commitment Section --- */}
      <div className="w-full bg-[#F3E8FF] py-20 md:py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-col items-center"
          >
            <motion.h2 
              variants={fadeInUp}
              className="font-heading-main font-bold text-3xl md:text-4xl text-[#7C3AED] mb-12 text-center"
            >
              Our Commitment to the Future
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
              {/* Card 1 */}
              <motion.div 
                variants={fadeInUp}
                whileHover="hover"
                initial="rest"
                animate="rest"
                className="bg-white p-8 rounded-lg shadow-md border-l-4 border-[#7C3AED] flex flex-col h-full transform transition-all duration-300"
              >
                <div className="text-5xl font-bold text-[#EDE9FE] mb-4 select-none">01</div>
                <h3 className="font-heading-main font-bold text-xl text-[#7C3AED] mb-4">
                  Learning by Doing
                </h3>
                <p className="font-body text-[#1F2937] leading-relaxed flex-grow">
                  Children in our community learn by doing from clay preparation to brushwork ensuring traditional skills stay alive.
                </p>
              </motion.div>

              {/* Card 2 */}
              <motion.div 
                variants={fadeInUp}
                whileHover="hover"
                initial="rest"
                animate="rest"
                className="bg-white p-8 rounded-lg shadow-md border-l-4 border-[#7C3AED] flex flex-col h-full transform transition-all duration-300"
              >
                <div className="text-5xl font-bold text-[#EDE9FE] mb-4 select-none">02</div>
                <h3 className="font-heading-main font-bold text-xl text-[#7C3AED] mb-4">
                  Classic Innovation
                </h3>
                <p className="font-body text-[#1F2937] leading-relaxed flex-grow">
                  Grandchildren are encouraged to innovate blending classic artistry with contemporary design research.
                </p>
              </motion.div>

              {/* Card 3 */}
              <motion.div 
                variants={fadeInUp}
                whileHover="hover"
                initial="rest"
                animate="rest"
                className="bg-white p-8 rounded-lg shadow-md border-l-4 border-[#7C3AED] flex flex-col h-full transform transition-all duration-300"
              >
                <div className="text-5xl font-bold text-[#EDE9FE] mb-4 select-none">03</div>
                <h3 className="font-heading-main font-bold text-xl text-[#7C3AED] mb-4">
                  Sustainable Practice
                </h3>
                <p className="font-body text-[#1F2937] leading-relaxed flex-grow">
                  Extended family members support sustainable studio practices, community engagement, and cultural documentation aligned with modern research.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default AboutUsSection;