import { motion } from 'framer-motion';
import { Compass } from '@phosphor-icons/react';
import GymHero from './gym/GymHero';
import GymStory from './gym/GymStory';
import { GymClasses, GymMemberships } from './gym/GymPlans';
import { GymTrainer, GymContact } from './gym/GymContact';
import { fadeUp } from './gym/Section';

export default function GymPage({ onOpenTravel }: { onOpenTravel: () => void }) {
  return (
    <div className="pt-20">
      <GymHero onOpenTravel={onOpenTravel} />
      <GymStory />
      <GymClasses />
      <GymMemberships />
      <section className="bg-[#0F2A1E]/40 pb-24">
        <GymTrainer />
      </section>
      <GymContact />

      {/* Cross-promo banner */}
      <section className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
              Train hard. <span className="text-[#D4AF37]">Then explore Kenya.</span>
            </h2>
            <p className="text-white/65 max-w-xl mx-auto mb-8">
              Get safari-ready with Joe's coaches, then let Joe's team take you
              across the savannah on the adventure of a lifetime.
            </p>
            <button
              onClick={onOpenTravel}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#D4AF37] hover:bg-[#C5A030] text-[#0A0F0D] font-bold rounded-full transition-all duration-300 hover:scale-105 active:scale-[0.98]"
            >
              <Compass size={20} weight="fill" />
              Switch to Safaris
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}