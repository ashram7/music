import { useCallback, useEffect, useRef, useState } from 'react'

const playable = (list) => list.filter((s) => s?.previewUrl)

/**
 * 미리듣기 플레이어 (하나의 Audio를 공유해 한 번에 한 곡만 재생)
 * - 연속 재생: 곡을 누르면 그 곡이 있던 목록이 재생 대기열이 되고, 30초 미리듣기가 끝나면 다음 곡으로 넘어감
 * - 잠금 화면·이어폰 버튼 제어 (Media Session API)
 */
export function useAudioPlayer(volume = 0.7) {
  const audioRef = useRef(null)
  const [queue, setQueue] = useState([])
  const [index, setIndex] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  // 오디오 이벤트 핸들러에서 최신 값을 쓰기 위한 참조
  const live = useRef({ queue, index })
  live.current = { queue, index }

  const loadAndPlay = useCallback((list, i) => {
    const audio = audioRef.current
    const song = list[i]
    if (!audio || !song) return
    audio.src = song.previewUrl
    setQueue(list)
    setIndex(i)
    setProgress(0)
    setPlaying(true)
    audio.play().catch((err) => {
      if (err.name !== 'AbortError') setPlaying(false)
    })
  }, [])

  const next = useCallback(() => {
    const { queue: q, index: i } = live.current
    if (i + 1 < q.length) {
      loadAndPlay(q, i + 1)
    } else {
      // 대기열 끝: 멈추고 마지막 곡은 재생 바에 남겨 둠
      setPlaying(false)
      setProgress(0)
    }
  }, [loadAndPlay])

  const prev = useCallback(() => {
    const audio = audioRef.current
    const { queue: q, index: i } = live.current
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0
    } else if (i > 0) {
      loadAndPlay(q, i - 1)
    } else if (audio) {
      audio.currentTime = 0
    }
  }, [loadAndPlay])

  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'auto'
    audioRef.current = audio
    const onTime = () => setProgress(audio.duration ? audio.currentTime / audio.duration : 0)
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onEnded = () => next()
    // 미리듣기 파일을 못 불러오면 건너뜀
    const onError = () => audio.src && next()
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('error', onError)
    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('error', onError)
    }
  }, [next])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  const current = queue[index] ?? null

  /** 곡 카드의 재생 버튼: 같은 곡이면 일시정지/재개, 다른 곡이면 그 목록을 대기열로 재생 */
  const toggle = useCallback(
    (song, list) => {
      const audio = audioRef.current
      if (!audio) return
      if (current?.id === song.id) {
        if (audio.paused) audio.play().catch(() => {})
        else audio.pause()
        return
      }
      const q = playable(list ?? [song])
      const i = q.findIndex((s) => s.id === song.id)
      if (i < 0) loadAndPlay([song], 0)
      else loadAndPlay(q, i)
    },
    [current, loadAndPlay],
  )

  /** 목록 전체를 처음부터 연속 재생 */
  const playAll = useCallback((list) => {
    const q = playable(list)
    if (q.length) loadAndPlay(q, 0)
  }, [loadAndPlay])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio || !current) return
    if (audio.paused) audio.play().catch(() => {})
    else audio.pause()
  }, [current])

  /** 재생 바 닫기: 정지하고 대기열 비우기 */
  const stop = useCallback(() => {
    audioRef.current?.pause()
    setQueue([])
    setIndex(-1)
    setPlaying(false)
    setProgress(0)
  }, [])

  // 잠금 화면·블루투스 이어폰 제어
  useEffect(() => {
    if (!('mediaSession' in navigator)) return
    const ms = navigator.mediaSession
    ms.metadata = current
      ? new window.MediaMetadata({
          title: current.title,
          artist: current.artist,
          album: current.album ?? '',
          artwork: current.artwork ? [{ src: current.artwork, sizes: '400x400', type: 'image/jpeg' }] : [],
        })
      : null
    const handlers = {
      play: () => audioRef.current?.play().catch(() => {}),
      pause: () => audioRef.current?.pause(),
      nexttrack: next,
      previoustrack: prev,
    }
    for (const [action, fn] of Object.entries(handlers)) {
      try { ms.setActionHandler(action, current ? fn : null) } catch { /* 지원하지 않는 동작 */ }
    }
  }, [current, next, prev])

  return {
    current,
    playing,
    progress,
    // 지금 소리가 나는 곡의 id (곡 카드의 재생/일시정지 아이콘용)
    playingId: playing ? current?.id ?? null : null,
    index,
    total: queue.length,
    hasNext: index + 1 < queue.length,
    upNext: queue[index + 1] ?? null,
    toggle,
    playAll,
    togglePlay,
    next,
    prev,
    stop,
  }
}
