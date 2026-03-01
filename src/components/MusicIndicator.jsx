import React from 'react';

export default function MusicIndicator({ isPlaying }) {
  if (!isPlaying) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 glass-card px-4 py-2 rounded-full shadow-lg">
      <div className="flex items-end gap-[3px] h-5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="w-[3px] bg-rose-400 rounded-full"
            style={{
              height: '100%',
              animation: `waveBar 0.8s ease-in-out infinite`,
              animationDelay: `${i * 0.15}s`,
              transformOrigin: 'bottom',
            }}
          />
        ))}
      </div>
      <span className="font-script text-rose-400 text-sm">playing for you</span>
      <style>{`
        @keyframes waveBar {
          0%, 100% { transform: scaleY(0.3); }
          50% { transform: scaleY(1); }
        }
      `}</style>
    </div>
  );
}
