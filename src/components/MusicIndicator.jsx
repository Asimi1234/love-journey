import React from 'react';
import { useMusicPlayerContext } from '../contexts/MusicPlayerContext';

export default function MusicIndicator() {
  const { isPlaying, currentSongName, currentArtist } = useMusicPlayerContext();

  if (!isPlaying) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 glass-card px-4 py-2 rounded-full shadow-lg">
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
      <div className="text-right">
        <p className="font-script text-rose-400 text-sm leading-tight">{currentSongName}</p>
        <p className="text-rose-300 text-[10px] leading-tight">{currentArtist}</p>
      </div>
      <style>{`
        @keyframes waveBar {
          0%, 100% { transform: scaleY(0.3); }
          50% { transform: scaleY(1); }
        }
      `}</style>
    </div>
  );
}
