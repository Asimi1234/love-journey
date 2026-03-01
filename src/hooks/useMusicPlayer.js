import { useEffect, useRef, useState, useCallback } from 'react';
import { musicPlaylist } from '../data/content';

export function useMusicPlayer(isUnlocked) {
  const audioRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % musicPlaylist.length);
  }, []);

  useEffect(() => {
    if (!isUnlocked || musicPlaylist.length === 0) return;

    const audio = new Audio(`/music/${musicPlaylist[currentIndex]}`);
    audioRef.current = audio;
    audio.volume = 0.4;

    // If only one song, just loop it directly
    if (musicPlaylist.length === 1) {
      audio.loop = true;
    }

    const handleEnded = () => playNext();
    audio.addEventListener('ended', handleEnded);

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Autoplay blocked — will play on first interaction
          const unlock = () => {
            audio.play().then(() => setIsPlaying(true));
            document.removeEventListener('click', unlock);
            document.removeEventListener('touchstart', unlock);
          };
          document.addEventListener('click', unlock);
          document.addEventListener('touchstart', unlock);
        });
    }

    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audio.src = '';
    };
  }, [currentIndex, isUnlocked, playNext]);

  return { isPlaying, currentIndex };
}
