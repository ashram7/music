import { useMemo, useState } from 'react'
import { Heart, ListMusic } from 'lucide-react'
import SongGrid from '../components/SongGrid'
import EmptyState from '../components/EmptyState'
import { MoodIcon } from '../components/icons/MoodIcons'
import { MOODS, MOOD_ICON_SET } from '../data/moods'

// 내 음악: Figma 내서재(sub_1) 상단 요약 + 즐겨찾기 목록
export default function LibraryView({ favorites, player, favoriteIds, onToggleFavorite, onArtist, onGoHome }) {
  const [filter, setFilter] = useState('all')
  const korean = favorites.filter((s) => s.isKorean).length
  const moodsUsed = useMemo(() => MOODS.filter((m) => favorites.some((s) => s.mood === m.id)), [favorites])
  const list = filter === 'all' ? favorites : favorites.filter((s) => s.mood === filter)

  return (
    <>
      <section className="band">
        <div className="band-inner">
          <p className="band-hello">안녕하세요,</p>
          <h1 className="band-title">내 음악</h1>
          <p className="band-sub">즐겨찾기한 곡을 모아 볼 수 있어요.</p>
          <div className="band-stats">
            <div><span>저장한 곡</span><strong>{favorites.length}<small>곡</small></strong></div>
            <div><span>한국 음악</span><strong>{korean}<small>곡</small></strong></div>
            <div><span>해외 음악</span><strong>{favorites.length - korean}<small>곡</small></strong></div>
          </div>
        </div>
      </section>

      <div className="container">
        {favorites.length === 0 ? (
          <EmptyState icon={Heart} title="아직 즐겨찾기한 곡이 없어요." desc="곡 카드의 하트 버튼을 눌러 저장해 보세요.">
            <button type="button" className="btn btn-primary" onClick={onGoHome}>음악 추천 받기</button>
          </EmptyState>
        ) : (
          <>
            {moodsUsed.length > 0 && (
              <div className="chip-row" role="tablist" aria-label="감정별 보기">
                <button type="button" role="tab" aria-selected={filter === 'all'} className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
                  전체 {favorites.length}
                </button>
                {moodsUsed.map((m) => (
                  <button key={m.id} type="button" role="tab" aria-selected={filter === m.id} className={`chip ${filter === m.id ? 'active' : ''}`} onClick={() => setFilter(m.id)}>
                    <MoodIcon mood={m.id} set={MOOD_ICON_SET[m.id]} size={20} color={m.primary} />
                    {m.label}
                  </button>
                ))}
              </div>
            )}
            <div className="section-head">
              <h2>즐겨찾기 <span className="muted">{list.length}곡</span></h2>
              <button type="button" className="btn btn-sm btn-primary" onClick={() => player.playAll(list)} disabled={!list.length}>
                <ListMusic size={18} aria-hidden="true" /> 연속 재생
              </button>
            </div>
            <SongGrid songs={list} player={player} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} onArtist={onArtist} />
          </>
        )}
      </div>
    </>
  )
}
