import React, { useState, useEffect } from 'react';

const words = ['Beautiful', 'Wonderful', 'My Person', 'My Heart', 'Everything'];

export default function HeroSection({ isBirthday }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % words.length);
        setVisible(true);
      }, 400);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-romance text-center px-6 py-24">
      {/* Large blurred background circles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-rose-200/30 blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-200/20 blur-3xl animate-pulse pointer-events-none" style={{ animationDelay: '1.5s' }} />

      <div className="relative z-10 flex flex-col items-center gap-6 animate-[fadeUp_1s_ease-out_0.3s_both]">
        {isBirthday && (
          <div className="glass-card rounded-2xl px-6 py-4 mb-2 text-center animate-[fadeUp_0.8s_ease-out_both]">
            <p className="font-script text-rose-600 text-xl sm:text-2xl">
              🎂 Happy Birthday! Today is extra special because of you
            </p>
          </div>
        )}
        <div className="text-6xl lg:text-8xl animate-float select-none">🌹</div>

        <h1 className="font-display font-black text-rose-800" style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', lineHeight: 1.1 }}>
          For My
        </h1>

        <div className="h-16 lg:h-20 flex items-center justify-center overflow-hidden">
          <span
            className="shimmer-text font-script font-bold"
            style={{
              fontSize: 'clamp(2rem, 7vw, 5rem)',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.4s ease, transform 0.4s ease',
              display: 'block',
            }}
          >
            {words[wordIndex]}
          </span>
        </div>

        <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-rose-400 to-transparent" />

        <p className="font-body italic text-rose-600/70 max-w-md" style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)', lineHeight: 2 }}>
          A journey through every season we have shared — every laugh, every quiet moment, every reason I am grateful for you.
        </p>

        <div className="mt-8 flex flex-col items-center gap-2 animate-bounce">
          <p className="font-script text-rose-400 text-lg">scroll to begin</p>
          <svg width="24" height="24" fill="none" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
