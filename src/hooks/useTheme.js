import { useEffect, useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

const query = () => window.matchMedia('(prefers-color-scheme: dark)')

/** 화면 테마: 'light' | 'dark' | 'auto'(시스템 설정 따름). html[data-theme]에 적용 */
export function useTheme() {
  const [mode, setMode] = useLocalStorage('mood-music:theme', 'auto')
  const [systemDark, setSystemDark] = useState(() => query().matches)

  useEffect(() => {
    const mq = query()
    const onChange = (e) => setSystemDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const resolved = mode === 'auto' ? (systemDark ? 'dark' : 'light') : mode

  useEffect(() => {
    document.documentElement.dataset.theme = resolved
  }, [resolved])

  return { mode, setMode, resolved }
}
