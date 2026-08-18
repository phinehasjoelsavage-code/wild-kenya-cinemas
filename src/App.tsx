import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedDestinations from './components/FeaturedDestinations';
import TripPlannerSections from './components/TripPlannerSections';
import TripPlannerForm from './components/TripPlannerForm';
import GymPage from './components/GymPage';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [mounted, setMounted] = useState(false);
  const [activeView, setActiveView] = useState<'travel' | 'gym'>('travel');

  useEffect(() => {
    setMounted(true);
    document.documentElement.classList.add('dark');
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#0A0F0D] text-white font-sans antialiased overflow-x-hidden">
      <Navbar activeView={activeView} setActiveView={setActiveView} />
      <main>
        <AnimatePresence mode="wait">
          {activeView === 'travel' ? (
            <motion.div
              key="travel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Hero />
              <FeaturedDestinations />
              <TripPlannerSections onOpenLightbox={() => {}} />
              <TripPlannerForm />
            </motion.div>
          ) : (
            <motion.div
              key="gym"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <GymPage onOpenTravel={() => setActiveView('travel')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <footer className="bg-[#0A0F0D] border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-[#0A0F0D] font-bold text-lg">J</div>
                <div>
                  <p className="text-white font-semibold text-sm tracking-wide">JOE Tour Guide</p>
                  <p className="text-[#D4AF37] text-[10px] uppercase tracking-[0.2em] font-medium">& Travel</p>
                </div>
              </div>
              <p className="text-white/50 text-sm leading-relaxed max-w-sm">
                Premium Kenyan safari and travel experiences. From the savannahs of Maasai Mara to the shores of Diani — discover Kenya with the experts.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
              <ul className="space-y-2">
                {['Destinations', 'Tours', 'Gallery', 'Plan Trip'].map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-white/50 hover:text-[#D4AF37] text-sm transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contact</h4>
              <ul className="space-y-2 text-white/50 text-sm">
                <li>info@joetourguide.com</li>
                <li>+254 712 345 678</li>
                <li>Nairobi, Kenya</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-xs">
              &copy; {new Date().getFullYear()} JOE Tour Guide & Travel. All rights reserved.
            </p>
            <p className="text-white/20 text-xs">
              Explore Kenya. Experience More.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;