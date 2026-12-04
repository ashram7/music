import { AlertCircle, ArrowLeft, ExternalLink, Play } from 'lucide-react'
import SongList from '../components/SongList'
import EmptyState from '../components/EmptyState'
import { lookupAlbum } from '../api/itunes'
import { useLoader } from '../hooks/useLoader'

// 앨범 상세: 앨범 정보 + 수록곡 (iTunes Lookup API)
export default function AlbumView({ collectionId, onBack, onArtist, player, favoriteIds, onToggleFavorite }) {
  const { data, status, error } = useLoader((signal) => lookupAlbum(collectionId, { signal }), collectionId)
  const album = data?.album
  const tracks = data?.tracks ?? []
  const totalMin = Math.round(tracks.reduce((s, t) => s + (t.durationMs ?? 0), 0) / 60000)

  return (
    <>
      <section className="band detail-band">
        <div className="band-inner">
          <button type="button" className="back-btn" onClick={onBack}>
            <ArrowLeft size={20} aria-hidden="true" /> 뒤로
          </button>
          {album && (
            <div className="album-hero">
              <img src={album.artwork} alt={`${album.name} 앨범 커버`} />
              <div>
                <p className="band-hello">앨범</p>
                <h1 className="band-title">{album.name}</h1>
                <button type="button" className="band-artist" onClick={() => onArtist({ artistId: album.artistId, artist: album.artist })}>
                  {album.artist}
                </button>
                <p className="band-sub">{[album.year, album.genre, `${tracks.length}곡`, totalMin && `${totalMin}분`].filter(Boolean).join(' · ')}</p>
                <div className="detail-actions">
                  <button type="button" className="btn-on-band" onClick={() => player.playAll(tracks)} disabled={!tracks.some((t) => t.previewUrl)}>
                    <Play size={18} fill="currentColor" aria-hidden="true" /> 전체 연속 재생
                  </button>
                  {album.url && (
                    <a className="link-on-band" href={album.url} target="_blank" rel="noreferrer">
                      iTunes <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="container">
        {status === 'loading' && <div className="loading"><span className="spinner" />앨범 정보를 불러오는 중...</div>}
        {status === 'error' && <EmptyState icon={AlertCircle} title={error} />}
        {status === 'done' && (
          <>
            <div className="section-head">
              <h2>수록곡</h2>
              <span className="muted">미리듣기 30초</span>
            </div>
            <SongList songs={tracks} player={player} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} numbered showAlbum={false} />
          </>
        )}
      </div>
    </>
  )
}
