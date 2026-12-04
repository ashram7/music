// 감정 아이콘 디자인 후보 3종 (각 감정별 직접 그린 SVG, 48×48)
//  A. 라인 페이스  — 회색 선 얼굴 + 노란 포인트 원 (Figma 퀵메뉴 아이콘 스타일)
//  B. 컬러 캐릭터  — 감정 색으로 채운 동그란 얼굴 + 흰 이목구비 (플랫)
//  C. 상징 듀오톤  — 해·비구름·번개·나뭇잎·하트·불꽃 (감정 색 선 + 옅은 면)

const ACCENT = '#ffc926'

// 얼굴 이목구비: 중심 (24, 24) 기준. 선 색은 부모의 stroke를 따름
const FACE = {
  happy: (
    <>
      <path d="M15.5 21.5q2.5-3.5 5 0M27.5 21.5q2.5-3.5 5 0" />
      <path d="M16 28.5q8 8 16 0" />
    </>
  ),
  sad: (
    <>
      <path d="M15.5 19.5l4.5-2M32.5 19.5l-4.5-2" />
      <circle cx="18" cy="23.5" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="30" cy="23.5" r="1.6" fill="currentColor" stroke="none" />
      <path d="M18 33.5q6-5 12 0" />
    </>
  ),
  energetic: (
    <>
      <path d="M15.5 18.5l4.5 3-4.5 3M32.5 18.5l-4.5 3 4.5 3" />
      <path d="M15.5 28h17q0 8.5-8.5 8.5t-8.5-8.5z" />
    </>
  ),
  calm: (
    <>
      <path d="M15.5 22.5q2.5 3 5 0M27.5 22.5q2.5 3 5 0" />
      <path d="M19.5 30.5q4.5 3 9 0" />
    </>
  ),
  romantic: (
    <>
      <path d="M18 25.5l-3.2-3.2a1.9 1.9 0 0 1 3.2-2.2 1.9 1.9 0 0 1 3.2 2.2zM30 25.5l-3.2-3.2a1.9 1.9 0 0 1 3.2-2.2 1.9 1.9 0 0 1 3.2 2.2z" fill="currentColor" />
      <path d="M18 30q6 5.5 12 0" />
    </>
  ),
  angry: (
    <>
      <path d="M14.5 18l6 3M33.5 18l-6 3" />
      <circle cx="18" cy="24.5" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="30" cy="24.5" r="1.6" fill="currentColor" stroke="none" />
      <path d="M17.5 33.5q3-2.5 6.5 0t6.5 0" />
    </>
  ),
}

/** A. 라인 페이스: 회색 선 + 노란 포인트 */
function LineFace({ mood, size, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="36" cy="11" r="7" fill={ACCENT} />
      <g stroke={color ?? 'currentColor'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ color: color ?? 'currentColor' }}>
        <circle cx="24" cy="26" r="17" />
        <g transform="translate(0 2)">{FACE[mood]}</g>
      </g>
    </svg>
  )
}

/** B. 컬러 캐릭터: 감정 색 원 + 흰 이목구비 */
function ColorFace({ mood, size, color }) {
  const cheeks = mood === 'happy' || mood === 'romantic'
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill={color} />
      <ellipse cx="17" cy="11.5" rx="5" ry="3" fill="#fff" fillOpacity="0.28" transform="rotate(-28 17 11.5)" />
      {cheeks && (
        <>
          <ellipse cx="12.5" cy="29" rx="3" ry="2" fill="#fff" fillOpacity="0.35" />
          <ellipse cx="35.5" cy="29" rx="3" ry="2" fill="#fff" fillOpacity="0.35" />
        </>
      )}
      <g stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#fff' }}>
        {FACE[mood]}
      </g>
    </svg>
  )
}

const SYMBOL = {
  happy: (
    <>
      <circle cx="24" cy="24" r="8.5" fill="currentColor" fillOpacity="0.2" />
      <path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.6 10.6l3.5 3.5M33.9 33.9l3.5 3.5M10.6 37.4l3.5-3.5M33.9 14.1l3.5-3.5" />
    </>
  ),
  sad: (
    <>
      <path d="M14 30a7.5 7.5 0 0 1-.6-15A10 10 0 0 1 32.6 15a7.5 7.5 0 0 1 1.4 15z" fill="currentColor" fillOpacity="0.2" />
      <path d="M17 35l-2 5M25 35l-2 5M33 35l-2 5" />
    </>
  ),
  energetic: <path d="M27 4L11 27h11l-3 17 18-24H26l3-16z" fill="currentColor" fillOpacity="0.2" />,
  calm: (
    <>
      <path d="M9 39C9 21 20 9 39 9c0 19-12 30-30 30z" fill="currentColor" fillOpacity="0.2" />
      <path d="M9 39L28 20M18 30v-7M23 25h7" />
    </>
  ),
  romantic: (
    <>
      <path d="M24 41L9.5 26.5A9 9 0 0 1 24 15a9 9 0 0 1 14.5 11.5z" fill="currentColor" fillOpacity="0.2" />
      <path d="M39 5v6M36 8h6" />
    </>
  ),
  angry: (
    <>
      <path d="M24 43c-8 0-13.5-5.5-13-13 .5-6.5 6-9.5 6.5-17.5 5.5 3 9 8 9 13 2-1.5 3.5-4 3.5-7.5 5 4 8 9 7.5 14.5-.5 6.5-5.5 10.5-13.5 10.5z" fill="currentColor" fillOpacity="0.2" />
      <path d="M24 43c-3.5 0-6-2.5-5.5-6 .5-3 3-4.5 3.5-8 3 2 5.5 4.5 5.5 8 0 3.5-1.5 6-3.5 6z" />
    </>
  ),
}

/** C. 상징 듀오톤: 감정 색 선 + 옅은 면 */
function Symbol({ mood, size, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <g stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
        {SYMBOL[mood]}
      </g>
    </svg>
  )
}

export const MOOD_ICON_SETS = {
  A: { name: '라인 페이스', desc: '회색 선 얼굴 + 노란 포인트 (Figma 퀵메뉴 스타일)', Component: LineFace },
  B: { name: '컬러 캐릭터', desc: '감정 색으로 채운 동그란 얼굴 (플랫, 친근함)', Component: ColorFace },
  C: { name: '상징 듀오톤', desc: '해·비구름·번개·나뭇잎·하트·불꽃 (얼굴 없이 상징)', Component: Symbol },
}

/**
 * 감정 아이콘. set: 'A' | 'B' | 'C'
 * color: 감정 주색. A(라인 페이스)는 기본 회색(currentColor)이고, 활성 상태에서만 color를 넘겨 감정 색으로 표시
 */
export function MoodIcon({ mood, set = 'A', size = 44, color }) {
  const { Component } = MOOD_ICON_SETS[set] ?? MOOD_ICON_SETS.A
  return <Component mood={mood} size={size} color={color} />
}
