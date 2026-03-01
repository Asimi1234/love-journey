import { useEffect, useRef, useState, useCallback } from 'react';
import { musicPlaylist } from '../data/content';

function killAudio(audio) {
  if (!audio) return;
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
}

export function useMusicPlayer(isUnlocked) {
  const audioRef = useRef(null);
  const nextAudioRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const getNextIndex = useCallback((idx) => (idx + 1) % musicPlaylist.length, []);
  const getPrevIndex = useCallback((idx) => (idx - 1 + musicPlaylist.length) % musicPlaylist.length, []);

  useEffect(() => {
    if (!isUnlocked || musicPlaylist.length === 0) return;

    // Kill previous active audio (StrictMode guard)
    killAudio(audioRef.current);

    let stale = false;
    let unlockClick = null;
    let unlockTouch = null;
    let prebuffered = false;

    // Check if we already have a pre-buffered audio for this track
    let audio;
    const buffered = nextAudioRef.current;
    if (
      buffered &&
      buffered.src &&
      buffered.src.includes(musicPlaylist[currentIndex].filename)
    ) {
      // Use the pre-buffered audio — it's already loaded, zero delay
      audio = buffered;
      nextAudioRef.current = null;
    } else {
      // No pre-buffer available, create fresh
      killAudio(nextAudioRef.current);
      nextAudioRef.current = null;
      audio = new Audio(`/music/${musicPlaylist[currentIndex].filename}`);
    }

    audio.volume = 0.4;
    audioRef.current = audio;

    if (musicPlaylist.length === 1) {
      audio.loop = true;
    }

    const nextIdx = (currentIndex + 1) % musicPlaylist.length;

    // Pre-buffer the next track when ~5s from the end.
    // Only creates the Audio element and lets the browser load it.
    // Never calls .play() — no sound leaks.
    const onTimeUpdate = () => {
      if (stale || prebuffered || musicPlaylist.length <= 1) return;
      if (audio.duration && audio.currentTime >= audio.duration - 5) {
        prebuffered = true;
        const next = new Audio(`/music/${musicPlaylist[nextIdx].filename}`);
        next.volume = 0.4;
        next.preload = 'auto';
        nextAudioRef.current = next;
      }
    };
    audio.addEventListener('timeupdate', onTimeUpdate);

    const onEnded = () => {
      if (!stale) {
        setCurrentIndex((prev) => (prev + 1) % musicPlaylist.length);
      }
    };
    audio.addEventListener('ended', onEnded);

    audio.play().then(() => {
      if (!stale) setIsPlaying(true);
    }).catch(() => {
      if (stale) return;
      setIsPlaying(false);
      const unlock = () => {
        if (stale) return;
        if (audioRef.current === audio) {
          audio.play().then(() => {
            if (!stale) setIsPlaying(true);
          }).catch(() => {});
        }
        document.removeEventListener('click', unlock);
        document.removeEventListener('touchstart', unlock);
      };
      unlockClick = unlock;
      unlockTouch = unlock;
      document.addEventListener('click', unlock);
      document.addEventListener('touchstart', unlock);
    });

    return () => {
      stale = true;
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      killAudio(audio);
      audioRef.current = null;
      // Keep nextAudioRef alive — the next effect run will use it if it matches
      if (unlockClick) document.removeEventListener('click', unlockClick);
      if (unlockTouch) document.removeEventListener('touchstart', unlockTouch);
    };
  }, [currentIndex, isUnlocked, getNextIndex]);

  const play = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }, []);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const toggle = useCallback(() => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const skipNext = useCallback(() => {
    setCurrentIndex((prev) => getNextIndex(prev));
  }, [getNextIndex]);

  const skipPrev = useCallback(() => {
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }
    setCurrentIndex((prev) => getPrevIndex(prev));
  }, [getPrevIndex]);

  const playTrack = useCallback((index) => {
    killAudio(nextAudioRef.current);
    nextAudioRef.current = null;
    setCurrentIndex(index);
  }, []);

  const currentTrack = musicPlaylist.length > 0 ? musicPlaylist[currentIndex] : null;
  const currentSongName = currentTrack ? currentTrack.songName : '';
  const currentArtist = currentTrack ? currentTrack.artist : '';

  return {
    isPlaying,
    currentIndex,
    currentSongName,
    currentArtist,
    playlist: musicPlaylist,
    play,
    pause,
    toggle,
    skipNext,
    skipPrev,
    playTrack,
  };
}
