'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface ShayariSectionProps {
  shayari1: string;
  shayari2: string;
  shayari3: string;
}

/**
 * ShayariSection – Displays romantic poetry/shayaris in elegant blush cards.
 * Each card fades in on scroll.
 */
export default function ShayariSection({ shayari1, shayari2, shayari3 }: ShayariSectionProps) {
  const shayaris = [
    { text: shayari1, icon: '🌹', lang: 'Urdu/Hindi' },
    { text: shayari2, icon: '💕', lang: 'English' },
    { text: shayari3, icon: '✨', lang: 'Urdu/Hindi' },
  ];

  return (
    <section className="py-16 px-4" id="shayari">
      <div className="max-w-lg mx-auto space-y-8">
        {/* Section heading */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="font-sans text-xs tracking-widest uppercase mb-2" style={{ color: '#877276' }}>
            words from the heart
          </p>
          <h2 className="font-script text-4xl" style={{ color: '#9D3D5D' }}>
            A Few Words for You ❤️
          </h2>
        </motion.div>

        {/* Shayari cards */}
        {shayaris.map((s, i) => (
          <motion.div
            key={i}
            className="shayari-card p-7 relative"
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: 0.1 * i, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Large decorative quote */}
            <Quote
              className="absolute top-4 right-4 w-8 h-8 opacity-10"
              style={{ color: '#9D3D5D' }}
            />

            {/* Icon */}
            <span className="text-2xl mb-3 block">{s.icon}</span>

            {/* Shayari text */}
            <p
              className="font-serif text-base leading-relaxed whitespace-pre-line italic"
              style={{ color: '#330D24' }}
            >
              {s.text}
            </p>

            {/* Language tag */}
            <span
              className="mt-4 inline-block text-xs font-sans tracking-wider uppercase opacity-50"
              style={{ color: '#544246' }}
            >
              — {s.lang}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
