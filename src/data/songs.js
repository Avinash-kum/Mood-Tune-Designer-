export const MOODS = {
  Focus: {
    id: 'focus',
    label: 'Focus',
    emoji: '🎯',
    gradient: 'linear-gradient(135deg, #0ea5e9, #06b6d4)',
    bg: 'rgba(6, 182, 212, 0.12)',
    border: 'rgba(6, 182, 212, 0.35)',
    glow: '0 0 30px rgba(6, 182, 212, 0.25)',
    color: '#06b6d4',
    dark: '#0284c7',
  },
  Workout: {
    id: 'workout',
    label: 'Workout',
    emoji: '💪',
    gradient: 'linear-gradient(135deg, #f97316, #ef4444)',
    bg: 'rgba(249, 115, 22, 0.12)',
    border: 'rgba(249, 115, 22, 0.35)',
    glow: '0 0 30px rgba(249, 115, 22, 0.25)',
    color: '#f97316',
    dark: '#ea580c',
  },
  Travel: {
    id: 'travel',
    label: 'Travel',
    emoji: '✈️',
    gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
    bg: 'rgba(16, 185, 129, 0.12)',
    border: 'rgba(16, 185, 129, 0.35)',
    glow: '0 0 30px rgba(16, 185, 129, 0.25)',
    color: '#10b981',
    dark: '#059669',
  },
  Relax: {
    id: 'relax',
    label: 'Relax',
    emoji: '😌',
    gradient: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
    bg: 'rgba(139, 92, 246, 0.12)',
    border: 'rgba(139, 92, 246, 0.35)',
    glow: '0 0 30px rgba(139, 92, 246, 0.25)',
    color: '#8b5cf6',
    dark: '#7c3aed',
  },
  Party: {
    id: 'party',
    label: 'Party',
    emoji: '🎉',
    gradient: 'linear-gradient(135deg, #ec4899, #a855f7)',
    bg: 'rgba(236, 72, 153, 0.12)',
    border: 'rgba(236, 72, 153, 0.35)',
    glow: '0 0 30px rgba(236, 72, 153, 0.25)',
    color: '#ec4899',
    dark: '#db2777',
  },
  Study: {
    id: 'study',
    label: 'Study',
    emoji: '📚',
    gradient: 'linear-gradient(135deg, #f59e0b, #f97316)',
    bg: 'rgba(245, 158, 11, 0.12)',
    border: 'rgba(245, 158, 11, 0.35)',
    glow: '0 0 30px rgba(245, 158, 11, 0.25)',
    color: '#f59e0b',
    dark: '#d97706',
  },
};

