// 로고 시안 01~05 (직접 제작한 SVG 심볼, 48×48)
// color: 메인 색(헤더 위에서는 흰색, 흰 배경에서는 주색) / accent: 포인트 노랑
const MOOD_COLORS = ['#f59f00', '#3b5bab', '#e03131', '#1b7f8e', '#c2417a', '#7a0f22']

/** 01 헤드폰 + 음표 */
function Mark01({ color, accent }) {
  return (
    <>
      <path d="M8 29v-5a16 16 0 0 1 32 0v5" stroke={color} strokeWidth="4" strokeLinecap="round" />
      <rect x="5" y="26" width="9" height="15" rx="3.5" fill={color} />
      <rect x="34" y="26" width="9" height="15" rx="3.5" fill={color} />
      <circle cx="21.5" cy="34.5" r="3.6" fill={accent} />
      <path d="M25 34.5V20.5q5.5 1 5.5 7" stroke={accent} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

/** 02 스마일 이퀄라이저: 막대 높이로 웃는 입, 노란 눈 */
function Mark02({ color, accent }) {
  const tops = [22, 27, 31, 33, 31, 27, 22]
  return (
    <>
      <circle cx="16.5" cy="11" r="3.5" fill={accent} />
      <circle cx="31.5" cy="11" r="3.5" fill={accent} />
      {tops.map((t, i) => (
        <line key={i} x1={6 + i * 6} y1={t} x2={6 + i * 6} y2={42} stroke={color} strokeWidth="3.6" strokeLinecap="round" />
      ))}
    </>
  )
}

/** 03 M 모노그램 + 음표 머리 */
function Mark03({ color, accent }) {
  return (
    <>
      <path d="M7 39V11l17 18 17-18v24" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="36.5" cy="38" rx="6" ry="4.6" transform="rotate(-20 36.5 38)" fill={accent} />
    </>
  )
}

/** 04 말풍선 + 하트: 기분을 이야기하는 음악 */
function Mark04({ color, accent }) {
  return (
    <>
      <path
        d="M11 7h26a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H25l-9 7v-7h-5a7 7 0 0 1-7-7V14a7 7 0 0 1 7-7z"
        stroke={color}
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      <path d="M24 30l-6.8-6.8a4 4 0 0 1 6.8-4.6 4 4 0 0 1 6.8 4.6z" fill={accent} />
    </>
  )
}

/** 05 LP 레코드: 6가지 감정 색 조각 */
function Mark05({ color }) {
  const r = 21
  const seg = (i) => {
    const a0 = (i * 60 - 90) * (Math.PI / 180)
    const a1 = ((i + 1) * 60 - 90) * (Math.PI / 180)
    const p = (a) => `${24 + r * Math.cos(a)} ${24 + r * Math.sin(a)}`
    return `M24 24L${p(a0)}A${r} ${r} 0 0 1 ${p(a1)}z`
  }
  return (
    <>
      {MOOD_COLORS.map((c, i) => <path key={c} d={seg(i)} fill={c} />)}
      <circle cx="24" cy="24" r="15" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="10.5" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="6.5" fill="#fff" />
      <circle cx="24" cy="24" r="2.2" fill="#2b2b2b" />
      <circle cx="24" cy="24" r="21" stroke={color} strokeOpacity="0.9" strokeWidth="1.5" />
    </>
  )
}

export const LOGOS = {
  '01': { name: '헤드폰 노트', desc: '헤드폰 안에 노란 음표. 음악 앱임이 가장 직관적으로 보임', Mark: Mark01, word: 'Mood Music', wordClass: 'w-bold' },
  '02': { name: '스마일 이퀄라이저', desc: '이퀄라이저 막대가 웃는 입, 노란 점이 눈. "기분 + 음악"을 한 번에', Mark: Mark02, word: 'mood music', wordClass: 'w-round' },
  '03': { name: 'M 노트 모노그램', desc: 'M자의 오른쪽 기둥이 음표로 끝남. 단순하고 작은 크기에서도 선명', Mark: Mark03, word: 'MOOD MUSIC', wordClass: 'w-caps' },
  '04': { name: '무드 토크', desc: '말풍선 속 하트. "오늘 기분을 말해 주세요"라는 대화형 느낌', Mark: Mark04, word: '무드뮤직', wordClass: 'w-ko' },
  '05': { name: '무드 레코드', desc: '6가지 감정 색으로 나뉜 LP판. 감정별 색 테마와 연결됨', Mark: Mark05, word: 'Mood·Music', wordClass: 'w-light' },
}

export function LogoMark({ id, size = 32, color = 'currentColor', accent = '#ffc926' }) {
  const { Mark } = LOGOS[id]
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <Mark color={color} accent={accent} />
    </svg>
  )
}
