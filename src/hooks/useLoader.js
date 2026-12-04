import { useEffect, useState } from 'react'

/** key가 바뀔 때마다 load(signal)을 실행해 { data, status, error }를 돌려줌 */
export function useLoader(load, key) {
  const [state, setState] = useState({ data: null, status: 'loading', error: '' })
  useEffect(() => {
    const controller = new AbortController()
    setState({ data: null, status: 'loading', error: '' })
    load(controller.signal)
      .then((data) => setState({ data, status: 'done', error: '' }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ data: null, status: 'error', error: err.message || '불러오지 못했어요.' })
      })
    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return state
}
