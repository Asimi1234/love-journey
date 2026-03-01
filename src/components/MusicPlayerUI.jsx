import React, { useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMusicPlayerContext } from '../contexts/MusicPlayerContext';

function PlayIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

function SkipBackIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
    </svg>
  );
}

function SkipForwardIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 6h2v12h-2zm-10 0 8.5 6L6 18z" />
    </svg>
  );
}

/* Spinning vinyl disc */
function VinylDisc({ isPlaying }) {
  return (
    <div className="relative w-32 h-32 mx-auto">
      {/* Outer glow when playing */}
      {isPlaying && (
        <div
          className="absolute -inset-3 rounded-full opacity-40"
          style={{
            background: 'radial-gradient(circle, rgba(251,113,133,0.4) 0%, transparent 70%)',
            animation: 'discGlow 2s ease-in-out infinite',
          }}
        />
      )}
      {/* Disc */}
      <div
        className="w-32 h-32 rounded-full relative"
        style={{
          background: 'conic-gradient(from 0deg, #1a1a2e, #2d2d44, #1a1a2e, #2d2d44, #1a1a2e)',
          animation: isPlaying ? 'spin 3s linear infinite' : 'none',
          boxShadow: '0 4px 24px rgba(0,0,0,0.15), inset 0 0 20px rgba(0,0,0,0.3)',
        }}
      >
        {/* Grooves */}
        <div className="absolute inset-2 rounded-full border border-white/5" />
        <div className="absolute inset-5 rounded-full border border-white/5" />
        <div className="absolute inset-8 rounded-full border border-white/5" />
        {/* Center label */}
        <div
          className="absolute inset-0 m-auto w-12 h-12 rounded-full flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #f43f5e, #fb7185)' }}
        >
          <div className="w-3 h-3 rounded-full bg-white/80" />
        </div>
        {/* Shine */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 50%)',
          }}
        />
      </div>
    </div>
  );
}

/* Floating musical notes */
function FloatingNotes({ isPlaying }) {
  const notes = useMemo(() =>
    ['♪', '♫', '♩', '♬', '♪', '♫'].map((note, i) => ({
      note,
      id: i,
      left: 10 + Math.random() * 80,
      delay: i * 1.2,
      duration: 3 + Math.random() * 2,
      size: 14 + Math.random() * 10,
    })), []);

  if (!isPlaying) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {notes.map((n) => (
        <div
          key={n.id}
          className="absolute text-rose-300/30 select-none"
          style={{
            left: `${n.left}%`,
            bottom: '-20px',
            fontSize: n.size,
            animation: `floatNote ${n.duration}s ease-out infinite`,
            animationDelay: `${n.delay}s`,
          }}
        >
          {n.note}
        </div>
      ))}
    </div>
  );
}

