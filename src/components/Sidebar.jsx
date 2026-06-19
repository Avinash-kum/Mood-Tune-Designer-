import { motion } from 'framer-motion';
import { MOODS } from '../data/songs';

const moodList = ['All', ...Object.keys(MOODS)];

export default function Sidebar({ activeMoodFilter, setActiveMoodFilter, playlists, setShowCreateModal, setShowStats }) {
  const favCount = playlists.filter((p) => p.favorite).length;
  const totalSongs = playlists.reduce((a, p) => a + p.songs.length, 0);

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">🎵</div>
        <div>
          <div className="logo-title">MoodTunes</div>
          <div className="logo-sub">Your Mood, Your Music</div>
        </div>
      </div>

      <div className="sidebar-section-label">Browse Moods</div>
      <nav className="mood-nav">
        {moodList.map((mood) => {
          const isActive = activeMoodFilter === mood;
          const moodData = MOODS[mood];
          return (
            <motion.button
              key={mood}
              className={`mood-nav-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActiveMoodFilter(mood)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
              style={
                isActive && moodData
                  ? {
                      background: moodData.bg,
                      borderColor: moodData.border,
                      color: moodData.color,
                    }
                  : isActive
                  ? { background: 'rgba(255,255,255,0.1)', color: '#fff' }
                  : {}
              }
            >
              <span className="mood-nav-emoji">{moodData?.emoji || '🎵'}</span>
              <span>{mood}</span>
              <span className="mood-nav-count">
                {mood === 'All'
                  ? playlists.length
                  : playlists.filter((p) => p.mood === mood).length}
              </span>
            </motion.button>
          );
        })}
      </nav>

      <div className="sidebar-divider" />

      <div className="sidebar-section-label">Quick Stats</div>
      <div className="sidebar-stats">
        <div className="stat-chip">
          <span className="stat-chip-icon">📋</span>
          <div>
            <div className="stat-chip-value">{playlists.length}</div>
            <div className="stat-chip-label">Playlists</div>
          </div>
        </div>
        <div className="stat-chip">
          <span className="stat-chip-icon">🎵</span>
          <div>
            <div className="stat-chip-value">{totalSongs}</div>
            <div className="stat-chip-label">Songs</div>
          </div>
        </div>
        <div className="stat-chip">
          <span className="stat-chip-icon">❤️</span>
          <div>
            <div className="stat-chip-value">{favCount}</div>
            <div className="stat-chip-label">Favorites</div>
          </div>
        </div>
      </div>

      <div className="sidebar-divider" />

      <motion.button
        className="create-btn"
        onClick={() => setShowCreateModal(true)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        <span>+</span> New Playlist
      </motion.button>

      <motion.button
        className="stats-btn"
        onClick={() => setShowStats(true)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        <span>📊</span> View Statistics
      </motion.button>
    </aside>
  );
}
