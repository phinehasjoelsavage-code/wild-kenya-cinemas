import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MapPin } from '@phosphor-icons/react';
import { BRAND_LOGO_URL } from '../data/mockData';
import { quickExperiences } from '../data/mockData';

const heroImages = [
  'https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/maasai-mara-safari-f7f18b80-1786793405760.webp',
  'https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/amboseli-elephant-83e862e7-1786793405870.webp',
  'https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/kenyan-lion-04ddb1c8-1786793405612.webp',
  'https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/diani-beach-fd056e39-1786793405184.webp',
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[100dvh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={heroImages[current]}
            alt="Kenya Safari"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F0D]/60 via-[#0A0F0D]/40 to-[#0A0F0D]/80" />

      <div className="relative z-10 min-h-[100dvh] flex flex-col justify-center items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <img
              src={BRAND_LOGO_URL}
              alt="JOE Tour Guide & Travel"
              className="h-14 w-auto object-contain brightness-0 invert opacity-60"
            />
            <div className="h-8 w-px bg-white/20" />
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 backdrop-blur-sm">
              <MapPin size={14} className="text-[#D4AF37]" weight="fill" />
              <span className="text-[#D4AF37] text-xs uppercase tracking-[0.25em] font-medium">
                Kenya &bull; East Africa
              </span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-none tracking-tighter mb-4">
            Explore Kenya.
            <br />
            <span className="text-[#D4AF37]">Experience More.</span>
          </h1>

          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            From the golden savannahs of the Maasai Mara to the turquoise
            shores of Diani — discover Africa with Kenya&apos;s premier
            tour guide.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#destinations"
              className="group px-8 py-3.5 bg-[#D4AF37] text-[#0A0F0D] font-bold rounded-full text-base hover:bg-[#C5A030] transition-all duration-300 hover:scale-105 active:scale-[0.98] flex items-center gap-2"
            >
              Explore Tours
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#planner"
              className="px-8 py-3.5 border-2 border-white/30 text-white font-bold rounded-full text-base hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-[0.98]"
            >
              Plan My Trip
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="absolute bottom-0 left-0 right-0"
        >
          <div className="bg-[#0A0F0D]/60 backdrop-blur-md border-t border-white/5 py-4 overflow-hidden">
            <div className="flex animate-marquee whitespace-nowrap gap-16">
              {[...quickExperiences, ...quickExperiences].map((exp, i) => (
                <span
                  key={i}
                  className="text-white/60 text-sm font-medium uppercase tracking-widest"
                >
                  {exp}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : {}}
        transition={{ delay: 1.5 }}
        className="absolute bottom-28 left-1/2 -translate-x-1/2 z-10 hidden md:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 rounded-full bg-[#D4AF37]" />
        </motion.div>
      </motion.div>
    </section>
  );
}