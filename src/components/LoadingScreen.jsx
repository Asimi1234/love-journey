import React, { useState, useEffect } from 'react';
import { seasons, memoryImages } from '../data/content';

const ROADMAP_IMAGES = seasons.map((s) => `/images/roadmap/${s.image}`);
const MEMORY_IMAGES = memoryImages.slice(0, 5).map((m) => `/images/memories/${m.src}`);
const ALL_IMAGES = [...ROADMAP_IMAGES, ...MEMORY_IMAGES];
const SAFETY_TIMEOUT = 6000;

export default function LoadingScreen({ onReady }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let loaded = 0;
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      setProgress(100);
      setTimeout(onReady, 400);
    };

    // Safety timeout
    const timer = setTimeout(finish, SAFETY_TIMEOUT);

    ALL_IMAGES.forEach((src) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        loaded++;
        setProgress(Math.round((loaded / ALL_IMAGES.length) * 100));
        if (loaded >= ALL_IMAGES.length) finish();
      };
      img.src = src;
    });

    return () => clearTimeout(timer);
  }, [onReady]);

  return (
    <div className="min-h-screen bg-romance flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background blobs matching PasscodeScreen */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-rose-200/40 blur-3xl animate-pulse" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-purple-200/40 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-champagne/50 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Pulsing rose */}
        <div className="text-6xl animate-pulse select-none">🌹</div>

        <p className="font-script text-rose-400 text-xl text-center">
          Preparing something special...
        </p>

        {/* Progress bar */}
        <div className="w-48 h-1.5 bg-rose-200/50 rounded-full overflow-hidden">
          <div
            className="h-full bg-rose-400 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="font-body text-rose-300/60 text-sm">{progress}%</p>
      </div>
    </div>
  );
}
