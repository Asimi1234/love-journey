import React, { useState, useEffect, useRef } from 'react';
import { useInView } from '../hooks/useInView';

function TypewriterText({ text, active }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!active) return;
    indexRef.current = 0;
    setDisplayed('');
    setDone(false);

    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayed(text.slice(0, indexRef.current + 1));
        indexRef.current++;
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, 22);

    return () => clearInterval(interval);
  }, [active, text]);

  return (
    <p className="season-text font-body italic" style={{ whiteSpace: 'pre-wrap' }}>
      {displayed}
      {!done && active && (
        <span className="inline-block w-[2px] h-5 bg-rose-400 ml-1 align-middle animate-pulse" />
      )}
    </p>
  );
}

function AnimatedConnector({ color, isLast }) {
  const [ref, inView] = useInView({ threshold: 0.5 });

  if (isLast) return null;

  return (
    <div ref={ref} className="flex justify-center my-2">
      <svg width="60" height="120" viewBox="0 0 60 120" fill="none">
        <path
          d="M30 0 C30 40, 10 60, 30 120"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="200"
          strokeDashoffset={inView ? '0' : '200'}
          style={{ transition: 'stroke-dashoffset 1.5s ease-in-out' }}
        />
        {inView && (
          <circle cx="30" cy="118" r="5" fill={color} opacity="0.7">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
          </circle>
        )}
      </svg>
    </div>
  );
}

export default function SeasonSection({ season, index, isLast }) {
  const [ref, inView] = useInView({ threshold: 0.25 });
  const isEven = index % 2 === 0;

  return (
    <>
      <section
        ref={ref}
        className="roadmap-section"
        style={{ background: `linear-gradient(160deg, ${season.color}88, #fff1f2)` }}
      >
        {/* Season number badge */}
        <div
          className="absolute top-8 left-1/2 -translate-x-1/2 font-script text-5xl opacity-10 select-none pointer-events-none"
          style={{ color: season.accentColor }}
        >
          {String(index + 1).padStart(2, '0')}
        </div>

        <div
          className={`max-w-5xl w-full flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-20 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
        >
          {/* Image side */}
          <div className="flex-1 flex justify-center">
            <div className="relative group">
              {/* Decorative ring */}
              <div
                className="absolute inset-0 rounded-2xl scale-105 opacity-30 blur-sm"
                style={{ background: season.accentColor }}
              />
              <div
                className="relative w-72 h-80 lg:w-80 lg:h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/80 group-hover:scale-[1.02] transition-transform duration-500"
              >
                <img
                  src={`/images/roadmap/${season.image}`}
                  alt={season.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback gradient if image not found
                    e.target.style.display = 'none';
                    e.target.parentNode.style.background = `linear-gradient(135deg, ${season.color}, ${season.accentColor}44)`;
                  }}
                />
                {/* Overlay shimmer */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Floating accent */}
              <div
                className="absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg border-2 border-white/80 animate-float"
                style={{ background: `${season.accentColor}22`, borderColor: season.accentColor + '44' }}
              >
                🌸
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="flex-1 flex flex-col gap-4 text-center lg:text-left">
            <div>
              <p
                className="font-script text-xl mb-2"
                style={{ color: season.accentColor }}
              >
                Chapter {index + 1}
              </p>
              <h2
                className="section-title"
                style={{ color: season.accentColor }}
              >
                {season.title}
              </h2>
              <p className="font-body italic text-rose-400/70 text-lg mb-6">
                — {season.subtitle}
              </p>
              {/* Decorative line */}
              <div
                className="h-[2px] w-16 rounded-full mb-6 mx-auto lg:mx-0 transition-all duration-1000"
                style={{
                  background: `linear-gradient(90deg, ${season.accentColor}, transparent)`,
                  width: inView ? '64px' : '0px',
                }}
              />
            </div>

            <TypewriterText text={season.text} active={inView} />
          </div>
        </div>
      </section>

      <AnimatedConnector color={season.accentColor} isLast={isLast} />
    </>
  );
}
