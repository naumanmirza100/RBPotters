
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import WhatWeDo from '@/pages/WhatWeDo';
import AboutUs from '@/pages/AboutUs'; 
import ResearchPage from '@/pages/ResearchPage';
import UnifiedBlogPage from '@/pages/UnifiedBlogPage';
import BlogPostDetail from '@/pages/BlogPostDetail';
import ResearchBlogArticle from '@/pages/ResearchBlogArticle';
import { Toaster } from '@/components/ui/toaster';
import BookingModal from '@/components/BookingModal';

// Import Global Styles
import '@/styles/pottery-theme.css';
import '@/styles/typography.css';
import '@/styles/ArticleStyles.css';
import '@/styles/purple-about-theme.css'; // New theme import

// ScrollToTop Component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const HomeWrapper = ({ onOpenBooking }) => {
  const location = useLocation();

  useEffect(() => {
    // Check for section query param and scroll if present
    const params = new URLSearchParams(location.search);
    const sectionId = params.get('section');
    if (sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const headerOffset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 100); 
    }
  }, [location]);

  return <HomePage onOpenBooking={onOpenBooking} />;
};

function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="bg-white min-h-screen font-sans selection:bg-[#A78BFA] selection:text-[#2C2C2C]">
        <Header onOpenBooking={() => setIsBookingModalOpen(true)} />
        <Routes>
          <Route path="/" element={<HomeWrapper onOpenBooking={() => setIsBookingModalOpen(true)} />} />
          <Route path="/what-we-do" element={<WhatWeDo />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/blog" element={<UnifiedBlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostDetail />} />
          <Route path="/research-blog/:slug" element={<ResearchBlogArticle />} />
        </Routes>
        <Footer />
        <Toaster />
        <BookingModal 
          isOpen={isBookingModalOpen} 
          onClose={() => setIsBookingModalOpen(false)} 
        />
      </div>
    </Router>
  );
}

export default App;
