// 로고 시안 01~05 비교 페이지 (개발용: npm run dev 후 /logo-picker.html)
import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { LOGOS, LogoMark } from '../components/icons/LogoMarks'
import './logo.css'

const ORANGE = '#e8610f'

function Wordmark({ id, color }) {
  const { word, wordClass } = LOGOS[id]
  return <span className={`word ${wordClass}`} style={{ color }}>{word}</span>
}

function Picker() {
  const [picked, setPicked] = useState(() => localStorage.getItem('mood-music:logo-pick'))
  const choose = (id) => {
    setPicked(id)
    localStorage.setItem('mood-music:logo-pick', id)
  }
  return (
    <div className="lp">
      <header className="lp-band">
        <h1>로고 시안 01 ~ 05</h1>
        <p>각 시안을 실제 헤더(밝은·다크 모드), 흰 배경, 파비콘 크기로 보여 드려요. 마음에 드는 시안의 "이 시안 선택"을 눌러 주세요.</p>
      </header>
      <main className="lp-list">
        {Object.entries(LOGOS).map(([id, logo]) => (
          <section key={id} className={`lp-card ${picked === id ? 'on' : ''}`}>
            <div className="lp-head">
              <span className="lp-no">{id}</span>
              <div>
                <h2>{logo.name}</h2>
                <p>{logo.desc}</p>
              </div>
              <button type="button" onClick={() => choose(id)} aria-pressed={picked === id}>
                {picked === id ? '✓ 선택됨' : '이 시안 선택'}
              </button>
            </div>
            <div className="lp-body">
              <div className="lp-hero">
                <LogoMark id={id} size={120} color={ORANGE} />
                <div className="lp-lockup">
                  <LogoMark id={id} size={40} color={ORANGE} />
                  <Wordmark id={id} color="#333" />
                </div>
              </div>
              <div className="lp-previews">
                <div className="mock light">
                  <LogoMark id={id} size={28} color="#fff" />
                  <Wordmark id={id} color="#fff" />
                  <em>헤더 · 밝은 모드</em>
                </div>
                <div className="mock dark">
                  <LogoMark id={id} size={28} color="#fff" />
                  <Wordmark id={id} color="#fff" />
                  <em>헤더 · 다크 모드</em>
                </div>
                <div className="favs">
                  {[64, 32, 16].map((s) => (
                    <span key={s} className="fav" style={{ width: s, height: s, borderRadius: s * 0.22 }}>
                      <LogoMark id={id} size={s * 0.72} color="#fff" />
                    </span>
                  ))}
                  <em>파비콘 64 · 32 · 16px</em>
                </div>
              </div>
            </div>
          </section>
        ))}
      </main>
      <footer className="lp-foot">{picked ? `선택: ${picked}번 시안 (${LOGOS[picked].name})` : '아직 선택하지 않았어요'}</footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><Picker /></StrictMode>)
