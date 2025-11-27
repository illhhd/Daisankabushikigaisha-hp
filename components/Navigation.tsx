import React, { useState, useEffect } from 'react';
import { COMPANY_NAME } from '../constants';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'TOP', href: '#' },
    { name: 'PHILOSOPHY', href: '#intro' },
    { name: 'HISTORY', href: '#history' },
    { name: 'FAMILY', href: '#family' },
    { name: 'BUSINESS', href: '#business' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'bg-black/80 backdrop-blur-sm py-4 border-b border-stone-800' : 'bg-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-4">
             {/* Logo / Name */}
            <a href="#" className="group">
              <span className={`text-xl font-black font-oswald tracking-tighter ${isScrolled ? 'text-white' : 'text-white'} group-hover:text-amber-600 transition-colors`}>
                DAISAN
              </span>
              <span className="ml-3 text-xs font-serif text-stone-400 hidden md:inline-block tracking-widest">
                {COMPANY_NAME}
              </span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white relative group overflow-hidden"
              >
                <span className="block text-xs font-oswald tracking-[0.2em] font-medium group-hover:-translate-y-full transition-transform duration-300 ease-out">
                  {link.name}
                </span>
                <span className="absolute top-0 left-0 block text-xs font-oswald tracking-[0.2em] font-medium text-amber-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                  {link.name}
                </span>
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </motion.nav>

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-amber-600 flex flex-col items-center justify-center"
          >
            <button 
              className="absolute top-6 right-6 text-black hover:rotate-90 transition-transform duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              <X className="w-12 h-12" />
            </button>
            <div className="flex flex-col space-y-6 text-center">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-5xl md:text-7xl font-black font-oswald text-black hover:text-white transition-colors uppercase tracking-tighter"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            <div className="absolute bottom-12 text-black/60 font-serif text-sm tracking-widest">
              義理と人情、伝統の継承
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;