export default function MusicPlayerUI() {
  const {
    isPlaying,
    currentIndex,
    currentSongName,
    currentArtist,
    playlist,
    toggle,
    skipNext,
    skipPrev,
    playTrack,
    showPlaylist,
    closePlaylist,
  } = useMusicPlayerContext();

  // Lock body scroll when overlay is open
  useEffect(() => {
    if (showPlaylist) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [showPlaylist]);

  return (
    <AnimatePresence>
      {showPlaylist && (
        <motion.div
          key="playlist-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] overflow-y-auto"
          style={{ background: 'linear-gradient(135deg, #fff1f2, #fce7f3, #ede9fe)' }}
        >
          {/* Animated gradient blobs */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div
              className="absolute w-[500px] h-[500px] rounded-full opacity-20"
              style={{
                background: 'radial-gradient(circle, #f9a8d4, transparent 70%)',
                top: '-10%',
                right: '-10%',
                animation: 'blobDrift 8s ease-in-out infinite alternate',
              }}
            />
            <div
              className="absolute w-[400px] h-[400px] rounded-full opacity-15"
              style={{
                background: 'radial-gradient(circle, #c4b5fd, transparent 70%)',
                bottom: '-5%',
                left: '-10%',
                animation: 'blobDrift 10s ease-in-out infinite alternate-reverse',
              }}
            />
            <div
              className="absolute w-[300px] h-[300px] rounded-full opacity-10"
              style={{
                background: 'radial-gradient(circle, #fda4af, transparent 70%)',
                top: '40%',
                left: '50%',
                transform: 'translateX(-50%)',
                animation: 'blobPulse 6s ease-in-out infinite',
              }}
            />
          </div>

          <FloatingNotes isPlaying={isPlaying} />

          {/* Close button */}
          <button
            onClick={closePlaylist}
            className="fixed top-6 right-6 w-12 h-12 rounded-full glass-card flex items-center justify-center text-rose-400 hover:text-rose-600 hover:bg-rose-100/40 shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-rose-300 z-[110]"
            aria-label="Close playlist"
            style={{ minWidth: 48, minHeight: 48 }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Content — scrollable, padded */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center w-full max-w-md mx-auto px-6 pt-20 pb-12"
          >
            {/* Header */}
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-script text-rose-400 text-lg mb-6 select-none"
            >
              Our Playlist
            </motion.p>

            {/* Vinyl disc */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.25, type: 'spring', stiffness: 200, damping: 20 }}
              className="mb-5"
            >
              <VinylDisc isPlaying={isPlaying} />
            </motion.div>

            {/* Song info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="text-center mb-8"
            >
              <h2 className="font-script text-rose-600 text-2xl leading-tight">
                {currentSongName || 'No song loaded'}
              </h2>
              {currentArtist && (
                <p className="text-rose-400/70 text-sm mt-1 font-medium tracking-wide">{currentArtist}</p>
              )}
            </motion.div>

            {/* Controls */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-center justify-center gap-6 mb-10"
            >
              <button
                onClick={skipPrev}
                className="w-12 h-12 rounded-full flex items-center justify-center text-rose-400 hover:text-rose-600 hover:bg-rose-100/50 transition-all focus:outline-none"
                aria-label="Previous track"
                style={{ minWidth: 48, minHeight: 48 }}
              >
                <SkipBackIcon />
              </button>
              <div className="relative">
                {/* Glow ring when playing */}
                {isPlaying && (
                  <div
                    className="absolute -inset-2 rounded-full"
                    style={{
                      background: 'radial-gradient(circle, rgba(244,63,94,0.3) 0%, transparent 70%)',
                      animation: 'playGlow 1.5s ease-in-out infinite',
                    }}
                  />
                )}
                <button
                  onClick={toggle}
                  className="relative w-16 h-16 rounded-full bg-gradient-to-br from-rose-400 to-rose-500 hover:from-rose-500 hover:to-rose-600 text-white flex items-center justify-center shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-rose-300"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  style={{ minWidth: 64, minHeight: 64 }}
                >
                  {isPlaying ? <PauseIcon /> : <PlayIcon />}
                </button>
              </div>
              <button
                onClick={skipNext}
                className="w-12 h-12 rounded-full flex items-center justify-center text-rose-400 hover:text-rose-600 hover:bg-rose-100/50 transition-all focus:outline-none"
                aria-label="Next track"
                style={{ minWidth: 48, minHeight: 48 }}
              >
                <SkipForwardIcon />
              </button>
            </motion.div>

            {/* Track list */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="w-full"
            >
              <p className="text-rose-300 text-xs uppercase tracking-widest mb-3 px-1">Tracks</p>
              <div className="w-full rounded-2xl glass-card p-3 pb-4 shadow-lg">
                {playlist.map((track, idx) => (
                  <button
                    key={idx}
                    onClick={() => playTrack(idx)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl transition-all flex items-center gap-3 focus:outline-none mb-1 last:mb-0 ${
                      idx === currentIndex
                        ? 'bg-rose-100/70 shadow-sm'
                        : 'hover:bg-rose-50/50'
                    }`}
                    style={{ minHeight: 56 }}
                  >
                    {/* Track number / playing indicator */}
                    <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs"
                      style={{
                        background: idx === currentIndex
                          ? 'linear-gradient(135deg, #f43f5e, #fb7185)'
                          : 'rgba(251,113,133,0.1)',
                        color: idx === currentIndex ? 'white' : '#fb7185',
                      }}
                    >
                      {idx === currentIndex && isPlaying ? (
                        <span className="inline-flex items-end gap-[2px] h-3">
                          {[1, 2, 3].map((b) => (
                            <span
                              key={b}
                              className="inline-block w-[2px] bg-white rounded-full"
                              style={{
                                height: '100%',
                                animation: 'waveBar 0.8s ease-in-out infinite',
                                animationDelay: `${b * 0.15}s`,
                                transformOrigin: 'bottom',
                              }}
                            />
                          ))}
                        </span>
                      ) : (
                        idx + 1
                      )}
                    </span>
                    {/* Song info */}
                    <span className="flex flex-col leading-tight min-w-0">
                      <span className={`text-sm truncate ${idx === currentIndex ? 'font-semibold text-rose-600' : 'text-rose-500'}`}>
                        {track.songName}
                      </span>
                      <span className={`text-[11px] truncate ${idx === currentIndex ? 'text-rose-400' : 'text-rose-300'}`}>
                        {track.artist}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Bottom tagline */}
            <p className="font-script text-rose-300/50 text-xs mt-8 select-none">
              made with love, for you
            </p>
          </motion.div>

          {/* Keyframe animations */}
          <style>{`
            @keyframes waveBar {
              0%, 100% { transform: scaleY(0.3); }
              50% { transform: scaleY(1); }
            }
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes discGlow {
              0%, 100% { opacity: 0.25; transform: scale(1); }
              50% { opacity: 0.45; transform: scale(1.05); }
            }
            @keyframes playGlow {
              0%, 100% { opacity: 0.4; transform: scale(1); }
              50% { opacity: 0.7; transform: scale(1.15); }
            }
            @keyframes floatNote {
              0% { transform: translateY(0) rotate(0deg); opacity: 0; }
              10% { opacity: 0.6; }
              80% { opacity: 0.3; }
              100% { transform: translateY(-80vh) rotate(30deg); opacity: 0; }
            }
            @keyframes blobDrift {
              0% { transform: translate(0, 0) scale(1); }
              100% { transform: translate(40px, 30px) scale(1.1); }
            }
            @keyframes blobPulse {
              0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.10; }
              50% { transform: translateX(-50%) scale(1.15); opacity: 0.18; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
