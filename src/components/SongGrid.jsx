import SongCard from './SongCard'

export default function SongGrid({ songs, player, favoriteIds, onToggleFavorite, onArtist }) {
  return (
    <div className="song-grid">
      {songs.map((song) => (
        <SongCard
          key={song.id}
          song={song}
          isCurrent={player.current?.id === song.id}
          isPlaying={player.playingId === song.id}
          progress={player.progress}
          isFavorite={favoriteIds.has(song.id)}
          // 이 목록 전체가 연속 재생 대기열이 됨
          onTogglePlay={(s) => player.toggle(s, songs)}
          onToggleFavorite={onToggleFavorite}
          onArtist={onArtist}
        />
      ))}
    </div>
  )
}
