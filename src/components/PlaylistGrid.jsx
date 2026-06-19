import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOODS, formatDuration, formatTotalDuration, totalDuration } from '../data/songs';

function SpotlightCard({ playlist, onClick, onFavorite, onDelete, onAddSong, isActive, currentSong, isPlaying }) {
  const mood = MOODS[playlist.mood];
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);
  const duration = totalDuration(playlist.songs);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={cardRef}
      className={`playlist-card ${isActive ? 'card-active' : ''}`}
      style={{
        '--mood-color': mood.color,
        '--mood-bg': mood.bg,
        '--mood-border': mood.border,
        '--mood-glow': mood.glow,
        borderColor: isActive ? mood.color : undefined,
        boxShadow: isActive ? mood.glow : undefined,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(playlist)}
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      {/* Spotlight effect */}
      {hovered && (
        <div
          className="card-spotlight"
          style={{ '--x': `${mousePos.x}px`, '--y': `${mousePos.y}px`, '--color': mood.color }}
        />
      )}

      {/* Gradient top bar */}
      <div className="card-top-bar" style={{ background: mood.gradient }} />

      {/* Card Header */}
      <div className="card-header">
        <div className="card-emoji-wrap" style={{ background: mood.bg, borderColor: mood.border }}>
          <span className="card-emoji">{mood.emoji}</span>
        </div>
        <div className="card-actions">
          <motion.button
            className={`card-fav-btn ${playlist.favorite ? 'fav-active' : ''}`}
            onClick={(e) => { e.stopPropagation(); onFavorite(playlist.id); }}
            whileTap={{ scale: 0.8 }}
            title="Favorite"
          >
            {playlist.favorite ? '❤️' : '🤍'}
          </motion.button>
          <motion.button
            className="card-del-btn"
            onClick={(e) => { e.stopPropagation(); onDelete(playlist.id, playlist.name); }}
            whileTap={{ scale: 0.8 }}
            title="Delete"
          >
            🗑️
          </motion.button>
        </div>
      </div>

      {/* Card Body */}
      <div className="card-body">
        <div className="card-mood-badge" style={{ color: mood.color, background: mood.bg, borderColor: mood.border }}>
          {playlist.mood}
        </div>
        <h3 className="card-title">{playlist.name}</h3>
        <div className="card-meta">
          <span>🎵 {playlist.songs.length} {playlist.songs.length === 1 ? 'song' : 'songs'}</span>
          <span>⏱ {formatTotalDuration(duration)}</span>
        </div>

        {/* Song preview list */}
        <div className="card-song-preview">
          {playlist.songs.slice(0, 3).map((song, i) => (
            <div key={song.id} className="card-song-row">
              <span className="card-song-num" style={{ color: mood.color }}>{i + 1}</span>
              <span className="card-song-cover">{song.cover}</span>
              <span className="card-song-name">{song.title}</span>
              <span className="card-song-dur">{formatDuration(song.duration)}</span>
            </div>
          ))}
          {playlist.songs.length > 3 && (
            <div className="card-song-more" style={{ color: mood.color }}>
              +{playlist.songs.length - 3} more songs
            </div>
          )}
          {playlist.songs.length === 0 && (
            <div className="card-empty-songs">No songs yet — add some!</div>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="card-footer">
        <motion.button
          className="card-add-btn"
          style={{ background: mood.gradient, color: '#fff' }}
          onClick={(e) => { e.stopPropagation(); onAddSong(playlist.id); }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          + Add Songs
        </motion.button>
        <motion.button
          className="card-open-btn"
          style={{ borderColor: mood.border, color: mood.color }}
          onClick={(e) => { e.stopPropagation(); onClick(playlist); }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Open →
        </motion.button>
      </div>

      {/* Now playing indicator */}
      {isActive && (
        <div className="card-playing-badge" style={{ background: mood.gradient }}>
          <span className="playing-dots">
            <span /><span /><span />
          </span>
          Active
        </div>
      )}
    </motion.div>
  );
}

export default function PlaylistGrid({
  filteredPlaylists,
  activePlaylist,
  setActivePlaylist,
  toggleFavorite,
  deletePlaylist,
  openAddSong,
  currentSong,
  isPlaying,
  searchQuery,
  setSearchQuery,
  activeMoodFilter,
  setShowCreateModal,
}) {
  return (
    <div className="playlist-grid-section">
      {/* Topbar */}
      <div className="grid-topbar">
        <div>
          <h1 className="grid-title">
            {activeMoodFilter === 'All' ? 'All Playlists' : `${MOODS[activeMoodFilter]?.emoji} ${activeMoodFilter} Playlists`}
          </h1>
          <p className="grid-sub">{filteredPlaylists.length} playlist{filteredPlaylists.length !== 1 ? 's' : ''}</p>
        </div>
        <div className="grid-topbar-right">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              placeholder="Search playlists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="search-clear" onClick={() => setSearchQuery('')}>✕</button>
            )}
          </div>
          <motion.button
            className="new-playlist-btn"
            onClick={() => setShowCreateModal(true)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            + New Playlist
          </motion.button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="cards-grid">
        <AnimatePresence mode="popLayout">
          {filteredPlaylists.length === 0 ? (
            <motion.div
              className="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="empty-icon">🎵</div>
              <div className="empty-title">No playlists found</div>
              <div className="empty-sub">
                {searchQuery ? 'Try a different search term' : 'Create your first playlist to get started!'}
              </div>
              {!searchQuery && (
                <motion.button
                  className="create-btn"
                  onClick={() => setShowCreateModal(true)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  + Create Playlist
                </motion.button>
              )}
            </motion.div>
          ) : (
            filteredPlaylists.map((playlist) => (
              <SpotlightCard
                key={playlist.id}
                playlist={playlist}
                onClick={setActivePlaylist}
                onFavorite={toggleFavorite}
                onDelete={deletePlaylist}
                onAddSong={openAddSong}
                isActive={activePlaylist?.id === playlist.id}
                currentSong={currentSong}
                isPlaying={isPlaying}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
