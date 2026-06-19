import { motion } from 'framer-motion';
import { MOODS, PREDEFINED_SONGS, formatTotalDuration, totalDuration } from '../data/songs';

export default function StatsModal({ playlists, onClose }) {
  const total = playlists.length;
  const totalSongs = playlists.reduce((a, p) => a + p.songs.length, 0);
  const totalTime = playlists.reduce((a, p) => a + totalDuration(p.songs), 0);
  const favorites = playlists.filter((p) => p.favorite).length;

  const moodCounts = {};
  playlists.forEach((p) => {
    moodCounts[p.mood] = (moodCounts[p.mood] || 0) + 1;
  });

  const moodSongCounts = {};
  playlists.forEach((p) => {
    p.songs.forEach((s) => {
      moodSongCounts[p.mood] = (moodSongCounts[p.mood] || 0) + 1;
    });
  });

  const moodMaxSongs = Math.max(...Object.values(moodSongCounts), 1);
  const moodMax = Math.max(...Object.values(moodCounts), 1);

  const longestPlaylist = playlists.slice().sort((a, b) => totalDuration(b.songs) - totalDuration(a.songs))[0];
  const mostSongs = playlists.slice().sort((a, b) => b.songs.length - a.songs.length)[0];

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-card modal-card-lg"
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.85, y: 30 }}
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '680px' }}
      >
        <div className="modal-header" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
          <span style={{ fontSize: '2rem' }}>📊</span>
          <h2 className="modal-title">Your Music Statistics</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body stats-body">
          {/* Top stats */}
          <div className="stats-grid-4">
            {[
              { label: 'Total Playlists', value: total, icon: '📋', color: '#6366f1' },
              { label: 'Total Songs', value: totalSongs, icon: '🎵', color: '#06b6d4' },
              { label: 'Total Time', value: formatTotalDuration(totalTime), icon: '⏱', color: '#10b981' },
              { label: 'Favorites', value: favorites, icon: '❤️', color: '#ec4899' },
            ].map((s) => (
              <motion.div
                key={s.label}
                className="stat-box"
                style={{ '--c': s.color }}
                whileHover={{ y: -4, scale: 1.02 }}
              >
                <div className="stat-box-icon">{s.icon}</div>
                <div className="stat-box-value" style={{ color: s.color }}>{s.value}</div>
                <div className="stat-box-label">{s.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Mood distribution */}
          <div className="stats-section">
            <div className="stats-section-title">Playlists by Mood</div>
            <div className="mood-bars">
              {Object.keys(MOODS).map((mood) => {
                const md = MOODS[mood];
                const count = moodCounts[mood] || 0;
                const pct = (count / Math.max(moodMax, 1)) * 100;
                return (
                  <div key={mood} className="mood-bar-row">
                    <div className="mood-bar-label">
                      <span>{md.emoji}</span>
                      <span>{mood}</span>
                    </div>
                    <div className="mood-bar-track">
                      <motion.div
                        className="mood-bar-fill"
                        style={{ background: md.gradient, '--pct': `${pct}%` }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                      />
                    </div>
                    <div className="mood-bar-count" style={{ color: md.color }}>{count}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Songs by mood */}
          <div className="stats-section">
            <div className="stats-section-title">Songs per Mood</div>
            <div className="mood-bars">
              {Object.keys(MOODS).map((mood) => {
                const md = MOODS[mood];
                const count = moodSongCounts[mood] || 0;
                const pct = (count / Math.max(moodMaxSongs, 1)) * 100;
                return (
                  <div key={mood} className="mood-bar-row">
                    <div className="mood-bar-label">
                      <span>{md.emoji}</span>
                      <span>{mood}</span>
                    </div>
                    <div className="mood-bar-track">
                      <motion.div
                        className="mood-bar-fill"
                        style={{ background: md.gradient }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                      />
                    </div>
                    <div className="mood-bar-count" style={{ color: md.color }}>{count}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Highlights */}
          {(longestPlaylist || mostSongs) && (
            <div className="stats-section">
              <div className="stats-section-title">Highlights</div>
              <div className="highlights-grid">
                {longestPlaylist && (
                  <div className="highlight-card">
                    <div className="highlight-icon">⏱</div>
                    <div className="highlight-label">Longest Playlist</div>
                    <div className="highlight-value">{longestPlaylist.name}</div>
                    <div className="highlight-sub">
                      {formatTotalDuration(totalDuration(longestPlaylist.songs))}
                    </div>
                  </div>
                )}
                {mostSongs && (
                  <div className="highlight-card">
                    <div className="highlight-icon">🎵</div>
                    <div className="highlight-label">Most Songs</div>
                    <div className="highlight-value">{mostSongs.name}</div>
                    <div className="highlight-sub">{mostSongs.songs.length} songs</div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <motion.button
            className="modal-submit-btn"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
            onClick={onClose}
            whileHover={{ scale: 1.04 }}
          >
            Close
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
