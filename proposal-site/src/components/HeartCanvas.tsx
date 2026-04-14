'use client';

import { useEffect, useRef } from 'react';

/**
 * HeartCanvas – renders continuously raining hearts in the background.
 * Uses requestAnimationFrame for smooth 60fps animation.
 */
export default function HeartCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize canvas to window
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Heart colors matching Velvet Heirloom palette
    const COLORS = [
      'rgba(232,121,154,0.5)',
      'rgba(255,177,197,0.4)',
      'rgba(174,143,206,0.3)',
      'rgba(255,217,225,0.5)',
      'rgba(157,61,93,0.35)',
    ];

    type Particle = {
      x: number; y: number;
      size: number; speed: number;
      opacity: number; color: string;
      sway: number; swaySpeed: number; angle: number;
    };

    const MAX = 40;
    const particles: Particle[] = [];

    const spawn = (): Particle => ({
      x:         Math.random() * canvas.width,
      y:         -40,
      size:      8 + Math.random() * 18,
      speed:     0.5 + Math.random() * 1.2,
      opacity:   0.4 + Math.random() * 0.5,
      color:     COLORS[Math.floor(Math.random() * COLORS.length)],
      sway:      30 + Math.random() * 40,
      swaySpeed: 0.5 + Math.random() * 1,
      angle:     0,
    });

    // Pre-populate
    for (let i = 0; i < MAX / 2; i++) {
      const p = spawn();
      p.y = Math.random() * canvas.height;
      particles.push(p);
    }

    /**
     * Draw a heart shape centered at (x, y) with given size.
     */
    const drawHeart = (cx: number, cy: number, r: number, color: string, opacity: number) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle   = color;
      ctx.beginPath();
      ctx.moveTo(cx, cy + r * 0.4);
      ctx.bezierCurveTo(cx, cy - r * 0.7, cx - r * 1.5, cy - r * 0.3, cx - r, cy + r * 0.5);
      ctx.bezierCurveTo(cx - r * 0.5, cy + r, cx, cy + r * 1.2, cx, cy + r * 0.4);
      ctx.bezierCurveTo(cx, cy + r * 1.2, cx + r * 0.5, cy + r, cx + r, cy + r * 0.5);
      ctx.bezierCurveTo(cx + r * 1.5, cy - r * 0.3, cx, cy - r * 0.7, cx, cy + r * 0.4);
      ctx.fill();
      ctx.restore();
    };

    let animId: number;
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spawn new particles
      if (particles.length < MAX && Math.random() < 0.08) {
        particles.push(spawn());
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.angle += p.swaySpeed * 0.02;
        p.x     += Math.sin(p.angle) * 0.6;
        p.y     += p.speed;

        drawHeart(p.x, p.y, p.size / 2, p.color, p.opacity);

        if (p.y > canvas.height + 50) {
          particles.splice(i, 1);
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="heart-canvas"
      aria-hidden="true"
    />
  );
}
