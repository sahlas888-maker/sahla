import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          {/* Logo / Name */}
          <div className="mb-6 md:mb-0">
            <p className="text-slate-400 mt-2 text-sm max-w-xs text-center md:text-left">
              Electronics and Communication Engineering Student passionate about hardware and technology.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex space-x-6 mb-6 md:mb-0">
            <a href="#about" className="hover:text-secondary transition-colors text-sm">About</a>
            <a href="#projects" className="hover:text-secondary transition-colors text-sm">Projects</a>
            <a href="#contact" className="hover:text-secondary transition-colors text-sm">Contact</a>
          </div>

          {/* Back to top button */}
          <button 
            onClick={scrollToTop}
            className="p-3 bg-slate-800 hover:bg-secondary text-white rounded-full transition-all transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-secondary"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
          
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {currentYear} Sahla VP. All rights reserved.</p>
          <p className="flex items-center mt-2 md:mt-0">
            Built with <Heart className="w-4 h-4 mx-1 text-red-500 animate-pulse" /> using React & Tailwind CSS
          </p>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
