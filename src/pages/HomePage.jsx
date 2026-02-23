import React from 'react';
import { motion } from 'framer-motion';

// Import sections
import HeroSlider from '@/components/HeroSlider';
import AboutUsSection from '@/components/AboutUsSection';
import Legacy from '@/components/Legacy';
import ResearchInnovation from '@/pages/ResearchInnovation';
import ContactForm from '@/pages/ContactForm';
import ArtistsChallenges from '@/components/ArtistsChallenges'; 
import GetFreeClasses from '@/components/GetFreeClasses';

const Home = ({ onOpenBooking }) => {
  return (
    <main className="scroll-smooth">
      {/* Replaced old Hero with HeroSlider */}
      <HeroSlider onOpenBooking={onOpenBooking} />
      
      <AboutUsSection id="about" />
      
      <Legacy id="legacy" />
      
      <ArtistsChallenges /> 
      
      <ResearchInnovation id="research" />
      
      <GetFreeClasses onOpenModal={onOpenBooking} />
      
      <ContactForm id="contact" />
    </main>
  );
};

export default Home;