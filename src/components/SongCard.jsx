export default function SongCard({ song, isPlaying, progress, isFavorite, onTogglePlay, onToggleFavorite }) {
  return (
    <article className={`song-card ${isPlaying ? 'playing' : ''}`}>
      <div className="artwork-wrap">
        {song.isKorean && <span className="k-badge" title="한국 음악">🇰🇷 K</span>}
        <img src={song.artwork} alt={`${song.album ?? song.title} 앨범 커버`} loading="lazy" />
        <button
          type="button"
          className="play-btn"
          onClick={() => onTogglePlay(song)}
          aria-label={isPlaying ? `${song.title} 일시정지` : `${song.title} 미리듣기`}
        >
          {isPlaying ? '❚❚' : '▶'}
        </button>
        {isPlaying && (
          <div className="progress" aria-hidden="true">
            <div className="progress-bar" style={{ width: `${progress * 100}%` }} />
          </div>
        )}
      </div>
      <div className="song-info">
        <div className="song-text">
          <h3 title={song.title}>{song.title}</h3>
          <p title={song.artist}>{song.artist}</p>
        </div>
        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'on' : ''}`}
          onClick={() => onToggleFavorite(song)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>
    </article>
  )
}
