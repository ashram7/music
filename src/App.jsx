import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import MoodSelector from './components/MoodSelector'
import SongGrid from './components/SongGrid'
import { MOODS, DEFAULT_THEME } from './data/moods'
import { searchMoodSongs } from './api/itunes'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useAudioPlayer } from './hooks/useAudioPlayer'

const pickRandom = (arr, except) => {
  const pool = arr.length > 1 ? arr.filter((t) => t !== except) : arr
  return pool[Math.floor(Math.random() * pool.length)]
}

export default function App() {
  const [moodId, setMoodId] = useLocalStorage('mood-music:last-mood', null)
  const [favorites, setFavorites] = useLocalStorage('mood-music:favorites', [])
  const [tab, setTab] = useState('recommend')
  const [songs, setSongs] = useState([])
  const [terms, setTerms] = useState(null) // { koTerm, term }
  const [status, setStatus] = useState('idle') // idle | loading | done | error
  const [error, setError] = useState('')
  const abortRef = useRef(null)
  const player = useAudioPlayer()

  const mood = MOODS.find((m) => m.id === moodId)
  const theme = mood ?? DEFAULT_THEME
  const favoriteIds = useMemo(() => new Set(favorites.map((s) => s.id)), [favorites])

  // 감정에 따라 배경 색상 변경
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--bg-1', theme.colors[0])
    root.style.setProperty('--bg-2', theme.colors[1])
    root.style.setProperty('--accent', theme.accent)
  }, [theme])

  const loadSongs = useCallback(
    async (id, prev) => {
      const m = MOODS.find((x) => x.id === id)
      if (!m) return
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller
      const next = { koTerm: pickRandom(m.koTerms, prev?.koTerm), term: pickRandom(m.terms, prev?.term) }
      setTerms(next)
      setStatus('loading')
      setError('')
      try {
        const result = await searchMoodSongs(next, { signal: controller.signal })
        setSongs(result)
        setStatus('done')
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message || '음악을 불러오지 못했습니다.')
        setStatus('error')
      }
    },
    [],
  )

  // 앱 시작 시 마지막으로 선택한 감정의 음악 불러오기
  useEffect(() => {
    if (moodId) loadSongs(moodId)
    return () => abortRef.current?.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSelectMood = (id) => {
    player.stop()
    setMoodId(id)
    setTab('recommend')
    loadSongs(id)
  }

  const toggleFavorite = useCallback(
    (song) => {
      setFavorites((prev) =>
        prev.some((s) => s.id === song.id)
          ? prev.filter((s) => s.id !== song.id)
          : [{ ...song, savedAt: Date.now(), mood: moodId }, ...prev],
      )
    },
    [setFavorites, moodId],
  )

  return (
    <div className="app">
      <header className="header">
        <h1>🎧 Mood Music</h1>
        <p className="subtitle">
          {mood ? `${mood.emoji} 지금 ${mood.label.replace(/요$/, '는')} 당신을 위한 음악` : '오늘 기분은 어떠세요?'}
        </p>
      </header>

      <MoodSelector selected={moodId} onSelect={handleSelectMood} disabled={status === 'loading'} />

      <nav className="tabs" role="tablist">
        <button
          role="tab"
          aria-selected={tab === 'recommend'}
          className={tab === 'recommend' ? 'active' : ''}
          onClick={() => setTab('recommend')}
        >
          추천 음악
        </button>
        <button
          role="tab"
          aria-selected={tab === 'favorites'}
          className={tab === 'favorites' ? 'active' : ''}
          onClick={() => setTab('favorites')}
        >
          즐겨찾기 <span className="badge">{favorites.length}</span>
        </button>
      </nav>

      <main>
        {tab === 'recommend' ? (
          <section>
            {!mood && <p className="message">위에서 기분을 선택하면 어울리는 음악을 추천해 드려요.</p>}

            {mood && (
              <div className="toolbar">
                <span className="term">
                  {terms && (
                    <>
                      검색 키워드: <strong>🇰🇷 {terms.koTerm}</strong> · <strong>🌎 {terms.term}</strong>
                    </>
                  )}
                  {status === 'done' && songs.length > 0 && (
                    <> · 한국 음악 {songs.filter((s) => s.isKorean).length}곡 우선 표시</>
                  )}
                </span>
                <button
                  type="button"
                  className="refresh-btn"
                  onClick={() => loadSongs(moodId, terms)}
                  disabled={status === 'loading'}
                >
                  🔄 다른 곡 추천
                </button>
              </div>
            )}

            {status === 'loading' && (
              <div className="message">
                <div className="spinner" aria-hidden="true" />
                음악을 찾고 있어요...
              </div>
            )}
            {status === 'error' && (
              <div className="message error">
                ⚠️ {error}
                <button type="button" className="refresh-btn" onClick={() => loadSongs(moodId)}>
                  다시 시도
                </button>
              </div>
            )}
            {status === 'done' && songs.length === 0 && <p className="message">검색 결과가 없어요. 다른 곡을 추천받아 보세요.</p>}
            {status === 'done' && songs.length > 0 && (
              <SongGrid songs={songs} player={player} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
            )}
          </section>
        ) : (
          <section>
            {favorites.length === 0 ? (
              <p className="message">아직 즐겨찾기한 곡이 없어요. 카드의 ♡ 버튼을 눌러 추가해 보세요.</p>
            ) : (
              <>
                <div className="toolbar">
                  <span className="term">{favorites.length}곡 저장됨</span>
                  <button
                    type="button"
                    className="refresh-btn"
                    onClick={() => {
                      if (confirm('즐겨찾기를 모두 삭제할까요?')) {
                        player.stop()
                        setFavorites([])
                      }
                    }}
                  >
                    🗑️ 전체 삭제
                  </button>
                </div>
                <SongGrid songs={favorites} player={player} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
              </>
            )}
          </section>
        )}
      </main>

      <footer className="footer">
        음악 데이터 제공: <a href="https://performance-partners.apple.com/search-api" target="_blank" rel="noreferrer">iTunes Search API</a> · 미리듣기는 30초입니다.
      </footer>
    </div>
  )
}
