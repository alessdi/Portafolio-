import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/about'; 
import Footer from './components/Footer';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Hero setCurrentView={setCurrentView} />;
      case 'projects':
        return <Projects />;
      case 'about':
        return <About />;
      default:
        return <Hero setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a192f] text-slate-300 font-sans selection:bg-blue-500/30 selection:text-white flex flex-col">
      <Navbar 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      
      <main className="flex-grow pt-16">
        <div key={currentView} className="animate-fade-in">
            {renderView()}
        </div>
      </main>

      <Footer />
    </div>
  );
}