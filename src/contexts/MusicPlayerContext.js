import React, { createContext, useContext, useState, useMemo } from 'react';
import { useMusicPlayer } from '../hooks/useMusicPlayer';

const MusicPlayerContext = createContext(null);

export function MusicPlayerProvider({ isUnlocked, children }) {
  const player = useMusicPlayer(isUnlocked);
  const [showPlaylist, setShowPlaylist] = useState(false);

  const openPlaylist = () => setShowPlaylist(true);
  const closePlaylist = () => setShowPlaylist(false);

  const value = useMemo(() => ({
    ...player,
    showPlaylist,
    openPlaylist,
    closePlaylist,
  }), [player, showPlaylist]);

  return (
    <MusicPlayerContext.Provider value={value}>
      {children}
    </MusicPlayerContext.Provider>
  );
}

export function useMusicPlayerContext() {
  const ctx = useContext(MusicPlayerContext);
  if (!ctx) {
    throw new Error('useMusicPlayerContext must be used within MusicPlayerProvider');
  }
  return ctx;
}
