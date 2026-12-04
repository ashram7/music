const ENDPOINT = 'https://itunes.apple.com/search'

function toSong(item) {
  return {
    id: item.trackId,
    title: item.trackName,
    artist: item.artistName,
    album: item.collectionName,
    // 100x100 썸네일을 고해상도로 교체
    artwork: item.artworkUrl100?.replace('100x100bb', '400x400bb'),
    previewUrl: item.previewUrl,
    trackUrl: item.trackViewUrl,
    genre: item.primaryGenreName,
  }
}

// CORS가 막히는 환경을 위한 JSONP 대체 경로
function jsonp(url) {
  return new Promise((resolve, reject) => {
    const cb = `__itunes_cb_${Date.now()}_${Math.floor(Math.random() * 1e6)}`
    const script = document.createElement('script')
    const cleanup = () => {
      delete window[cb]
      script.remove()
    }
    const timer = setTimeout(() => {
      cleanup()
      reject(new Error('요청 시간이 초과되었습니다.'))
    }, 10000)
    window[cb] = (data) => {
      clearTimeout(timer)
      cleanup()
      resolve(data)
    }
    script.onerror = () => {
      clearTimeout(timer)
      cleanup()
      reject(new Error('네트워크 오류가 발생했습니다.'))
    }
    script.src = `${url}&callback=${cb}`
    document.body.appendChild(script)
  })
}

export async function searchSongs(term, { limit = 24, signal } = {}) {
  const params = new URLSearchParams({
    term,
    media: 'music',
    entity: 'song',
    limit: String(limit),
    // 한국(KR) 스토어는 음악 검색 결과가 0건이라 US 스토어 사용 (한글 검색어도 지원)
    country: 'US',
  })
  const url = `${ENDPOINT}?${params}`

  let data
  try {
    const res = await fetch(url, { signal })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    data = await res.json()
  } catch (err) {
    if (err.name === 'AbortError') throw err
    data = await jsonp(url)
  }

  // 미리듣기가 있는 곡만, 중복 제거
  const seen = new Set()
  return (data.results ?? [])
    .filter((item) => item.previewUrl && item.trackId && !seen.has(item.trackId) && seen.add(item.trackId))
    .map(toSong)
}
