import { Pause, Play, SkipBack, SkipForward, X } from 'lucide-react'

/** 화면 하단 재생 바: 연속 재생 상태와 이전/재생/다음 */
export default function MiniPlayer({ player, onArtist }) {
  const { current, playing, progress, index, total, upNext } = player
  if (!current) return null
  return (
    <div className="mini-player" role="region" aria-label="재생 중인 곡">
      <div className="mini-progress" aria-hidden="true">
        <div style={{ width: `${progress * 100}%` }} />
      </div>
      <img src={current.artwork?.replace('400x400bb', '100x100bb')} alt="" />
      <div className="mini-text">
        <strong title={current.title}>{current.title}</strong>
        <span>
          <button type="button" className="artist-link" onClick={() => onArtist(current)}>{current.artist}</button>
          <em>
            {' · '}
            {upNext ? `다음: ${upNext.title}` : '마지막 곡'}
          </em>
        </span>
      </div>
      <span className="mini-count" aria-label={`${total}곡 중 ${index + 1}번째`}>{index + 1}/{total}</span>
      <div className="mini-controls">
        <button type="button" onClick={player.prev} aria-label="이전 곡">
          <SkipBack size={20} fill="currentColor" />
        </button>
        <button type="button" className="mini-main" onClick={player.togglePlay} aria-label={playing ? '일시정지' : '재생'}>
          {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="play-icon" />}
        </button>
        <button type="button" onClick={player.next} disabled={!player.hasNext} aria-label="다음 곡">
          <SkipForward size={20} fill="currentColor" />
        </button>
        <button type="button" className="mini-close" onClick={player.stop} aria-label="재생 바 닫기">
          <X size={18} />
        </button>
      </div>
    </div>
  )
}
