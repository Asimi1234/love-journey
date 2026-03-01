import React, { useState, useEffect } from 'react';
import { PASSCODE } from '../data/content';

const KEYS = ['1','2','3','4','5','6','7','8','9','','0','⌫'];

export default function PasscodeScreen({ onUnlock }) {
  const [input, setInput] = useState('');
  const [shake, setShake] = useState(false);
  const [blooming, setBlooming] = useState(false);
  const [hint, setHint] = useState('');

  const handleKey = (key) => {
    if (key === '') return;
    if (key === '⌫') {
      setInput((p) => p.slice(0, -1));
      return;
    }
    const next = input + key;
    setInput(next);

    if (next.length === PASSCODE.length) {
      if (next === PASSCODE) {
        setBlooming(true);
        setTimeout(() => onUnlock(), 1200);
      } else {
        setShake(true);
        setHint('Try again, love 💕');
        setTimeout(() => {
          setShake(false);
          setInput('');
          setHint('');
        }, 800);
      }
    }
  };

  // Keyboard support
  useEffect(() => {
    const handler = (e) => {
      if (e.key >= '0' && e.key <= '9') handleKey(e.key);
      if (e.key === 'Backspace') handleKey('⌫');
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  return (
    <div
      className={`min-h-screen bg-romance flex flex-col items-center justify-center relative overflow-hidden transition-all duration-500 ${blooming ? 'scale-110 opacity-0' : ''}`}
    >
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-rose-200/40 blur-3xl animate-pulse" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-purple-200/40 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-champagne/50 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Card */}
      <div
        className={`relative z-10 glass-card rounded-3xl px-6 pt-8 pb-12 sm:px-10 sm:pt-10 sm:pb-14 lg:px-8 lg:pt-6 lg:pb-8 flex flex-col items-center gap-5 sm:gap-6 lg:gap-3.5 shadow-2xl max-w-[90vw] sm:max-w-sm w-full transition-transform duration-150 ${shake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
        style={shake ? { animation: 'shake 0.5s ease-in-out' } : {}}
      >
        {/* Heart icon */}
        <div className="text-5xl sm:text-6xl lg:text-5xl music-pulse select-none">🌹</div>

        <div className="text-center">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-rose-700 mb-1">For You</h1>
          <p className="font-script text-rose-400 text-base sm:text-lg">Enter the secret code</p>
        </div>

        {/* Dots */}
        <div className="flex gap-3 sm:gap-4">
          {Array.from({ length: PASSCODE.length }).map((_, i) => (
            <div
              key={i}
              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 transition-all duration-200 ${
                i < input.length
                  ? 'bg-rose-400 border-rose-400 scale-110 shadow-lg shadow-rose-200'
                  : 'bg-transparent border-rose-300'
              }`}
            />
          ))}
        </div>

        {hint && (
          <p className="font-script text-rose-500 text-sm animate-fade-up">{hint}</p>
        )}

        {/* Numpad */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full max-w-[16rem] sm:max-w-xs">
          {KEYS.map((key, i) => (
            <button
              key={i}
              onClick={() => handleKey(key)}
              disabled={key === ''}
              className={`passcode-btn mx-auto ${key === '' ? 'invisible' : ''} ${key === '⌫' ? 'text-rose-400' : ''}`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <p className="font-script text-rose-300/60 text-sm mt-8 relative z-10">
        Made with love, just for you 🌸
      </p>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-12px); }
          40% { transform: translateX(12px); }
          60% { transform: translateX(-8px); }
          80% { transform: translateX(8px); }
        }
      `}</style>
    </div>
  );
}
