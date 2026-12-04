import { useState } from 'react'
import { AlertCircle, ArrowLeft, ExternalLink, Play } from 'lucide-react'
import SongList from '../components/SongList'
import AlbumGrid from '../components/AlbumGrid'
import EmptyState from '../components/EmptyState'
import { findArtistId, lookupArtist } from '../api/itunes'
import { useLoader } from '../hooks/useLoader'

// 가수 상세: 인기 곡 + 앨범 (iTunes Lookup API)
export default function ArtistView({ artistId, artistName, onBack, onAlbum, player, favoriteIds, onToggleFavorite }) {
  const [showAll, setShowAll] = useState(false)
  const { data, status, error } = useLoader(async (signal) => {
    const id = artistId ?? (await findArtistId(artistName, { signal }))
    if (!id) throw new Error(`'${artistName}' 가수 정보를 찾을 수 없어요.`)
    return lookupArtist(id, { signal })
  }, artistId ?? artistName)

  const artist = data?.artist
  const songs = data?.songs ?? []
  const playable = songs.filter((s) => s.previewUrl)
  const shown = showAll ? songs : songs.slice(0, 10)

  return (
    <>
      <section className="band detail-band">
        <div className="band-inner">
          <button type="button" className="back-btn" onClick={onBack}>
            <ArrowLeft size={20} aria-hidden="true" /> 뒤로
          </button>
          <p className="band-hello">가수</p>
          <h1 className="band-title">{artist?.name ?? artistName}</h1>
          {artist && (
            <p className="band-sub">
              {[artist.genre, `곡 ${songs.length}`, `앨범 ${data.albums.length}`, `싱글·EP ${data.singles.length}`].filter(Boolean).join(' · ')}
            </p>
          )}
          {artist && (
            <div className="detail-actions">
              <button type="button" className="btn-on-band" onClick={() => player.playAll(songs)} disabled={!playable.length}>
                <Play size={18} fill="currentColor" aria-hidden="true" /> 인기 곡 연속 재생
              </button>
              {artist.url && (
                <a className="link-on-band" href={artist.url} target="_blank" rel="noreferrer">
                  iTunes <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      <div className="container">
        {status === 'loading' && <div className="loading"><span className="spinner" />가수 정보를 불러오는 중...</div>}
        {status === 'error' && <EmptyState icon={AlertCircle} title={error} />}
        {status === 'done' && (
          <>
            <div className="section-head">
              <h2>인기 곡</h2>
              <span className="muted">{songs.length}곡</span>
            </div>
            {songs.length ? (
              <SongList songs={shown} player={player} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
            ) : (
              <p className="muted">곡 정보가 없어요.</p>
            )}
            {songs.length > 10 && (
              <button type="button" className="btn more-btn" onClick={() => setShowAll((v) => !v)}>
                {showAll ? '접기' : `${songs.length - 10}곡 더 보기`}
              </button>
            )}

            {[
              ['앨범', data.albums],
              ['싱글·EP', data.singles],
            ].map(([title, list]) =>
              list.length > 0 ? (
                <section key={title}>
                  <div className="section-head">
                    <h2>{title}</h2>
                    <span className="muted">{list.length}장</span>
                  </div>
                  <AlbumGrid albums={list} onOpen={onAlbum} />
                </section>
              ) : null,
            )}
          </>
        )}
      </div>
    </>
  )
}
