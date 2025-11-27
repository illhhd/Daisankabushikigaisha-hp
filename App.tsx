import React, { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import IntroSection from './components/IntroSection';
import HistoryTimeline from './components/HistoryTimeline';
import FamilyStory from './components/FamilyStory';
import BusinessInfo from './components/BusinessInfo';
import Footer from './components/Footer';

const App: React.FC = () => {
  useEffect(() => {
    // Basic fix for anchor jumping in some browsers with fixed header
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = anchor.getAttribute('href');
        if (href && href !== '#') {
           const target = document.querySelector(href);
           target?.scrollIntoView({
             behavior: 'smooth'
           });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  }, []);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-200 selection:bg-amber-900 selection:text-white">
      <Navigation />
      
      <main>
        <div id="top">
          <Hero />
        </div>
        
        <div id="intro">
          <IntroSection />
        </div>
        
        <div id="history">
          <HistoryTimeline />
        </div>
        
        <div id="family">
          <FamilyStory />
        </div>
        
        <div id="business">
          <BusinessInfo />
        </div>
      </main>

      <div id="contact">
        <Footer />
      </div>
    </div>
  );
};

export default App;
