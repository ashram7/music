// 감정별 검색 키워드와 테마 색상
export const MOODS = [
  {
    id: 'happy',
    label: '행복해요',
    // 한국 음악 키워드 (우선 노출)
    koTerms: ['케이팝', 'k-pop', 'k-pop girl group', 'k-pop summer', 'k-pop happy'],
    // 해외 음악 키워드
    terms: ['happy', 'sunshine pop', 'feel good', 'good vibes', 'summer hits'],
    // 상단 띠 그라데이션 / 주색(버튼·활성 탭·아이콘)
    band: ['#f59f00', '#f76707'],
    primary: '#e8590c',
  },
  {
    id: 'sad',
    label: '슬퍼요',
    // 한국 음악 키워드 (우선 노출)
    koTerms: ['k-pop ballad', 'korean ballad', '그리움', '이별'],
    // 해외 음악 키워드
    terms: ['sad ballad', 'heartbreak', 'rainy day', 'lonely'],
    // 상단 띠 그라데이션 / 주색(버튼·활성 탭·아이콘)
    band: ['#4b6cb7', '#182848'],
    primary: '#3b5bab',
  },
  {
    id: 'energetic',
    label: '신나요',
    // 한국 음악 키워드 (우선 노출)
    koTerms: ['k-pop edm', 'k-pop girl group', 'k-pop boy group', 'k-hip hop'],
    // 해외 음악 키워드
    terms: ['workout', 'edm', 'party', 'rock anthem', 'hip hop'],
    // 상단 띠 그라데이션 / 주색(버튼·활성 탭·아이콘)
    band: ['#f03e3e', '#f76707'],
    primary: '#d9300f',
  },
  {
    id: 'calm',
    label: '평온해요',
    // 한국 음악 키워드 (우선 노출)
    koTerms: ['k-pop ost', 'k-pop acoustic', 'k-r&b', 'k-indie', 'korean indie'],
    // 해외 음악 키워드
    terms: ['acoustic chill', 'lofi', 'piano relax', 'ambient', 'jazz cafe'],
    // 상단 띠 그라데이션 / 주색(버튼·활성 탭·아이콘)
    band: ['#0ca678', '#1864ab'],
    primary: '#1b7f8e',
  },
  {
    id: 'romantic',
    label: '설레요',
    // 한국 음악 키워드 (우선 노출)
    koTerms: ['고백', '사랑', '설렘', 'korean love song', 'k-pop love'],
    // 해외 음악 키워드
    terms: ['love song', 'romantic', 'r&b love', 'wedding'],
    // 상단 띠 그라데이션 / 주색(버튼·활성 탭·아이콘)
    band: ['#e64980', '#ae3ec9'],
    primary: '#c2417a',
  },
  {
    id: 'angry',
    label: '화나요',
    // 한국 음악 키워드 (우선 노출)
    koTerms: ['k-hip hop', 'k-pop girl crush', 'korean rap', 'korean rock', 'k-rock'],
    // 해외 음악 키워드
    terms: ['metal', 'punk rock', 'hard rock', 'rage', 'heavy'],
    // 상단 띠 그라데이션 / 주색(버튼·활성 탭·아이콘)
    band: ['#3a0000', '#c31432'],
    primary: '#b3122e',
  },
]

// 감정 선택 전 기본 테마: 오렌지
export const DEFAULT_THEME = {
  band: ['#f76707', '#d9480f'],
  primary: '#e8610f',
}

// 감정 아이콘 디자인 (components/icons/MoodIcons.jsx의 A/B/C 세트)
// 2026-12-04 icon-picker.html에서 전체 C(상징 듀오톤)로 확정
export const MOOD_ICON_SET = {
  happy: 'C',
  sad: 'C',
  energetic: 'C',
  calm: 'C',
  romantic: 'C',
  angry: 'C',
}
