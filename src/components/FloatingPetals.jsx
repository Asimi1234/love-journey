import React, { useMemo } from 'react';

const PETALS = ['🌸', '🌺', '✿', '❀', '🌷', '💮'];

export default function FloatingPetals() {
  const petals = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      emoji: PETALS[i % PETALS.length],
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 12}s`,
      duration: `${8 + Math.random() * 10}s`,
      size: `${0.8 + Math.random() * 1.2}rem`,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute select-none"
          style={{
            left: p.left,
            top: '-60px',
            fontSize: p.size,
            animation: `petalFall ${p.duration} ${p.delay} linear infinite`,
            opacity: 0.7,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
