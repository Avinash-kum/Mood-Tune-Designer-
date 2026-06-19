import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOODS, formatDuration, formatTotalDuration, totalDuration } from '../data/songs';

export default function NowPlayingBar({ currentSong, playlist, isPlaying, setIsPlaying, setCurrentSong }) {
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(75);
  const [isMuted, setIsMuted] = useState(false);
  const intervalRef = useRef(null);

  const mood = currentSong ? MOODS[currentSong.mood] : null;
  const elapsed = Math.floor((progress / 100) * (currentSong?.duration || 0));

  useEffect(() => {
    if (isPlaying && currentSong) {
      intervalRef.current = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return p + (100 / currentSong.duration) * 0.5;
        });
      }, 500);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, currentSong]);

  useEffect(() => {
    setProgress(0);
  }, [currentSong]);

  const handlePrev = () => {
    if (!playlist || !currentSong) return;
    const idx = playlist.songs.findIndex((s) => s.id === currentSong.id);
    if (idx > 0) setCurrentSong(playlist.songs[idx - 1]);
  };

  const handleNext = () => {
    if (!playlist || !currentSong) return;
    const idx = playlist.songs.findIndex((s) => s.id === currentSong.id);
    if (idx < playlist.songs.length - 1) setCurrentSong(playlist.songs[idx + 1]);
  };

  if (!currentSong) {
    return (
      <div className="now-playing-bar now-playing-idle">
        <div className="idle-message">
          <span className="idle-icon">🎵</span>
          <span>Select a playlist and press play to start listening</span>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="now-playing-bar"
      style={{ '--mood-color': mood?.color, '--mood-bg': mood?.bg, borderTopColor: mood?.color }}
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Progress bar */}
      <div className="progress-track" onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const pct = ((e.clientX - rect.left) / rect.width) * 100;
        setProgress(Math.max(0, Math.min(100, pct)));
      }}>
        <motion.div
          className="progress-fill"
          style={{ background: mood?.gradient || '#6366f1', width: `${progress}%` }}
        />
        <div className="progress-thumb" style={{ left: `${progress}%`, background: mood?.color }} />
      </div>

      <div className="now-playing-content">
        {/* Song info */}
        <div className="np-song-info">
          <motion.div
            className="np-cover"
            style={{ background: mood?.gradient }}
            animate={isPlaying ? { rotate: [0, 360] } : { rotate: 0 }}
            transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
          >
            <span className="np-cover-emoji">{currentSong.cover}</span>
          </motion.div>
          <div className="np-text">
            <div className="np-title">{currentSong.title}</div>
            <div className="np-artist">{currentSong.artist}</div>
          </div>
          <div className="np-mood-dot" style={{ background: mood?.color }} title={currentSong.mood} />
        </div>

        {/* Controls */}
        <div className="np-controls">
          <motion.button className="np-ctrl-btn" onClick={handlePrev} whileTap={{ scale: 0.85 }}>⏮</motion.button>
          <motion.button
            className="np-play-btn"
            style={{ background: mood?.gradient }}
            onClick={() => setIsPlaying(!isPlaying)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isPlaying ? '⏸' : '▶'}
          </motion.button>
          <motion.button className="np-ctrl-btn" onClick={handleNext} whileTap={{ scale: 0.85 }}>⏭</motion.button>
          <div className="np-time">
            {formatDuration(elapsed)} / {formatDuration(currentSong.duration)}
          </div>
        </div>

        {/* Volume */}
        <div className="np-volume">
          <motion.button
            className="np-ctrl-btn"
            onClick={() => setIsMuted(!isMuted)}
            whileTap={{ scale: 0.85 }}
          >
            {isMuted ? '🔇' : volume > 50 ? '🔊' : '🔉'}
          </motion.button>
          <input
            type="range"
            className="volume-slider"
            min="0"
            max="100"
            value={isMuted ? 0 : volume}
            onChange={(e) => { setVolume(+e.target.value); setIsMuted(false); }}
            style={{ '--mood-color': mood?.color }}
          />
          <span className="volume-val">{isMuted ? 0 : volume}%</span>
        </div>
      </div>
    </motion.div>
  );
}
