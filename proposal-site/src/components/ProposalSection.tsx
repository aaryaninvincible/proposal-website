'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { saveResponse } from '@/lib/firestore';

type Stage = 'initial' | 'yes' | 'no1' | 'no2' | 'bestfriend';

interface ProposalSectionProps {
  question:         string;
  yesMessage:       string;
  noMessage1:       string;
  noMessage2:       string;
  bestFriendMessage: string;
  enableConfetti:   boolean;
}

/**
 * ProposalSection – the climax of the website.
 * Multi-step interactive flow with witty "No" button dodge behavior.
 */
export default function ProposalSection({
  question, yesMessage, noMessage1, noMessage2, bestFriendMessage, enableConfetti,
}: ProposalSectionProps) {
  const [stage, setStage]         = useState<Stage>('initial');
  const [message, setMessage]     = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [noPos, setNoPos]         = useState({ x: 0, y: 0 });
  const noRef = useRef<HTMLButtonElement>(null);
  const noCount = useRef(0);

  /* ── Confetti burst ─────────────────────────────────────── */
  const fireConfetti = () => {
    if (!enableConfetti) return;
    const fire = (particleRatio: number, opts: confetti.Options) =>
      confetti({
        origin: { y: 0.6 },
        ...opts,
        particleCount: Math.floor(200 * particleRatio),
      });
    fire(0.25, { spread: 26, startVelocity: 55, colors: ['#E8799A', '#9D3D5D', '#AE8FCE'] });
    fire(0.2,  { spread: 60, colors: ['#FFB1C5', '#FFF0F5', '#C8A8E9'] });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8, colors: ['#E8799A', '#9D3D5D'] });
    fire(0.1,  { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1,  { spread: 120, startVelocity: 45, colors: ['#FFB1C5', '#AE8FCE'] });
  };

  /* ── Dodge the No button ───────────────────────────────── */
  const dodgeNo = () => {
    noCount.current += 1;
    if (noCount.current >= 2) {
      setStage('no2');
      return;
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    setNoPos({
      x: Math.random() > 0.5 ? Math.random() * (vw * 0.4) : -(Math.random() * (vw * 0.4)),
      y: Math.random() > 0.5 ? Math.random() * (vh * 0.4) : -(Math.random() * (vh * 0.4)),
    });
    setStage('no1');
  };

  /* ── Handle Yes ────────────────────────────────────────── */
  const handleYes = () => {
    setStage('yes');
    fireConfetti();
  };

  /* ── Submit response to Firebase ──────────────────────── */
  const handleSubmit = async () => {
    const choice =
      stage === 'yes'         ? 'YES'
      : stage === 'no2'       ? 'CHILL'
      : stage === 'bestfriend'? 'BEST_FRIEND_DATE'
      :                         'NO';

    try {
      await saveResponse({
        choice,
        message,
        timestamp: null,
        device:    navigator.userAgent,
        noCount:   noCount.current,
      });
      setSubmitted(true);
    } catch (e) {
      console.error('Failed to save response:', e);
      alert('Error sending response: ' + (e instanceof Error ? e.message : String(e)));
    }
  };

  return (
    <section className="py-20 px-4" id="proposal">
      <div className="max-w-md mx-auto text-center">

        {/* Section label */}
        <motion.p
          className="font-sans text-xs tracking-widest uppercase mb-3"
          style={{ color: '#877276' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          the main event
        </motion.p>

        {/* Big glowing question */}
        <motion.h2
          className="font-script text-4xl sm:text-5xl mb-10 leading-tight"
          style={{ color: '#9D3D5D', textShadow: '0 0 30px rgba(232,121,154,0.4)' }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          {question}
        </motion.h2>

        <AnimatePresence mode="wait">

          {/* ── INITIAL: Yes / No ─────────────────────── */}
          {stage === 'initial' && (
            <motion.div
              key="initial"
              className="flex flex-col items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <button
                id="yes-btn"
                onClick={handleYes}
                className="btn-rose w-44 py-4 text-lg pulse-glow"
              >
                Yes! 💕
              </button>

              <motion.button
                ref={noRef}
                id="no-btn"
                onClick={dodgeNo}
                className="btn-ghost w-44 py-3 text-base"
                animate={{ x: noPos.x, y: noPos.y }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                No 😅
              </motion.button>
            </motion.div>
          )}

          {/* ── YES celebration ───────────────────────── */}
          {stage === 'yes' && (
            <motion.div
              key="yes"
              className="space-y-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="text-7xl animate-bounce">🎉</div>
              <p className="font-serif text-xl leading-relaxed" style={{ color: '#330D24' }}>
                {yesMessage}
              </p>
              <div className="text-4xl">❤️💕🌹✨🎊</div>
              {!submitted && <MessageBox message={message} setMessage={setMessage} onSubmit={handleSubmit} />}
              {submitted && <SubmittedMsg />}
            </motion.div>
          )}

          {/* ── NO (first time) ───────────────────────── */}
          {stage === 'no1' && (
            <motion.div
              key="no1"
              className="space-y-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-5xl">🥺💕</div>
              <p className="font-serif text-base leading-relaxed whitespace-pre-line" style={{ color: '#330D24' }}>
                {noMessage1}
              </p>
              <button
                id="bestfriend-date-btn"
                onClick={() => setStage('bestfriend')}
                className="btn-rose px-8 py-3 text-sm"
              >
                Best Friend Date? 🎉
              </button>
              <button
                id="no-again-btn"
                onClick={() => setStage('no2')}
                className="btn-ghost px-6 py-2 text-sm block mx-auto"
              >
                Hmm, no thanks
              </button>
            </motion.div>
          )}

          {/* ── NO (second time – chill mode) ─────────── */}
          {stage === 'no2' && (
            <motion.div
              key="no2"
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-6xl">😄✨</div>
              <p className="font-serif text-base leading-relaxed whitespace-pre-line" style={{ color: '#330D24' }}>
                {noMessage2}
              </p>
              {!submitted && <MessageBox message={message} setMessage={setMessage} onSubmit={handleSubmit} />}
              {submitted && <SubmittedMsg />}
            </motion.div>
          )}

          {/* ── Best Friend Date ───────────────────────── */}
          {stage === 'bestfriend' && (
            <motion.div
              key="bestfriend"
              className="space-y-6"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="text-7xl">🎉🥳🎊</div>
              <p className="font-serif text-base leading-relaxed whitespace-pre-line" style={{ color: '#330D24' }}>
                {bestFriendMessage}
              </p>
              {!submitted && <MessageBox message={message} setMessage={setMessage} onSubmit={handleSubmit} />}
              {submitted && <SubmittedMsg />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ── Sub-components ───────────────────────────────────────── */

function MessageBox({
  message, setMessage, onSubmit,
}: { message: string; setMessage: (v: string) => void; onSubmit: () => void }) {
  return (
    <motion.div
      className="mt-6 space-y-3"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <textarea
        id="response-message"
        rows={3}
        placeholder="Type your thoughts... 💭"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="input-soft resize-none text-sm"
      />
      <button
        id="submit-response-btn"
        onClick={onSubmit}
        className="btn-rose w-full py-3 text-sm"
      >
        Send My Answer 💌
      </button>
    </motion.div>
  );
}

function SubmittedMsg() {
  return (
    <motion.p
      className="text-sm font-sans mt-4"
      style={{ color: '#9D3D5D' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      ✅ Message received! See you soon 🌹
    </motion.p>
  );
}
