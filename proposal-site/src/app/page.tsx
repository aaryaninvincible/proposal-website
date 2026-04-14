'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { getSettings, subscribeToSettings, SiteSettings, DEFAULT_SETTINGS } from '@/lib/firestore';

// Dynamically import heavy/client-only components
const HeartCanvas    = dynamic(() => import('@/components/HeartCanvas'), { ssr: false });
const ClickEffect    = dynamic(() => import('@/components/ClickEffect'),  { ssr: false });
const EntryScreen    = dynamic(() => import('@/components/EntryScreen'),  { ssr: false });
const MusicPlayer    = dynamic(() => import('@/components/MusicPlayer'),  { ssr: false });

import HeroSection     from '@/components/HeroSection';
import ShayariSection  from '@/components/ShayariSection';
import PolaroidGallery from '@/components/PolaroidGallery';
import ProposalSection from '@/components/ProposalSection';

export default function Home() {
  const [settings, setSettings]   = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [entered, setEntered]     = useState(false);
  const [loading, setLoading]     = useState(true);

  // Load settings from Firebase on mount, fallback to defaults immediately
  useEffect(() => {
    // Show content right away with defaults, then update when Firebase responds
    setLoading(false);

    // Try to load from Firebase (will fail gracefully if unconfigured)
    getSettings().then((s) => {
      setSettings(s);
    }).catch(() => {/* Use defaults - Firebase not configured yet */});

    // Subscribe to real-time updates (no-op if Firebase unconfigured)
    try {
      const unsub = subscribeToSettings((s) => setSettings(s));
      return () => unsub();
    } catch {
      return () => {};
    }
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    if (!entered) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [entered]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#FFF8F8' }}>
        <div className="text-4xl heartbeat">💕</div>
      </div>
    );
  }

  return (
    <>
      {/* Background heart rain */}
      {settings.enableHeartRain && entered && <HeartCanvas />}

      {/* Click/touch sparkle effects */}
      {settings.enableSparkles && entered && <ClickEffect />}

      {/* Music player (appears after entry) */}
      {entered && (
        <MusicPlayer
          musicUrl={settings.musicUrl}
          musicType={settings.musicType}
          enabled={settings.enableMusic}
        />
      )}

      {/* Entry splash screen */}
      <AnimatePresence>
        {!entered && (
          <EntryScreen
            onEnter={() => setEntered(true)}
            musicEnabled={settings.enableMusic}
          />
        )}
      </AnimatePresence>

      {/* Main content (visible after entry) */}
      {entered && (
        <motion.main
          className="relative min-h-screen"
          style={{ background: '#FFF8F8', zIndex: 1 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Hero */}
          <HeroSection title={settings.heroTitle} subtitle={settings.heroSubtitle} />

          {/* Shayari */}
          <ShayariSection
            shayari1={settings.shayari1}
            shayari2={settings.shayari2}
            shayari3={settings.shayari3}
          />

          {/* Photo Gallery */}
          <PolaroidGallery photos={settings.photos} />

          {/* Proposal */}
          <ProposalSection
            question={settings.proposalQuestion}
            yesMessage={settings.yesMessage}
            noMessage1={settings.noMessage1}
            noMessage2={settings.noMessage2}
            bestFriendMessage={settings.bestFriendMessage}
            enableConfetti={settings.enableConfetti}
          />

          {/* Footer */}
          <footer className="py-10 text-center">
            <p className="font-script text-2xl" style={{ color: '#E8799A' }}>
              Made with ❤️ just for you
            </p>
            <p className="font-sans text-xs mt-2" style={{ color: '#877276' }}>
              Every word written from the heart 🌸
            </p>
          </footer>
        </motion.main>
      )}
    </>
  );
}
