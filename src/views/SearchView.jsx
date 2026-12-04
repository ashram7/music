import { AlertCircle, ListMusic, Search, SearchX } from 'lucide-react'
import SongGrid from '../components/SongGrid'
import EmptyState from '../components/EmptyState'

// 검색: Figma 홈의 밑줄형 검색창
export default function SearchView({ query, onQuery, onSubmit, results, status, error, player, favoriteIds, onToggleFavorite, onArtist }) {
  return (
    <>
      <section className="band">
        <div className="band-inner">
          <h1 className="band-title">음악 검색</h1>
          <form
            className="line-search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault()
              onSubmit()
            }}
          >
            <input
              type="search"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="곡명, 가수 이름을 검색하세요"
              aria-label="곡명 또는 가수 이름"
              enterKeyHint="search"
            />
            <button type="submit" aria-label="검색" disabled={!query.trim() || status === 'loading'}>
              <Search size={30} />
            </button>
          </form>
        </div>
      </section>

      <div className="container">
        {status === 'idle' && <EmptyState icon={Search} title="듣고 싶은 곡이나 가수를 검색해 보세요." desc="한국 음악이 먼저 표시돼요." />}
        {status === 'loading' && <div className="loading"><span className="spinner" />검색 중...</div>}
        {status === 'error' && <EmptyState icon={AlertCircle} title={error} />}
        {status === 'done' && results.length === 0 && <EmptyState icon={SearchX} title="검색 결과가 없어요." desc="다른 검색어로 시도해 보세요." />}
        {status === 'done' && results.length > 0 && (
          <>
            <div className="section-head">
              <h2>검색 결과 <span className="muted">{results.length}곡</span></h2>
              <button type="button" className="btn btn-sm btn-primary" onClick={() => player.playAll(results)}>
                <ListMusic size={18} aria-hidden="true" /> 연속 재생
              </button>
            </div>
            <SongGrid songs={results} player={player} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} onArtist={onArtist} />
          </>
        )}
      </div>
    </>
  )
}
