// 감정 아이콘 디자인 선택 페이지 (개발용: npm run dev 후 /icon-picker.html)
import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MOODS } from '../data/moods'
import { MOOD_ICON_SETS, MoodIcon } from '../components/icons/MoodIcons'
import './picker.css'

const SETS = Object.keys(MOOD_ICON_SETS)
const KEY = 'mood-music:icon-picks'

function Picker() {
  const [picks, setPicks] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) ?? {} } catch { return {} }
  })
  const [copied, setCopied] = useState(false)
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(picks)), [picks])

  const pick = (moodId, set) => setPicks((p) => ({ ...p, [moodId]: set }))
  const pickAll = (set) => setPicks(Object.fromEntries(MOODS.map((m) => [m.id, set])))
  const done = MOODS.every((m) => picks[m.id])
  const summary = MOODS.map((m) => `${m.label}: ${picks[m.id] ?? '-'}`).join(', ')

  return (
    <div className="picker">
      <header className="p-band">
        <h1>감정 아이콘 디자인 선택</h1>
        <p>감정마다 마음에 드는 디자인을 하나씩 눌러 주세요. 한 세트로 통일하려면 열 머리의 "이 세트로 전체 선택"을 누르면 됩니다.</p>
      </header>

      <main className="p-main">
        <div className="p-table" role="grid">
          <div className="p-row p-head">
            <div className="p-cell p-mood" />
            {SETS.map((s) => (
              <div key={s} className="p-cell">
                <strong>{s}. {MOOD_ICON_SETS[s].name}</strong>
                <span>{MOOD_ICON_SETS[s].desc}</span>
                <button type="button" onClick={() => pickAll(s)}>이 세트로 전체 선택</button>
              </div>
            ))}
          </div>
          {MOODS.map((m) => (
            <div key={m.id} className="p-row" style={{ '--c': m.primary }}>
              <div className="p-cell p-mood">
                <span className="swatch" />
                {m.label}
              </div>
              {SETS.map((s) => {
                const on = picks[m.id] === s
                return (
                  <button
                    key={s}
                    type="button"
                    className={`p-cell p-option ${on ? 'on' : ''}`}
                    aria-pressed={on}
                    onClick={() => pick(m.id, s)}
                  >
                    <span className="big"><MoodIcon mood={m.id} set={s} size={72} color={s === 'A' ? undefined : m.primary} /></span>
                    <span className="small">
                      <MoodIcon mood={m.id} set={s} size={44} color={s === 'A' ? undefined : m.primary} />
                      <MoodIcon mood={m.id} set={s} size={24} color={s === 'A' ? undefined : m.primary} />
                    </span>
                    <em>{on ? '✓ 선택됨' : `${s} 선택`}</em>
                  </button>
                )
              })}
            </div>
          ))}
        </div>

        <section className="p-preview">
          <h2>앱 화면 미리보기 (선택한 아이콘)</h2>
          <div className="phone">
            <div className="phone-band">오늘 기분은 어떠세요?</div>
            <div className="phone-grid">
              {MOODS.map((m, i) => (
                <div key={m.id} className={`q ${i === 0 ? 'active' : ''}`} style={{ '--c': m.primary }}>
                  {picks[m.id] ? <MoodIcon mood={m.id} set={picks[m.id]} size={44} color={picks[m.id] === 'A' && i !== 0 ? undefined : m.primary} /> : <span className="q-empty">?</span>}
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="p-foot">
        <span>{summary}</span>
        <button
          type="button"
          disabled={!done}
          onClick={() => navigator.clipboard.writeText(`감정 아이콘 선택 - ${summary}`).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500) })}
        >
          {copied ? '복사됨' : done ? '선택 결과 복사' : '모든 감정을 선택해 주세요'}
        </button>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><Picker /></StrictMode>)
