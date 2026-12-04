import { Monitor, Moon, Sun } from 'lucide-react'

export const THEME_OPTIONS = [
  { id: 'light', label: '밝은 모드', icon: Sun },
  { id: 'dark', label: '다크 모드', icon: Moon },
  { id: 'auto', label: '자동', icon: Monitor },
]

export default function ThemeSwitch({ mode, onChange, compact = false }) {
  return (
    <div className={`theme-switch ${compact ? 'compact' : ''}`} role="radiogroup" aria-label="화면 테마">
      {THEME_OPTIONS.map(({ id, label, icon: Icon }) => (
        <button key={id} type="button" role="radio" aria-checked={mode === id} className={mode === id ? 'active' : ''} onClick={() => onChange(id)}>
          <Icon size={compact ? 18 : 22} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </div>
  )
}
