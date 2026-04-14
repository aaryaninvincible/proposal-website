'use client';

import { motion } from 'framer-motion';

interface HeroSectionProps {
  title:    string;
  subtitle: string;
}

const CONFETTI_EMOJIS = ['🌸', '💕', '✨', '🌹', '💫', '🎀'];

/**
 * HeroSection – the welcoming banner at the top of the main page.
 */
export default function HeroSection({ title, subtitle }: HeroSectionProps) {
  return (
    <section
      className="relative min-h-[60vh] flex flex-col items-center justify-center px-6 pt-20 pb-12 overflow-hidden text-center"
      id="hero"
    >
      {/* Radial glow behind content */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(232,121,154,0.25) 0%, transparent 70%)',
        }}
      />

      {/* Floating emojis */}
      {CONFETTI_EMOJIS.map((emoji, i) => (
        <motion.span
          key={i}
          className="absolute text-2xl pointer-events-none select-none"
          style={{
            left: `${8 + i * 14}%`,
            top:  `${15 + (i % 2 === 0 ? 0 : 20)}%`,
          }}
          animate={{
            y:       [0, -15, 0],
            rotate:  [-5, 5, -5],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 3 + i * 0.4,
            repeat:   Infinity,
            ease:     'easeInOut',
            delay:    i * 0.3,
          }}
        >
          {emoji}
        </motion.span>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-sm mx-auto">
        {/* Big script greeting */}
        <motion.h1
          className="font-script text-5xl sm:text-6xl leading-tight mb-4"
          style={{ color: '#9D3D5D', textShadow: '0 2px 24px rgba(232,121,154,0.3)' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        >
          {title}
        </motion.h1>

        {/* Decorative divider */}
        <motion.div
          className="flex items-center justify-center gap-3 my-4"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, #E8799A)' }} />
          <span className="text-xl">🌸</span>
          <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, #E8799A)' }} />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="font-serif text-base sm:text-lg leading-relaxed italic"
          style={{ color: '#544246' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          {subtitle}
        </motion.p>

        {/* Scroll hint */}
        <motion.p
          className="mt-6 text-xs font-sans tracking-widest uppercase"
          style={{ color: '#877276' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          ↓ scroll down ↓
        </motion.p>
      </div>
    </section>
  );
}
