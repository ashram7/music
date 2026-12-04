import { Heart, Pause, Play } from 'lucide-react'

const fmt = (ms) => (ms ? `${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, '0')}` : '')

/** 가수·앨범 상세의 곡 목록 (한 줄형). numbered: 앨범 트랙 번호 표시 */
export default function SongList({ songs, player, favoriteIds, onToggleFavorite, numbered = false, showAlbum = true }) {
  return (
    <ol className="song-list">
      {songs.map((song, i) => {
        const current = player.current?.id === song.id
        const playing = player.playingId === song.id
        const canPlay = Boolean(song.previewUrl)
        return (
          <li key={song.id} className={current ? 'current' : ''}>
            <button
              type="button"
              className="row-play"
              onClick={() => player.toggle(song, songs)}
              disabled={!canPlay}
              aria-label={canPlay ? `${song.title} ${playing ? '일시정지' : '미리듣기'}` : `${song.title} 미리듣기 없음`}
            >
              {numbered ? (
                <span className="row-no">{song.trackNumber ?? i + 1}</span>
              ) : (
                <img src={song.artwork?.replace('400x400bb', '100x100bb')} alt="" loading="lazy" />
              )}
              <span className="row-icon">{playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}</span>
            </button>
            <div className="row-text">
              <strong>
                {song.title}
                {song.isKorean && !numbered && <span className="k-mini">K</span>}
              </strong>
              <span>{showAlbum ? song.album : song.artist}</span>
            </div>
            <span className="row-time">{fmt(song.durationMs)}</span>
            <button
              type="button"
              className={`fav-btn ${favoriteIds.has(song.id) ? 'on' : ''}`}
              onClick={() => onToggleFavorite(song)}
              aria-pressed={favoriteIds.has(song.id)}
              aria-label={favoriteIds.has(song.id) ? '즐겨찾기 해제' : '즐겨찾기 추가'}
              disabled={!canPlay}
            >
              <Heart size={20} fill={favoriteIds.has(song.id) ? 'currentColor' : 'none'} />
            </button>
          </li>
        )
      })}
    </ol>
  )
}
