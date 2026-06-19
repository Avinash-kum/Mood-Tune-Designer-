import { useState, useCallback } from 'react';

let playlistIdCounter = 3;

const DEFAULT_PLAYLISTS = [
  {
    id: 'pl-1',
    name: 'Morning Hustle',
    mood: 'Focus',
    songs: [
      { id: 's1', title: 'Deep Work', artist: 'Neon Flow', duration: 214, mood: 'Focus', genre: 'Electronic', album: 'Zone In', cover: '🎵' },
      { id: 's2', title: 'Clarity', artist: 'Mind State', duration: 183, mood: 'Focus', genre: 'Ambient', album: 'Brain Waves', cover: '🎶' },
      { id: 's3', title: 'Flow State', artist: 'Alpha Waves', duration: 267, mood: 'Focus', genre: 'Lo-Fi', album: 'Productivity', cover: '🎧' },
    ],
    favorite: true,
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'pl-2',
    name: 'Gym Beast Mode',
    mood: 'Workout',
    songs: [
      { id: 's6', title: 'Beast Mode', artist: 'Iron Pulse', duration: 195, mood: 'Workout', genre: 'EDM', album: 'Grind Hard', cover: '🔥' },
      { id: 's7', title: 'Power Hour', artist: 'MaxOut', duration: 223, mood: 'Workout', genre: 'Hip-Hop', album: 'Gains', cover: '💪' },
      { id: 's8', title: 'Adrenaline Rush', artist: 'Volt Strike', duration: 187, mood: 'Workout', genre: 'Rock', album: 'Unstoppable', cover: '⚡' },
      { id: 's9', title: 'Lift Off', artist: 'Turbo Pump', duration: 210, mood: 'Workout', genre: 'EDM', album: 'Sky High', cover: '🚀' },
    ],
    favorite: false,
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'pl-3',
    name: 'Sunday Chill',
    mood: 'Relax',
    songs: [
      { id: 's16', title: 'Ocean Breeze', artist: 'Serenity', duration: 312, mood: 'Relax', genre: 'Ambient', album: 'Calm Waters', cover: '🌊' },
      { id: 's17', title: 'Moonlit Garden', artist: 'Soft Echo', duration: 289, mood: 'Relax', genre: 'Classical', album: 'Evenings', cover: '🌙' },
      { id: 's18', title: 'Feather Touch', artist: 'Whisper Lane', duration: 254, mood: 'Relax', genre: 'Neo-Soul', album: 'Gentle', cover: '🪶' },
    ],
    favorite: true,
    createdAt: Date.now() - 86400000,
  },
];

export function useStore() {
  const [playlists, setPlaylists] = useState(DEFAULT_PLAYLISTS);
  const [activeMoodFilter, setActiveMoodFilter] = useState('All');
  const [activePlaylist, setActivePlaylist] = useState(null);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAddSongModal, setShowAddSongModal] = useState(false);
  const [addSongTarget, setAddSongTarget] = useState(null);
  const [showStats, setShowStats] = useState(false);
  const [notification, setNotification] = useState(null);

  const showNotif = useCallback((msg, type = 'success') => {
    setNotification({ msg, type, id: Date.now() });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const createPlaylist = useCallback((name, mood) => {
    const id = `pl-${++playlistIdCounter}`;
    setPlaylists((prev) => [
      ...prev,
      { id, name, mood, songs: [], favorite: false, createdAt: Date.now() },
    ]);
    showNotif(`Playlist "${name}" created!`);
    return id;
  }, [showNotif]);

  const deletePlaylist = useCallback((id, name) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== id));
    setActivePlaylist((ap) => (ap?.id === id ? null : ap));
    showNotif(`"${name}" deleted`);
  }, [showNotif]);

  const toggleFavorite = useCallback((id) => {
    setPlaylists((prev) =>
      prev.map((p) => (p.id === id ? { ...p, favorite: !p.favorite } : p))
    );
  }, []);

  const addSongToPlaylist = useCallback((playlistId, song) => {
    let added = false;
    setPlaylists((prev) =>
      prev.map((p) => {
        if (p.id !== playlistId) return p;
        if (p.songs.find((s) => s.id === song.id)) return p;
        added = true;
        return { ...p, songs: [...p.songs, song] };
      })
    );
    if (added) showNotif(`"${song.title}" added!`);
    else showNotif('Song already in playlist', 'warn');
  }, [showNotif]);

  const removeSongFromPlaylist = useCallback((playlistId, songId, songTitle) => {
    setPlaylists((prev) =>
      prev.map((p) => {
        if (p.id !== playlistId) return p;
        return { ...p, songs: p.songs.filter((s) => s.id !== songId) };
      })
    );
    showNotif(`"${songTitle}" removed`);
  }, [showNotif]);

  const reorderSongs = useCallback((playlistId, fromIdx, toIdx) => {
    setPlaylists((prev) =>
      prev.map((p) => {
        if (p.id !== playlistId) return p;
        const songs = [...p.songs];
        const [moved] = songs.splice(fromIdx, 1);
        songs.splice(toIdx, 0, moved);
        return { ...p, songs };
      })
    );
  }, []);

  const openAddSong = useCallback((playlistId) => {
    setAddSongTarget(playlistId);
    setShowAddSongModal(true);
  }, []);

  const filteredPlaylists = playlists.filter((p) => {
    const matchesMood = activeMoodFilter === 'All' || p.mood === activeMoodFilter;
    const matchesSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.mood.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesMood && matchesSearch;
  });

  // Update activePlaylist reference when playlists change
  const syncedActivePlaylist = activePlaylist
    ? playlists.find((p) => p.id === activePlaylist.id) || null
    : null;

  return {
    playlists,
    filteredPlaylists,
    activeMoodFilter,
    setActiveMoodFilter,
    activePlaylist: syncedActivePlaylist,
    setActivePlaylist,
    currentSong,
    setCurrentSong,
    isPlaying,
    setIsPlaying,
    searchQuery,
    setSearchQuery,
    showCreateModal,
    setShowCreateModal,
    showAddSongModal,
    setShowAddSongModal,
    addSongTarget,
    createPlaylist,
    deletePlaylist,
    toggleFavorite,
    addSongToPlaylist,
    removeSongFromPlaylist,
    reorderSongs,
    openAddSong,
    showStats,
    setShowStats,
    notification,
  };
}
