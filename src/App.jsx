import { AnimatePresence } from 'framer-motion';
import { useStore } from './store/useStore';
import Sidebar from './components/Sidebar';
import PlaylistGrid from './components/PlaylistGrid';
import PlaylistDetail from './components/PlaylistDetail';
import { CreatePlaylistModal, AddSongModal } from './components/Modals';
import StatsModal from './components/StatsModal';
import NowPlayingBar from './components/NowPlayingBar';
import Notification from './components/Notification';
import './App.css';

export default function App() {
  const store = useStore();

  const targetPlaylistForAddSong = store.playlists.find((p) => p.id === store.addSongTarget);

  return (
    <div className="app-root">
      {/* Ambient background blobs */}
      <div className="bg-blob bg-blob-1" />
      <div className="bg-blob bg-blob-2" />
      <div className="bg-blob bg-blob-3" />

      <div className="app-layout">
        {/* Sidebar */}
        <Sidebar
          activeMoodFilter={store.activeMoodFilter}
          setActiveMoodFilter={store.setActiveMoodFilter}
          playlists={store.playlists}
          setShowCreateModal={store.setShowCreateModal}
          setShowStats={store.setShowStats}
        />

        {/* Main content */}
        <main className="app-main">
          <AnimatePresence mode="wait">
            {store.activePlaylist ? (
              <PlaylistDetail
                key={store.activePlaylist.id}
                playlist={store.activePlaylist}
                onClose={() => store.setActivePlaylist(null)}
                onRemoveSong={store.removeSongFromPlaylist}
                onReorderSongs={store.reorderSongs}
                onOpenAddSong={store.openAddSong}
                currentSong={store.currentSong}
                setCurrentSong={store.setCurrentSong}
                isPlaying={store.isPlaying}
                setIsPlaying={store.setIsPlaying}
                toggleFavorite={store.toggleFavorite}
              />
            ) : (
              <PlaylistGrid
                key="grid"
                filteredPlaylists={store.filteredPlaylists}
                activePlaylist={store.activePlaylist}
                setActivePlaylist={store.setActivePlaylist}
                toggleFavorite={store.toggleFavorite}
                deletePlaylist={store.deletePlaylist}
                openAddSong={store.openAddSong}
                currentSong={store.currentSong}
                isPlaying={store.isPlaying}
                searchQuery={store.searchQuery}
                setSearchQuery={store.setSearchQuery}
                activeMoodFilter={store.activeMoodFilter}
                setShowCreateModal={store.setShowCreateModal}
              />
            )}
          </AnimatePresence>

          {/* Now Playing Bar */}
          <NowPlayingBar
            currentSong={store.currentSong}
            playlist={store.activePlaylist}
            isPlaying={store.isPlaying}
            setIsPlaying={store.setIsPlaying}
            setCurrentSong={store.setCurrentSong}
          />
        </main>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {store.showCreateModal && (
          <CreatePlaylistModal
            key="create"
            onClose={() => store.setShowCreateModal(false)}
            onCreate={store.createPlaylist}
          />
        )}
        {store.showAddSongModal && targetPlaylistForAddSong && (
          <AddSongModal
            key="add-song"
            playlistId={store.addSongTarget}
            playlist={targetPlaylistForAddSong}
            onClose={() => store.setShowAddSongModal(false)}
            onAdd={store.addSongToPlaylist}
          />
        )}
        {store.showStats && (
          <StatsModal
            key="stats"
            playlists={store.playlists}
            onClose={() => store.setShowStats(false)}
          />
        )}
      </AnimatePresence>

      {/* Notifications */}
      <Notification notification={store.notification} />
    </div>
  );
}
