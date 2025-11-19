import React from 'react';
import { Code, User, Terminal, Sparkles, Menu, X } from 'lucide-react';

const Navbar = ({ currentView, setCurrentView, mobileMenuOpen, setMobileMenuOpen }) => {
  
  const navLinks = [
    { name: 'Inicio', id: 'home', icon: <Terminal size={18} /> },
    { name: 'Proyectos', id: 'projects', icon: <Code size={18} /> },
    { name: 'Sobre mí', id: 'about', icon: <User size={18} /> },
  ];

  const handleNavClick = (id) => {
    setCurrentView(id);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0a192f] border-b border-blue-900/30 shadow-xl">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center gap-2 font-bold text-xl text-blue-100 cursor-pointer select-none"
            onClick={() => handleNavClick('home')}
          >
            <Sparkles className="text-blue-400" size={24} />
            <span>Dev<span className="text-blue-500">.Aless</span></span>
          </div>

          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                className={`flex items-center gap-2 text-sm font-medium transition-all duration-300 px-3 py-2 rounded-lg ${
                  currentView === link.id 
                    ? 'text-blue-400 bg-blue-900/20 border border-blue-500/30' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.icon}
                {link.name}
              </button>
            ))}
          </div>

          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-blue-100 p-2">
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a192f] border-t border-blue-900 absolute w-full shadow-2xl min-h-screen z-40">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                className={`block w-full text-left px-3 py-4 rounded-md text-lg font-medium border-b border-white/5 ${
                    currentView === link.id ? 'text-blue-400 bg-blue-900/20' : 'text-slate-300'
                }`}
              >
                <span className="flex items-center gap-3">
                  {link.icon} {link.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;