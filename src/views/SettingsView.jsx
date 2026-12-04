import { Info, Palette, Trash2, Volume1, Volume2, VolumeX } from 'lucide-react'
import ThemeSwitch from '../components/ThemeSwitch'

export default function SettingsView({ volume, onVolume, themeMode, onTheme, favoritesCount, onClearFavorites }) {
  const VolIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2
  return (
    <>
      <section className="band band-compact">
        <div className="band-inner">
          <h1 className="band-title">설정</h1>
        </div>
      </section>

      <div className="container settings">
        <section className="card">
          <h2 className="card-title"><Palette size={18} aria-hidden="true" /> 화면 테마</h2>
          <ThemeSwitch mode={themeMode} onChange={onTheme} />
          <p className="card-hint">
            {themeMode === 'auto' ? '기기(시스템)의 밝기 설정에 맞춰 자동으로 바뀌어요.' : '선택한 테마가 이 브라우저에 저장돼요.'}
          </p>
        </section>

        <section className="card">
          <h2 className="card-title">미리듣기</h2>
          <label className="setting-row">
            <VolIcon size={24} className="setting-icon" aria-hidden="true" />
            <span className="setting-text">
              <strong>볼륨</strong>
              <small>{Math.round(volume * 100)}%</small>
            </span>
            <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => onVolume(Number(e.target.value))} aria-label="미리듣기 볼륨" />
          </label>
        </section>

        <section className="card">
          <h2 className="card-title">데이터</h2>
          <button type="button" className="setting-row danger" onClick={onClearFavorites} disabled={favoritesCount === 0}>
            <Trash2 size={24} className="setting-icon" aria-hidden="true" />
            <span className="setting-text">
              <strong>즐겨찾기 전체 삭제</strong>
              <small>저장한 {favoritesCount}곡을 모두 지워요 (이 브라우저의 LocalStorage)</small>
            </span>
          </button>
        </section>

        <section className="card">
          <h2 className="card-title">앱 정보</h2>
          <div className="setting-row">
            <Info size={24} className="setting-icon" aria-hidden="true" />
            <span className="setting-text">
              <strong>Mood Music</strong>
              <small>
                음악 데이터: <a href="https://performance-partners.apple.com/search-api" target="_blank" rel="noreferrer">iTunes Search API</a> · 미리듣기는 30초입니다.
              </small>
            </span>
          </div>
        </section>
      </div>
    </>
  )
}