export const PREDEFINED_SONGS = [
  // Focus
  { id: 's1', title: 'Deep Work', artist: 'Neon Flow', duration: 214, mood: 'Focus', genre: 'Electronic', album: 'Zone In', cover: '🎵' },
  { id: 's2', title: 'Clarity', artist: 'Mind State', duration: 183, mood: 'Focus', genre: 'Ambient', album: 'Brain Waves', cover: '🎶' },
  { id: 's3', title: 'Flow State', artist: 'Alpha Waves', duration: 267, mood: 'Focus', genre: 'Lo-Fi', album: 'Productivity', cover: '🎧' },
  { id: 's4', title: 'Crystal Mind', artist: 'Zen Circuit', duration: 198, mood: 'Focus', genre: 'Instrumental', album: 'Pure Focus', cover: '💿' },
  { id: 's5', title: 'Neural Drive', artist: 'Synaptic', duration: 241, mood: 'Focus', genre: 'Electronic', album: 'Deep Think', cover: '🎵' },
  // Workout
  { id: 's6', title: 'Beast Mode', artist: 'Iron Pulse', duration: 195, mood: 'Workout', genre: 'EDM', album: 'Grind Hard', cover: '🔥' },
  { id: 's7', title: 'Power Hour', artist: 'MaxOut', duration: 223, mood: 'Workout', genre: 'Hip-Hop', album: 'Gains', cover: '💪' },
  { id: 's8', title: 'Adrenaline Rush', artist: 'Volt Strike', duration: 187, mood: 'Workout', genre: 'Rock', album: 'Unstoppable', cover: '⚡' },
  { id: 's9', title: 'Lift Off', artist: 'Turbo Pump', duration: 210, mood: 'Workout', genre: 'EDM', album: 'Sky High', cover: '🚀' },
  { id: 's10', title: 'No Limits', artist: 'Endurance', duration: 249, mood: 'Workout', genre: 'Metal', album: 'Push Through', cover: '🎸' },
  // Travel
  { id: 's11', title: 'Wanderlust', artist: 'Horizon Line', duration: 231, mood: 'Travel', genre: 'Indie', album: 'Open Roads', cover: '🌍' },
  { id: 's12', title: 'Sunset Boulevard', artist: 'The Drifters', duration: 204, mood: 'Travel', genre: 'Pop', album: 'Golden Hour', cover: '🌅' },
  { id: 's13', title: 'City of Stars', artist: 'Urban Echo', duration: 278, mood: 'Travel', genre: 'Jazz', album: 'Metropolitan', cover: '🌆' },
  { id: 's14', title: 'Road Trip', artist: 'Miles & Miles', duration: 192, mood: 'Travel', genre: 'Country', album: 'Highway', cover: '🛣️' },
  { id: 's15', title: 'Passport', artist: 'Globe Trotter', duration: 215, mood: 'Travel', genre: 'World', album: 'Destinations', cover: '✈️' },
  // Relax
  { id: 's16', title: 'Ocean Breeze', artist: 'Serenity', duration: 312, mood: 'Relax', genre: 'Ambient', album: 'Calm Waters', cover: '🌊' },
  { id: 's17', title: 'Moonlit Garden', artist: 'Soft Echo', duration: 289, mood: 'Relax', genre: 'Classical', album: 'Evenings', cover: '🌙' },
  { id: 's18', title: 'Feather Touch', artist: 'Whisper Lane', duration: 254, mood: 'Relax', genre: 'Neo-Soul', album: 'Gentle', cover: '🪶' },
  { id: 's19', title: 'Still Water', artist: 'Pond Reflection', duration: 337, mood: 'Relax', genre: 'Meditation', album: 'Inner Peace', cover: '🧘' },
  { id: 's20', title: 'Lavender Dreams', artist: 'Haze & Dew', duration: 268, mood: 'Relax', genre: 'Chill', album: 'Twilight', cover: '💜' },
  // Party
  { id: 's21', title: 'All Night Long', artist: 'Club Infinity', duration: 218, mood: 'Party', genre: 'Dance', album: 'Neon Nights', cover: '🎉' },
  { id: 's22', title: 'Dance Floor', artist: 'Bass Collective', duration: 196, mood: 'Party', genre: 'EDM', album: 'Rave Culture', cover: '💃' },
  { id: 's23', title: 'Electric Slide', artist: 'Voltage', duration: 234, mood: 'Party', genre: 'Funk', album: 'Groove City', cover: '🕺' },
  { id: 's24', title: 'Confetti Rain', artist: 'Celebration', duration: 209, mood: 'Party', genre: 'Pop', album: 'Festivities', cover: '🥳' },
  { id: 's25', title: 'Up All Night', artist: 'Night Owls', duration: 241, mood: 'Party', genre: 'R&B', album: 'After Hours', cover: '🌃' },
  // Study
  { id: 's26', title: 'Coffee & Books', artist: 'Library Beats', duration: 327, mood: 'Study', genre: 'Lo-Fi', album: 'Study Hall', cover: '☕' },
  { id: 's27', title: 'Academic Hour', artist: 'Cram Sessions', duration: 289, mood: 'Study', genre: 'Classical', album: 'Exam Time', cover: '📖' },
  { id: 's28', title: 'Midnight Study', artist: 'Lo-Fi Hermit', duration: 301, mood: 'Study', genre: 'Lo-Fi', album: 'Late Night', cover: '🕯️' },
  { id: 's29', title: 'Focus Fuel', artist: 'The Scholars', duration: 245, mood: 'Study', genre: 'Instrumental', album: 'Brain Food', cover: '🧠' },
  { id: 's30', title: 'Page Turner', artist: 'Chapter & Verse', duration: 276, mood: 'Study', genre: 'Acoustic', album: 'Quiet Hours', cover: '📚' },
];

export const formatDuration = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const formatTotalDuration = (seconds) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m ${s}s`;
};

export const totalDuration = (songs) =>
  songs.reduce((acc, s) => acc + s.duration, 0);
