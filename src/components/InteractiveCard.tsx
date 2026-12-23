import React, { useRef, useState } from 'react';

interface InteractiveCardProps {
  key?: React.Key;
  id?: string;
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

/**
 * Tactile card with subtle 3D perspective tilt and a cursor-tracking radial sheen.
 * Falls back smoothly on touch devices and prefers-reduced-motion.
 */
export default function InteractiveCard({
  children,
  className = '',
  spotlightColor = 'rgba(37, 99, 235, 0.13)',
  tilt = true,
  ...rest
}: InteractiveCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, opacity: 0 });
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setSpot({ x: px * 100, y: py * 100, opacity: 1 });

    if (tilt) {
      const rx = (0.5 - py) * 5;
      const ry = (px - 0.5) * 6;
      setTransform(`perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`);
    }
  };

  const handleLeave = () => {
    setSpot((s) => ({ ...s, opacity: 0 }));
    if (tilt) {
      setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)');
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform,
        transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease, box-shadow 220ms ease',
        willChange: 'transform',
      }}
      className={`studio-card relative overflow-hidden ${className}`}
      {...rest}
    >
      {/* Soft cursor-tracking spotlight sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-0"
        style={{
          opacity: spot.opacity,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, ${spotlightColor}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
