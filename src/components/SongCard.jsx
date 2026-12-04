import { Heart, Pause, Play } from 'lucide-react'

export default function SongCard({ song, isCurrent, isPlaying, progress, isFavorite, onTogglePlay, onToggleFavorite, onArtist }) {
  return (
    <article className={`song-card ${isCurrent ? 'playing' : ''}`}>
      <div className="artwork">
        {song.isKorean && <span className="k-badge" title="한국 음악">K-POP</span>}
        <img src={song.artwork} alt={`${song.album ?? song.title} 앨범 커버`} loading="lazy" />
        <button
          type="button"
          className="play-btn"
          onClick={() => onTogglePlay(song)}
          aria-label={isPlaying ? `${song.title} 일시정지` : `${song.title} 미리듣기`}
        >
          {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="play-icon" />}
        </button>
        {isCurrent && (
          <div className="progress" aria-hidden="true">
            <div style={{ width: `${progress * 100}%` }} />
          </div>
        )}
      </div>
      <div className="song-info">
        <div className="song-text">
          <h3 title={song.title}>{song.title}</h3>
          {onArtist ? (
            <button type="button" className="artist-link" title={`${song.artist} 상세 보기`} onClick={() => onArtist(song)}>
              {song.artist}
            </button>
          ) : (
            <p title={song.artist}>{song.artist}</p>
          )}
        </div>
        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'on' : ''}`}
          onClick={() => onToggleFavorite(song)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
        >
          <Heart size={22} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>
    </article>
  )
}
