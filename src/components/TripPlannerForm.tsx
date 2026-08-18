import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Envelope, Phone, MapPin, Calendar, 
  PaperPlaneTilt, X, WhatsappLogo 
} from '@phosphor-icons/react';
import type { TripPlannerForm as TForm } from '../types';

const PHONE = '254712345678';
const EXPERIENCES = [
  'Game Drives', 'Balloon Safari', 'Snorkeling', 'Mountain Hiking',
  'Cultural Tours', 'Photography', 'Dhow Cruises', 'Scuba Diving',
  'Bird Watching', 'Luxury Lodging'
];

export default function TripPlannerForm() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState('');
  const [form, setForm] = useState<TForm>(() => {
    try {
      const saved = localStorage.getItem('joe-trip-planner');
      return saved ? JSON.parse(saved) : emptyForm();
    } catch { return emptyForm(); }
  });

  function emptyForm(): TForm {
    return { name: '', email: '', phone: '', destination: '', startDate: '', endDate: '', travelers: 1, experience: [], message: '' };
  }

  useEffect(() => {
    localStorage.setItem('joe-trip-planner', JSON.stringify(form));
  }, [form]);

  const update = (key: keyof TForm, value: string | string[] | number) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleExp = (exp: string) => {
    setForm((prev) => ({
      ...prev,
      experience: prev.experience.includes(exp)
        ? prev.experience.filter((e) => e !== exp)
        : [...prev.experience, exp],
    }));
  };

  const handleWA = () => {
    const msg = `*Trip Inquiry - JOE Tour Guide & Travel*%0AName: ${form.name}%0AEmail: ${form.email}%0APhone: ${form.phone}%0ADestination: ${form.destination}%0ADates: ${form.startDate} to ${form.endDate}%0ATravelers: ${form.travelers}%0AExperiences: ${form.experience.join(', ')}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/${PHONE}?text=${msg}`, '_blank');
  };

  const handleEmail = () => {
    const subject = `Trip Inquiry - ${form.name}`;
    const body = `Trip Inquiry - JOE Tour Guide & Travel

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Destination: ${form.destination}
Dates: ${form.startDate} to ${form.endDate}
Travelers: ${form.travelers}
Experiences: ${form.experience.join(', ')}

Message: ${form.message}`;
    window.location.href = `mailto:info@joetourguide.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      {/* Trip Planner Form */}
      <section id="planner" className="bg-[#122A1E] py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} className="text-center mb-16">
            <span className="text-[#D4AF37] text-xs uppercase tracking-[0.25em] font-semibold">Plan Your Trip</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mt-3">Craft Your Kenya Adventure</h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto mt-4">Tell us what you dream of, and we&apos;ll make it happen.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md rounded-3xl p-6 md:p-10 border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">Your Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input type="text" value={form.name} onChange={(e) => update('name', e.target.value)}
                    placeholder="John Doe" className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]/50 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">Email</label>
                <div className="relative">
                  <Envelope size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)}
                    placeholder="john@example.com" className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]/50 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">Phone</label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)}
                    placeholder="+254 712 345 678" className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]/50 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">Destination</label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <select value={form.destination} onChange={(e) => update('destination', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors appearance-none">
                    <option value="" className="bg-[#122A1E]">Select destination</option>
                    {['Maasai Mara', 'Amboseli', 'Tsavo', 'Diani Beach', 'Mount Kenya', 'Lamu', 'Watamu', 'Multiple Destinations'].map((d) => (
                      <option key={d} value={d} className="bg-[#122A1E]">{d}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">Arrival Date</label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input type="date" value={form.startDate} onChange={(e) => update('startDate', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors [color-scheme:dark]" />
                </div>
              </div>
              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">Departure Date</label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input type="date" value={form.endDate} onChange={(e) => update('endDate', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors [color-scheme:dark]" />
                </div>
              </div>
              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">Travelers</label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input type="number" min="1" value={form.travelers} onChange={(e) => update('travelers', parseInt(e.target.value) || 1)}
                    className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors" />
                </div>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-white/70 text-sm font-medium mb-3">Experiences You Want</label>
              <div className="flex flex-wrap gap-2">
                {EXPERIENCES.map((exp) => (
                  <button key={exp} onClick={() => toggleExp(exp)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                      form.experience.includes(exp) ? 'bg-[#D4AF37] text-[#0A0F0D]' : 'bg-white/10 text-white/60 hover:bg-white/20'
                    }`}>{exp}</button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-white/70 text-sm font-medium mb-2">Special Requests</label>
              <textarea value={form.message} onChange={(e) => update('message', e.target.value)}
                rows={3} placeholder="Any special requests or preferences..."
                className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]/50 transition-colors resize-none" />
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button onClick={handleWA}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#22C35E] transition-all hover:scale-[1.02] active:scale-[0.98]">
                <WhatsappLogo size={20} weight="fill" /> Send via WhatsApp
              </button>
              <button onClick={handleEmail}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D4AF37] text-[#0A0F0D] font-bold rounded-xl hover:bg-[#C5A030] transition-all hover:scale-[1.02] active:scale-[0.98]">
                <PaperPlaneTilt size={20} /> Send via Email
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 cursor-pointer">
            <button onClick={() => setLightboxOpen(false)} className="absolute top-6 right-6 text-white/60 hover:text-white z-10">
              <X size={28} />
            </button>
            <motion.img initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
              src={lightboxImg} alt="Gallery" className="max-w-full max-h-[90vh] object-contain rounded-lg" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Lightbox trigger helper (called from TripPlannerSections)
export function openLightbox(src: string, setter: (src: string) => void, openSetter: (v: boolean) => void) {
  setter(src);
  openSetter(true);
}