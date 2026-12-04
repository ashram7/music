import SongCard from './SongCard'

export default function SongGrid({ songs, player, favoriteIds, onToggleFavorite }) {
  return (
    <div className="song-grid">
      {songs.map((song) => (
        <SongCard
          key={song.id}
          song={song}
          isPlaying={player.playingId === song.id}
          progress={player.progress}
          isFavorite={favoriteIds.has(song.id)}
          onTogglePlay={player.toggle}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
