import React from 'react';
import { useInView } from '../hooks/useInView';

export default function ClosingSection() {
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <section
      ref={ref}
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden text-center px-6 py-24"
      style={{ background: 'linear-gradient(135deg, #fff1f2, #fce7f3, #ede9fe)' }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f43f5e' fill-opacity='1'%3E%3Cpath d='M30 28c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div
        className={`relative z-10 flex flex-col items-center gap-8 transition-all duration-1000 ${inView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
      >
        <div className="text-7xl music-pulse select-none">❤️</div>

        <h2 className="font-display font-black text-rose-700" style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', lineHeight: 1.2 }}>
          You are loved.
        </h2>

        <p className="font-script text-rose-500" style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)' }}>
          Yesterday. Today. Always.
        </p>

        <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-rose-400 to-transparent" />

        <p className="font-body italic text-rose-600/70 max-w-lg" style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)', lineHeight: 2 }}>
          Thank you for being you. For every ordinary day you've made extraordinary. I could not have written a better story even if I tried.
        </p>

        <div className="flex gap-2 text-3xl animate-float select-none">
          <span style={{ animationDelay: '0s' }}>🌸</span>
          <span style={{ animationDelay: '0.3s' }}>💕</span>
          <span style={{ animationDelay: '0.6s' }}>🌺</span>
          <span style={{ animationDelay: '0.9s' }}>✨</span>
          <span style={{ animationDelay: '1.2s' }}>💗</span>
        </div>

        <p className="font-script text-rose-300 text-sm mt-8">
          Made with all of my heart 🌹
        </p>
      </div>
    </section>
  );
}
