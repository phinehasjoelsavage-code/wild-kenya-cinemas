import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Star, ArrowRight, Compass } from '@phosphor-icons/react';
import { destinations } from '../data/mockData';
import type { Destination } from '../types';

const categories = [
  { id: 'all', label: 'All Destinations' },
  { id: 'safari', label: 'Safaris' },
  { id: 'beach', label: 'Beach Escapes' },
  { id: 'cultural', label: 'Cultural' },
  { id: 'mountain', label: 'Mountain' },
];

export default function FeaturedDestinations() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredDest, setHoveredDest] = useState<string | null>(null);

  const filtered = activeCategory === 'all'
    ? destinations
    : destinations.filter((d) => d.category === activeCategory);

  return (
    <section id="destinations" className="relative bg-[#FDFBF7] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] text-xs uppercase tracking-[0.25em] font-semibold">Discover</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0A0F0D] tracking-tighter mt-3">
            Your Kenya. Your Adventure.
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
            From iconic wildlife to pristine beaches, choose your perfect
            Kenyan experience.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-[#0A0F0D] text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((dest, i) => (
              <motion.div
                key={dest.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                onMouseEnter={() => setHoveredDest(dest.id)}
                onMouseLeave={() => setHoveredDest(null)}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-500"
                style={{ perspective: '1000px' }}
              >
                <div
                  className="relative h-64 overflow-hidden"
                  style={{
                    transform: hoveredDest === dest.id ? 'rotateX(2deg) rotateY(2deg)' : 'rotateX(0deg) rotateY(0deg)',
                    transition: 'transform 0.5s ease',
                  }}
                >
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F0D]/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-medium uppercase tracking-wider">
                      {dest.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 rounded-full bg-white/20 backdrop-blur-md">
                    <Star size={12} weight="fill" className="text-[#D4AF37]" />
                    <span className="text-white text-xs font-medium">{dest.rating}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0A0F0D] mb-1">{dest.name}</h3>
                  <p className="text-gray-500 text-sm mb-3">{dest.tagline}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                    {dest.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {dest.highlights.slice(0, 3).map((h) => (
                      <span key={h} className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                        {h}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#planner"
                    className="inline-flex items-center gap-1 text-[#D4AF37] font-semibold text-sm group/link"
                  >
                    Plan visit
                    <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Kenya Interactive Map */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <div className="text-center mb-10">
            <span className="text-[#D4AF37] text-xs uppercase tracking-[0.25em] font-semibold">Explore</span>
            <h3 className="text-3xl md:text-4xl font-bold text-[#0A0F0D] tracking-tighter mt-3">
              Kenya at a Glance
            </h3>
          </div>

          <div className="relative max-w-3xl mx-auto bg-[#122A1E] rounded-3xl p-8 md:p-12 overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <svg viewBox="0 0 800 900" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M300 100 C350 80, 450 100, 480 150 C510 200, 500 300, 470 350 C440 400, 400 450, 380 500 C360 550, 350 600, 370 650 C390 700, 420 750, 450 800 M200 200 C250 180, 300 190, 320 250 C340 310, 310 380, 280 420 C250 460, 220 480, 200 520 C180 560, 170 600, 190 650" stroke="white" strokeWidth="0.5" />
              </svg>
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-8">
                <Compass size={20} className="text-[#D4AF37]" />
                <span className="text-white/60 text-sm uppercase tracking-[0.2em]">Interactive Map</span>
              </div>

              <div className="relative w-full aspect-[4/5] md:aspect-[3/4]">
                <svg viewBox="0 0 800 900" className="w-full h-full">
                  <defs>
                    <radialGradient id="markerGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {destinations.map((dest) => (
                    <g
                      key={dest.id}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredDest(dest.id)}
                      onMouseLeave={() => setHoveredDest(null)}
                    >
                      <circle
                        cx={dest.mapPosition.x * 8 + 80}
                        cy={dest.mapPosition.y * 7 + 40}
                        r={hoveredDest === dest.id ? 30 : 18}
                        fill="url(#markerGlow)"
                        className="transition-all duration-300"
                      />
                      <circle
                        cx={dest.mapPosition.x * 8 + 80}
                        cy={dest.mapPosition.y * 7 + 40}
                        r={hoveredDest === dest.id ? 8 : 6}
                        fill="#D4AF37"
                        stroke="#0A0F0D"
                        strokeWidth="2"
                        className="transition-all duration-300"
                      />
                      {hoveredDest === dest.id && (
                        <g>
                          <rect
                            x={dest.mapPosition.x * 8 + 60}
                            y={dest.mapPosition.y * 7 + 20}
                            width="140"
                            height="40"
                            rx="8"
                            fill="#0A0F0D"
                            opacity="0.95"
                          />
                          <text
                            x={dest.mapPosition.x * 8 + 130}
                            y={dest.mapPosition.y * 7 + 44}
                            textAnchor="middle"
                            fill="#D4AF37"
                            fontSize="13"
                            fontWeight="bold"
                          >
                            {dest.name}
                          </text>
                        </g>
                      )}
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}