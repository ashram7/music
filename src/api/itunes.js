const ENDPOINT = 'https://itunes.apple.com/search'
const HANGUL = /[가-힣]/
const KOREAN_GENRES = new Set(['K-Pop', 'Trot'])

// 장르가 K-Pop/트로트이거나 곡·가수·앨범 이름에 한글이 있으면 한국 음악으로 판단
export function isKoreanItem(item) {
  if (KOREAN_GENRES.has(item.primaryGenreName)) return true
  return HANGUL.test(`${item.trackName ?? ''}${item.artistName ?? ''}${item.collectionName ?? ''}`)
}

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
    isKorean: isKoreanItem(item),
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

  // 미리듣기가 있는 곡만
  return (data.results ?? []).filter((item) => item.previewUrl && item.trackId).map(toSong)
}

/**
 * 한국 키워드와 해외 키워드로 동시에 검색한 뒤
 * 한국 음악을 앞쪽에, 해외 음악을 뒤쪽에 배치한다.
 */
export async function searchMoodSongs({ koTerm, term }, { signal, maxKorean = 18, total = 30 } = {}) {
  const [first, globalResult] = await Promise.allSettled([
    searchSongs(koTerm, { limit: 50, signal }),
    searchSongs(term, { limit: 25, signal }),
  ])
  // 요청이 몰려 한국 음악 검색만 실패하면(iTunes 요청 제한) 잠시 후 한 번 더 시도
  let koResult = first
  if (koResult.status === 'rejected' && koResult.reason?.name !== 'AbortError') {
    await new Promise((r) => setTimeout(r, 800))
    ;[koResult] = await Promise.allSettled([searchSongs(koTerm, { limit: 50, signal })])
  }
  if (koResult.reason?.name === 'AbortError') throw koResult.reason
  if (koResult.status === 'rejected' && globalResult.status === 'rejected') throw koResult.reason

  const all = [
    ...(koResult.status === 'fulfilled' ? koResult.value : []),
    ...(globalResult.status === 'fulfilled' ? globalResult.value : []),
  ]
  const seen = new Set()
  const unique = all.filter((s) => !seen.has(s.id) && seen.add(s.id))

  const korean = unique.filter((s) => s.isKorean).slice(0, maxKorean)
  const others = unique.filter((s) => !s.isKorean)
  return [...korean, ...others].slice(0, total)
}

/** 직접 검색: 한국 음악을 앞쪽에 배치 (같은 그룹 안에서는 관련도 순서 유지) */
export async function searchByKeyword(term, { signal } = {}) {
  const songs = await searchSongs(term, { limit: 40, signal })
  const seen = new Set()
  const unique = songs.filter((s) => !seen.has(s.id) && seen.add(s.id))
  return [...unique.filter((s) => s.isKorean), ...unique.filter((s) => !s.isKorean)]
}
