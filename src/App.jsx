import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Menu } from 'lucide-react'
import Logo from './components/Logo'
import HomeView from './views/HomeView'
import SearchView from './views/SearchView'
import LibraryView from './views/LibraryView'
import SettingsView from './views/SettingsView'
import SideMenu from './components/SideMenu'
import MiniPlayer from './components/MiniPlayer'
import ArtistView from './views/ArtistView'
import AlbumView from './views/AlbumView'
import { HomeIcon, MyIcon, SearchIcon, SettingIcon } from './components/icons/NavIcons'
import { MOODS, DEFAULT_THEME } from './data/moods'
import { searchByKeyword, searchMoodSongs } from './api/itunes'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useAudioPlayer } from './hooks/useAudioPlayer'
import { useTheme } from './hooks/useTheme'

// Figma 하단바 구성(홈 · 검색 · 내서재 · 설정)을 음악 앱에 맞춤
const TABS = [
  { id: 'home', label: '홈', icon: HomeIcon },
  { id: 'search', label: '검색', icon: SearchIcon },
  { id: 'library', label: '내 음악', icon: MyIcon },
  { id: 'settings', label: '설정', icon: SettingIcon },
]

const pickRandom = (arr, except) => {
  const pool = arr.length > 1 ? arr.filter((t) => t !== except) : arr
  return pool[Math.floor(Math.random() * pool.length)]
}

function useAsyncSearch() {
  const [state, setState] = useState({ items: [], status: 'idle', error: '' })
  const abortRef = useRef(null)
  const run = useCallback(async (fn) => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    setState((s) => ({ ...s, status: 'loading', error: '' }))
    try {
      const items = await fn(controller.signal)
      setState({ items, status: 'done', error: '' })
    } catch (err) {
      if (err.name === 'AbortError') return
      setState((s) => ({ ...s, status: 'error', error: err.message || '음악을 불러오지 못했습니다.' }))
    }
  }, [])
  useEffect(() => () => abortRef.current?.abort(), [])
  return [state, run]
}

