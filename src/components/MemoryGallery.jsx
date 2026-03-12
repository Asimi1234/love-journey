import React, { useState, useRef, useEffect } from 'react';
import { memoryImages } from '../data/content';
import { useInView } from '../hooks/useInView';
import PhotoLightbox from './PhotoLightbox';

// Shuffle utility
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Heart SVG particle burst
function HeartBurst({ active }) {
  const hearts = Array.from({ length: 24 });
  if (!active) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
      {hearts.map((_, i) => {
        const angle = (i / hearts.length) * 360;
        const dist = 80 + Math.random() * 80;
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * dist;
        const y = Math.sin(rad) * dist;
        return (
          <span
            key={i}
            className="absolute text-2xl"
            style={{
              animation: `heartBurst 1.2s ease-out ${i * 0.03}s forwards`,
              '--tx': `${x}px`,
              '--ty': `${y}px`,
            }}
          >
            ❤️
          </span>
        );
      })}
      <style>{`
        @keyframes heartBurst {
          0% { transform: translate(0,0) scale(0); opacity: 1; }
          60% { transform: translate(var(--tx), var(--ty)) scale(1.2); opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// Stacked polaroid stack (before swipe)
function StackedCards({ images, onSwipe }) {
  const [topIndex, setTopIndex] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const [swipeDir, setSwipeDir] = useState(0);
  const [dragX, setDragX] = useState(0);
  const startX = useRef(null);
  const dragging = useRef(false);
  const [hint, setHint] = useState(true);

  const startY = useRef(null);
  const swipeLocked = useRef(false);

  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    startY.current = e.touches[0].clientY;
    swipeLocked.current = false;
  };

  const handleTouchMove = (e) => {
    if (startX.current === null) return;
    const dx = Math.abs(e.touches[0].clientX - startX.current);
    const dy = Math.abs(e.touches[0].clientY - startY.current);
    // If horizontal movement dominates, lock the swipe and block vertical scroll
    if (!swipeLocked.current && dx > 10) {
      swipeLocked.current = true;
    }
    if (swipeLocked.current) {
      e.preventDefault();
    }
    // If vertical clearly wins, release
    if (!swipeLocked.current && dy > dx + 10) {
      startX.current = null;
    }
  };

  const handleTouchEnd = (e) => {
    if (startX.current === null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 40) {
      triggerSwipe(dx < 0 ? -1 : 1);
    }
    startX.current = null;
    startY.current = null;
    swipeLocked.current = false;
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    startX.current = e.clientX;
    dragging.current = true;
    setDragX(0);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!dragging.current || startX.current === null) return;
      setDragX(e.clientX - startX.current);
    };

    const handleMouseUp = (e) => {
      if (!dragging.current || startX.current === null) return;
      const dx = e.clientX - startX.current;
      dragging.current = false;
      setDragX(0);
      if (Math.abs(dx) > 40) {
        triggerSwipe(dx < 0 ? -1 : 1);
      }
      startX.current = null;
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  });

  const triggerSwipe = (dir) => {
    setHint(false);
    setSwiping(true);
    setSwipeDir(dir);
    setTimeout(() => {
      setSwiping(false);
      setSwipeDir(0);
      const next = topIndex + 1;
      if (next >= images.length) {
        onSwipe();
      } else {
        setTopIndex(next);
      }
    }, 400);
  };

  const visible = images.slice(topIndex, topIndex + 4).reverse();
  const rotations = [0, -5, 5, -8];

  return (
    <div className="relative flex flex-col items-center gap-8">
      <div className="relative h-80 w-64 cursor-grab active:cursor-grabbing select-none">
        {visible.map((img, stackIdx) => {
          const isTop = stackIdx === visible.length - 1;
          const rotation = rotations[stackIdx] || 0;
          const dragOffset = isTop && !swiping ? dragX : 0;
          const dragRotation = isTop && !swiping ? dragX * 0.1 : 0;
          return (
            <div
              key={img.id}
              onTouchStart={isTop ? handleTouchStart : undefined}
              onTouchMove={isTop ? handleTouchMove : undefined}
              onTouchEnd={isTop ? handleTouchEnd : undefined}
              onMouseDown={isTop ? handleMouseDown : undefined}
              className="memory-card absolute left-1/2 top-0"
              style={{
                transform: `translateX(-50%) rotate(${rotation + dragRotation}deg) translateX(${
                  isTop && swiping
                    ? `${swipeDir * 200}px) rotate(${swipeDir * 15}deg`
                    : `${dragOffset}px`
                })`,
                zIndex: stackIdx + 1,
                transition: isTop && (swiping || dragging.current) ? (swiping ? 'transform 0.4s ease-in-out' : 'none') : 'transform 0.2s',
                top: `${stackIdx * 6}px`,
                opacity: isTop && !swiping ? Math.max(0.5, 1 - Math.abs(dragX) / 400) : (isTop && swiping ? 0.7 : 1),
              }}
            >
              <div className="w-full h-full bg-white p-3 pb-10 flex flex-col shadow-xl">
                <img
                  src={`/images/memories/${img.src}`}
                  alt={img.caption}
                  className="w-full flex-1 object-cover rounded"
                  draggable={false}
                  loading="lazy"
                  onError={(e) => {
                    e.target.parentNode.style.background = `hsl(${img.id * 37}, 60%, 88%)`;
                    e.target.style.display = 'none';
                  }}
                />
                <p className="font-script text-rose-500 text-sm text-center mt-2 absolute bottom-2 left-0 right-0 px-2">
                  {img.caption}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {hint && (
        <div className="flex items-center gap-2 text-rose-400/70 font-script text-lg animate-pulse">
          <span className="hidden sm:inline">click & drag</span>
          <span className="sm:hidden">swipe</span>
          <span className="text-2xl">💕</span>
        </div>
      )}

      <p className="font-body text-rose-400/60 text-sm">
        {topIndex + 1} of {images.length} memories
      </p>
    </div>
  );
}

// Generate heart outline positions using the parametric heart curve
function generateHeartPositions(count) {
  const positions = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * 2 * Math.PI;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    positions.push([x / 17, -y / 17]);
  }
  return positions;
}

// Heart formation → grid
function HeartToGrid({ images }) {
  const [phase, setPhase] = useState('heart'); // heart | grid
  const [burst, setBurst] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const heartCount = Math.min(24, images.length);
  const heartPositions = generateHeartPositions(heartCount);
  const heartImages = images.slice(0, heartCount);
  const scale = 130;

  useEffect(() => {
    const t1 = setTimeout(() => setBurst(false), 1400);
    const t2 = setTimeout(() => setPhase('grid'), 2000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Heart phase */}
      {phase === 'heart' && (
        <div className="relative w-full" style={{ height: '400px' }}>
          <HeartBurst active={burst} />
          <div className="absolute inset-0 flex items-center justify-center">
            {heartImages.map((img, i) => {
              const pos = heartPositions[i];
              return (
                <div
                  key={img.id}
                  className="absolute rounded-full w-20 h-20 overflow-hidden shadow-lg"
                  style={{
                    transform: `translate(${pos[0] * scale}px, ${pos[1] * scale}px)`,
                    transition: 'all 0.8s cubic-bezier(0.34,1.56,0.64,1)',
                    transitionDelay: `${i * 0.05}s`,
                    border: '3px solid white',
                  }}
                >
                  <img
                    src={`/images/memories/${img.src}`}
                    alt={img.caption}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      e.target.parentNode.style.background = `hsl(${img.id * 37}, 60%, 88%)`;
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Grid phase */}
      {phase === 'grid' && (
        <div className="grid grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4 w-full px-2">
          {images.map((img, i) => (
            <div
              key={img.id}
              className="rounded-xl overflow-hidden shadow-lg border-2 border-white aspect-square cursor-pointer hover:scale-[1.03] transition-transform duration-200"
              style={{
                animation: `fadeUp 0.4s ease-out ${Math.min(i * 0.02, 0.3)}s both`,
                contentVisibility: 'auto',
              }}
              onClick={() => setLightboxIndex(i)}
            >
              <img
                src={`/images/memories/${img.src}`}
                alt={img.caption}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.target.parentNode.style.background = `hsl(${img.id * 37}, 60%, 88%)`;
                  e.target.style.display = 'none';
                }}
              />
            </div>
          ))}
        </div>
      )}

      {lightboxIndex !== null && (
        <PhotoLightbox
          images={images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}

export default function MemoryGallery() {
  const [ref, inView] = useInView({ threshold: 0.2 });
  const [images] = useState(() => shuffle(memoryImages));
  const [phase, setPhase] = useState('stack'); // stack | heartGrid

  return (
    <section
      ref={ref}
      className="min-h-screen pt-24 pb-36 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #fce7f3, #ede9fe, #fff7ed)' }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-rose-200/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-purple-200/30 blur-3xl" />

      <div
        className={`relative z-10 flex flex-col items-center gap-12 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
      >
        <div className="text-center">
          <p className="font-script text-rose-400 text-xl mb-2">A collection of</p>
          <h2 className="font-display text-4xl lg:text-6xl font-bold text-rose-700 mb-3">
            Our Memories
          </h2>
          <p className="font-body italic text-rose-400/70 text-lg">
            Every photo, a piece of my heart
          </p>
          <div className="h-[2px] w-24 bg-gradient-to-r from-rose-300 to-transparent rounded-full mt-4 mx-auto" />
        </div>

        {phase === 'stack' ? (
          <StackedCards images={images.slice(0, 7)} onSwipe={() => setPhase('heartGrid')} />
        ) : (
          <HeartToGrid images={images} />
        )}
      </div>
    </section>
  );
}
