import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-base/80 backdrop-blur-xl py-4 shadow-lg' : 'bg-transparent py-8'
    }`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        
        {/* Logo */}
        <a href="/" className={`font-serif text-2xl transition-colors duration-500 ${isScrolled ? 'text-espresso' : 'text-base'}`}>
          Velvet Rose <span className="text-xs uppercase tracking-[0.3em] ml-2 font-sans font-bold opacity-70">Studio</span>
        </a>

        {/* Desktop Menu */}
        <div className={`hidden md:flex items-center gap-10 font-bold text-[10px] uppercase tracking-[0.2em] transition-colors duration-500 ${
          isScrolled ? 'text-espresso/80' : 'text-base/80'
        }`}>
          {["Services", "Gallery", "Team"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-primary transition-colors cursor-pointer">
              {item}
            </a>
          ))}
          <a href="#book" className={`btn-primary py-3 rounded-full ${isScrolled ? '' : 'bg-base text-espresso hover:bg-secondary'}`}>
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`md:hidden p-2 transition-colors duration-500 ${isScrolled ? 'text-espresso' : 'text-base'}`}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-base border-t border-primary/10 overflow-hidden"
          >
            <div className="p-8 flex flex-col gap-6 text-center">
              {["Services", "Gallery", "Team"].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-bold text-xs uppercase tracking-widest text-espresso/70"
                >
                  {item}
                </a>
              ))}
              <a href="#book" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary">
                Book Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
