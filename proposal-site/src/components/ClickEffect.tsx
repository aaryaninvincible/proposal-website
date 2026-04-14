'use client';

import { useEffect } from 'react';

const EMOJIS = ['💕', '✨', '💖', '🌸', '💫', '❤️', '🌹', '💗'];

/**
 * ClickEffect – spawns floating heart/sparkle emojis wherever the user clicks or touches.
 */
export default function ClickEffect() {
  useEffect(() => {
    const spawn = (x: number, y: number) => {
      const count = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = 'click-heart';
        el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
        el.style.left = `${x + (Math.random() - 0.5) * 40}px`;
        el.style.top  = `${y - 10}px`;
        el.style.fontSize = `${0.9 + Math.random() * 0.8}rem`;
        el.style.animationDelay = `${Math.random() * 0.2}s`;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1400);
      }
    };

    const handleClick = (e: MouseEvent) => spawn(e.clientX, e.clientY);
    const handleTouch = (e: TouchEvent) => {
      Array.from(e.changedTouches).forEach((t) => spawn(t.clientX, t.clientY));
    };

    window.addEventListener('click', handleClick);
    window.addEventListener('touchstart', handleTouch, { passive: true });
    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('touchstart', handleTouch);
    };
  }, []);

  return null;
}
