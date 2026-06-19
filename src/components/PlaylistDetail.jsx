import { useState, useRef } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { MOODS, formatDuration, formatTotalDuration, totalDuration } from '../data/songs';

function SongRow({ song, index, playlistId, onRemove, onPlay, isCurrentSong, isPlaying, moodColor, moodBg, onDragStart, onDragOver, onDrop }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className={`song-row ${isCurrentSong ? 'song-active' : ''}`}
      style={isCurrentSong ? { background: moodBg, borderColor: moodColor } : {}}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      draggable
      onDragStart={() => onDragStart(index)}
      onDragOver={(e) => { e.preventDefault(); onDragOver(index); }}
      onDrop={() => onDrop(index)}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ delay: index * 0.04 }}
      layout
    >
      <div className="song-row-left">
        <span className="drag-handle" title="Drag to reorder">⠿</span>
        {isCurrentSong && isPlaying ? (
          <div className="song-eq" style={{ '--c': moodColor }}>
            <span /><span /><span />
          </div>
        ) : (
          <span className="song-index" style={isCurrentSong ? { color: moodColor } : {}}>
            {hovered ? <button className="play-btn-inline" onClick={() => onPlay(song)}>▶</button> : index + 1}
          </span>
        )}
        <span className="song-cover-emoji">{song.cover}</span>
        <div className="song-info">
          <div className="song-title" style={isCurrentSong ? { color: moodColor } : {}}>{song.title}</div>
          <div className="song-artist">{song.artist}</div>
        </div>
      </div>
      <div className="song-row-right">
        <span className="song-album">{song.album}</span>
        <span className="song-genre-badge">{song.genre}</span>
        <span className="song-duration">{formatDuration(song.duration)}</span>
        <motion.button
          className="song-remove-btn"
          onClick={() => onRemove(playlistId, song.id, song.title)}
          whileTap={{ scale: 0.8 }}
          title="Remove"
        >
          ✕
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function PlaylistDetail({
  playlist,
  onClose,
  onRemoveSong,
  onReorderSongs,
  onOpenAddSong,
  currentSong,
  setCurrentSong,
  isPlaying,
  setIsPlaying,
  toggleFavorite,
}) {
  const mood = MOODS[playlist.mood];
  const duration = totalDuration(playlist.songs);
  const [dragFrom, setDragFrom] = useState(null);

  const handleDragStart = (idx) => setDragFrom(idx);
  const handleDragOver = (idx) => {};
  const handleDrop = (toIdx) => {
    if (dragFrom !== null && dragFrom !== toIdx) {
      onReorderSongs(playlist.id, dragFrom, toIdx);
    }
    setDragFrom(null);
  };

  const handlePlaySong = (song) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
    }
  };

  const handlePlayAll = () => {
    if (playlist.songs.length > 0) {
      setCurrentSong(playlist.songs[0]);
      setIsPlaying(true);
    }
  };

  return (
    <motion.div
      className="detail-panel"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 60 }}
      transition={{ type: 'spring', stiffness: 280, damping: 28 }}
      style={{ '--mood-color': mood.color, '--mood-bg': mood.bg }}
    >
      {/* Header */}
      <div className="detail-header" style={{ background: `linear-gradient(180deg, ${mood.bg} 0%, transparent 100%)` }}>
        <div className="detail-header-top">
          <motion.button className="back-btn" onClick={onClose} whileTap={{ scale: 0.9 }}>
            ← Back
          </motion.button>
          <div className="detail-header-actions">
            <motion.button
              className={`detail-fav-btn ${playlist.favorite ? 'fav-on' : ''}`}
              onClick={() => toggleFavorite(playlist.id)}
              whileTap={{ scale: 0.85 }}
            >
              {playlist.favorite ? '❤️' : '🤍'} {playlist.favorite ? 'Favorited' : 'Favorite'}
            </motion.button>
            <motion.button
              className="detail-add-btn"
              style={{ background: mood.gradient }}
              onClick={() => onOpenAddSong(playlist.id)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              + Add Songs
            </motion.button>
          </div>
        </div>

        <div className="detail-hero">
          <div className="detail-cover" style={{ background: mood.gradient, boxShadow: mood.glow }}>
            <span className="detail-cover-emoji">{mood.emoji}</span>
          </div>
          <div className="detail-info">
            <div className="detail-mood-badge" style={{ color: mood.color, background: mood.bg, borderColor: mood.border }}>
              {mood.emoji} {playlist.mood}
            </div>
            <h2 className="detail-title">{playlist.name}</h2>
            <div className="detail-meta">
              <span>🎵 {playlist.songs.length} songs</span>
              <span>⏱ {formatTotalDuration(duration)}</span>
              {playlist.favorite && <span>❤️ Favorite</span>}
            </div>
            <div className="detail-play-controls">
              <motion.button
                className="play-all-btn"
                style={{ background: mood.gradient }}
                onClick={handlePlayAll}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={playlist.songs.length === 0}
              >
                {isPlaying && currentSong && playlist.songs.some(s => s.id === currentSong.id) ? '⏸ Pause' : '▶ Play All'}
              </motion.button>
              <motion.button
                className="shuffle-btn"
                style={{ borderColor: mood.border, color: mood.color }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🔀 Shuffle
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Song list */}
      <div className="detail-songs">
        <div className="songs-list-header">
          <span className="col-num">#</span>
          <span className="col-title">Title</span>
          <span className="col-album">Album</span>
          <span className="col-genre">Genre</span>
          <span className="col-dur">Duration</span>
          <span />
        </div>
        <div className="songs-list">
          <AnimatePresence>
            {playlist.songs.length === 0 ? (
              <motion.div
                className="detail-empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div style={{ fontSize: '3rem' }}>🎵</div>
                <div className="empty-title">No songs yet</div>
                <div className="empty-sub">Add songs to start building your playlist</div>
                <motion.button
                  className="detail-add-btn"
                  style={{ background: mood.gradient, marginTop: '1rem' }}
                  onClick={() => onOpenAddSong(playlist.id)}
                  whileHover={{ scale: 1.04 }}
                >
                  + Add Songs
                </motion.button>
              </motion.div>
            ) : (
              playlist.songs.map((song, i) => (
                <SongRow
                  key={song.id}
                  song={song}
                  index={i}
                  playlistId={playlist.id}
                  onRemove={onRemoveSong}
                  onPlay={handlePlaySong}
                  isCurrentSong={currentSong?.id === song.id}
                  isPlaying={isPlaying}
                  moodColor={mood.color}
                  moodBg={mood.bg}
                  onDragStart={handleDragStart}
                  onDragOver={() => {}}
                  onDrop={handleDrop}
                />
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
