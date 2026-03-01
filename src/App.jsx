import React, { useState, useEffect } from 'react';
import PasscodeScreen from './components/PasscodeScreen';
import FloatingPetals from './components/FloatingPetals';
import HeroSection from './components/HeroSection';
import SeasonSection from './components/SeasonSection';
import MemoryGallery from './components/MemoryGallery';
import ClosingSection from './components/ClosingSection';
import MusicIndicator from './components/MusicIndicator';
import MusicPlayerUI from './components/MusicPlayerUI';
import { MusicPlayerProvider } from './contexts/MusicPlayerContext';
import { seasons } from './data/content';

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const handleUnlock = () => {
    setUnlocked(true);
    setTimeout(() => setShowContent(true), 400);
  };

  // Prevent right-click on images (optional privacy touch)
  useEffect(() => {
    const handler = (e) => e.preventDefault();
    document.addEventListener('contextmenu', handler);
    return () => document.removeEventListener('contextmenu', handler);
  }, []);

  if (!showContent) {
    return (
      <>
        <div className="grain-overlay" />
        <FloatingPetals />
        <PasscodeScreen onUnlock={handleUnlock} />
      </>
    );
  }

  return (
    <MusicPlayerProvider isUnlocked={unlocked}>
      <div className="grain-overlay" />
      <FloatingPetals />
      <MusicIndicator />

      <main>
        <HeroSection />

        {/* Wavy divider */}
        <div className="wavy-divider bg-romance">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#fce7f3" />
          </svg>
        </div>

        {/* Roadmap journey */}
        {seasons.map((season, i) => (
          <SeasonSection
            key={season.id}
            season={season}
            index={i}
            isLast={i === seasons.length - 1}
          />
        ))}

        {/* Transition to memories */}
        <div className="py-16 text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #fef9c3, #fce7f3)' }}>
          <p className="font-script text-rose-400 text-2xl animate-float select-none">
            And then there are the moments I never want to forget...
          </p>
        </div>

        <MemoryGallery />
        <ClosingSection />
      </main>

      {/* Full-screen playlist overlay (rendered on top of everything) */}
      <MusicPlayerUI />
    </MusicPlayerProvider>
  );
}
