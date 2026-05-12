import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Coffee } from 'lucide-react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-4 md:px-12',
        isScrolled ? 'bg-mocha-950/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'
      )}
      id="navbar"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4 group"
        >
          <div className="w-10 h-10 border-2 border-gold-500 rounded-full flex items-center justify-center group-hover:bg-gold-500 transition-all duration-300">
            <span className="text-gold-500 font-bold text-lg group-hover:text-mocha-950">M</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-bold font-serif uppercase tracking-widest text-mocha-100">
              MOC
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-mocha-100/40 font-medium">
              मोरे ओवर कॉफी (मोक)
            </span>
          </div>
        </motion.a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-xs font-bold text-mocha-100/70 hover:text-gold-500 transition-colors uppercase tracking-[0.2em] relative group"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-6 py-2 border border-gold-500 text-gold-500 rounded-none text-xs font-bold uppercase tracking-widest hover:bg-gold-500 hover:text-black transition-all"
            id="nav-cta"
          >
            ORDER NOW
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-mocha-100"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          id="mobile-menu-toggle"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-mocha-950 border-t border-white/5 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-display uppercase tracking-widest text-mocha-100/70 hover:text-gold-500"
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full py-4 bg-gold-500 text-mocha-950 font-bold uppercase tracking-[0.2em] rounded-xl">
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