export default function App() {
  const [moodId, setMoodId] = useLocalStorage('mood-music:last-mood', null)
  const [favorites, setFavorites] = useLocalStorage('mood-music:favorites', [])
  const [volume, setVolume] = useLocalStorage('mood-music:volume', 0.7)
  const [tab, setTab] = useState('home')
  // 가수·앨범 상세 화면 스택: [{ type: 'artist', artistId, artistName } | { type: 'album', collectionId }]
  const [details, setDetails] = useState([])
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const { mode: themeMode, setMode: setThemeMode } = useTheme()
  const [terms, setTerms] = useState(null) // { koTerm, term }
  const [query, setQuery] = useState('')
  const [rec, runRec] = useAsyncSearch()
  const [search, runSearch] = useAsyncSearch()
  const player = useAudioPlayer(volume)

  const mood = MOODS.find((m) => m.id === moodId)
  const theme = mood ?? DEFAULT_THEME
  const favoriteIds = useMemo(() => new Set(favorites.map((s) => s.id)), [favorites])

  // 감정에 따라 테마 색(상단 띠·주색·배경 틴트) 변경
  useEffect(() => {
    const root = document.documentElement.style
    root.setProperty('--band-1', theme.band[0])
    root.setProperty('--band-2', theme.band[1])
    root.setProperty('--primary', theme.primary)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.band[0])
  }, [theme])

  const loadMood = useCallback(
    (id, prev) => {
      const m = MOODS.find((x) => x.id === id)
      if (!m) return
      const next = { koTerm: pickRandom(m.koTerms, prev?.koTerm), term: pickRandom(m.terms, prev?.term) }
      setTerms(next)
      runRec((signal) => searchMoodSongs(next, { signal }))
    },
    [runRec],
  )

  // 앱 시작 시 마지막으로 선택한 감정의 음악 불러오기
  useEffect(() => {
    if (moodId) loadMood(moodId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 상세 화면은 브라우저 기록에 쌓아서 뒤로 가기(휴대폰 뒤로 버튼 포함)로 닫히게 함
  useEffect(() => {
    const onPop = (e) => {
      setDetails((d) => d.slice(0, e.state?.detailDepth ?? 0))
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const openDetail = (d) => {
    const depth = details.length + 1
    window.history.pushState({ detailDepth: depth }, '')
    setDetails((list) => [...list, d])
    window.scrollTo({ top: 0 })
  }
  const closeDetail = () => window.history.back()
  const openArtist = (song) => openDetail({ type: 'artist', artistId: song.artistId, artistName: song.artist })
  const openAlbum = (album) => openDetail({ type: 'album', collectionId: album.id })

  const goTab = (id) => {
    if (details.length) {
      window.history.go(-details.length)
      setDetails([])
    }
    setTab(id)
    window.scrollTo({ top: 0 })
  }

  const selectMood = (id) => {
    player.stop()
    setMoodId(id)
    loadMood(id)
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

  const shared = { player, favoriteIds, onToggleFavorite: toggleFavorite, onArtist: openArtist }
  const detail = details[details.length - 1]

  return (
    <div className={`app ${player.current ? 'has-player' : ''}`}>
      <header className="app-header">
        <div className="header-inner">
          <button type="button" className="logo" onClick={() => goTab('home')} aria-label="Mood Music 홈">
            <Logo />
          </button>
          <div className="header-right">
            <nav className="top-nav" aria-label="주요 메뉴">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button key={id} type="button" className={tab === id ? 'active' : ''} aria-current={tab === id ? 'page' : undefined} onClick={() => goTab(id)}>
                  <Icon size={18} filled={tab === id} aria-hidden="true" /> {label}
                </button>
              ))}
            </nav>
            <button type="button" className="icon-btn-light menu-btn" onClick={() => setMenuOpen(true)} aria-label="전체 메뉴 열기" aria-expanded={menuOpen} aria-controls="side-menu">
              <Menu size={26} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {detail?.type === 'artist' && (
          <ArtistView key={`a${details.length}`} artistId={detail.artistId} artistName={detail.artistName} onBack={closeDetail} onAlbum={openAlbum} {...shared} />
        )}
        {detail?.type === 'album' && (
          <AlbumView key={`b${details.length}`} collectionId={detail.collectionId} onBack={closeDetail} onArtist={openArtist} {...shared} />
        )}
        {!detail && tab === 'home' && (
          <HomeView
            mood={mood}
            terms={terms}
            songs={rec.items}
            status={rec.status}
            error={rec.error}
            onSelectMood={selectMood}
            onRefresh={() => loadMood(moodId, terms)}
            {...shared}
          />
        )}
        {!detail && tab === 'search' && (
          <SearchView
            query={query}
            onQuery={setQuery}
            onSubmit={() => query.trim() && runSearch((signal) => searchByKeyword(query.trim(), { signal }))}
            results={search.items}
            status={search.status}
            error={search.error}
            {...shared}
          />
        )}
        {!detail && tab === 'library' && <LibraryView favorites={favorites} onGoHome={() => goTab('home')} {...shared} />}
        {!detail && tab === 'settings' && (
          <SettingsView
            volume={volume}
            onVolume={setVolume}
            themeMode={themeMode}
            onTheme={setThemeMode}
            favoritesCount={favorites.length}
            onClearFavorites={() => {
              if (confirm('즐겨찾기를 모두 삭제할까요?')) {
                player.stop()
                setFavorites([])
              }
            }}
          />
        )}
      </main>

      <MiniPlayer player={player} onArtist={openArtist} />

      <SideMenu
        open={menuOpen}
        onClose={closeMenu}
        tabs={TABS}
        tab={tab}
        onTab={goTab}
        moodId={moodId}
        onMood={(id) => {
          goTab('home')
          selectMood(id)
        }}
        favoritesCount={favorites.length}
        themeMode={themeMode}
        onTheme={setThemeMode}
      />

      <nav className="bottom-nav" aria-label="하단 메뉴">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" className={tab === id ? 'active' : ''} aria-current={tab === id ? 'page' : undefined} onClick={() => goTab(id)}>
            <Icon size={24} filled={tab === id} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
