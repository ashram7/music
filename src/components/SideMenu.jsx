import { useEffect, useRef } from 'react'
import { ChevronRight, X } from 'lucide-react'
import Logo from './Logo'
import { MOODS, MOOD_ICON_SET } from '../data/moods'
import { MoodIcon } from './icons/MoodIcons'
import ThemeSwitch from './ThemeSwitch'

// 햄버거 메뉴: 오른쪽에서 열리는 서랍
export default function SideMenu({ open, onClose, tabs, tab, onTab, moodId, onMood, favoritesCount, themeMode, onTheme }) {
  const closeRef = useRef(null)
  const lastFocus = useRef(null)

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lastFocus.current?.focus?.()
    }
  }, [open, onClose])

  const go = (fn) => () => {
    fn()
    onClose()
  }

  return (
    <div className={`drawer-root ${open ? 'open' : ''}`} aria-hidden={!open} inert={!open}>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside id="side-menu" className="drawer" role="dialog" aria-modal="true" aria-label="전체 메뉴">
        <div className="drawer-head">
          <span className="drawer-logo">
            <Logo size={28} />
          </span>
          <button ref={closeRef} type="button" className="icon-btn-light" onClick={onClose} aria-label="메뉴 닫기">
            <X size={24} />
          </button>
        </div>

        <div className="drawer-body">
          <ul className="drawer-list">
            {tabs.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <button type="button" className={tab === id ? 'active' : ''} aria-current={tab === id ? 'page' : undefined} onClick={go(() => onTab(id))}>
                  <Icon size={22} filled={tab === id} aria-hidden="true" />
                  <span>{label}</span>
                  {id === 'library' && favoritesCount > 0 && <em className="count">{favoritesCount}</em>}
                  <ChevronRight size={16} className="chev" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          <p className="drawer-label">기분으로 바로 듣기</p>
          <div className="drawer-moods">
            {MOODS.map((m) => (
              <button key={m.id} type="button" className={moodId === m.id ? 'active' : ''} style={{ '--mood': m.primary }} onClick={go(() => onMood(m.id))}>
                <MoodIcon mood={m.id} set={MOOD_ICON_SET[m.id]} size={28} color={m.primary} />
                <span>{m.label}</span>
              </button>
            ))}
          </div>

          <p className="drawer-label">화면 테마</p>
          <ThemeSwitch mode={themeMode} onChange={onTheme} compact />
        </div>

        <p className="drawer-foot">음악 데이터: iTunes Search API · 미리듣기 30초</p>
      </aside>
    </div>
  )
}
