import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { List, X, Phone } from '@phosphor-icons/react';
import { BRAND_LOGO_URL } from '../data/mockData';

const navLinks = [
  { label: 'Destinations', href: '#destinations' },
  { label: 'Tours', href: '#tours' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Plan Trip', href: '#planner' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0A0F0D]/90 backdrop-blur-xl shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <img
            src={BRAND_LOGO_URL}
            alt="JOE Tour Guide & Travel"
            className="h-10 w-auto object-contain brightness-0 invert"
          />
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/80 hover:text-[#D4AF37] text-sm font-medium tracking-wide transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#planner"
            className="ml-4 px-5 py-2.5 bg-[#D4AF37] hover:bg-[#C5A030] text-[#0A0F0D] text-sm font-bold rounded-full transition-all duration-300 hover:scale-105 active:scale-[0.98] flex items-center gap-2"
          >
            <Phone weight="fill" className="text-sm" />
            Book Your Adventure
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <List size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0A0F0D]/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-white/80 hover:text-[#D4AF37] text-lg font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#planner"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-5 py-3 bg-[#D4AF37] text-[#0A0F0D] font-bold rounded-full"
              >
                Book Your Adventure
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}