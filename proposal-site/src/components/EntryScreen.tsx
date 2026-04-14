'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Music, Play } from 'lucide-react';
import { useState, useEffect } from 'react';

interface EntryScreenProps {
  onEnter: () => void;
  musicEnabled: boolean;
}

/**
 * EntryScreen – the splash screen the user first sees.
 * Complies with browser autoplay policy by requiring user interaction first.
 */
export default function EntryScreen({ onEnter, musicEnabled }: EntryScreenProps) {
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([]);

  // Generate random sparkles periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setSparkles((prev) => [
        ...prev.slice(-10),
        {
          id: Date.now(),
          x: 20 + Math.random() * 60,
          y: 20 + Math.random() * 60,
        },
      ]);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 flex flex-col items-center justify-center z-50"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, #FFD9E8 0%, #FFF0F4 40%, #FFF8F8 100%)',
        }}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Background glow blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute w-96 h-96 rounded-full opacity-40 blur-3xl"
            style={{
              background: 'radial-gradient(circle, #E8799A 0%, transparent 70%)',
              top: '-10%', left: '10%',
            }}
          />
          <div
            className="absolute w-80 h-80 rounded-full opacity-30 blur-3xl"
            style={{
              background: 'radial-gradient(circle, #AE8FCE 0%, transparent 70%)',
              bottom: '5%', right: '5%',
            }}
          />
        </div>

        {/* Sparkles */}
        {sparkles.map((s) => (
          <motion.span
            key={s.id}
            className="absolute text-lg pointer-events-none sparkle"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            ✨
          </motion.span>
        ))}

        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center px-8 text-center max-w-sm mx-auto">
          {/* Heart */}
          <motion.div
            className="text-8xl mb-6 cursor-default select-none heartbeat"
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 15 }}
          >
            💖
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-script text-3xl sm:text-4xl mb-3 leading-tight"
            style={{ color: '#9D3D5D' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            A little something<br />just for you... 💕
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="font-sans text-sm sm:text-base mb-10"
            style={{ color: '#544246' }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            Tap anywhere to begin your journey
          </motion.p>

          {/* CTA Button */}
          <motion.button
            id="entry-begin-btn"
            onClick={onEnter}
            className="btn-rose px-10 py-4 text-base font-semibold pulse-glow"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, type: 'spring', stiffness: 200 }}
            whileTap={{ scale: 0.96 }}
          >
            <Play className="inline-block mr-2 w-4 h-4" />
            Open My Surprise
          </motion.button>

          {/* Music note */}
          {musicEnabled && (
            <motion.div
              className="absolute bottom-8 flex items-center gap-2 text-xs"
              style={{ color: '#877276' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <Music className="w-3.5 h-3.5" />
              <span>Music will play</span>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
