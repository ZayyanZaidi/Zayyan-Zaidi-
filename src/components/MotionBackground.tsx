import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

/**
 * Soft drifting color aurora + subtle pointer aura that adds warmth,
 * depth, and life without overwhelming content legibility.
 */
export default function MotionBackground() {
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Drifting Indigo-Blue pool */}
      <motion.div
        animate={{ x: [0, 38, -18, 0], y: [0, 28, -12, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-36 left-[6%] w-[520px] h-[520px] rounded-full bg-[#2563EB]/[0.09] dark:bg-[#3B82F6]/[0.13] blur-[120px]"
      />

      {/* Drifting Warm Coral / Oracle pool */}
      <motion.div
        animate={{ x: [0, -34, 24, 0], y: [0, 42, -20, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[18%] -right-32 w-[480px] h-[480px] rounded-full bg-[#EA580C]/[0.08] dark:bg-[#F97316]/[0.10] blur-[125px]"
      />

      {/* Drifting Teal pool */}
      <motion.div
        animate={{ x: [0, 32, -26, 0], y: [0, -28, 22, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[8%] left-[22%] w-[540px] h-[440px] rounded-full bg-[#0D9488]/[0.08] dark:bg-[#14B8A6]/[0.11] blur-[130px]"
      />

      {/* Subtle ambient pointer glow */}
      {pos.x > -400 && (
        <div
          className="hidden md:block absolute w-[420px] h-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px] transition-transform duration-150 ease-out"
          style={{
            left: pos.x,
            top: pos.y,
            background:
              'radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, rgba(13, 148, 136, 0.05) 45%, transparent 72%)',
          }}
        />
      )}

      {/* Ultra-fine dot paper grain for tactile richness */}
      <div
        className="absolute inset-0 opacity-[0.28] dark:opacity-[0.16]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(20, 20, 19, 0.14) 0.75px, transparent 0.75px)',
          backgroundSize: '28px 28px',
        }}
      />
    </div>
  );
}
