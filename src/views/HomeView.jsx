import { AlertCircle, ListMusic, Music, RefreshCw } from 'lucide-react'
import MoodSelector from '../components/MoodSelector'
import SongGrid from '../components/SongGrid'
import EmptyState from '../components/EmptyState'
import { MoodIcon } from '../components/icons/MoodIcons'
import { MOOD_ICON_SET } from '../data/moods'

// 홈: 감정 선택(퀵메뉴) + 현재 감정 카드 + 추천 음악
export default function HomeView({ mood, terms, songs, status, error, onSelectMood, onRefresh, player, favoriteIds, onToggleFavorite, onArtist }) {
  const koreanCount = songs.filter((s) => s.isKorean).length
  return (
    <>
      <section className="band">
        <div className="band-inner">
          <p className="band-hello">{mood ? '지금 이 기분에 딱 맞는' : '안녕하세요,'}</p>
          <h1 className="band-title">{mood ? `${mood.label.replace(/요$/, '는')} 당신을 위한 음악` : '오늘 기분은 어떠세요?'}</h1>
        </div>
      </section>

      <div className="container">
        <div className="float-card">
          {mood ? (
            <>
              <MoodIcon mood={mood.id} set={MOOD_ICON_SET[mood.id]} size={48} color={mood.primary} />
              <div className="float-main">
                <span className="float-sub">지금 기분</span>
                <strong className="float-title">{mood.label}</strong>
                {terms && <span className="float-terms">#{terms.koTerm} #{terms.term}</span>}
              </div>
              <button type="button" className="round-btn" onClick={onRefresh} disabled={status === 'loading'} aria-label="다른 곡 추천">
                <RefreshCw size={22} strokeWidth={2.4} className={status === 'loading' ? 'spin' : ''} />
              </button>
            </>
          ) : (
            <div className="float-main">
              <span className="float-sub">Mood Music</span>
              <strong className="float-title">기분을 골라 보세요</strong>
              <span className="float-terms">감정에 어울리는 음악을 추천해 드려요</span>
            </div>
          )}
        </div>

        <MoodSelector selected={mood?.id} onSelect={onSelectMood} disabled={status === 'loading'} />

        {mood && (
          <section>
            <div className="section-head">
              <h2>추천 음악</h2>
              {status === 'done' && songs.length > 0 && (
                <button type="button" className="btn btn-sm btn-primary" onClick={() => player.playAll(songs)}>
                  <ListMusic size={18} aria-hidden="true" /> 연속 재생
                </button>
              )}
            </div>
            {status === 'done' && songs.length > 0 && (
              <p className="muted section-sub">{songs.length}곡 · 한국 음악 {koreanCount}곡 우선 · 곡을 누르면 이어서 자동 재생돼요</p>
            )}

            {status === 'loading' && <div className="loading"><span className="spinner" />음악을 찾고 있어요...</div>}
            {status === 'error' && (
              <EmptyState icon={AlertCircle} title={error}>
                <button type="button" className="btn" onClick={onRefresh}>다시 시도</button>
              </EmptyState>
            )}
            {status === 'done' && songs.length === 0 && (
              <EmptyState icon={Music} title="검색 결과가 없어요.">
                <button type="button" className="btn" onClick={onRefresh}>다른 곡 추천</button>
              </EmptyState>
            )}
            {status === 'done' && songs.length > 0 && (
              <SongGrid songs={songs} player={player} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} onArtist={onArtist} />
            )}
          </section>
        )}
      </div>
    </>
  )
}
