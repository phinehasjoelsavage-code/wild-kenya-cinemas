import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, MapPin, Calendar, User, Star } from '@phosphor-icons/react';
import { BRAND_LOGO_URL } from '../data/mockData';
import { testimonials, tourPackages, galleryItems } from '../data/mockData';

const valueCards = [
  { icon: 'Compass', title: 'Local Expertise', text: 'Born and raised in Kenya, our guides share the authentic stories and hidden gems that make this land extraordinary.' },
  { icon: 'Shield', title: 'Safe & Seamless', text: 'Your safety is our priority. We handle every detail so you can focus on the adventure of a lifetime.' },
  { icon: 'Users', title: 'Tailored Journeys', text: 'Every traveler is unique. We craft personalized itineraries that match your dreams, pace, and budget.' },
  { icon: 'MapPin', title: 'Off the Beaten Path', text: 'We take you beyond the guidebooks to experience Kenya through the eyes of those who call it home.' },
];

export default function TripPlannerSections({ onOpenLightbox }: { onOpenLightbox: (src: string) => void }) {
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  return (
    <>
      {/* Why Travel With Joe */}
      <section className="bg-[#FDFBF7] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} className="text-center mb-16">
            <span className="text-[#D4AF37] text-xs uppercase tracking-[0.25em] font-semibold">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A0F0D] tracking-tighter mt-3">Why Travel with Joe?</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {valueCards.map((card, i) => (
              <motion.div key={card.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-8 rounded-2xl bg-white border border-gray-100 hover:border-[#D4AF37]/20 hover:shadow-lg transition-all duration-500">
                <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center mb-5 group-hover:bg-[#D4AF37]/20 transition-colors">
                  <span className="text-[#D4AF37] text-2xl font-bold">{card.icon[0]}</span>
                </div>
                <h3 className="text-lg font-bold text-[#0A0F0D] mb-2">{card.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{card.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Wild Is Calling */}
      <section className="relative bg-[#0A0F0D] py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/maasai-mara-safari-f7f18b80-1786793405760.webp" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F0D] via-[#0A0F0D]/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-[#D4AF37] text-xs uppercase tracking-[0.25em] font-semibold">Safari</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mt-3 mb-6">The Wild Is Calling</h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-xl">
                Feel the earth tremble with the thunder of hooves. Witness the golden light paint the savannah. Kenya&apos;s wilderness is waiting to write your story.
              </p>
              <div className="grid grid-cols-3 gap-8 mb-10">
                {[
                  { num: '50+', label: 'Years Experience' },
                  { num: '10K+', label: 'Happy Travelers' },
                  { num: '98%', label: 'Satisfaction Rate' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-[#D4AF37]">{stat.num}</motion.p>
                    <p className="text-white/50 text-sm mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
              <a href="#planner" className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4AF37] text-[#0A0F0D] font-bold rounded-full hover:bg-[#C5A030] transition-all duration-300 hover:scale-105 active:scale-[0.98]">
                Start Your Safari <ArrowRight size={18} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* From Savannah to Sea */}
      <section className="bg-[#FDFBF7] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/diani-beach-fd056e39-1786793405184.webp" alt="Diani Beach" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#D4AF37] rounded-2xl flex items-center justify-center hidden md:flex">
                <span className="text-3xl">🏖</span>
              </div>
            </div>
            <div>
              <span className="text-[#D4AF37] text-xs uppercase tracking-[0.25em] font-semibold">Coastal</span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#0A0F0D] tracking-tighter mt-3 mb-6">From Savannah to Sea</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                After the thrill of the safari, unwind on Kenya&apos;s pristine coastline. Turquoise waters, coral gardens, and powdery white sands await along the Swahili Coast.
              </p>
              <ul className="space-y-3 mb-8">
                {['Snorkel in marine parks teeming with life', 'Sail traditional dhows at sunset', 'Dine on fresh Swahili seafood', 'Explore ancient Stone Town streets'].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700">
                    <Check size={18} className="text-[#D4AF37] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tours */}
      <section id="tours" className="bg-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} className="text-center mb-16">
            <span className="text-[#D4AF37] text-xs uppercase tracking-[0.25em] font-semibold">Packages</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A0F0D] tracking-tighter mt-3">Curated Experiences</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tourPackages.map((pkg, i) => (
              <motion.div key={pkg.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-2xl bg-white border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-500">
                <div className="relative h-48 overflow-hidden">
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-sm font-bold text-[#0A0F0D]">{pkg.price}</div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
                    <MapPin size={12} /><span>{pkg.destination}</span>
                    <span className="text-gray-300">|</span>
                    <Calendar size={12} /><span>{pkg.days} days</span>
                  </div>
                  <h3 className="text-base font-bold text-[#0A0F0D] mb-2">{pkg.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-3 line-clamp-2">{pkg.description}</p>
                  <a href="#planner" className="inline-flex items-center gap-1 text-[#D4AF37] font-semibold text-sm group/link">
                    Inquire <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="bg-[#0A0F0D] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} className="text-center mb-16">
            <span className="text-[#D4AF37] text-xs uppercase tracking-[0.25em] font-semibold">Gallery</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mt-3">Kenya Through Our Lens</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {galleryItems.map((item, i) => (
              <motion.button key={item.id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                onClick={() => onOpenLightbox(item.src)}
                className={`relative overflow-hidden rounded-xl group cursor-pointer ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                <img src={item.src} alt={item.alt} className="w-full h-full object-cover aspect-[4/3] group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">View</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#FDFBF7] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} className="text-center mb-16">
            <span className="text-[#D4AF37] text-xs uppercase tracking-[0.25em] font-semibold">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A0F0D] tracking-tighter mt-3">Travelers Who Experienced More</h2>
          </motion.div>
          <div className="max-w-3xl mx-auto relative">
            <motion.div key={testimonialIndex} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100">
              <span className="text-[#D4AF37] text-4xl font-serif mb-4 block">&ldquo;</span>
              <p className="text-gray-700 text-lg md:text-xl leading-relaxed italic mb-8">
                {testimonials[testimonialIndex].text}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                  <User size={20} className="text-[#D4AF37]" />
                </div>
                <div>
                  <p className="font-bold text-[#0A0F0D]">{testimonials[testimonialIndex].name}</p>
                  <p className="text-gray-500 text-sm">{testimonials[testimonialIndex].location}</p>
                </div>
                <div className="ml-auto flex gap-1">
                  {Array.from({ length: testimonials[testimonialIndex].rating }).map((_, i) => (
                    <Star key={i} size={14} weight="fill" className="text-[#D4AF37]" />
                  ))}
                </div>
              </div>
            </motion.div>
            <div className="flex justify-center gap-4 mt-8">
              <button onClick={() => setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors">
                <span className="text-gray-600">&larr;</span>
              </button>
              <button onClick={() => setTestimonialIndex((prev) => (prev + 1) % testimonials.length)}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors">
                <span className="text-gray-600">&rarr;</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative bg-[#0A0F0D] py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/895ef283-6f97-441c-8caf-fcb8c9fd6761/kenya-adventure-collage-d3c8358d-1786793411111.webp" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <img
              src={BRAND_LOGO_URL}
              alt="JOE Tour Guide & Travel"
              className="h-16 w-auto mx-auto mb-8 object-contain brightness-0 invert opacity-80"
            />
            <span className="text-[#D4AF37] text-xs uppercase tracking-[0.25em] font-semibold">Let&apos;s Go</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mt-3 mb-6">
              Kenya Is Waiting.<br /><span className="text-[#D4AF37]">Are You Ready?</span>
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto mb-10">
              Every journey begins with a single step. Take yours today and discover the adventure of a lifetime.
            </p>
            <a href="#planner" className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#D4AF37] text-[#0A0F0D] font-bold rounded-full text-lg hover:bg-[#C5A030] transition-all hover:scale-105 active:scale-[0.98]">
              Plan Your Adventure <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}