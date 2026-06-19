import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOODS, PREDEFINED_SONGS, formatDuration } from '../data/songs';

export function CreatePlaylistModal({ onClose, onCreate }) {
  const [name, setName] = useState('');
  const [mood, setMood] = useState('Focus');
  const moodKeys = Object.keys(MOODS);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate(name.trim(), mood);
    onClose();
  };

  const selectedMood = MOODS[mood];

  return (
    <ModalBackdrop onClose={onClose}>
      <motion.div
        className="modal-card"
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.85, y: 30 }}
        onClick={(e) => e.stopPropagation()}
        style={{ '--mood-color': selectedMood.color }}
      >
        <div className="modal-header" style={{ background: selectedMood.gradient }}>
          <span style={{ fontSize: '2rem' }}>{selectedMood.emoji}</span>
          <h2 className="modal-title">Create New Playlist</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Playlist Name</label>
            <input
              className="form-input"
              placeholder="e.g. Morning Focus..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              maxLength={40}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Select Mood</label>
            <div className="mood-grid">
              {moodKeys.map((m) => {
                const md = MOODS[m];
                const isSelected = mood === m;
                return (
                  <motion.button
                    type="button"
                    key={m}
                    className={`mood-chip ${isSelected ? 'mood-chip-active' : ''}`}
                    style={isSelected ? { background: md.bg, borderColor: md.border, color: md.color } : {}}
                    onClick={() => setMood(m)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>{md.emoji}</span>
                    <span>{md.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="modal-cancel-btn" onClick={onClose}>Cancel</button>
            <motion.button
              type="submit"
              className="modal-submit-btn"
              style={{ background: selectedMood.gradient }}
              disabled={!name.trim()}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              Create Playlist
            </motion.button>
          </div>
        </form>
      </motion.div>
    </ModalBackdrop>
  );
}

export function AddSongModal({ playlistId, playlist, onClose, onAdd }) {
  const mood = MOODS[playlist?.mood] || MOODS.Focus;
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const moodKeys = ['All', ...Object.keys(MOODS)];

  const existingIds = new Set(playlist?.songs?.map((s) => s.id) || []);
  const filtered = PREDEFINED_SONGS.filter((s) => {
    const matchMood = filter === 'All' || s.mood === filter;
    const matchSearch =
      !search ||
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.artist.toLowerCase().includes(search.toLowerCase());
    return matchMood && matchSearch;
  });

  return (
    <ModalBackdrop onClose={onClose}>
      <motion.div
        className="modal-card modal-card-lg"
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.85, y: 30 }}
        onClick={(e) => e.stopPropagation()}
        style={{ '--mood-color': mood.color }}
      >
        <div className="modal-header" style={{ background: mood.gradient }}>
          <span style={{ fontSize: '2rem' }}>🎵</span>
          <h2 className="modal-title">Add Songs</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="add-song-search">
            <span className="search-icon">🔍</span>
            <input
              className="form-input"
              placeholder="Search songs or artists..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
          </div>

          <div className="add-song-filters">
            {moodKeys.map((m) => {
              const md = MOODS[m];
              return (
                <motion.button
                  key={m}
                  className={`filter-chip ${filter === m ? 'filter-active' : ''}`}
                  style={filter === m && md ? { background: md.bg, borderColor: md.border, color: md.color } : {}}
                  onClick={() => setFilter(m)}
                  whileTap={{ scale: 0.95 }}
                >
                  {md ? `${md.emoji} ${m}` : '🎵 All'}
                </motion.button>
              );
            })}
          </div>

          <div className="add-song-list">
            {filtered.map((song) => {
              const already = existingIds.has(song.id);
              const songMood = MOODS[song.mood];
              return (
                <motion.div
                  key={song.id}
                  className={`add-song-row ${already ? 'already-added' : ''}`}
                  whileHover={!already ? { x: 4 } : {}}
                  layout
                >
                  <span className="add-song-cover">{song.cover}</span>
                  <div className="add-song-info">
                    <div className="add-song-title">{song.title}</div>
                    <div className="add-song-artist">{song.artist} · {song.album}</div>
                  </div>
                  <span className="add-song-mood-badge" style={{ color: songMood?.color, background: songMood?.bg }}>
                    {songMood?.emoji} {song.mood}
                  </span>
                  <span className="add-song-dur">{formatDuration(song.duration)}</span>
                  <motion.button
                    className={`add-song-btn ${already ? 'btn-added' : ''}`}
                    style={!already ? { background: mood.gradient } : {}}
                    onClick={() => !already && onAdd(playlistId, song)}
                    whileTap={!already ? { scale: 0.9 } : {}}
                    disabled={already}
                  >
                    {already ? '✓ Added' : '+ Add'}
                  </motion.button>
                </motion.div>
              );
            })}
            {filtered.length === 0 && (
              <div className="empty-state" style={{ padding: '2rem' }}>
                <div>🔍</div>
                <div>No songs match your search</div>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <motion.button
            className="modal-submit-btn"
            style={{ background: mood.gradient }}
            onClick={onClose}
            whileHover={{ scale: 1.04 }}
          >
            Done
          </motion.button>
        </div>
      </motion.div>
    </ModalBackdrop>
  );
}

function ModalBackdrop({ onClose, children }) {
  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {children}
    </motion.div>
  );
}
