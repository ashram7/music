import { useCallback, useEffect, useRef, useState } from 'react'

// 한 번에 한 곡만 재생되도록 하나의 Audio 객체를 공유
export function useAudioPlayer() {
  const audioRef = useRef(null)
  const [playingId, setPlayingId] = useState(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const audio = new Audio()
    audio.volume = 0.7
    audioRef.current = audio
    const onTime = () => setProgress(audio.duration ? audio.currentTime / audio.duration : 0)
    const onEnd = () => {
      setPlayingId(null)
      setProgress(0)
    }
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('ended', onEnd)
    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('ended', onEnd)
    }
  }, [])

  const toggle = useCallback(
    (song) => {
      const audio = audioRef.current
      if (!audio) return
      if (playingId === song.id) {
        audio.pause()
        setPlayingId(null)
        return
      }
      audio.src = song.previewUrl
      setProgress(0)
      audio.play().catch(() => setPlayingId(null))
      setPlayingId(song.id)
    },
    [playingId],
  )

  const stop = useCallback(() => {
    audioRef.current?.pause()
    setPlayingId(null)
    setProgress(0)
  }, [])

  return { playingId, progress, toggle, stop }
}
