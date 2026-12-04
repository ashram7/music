// 감정별 검색 키워드와 배경 테마
export const MOODS = [
  {
    id: 'happy',
    label: '행복해요',
    emoji: '😊',
    // 한국 음악 키워드 (우선 노출)
    koTerms: ['케이팝', 'k-pop', 'k-pop girl group', 'k-pop summer', 'k-pop happy'],
    // 해외 음악 키워드
    terms: ['happy', 'sunshine pop', 'feel good', 'good vibes', 'summer hits'],
    colors: ['#ffd86f', '#fc6262'],
    accent: '#ff7a45',
  },
  {
    id: 'sad',
    label: '슬퍼요',
    emoji: '😢',
    // 한국 음악 키워드 (우선 노출)
    koTerms: ['k-pop ballad', 'korean ballad', '그리움', '이별'],
    // 해외 음악 키워드
    terms: ['sad ballad', 'heartbreak', 'rainy day', 'lonely'],
    colors: ['#4b6cb7', '#182848'],
    accent: '#8fb3ff',
  },
  {
    id: 'energetic',
    label: '신나요',
    emoji: '🔥',
    // 한국 음악 키워드 (우선 노출)
    koTerms: ['k-pop edm', 'k-pop girl group', 'k-pop boy group', 'k-hip hop'],
    // 해외 음악 키워드
    terms: ['workout', 'edm', 'party', 'rock anthem', 'hip hop'],
    colors: ['#f12711', '#f5af19'],
    accent: '#ffdd00',
  },
  {
    id: 'calm',
    label: '평온해요',
    emoji: '🌿',
    // 한국 음악 키워드 (우선 노출)
    koTerms: ['k-pop ost', 'k-pop acoustic', 'k-r&b', 'k-indie', 'korean indie'],
    // 해외 음악 키워드
    terms: ['acoustic chill', 'lofi', 'piano relax', 'ambient', 'jazz cafe'],
    colors: ['#43cea2', '#185a9d'],
    accent: '#a8ffdf',
  },
  {
    id: 'romantic',
    label: '설레요',
    emoji: '💗',
    // 한국 음악 키워드 (우선 노출)
    koTerms: ['고백', '사랑', '설렘', 'korean love song', 'k-pop love'],
    // 해외 음악 키워드
    terms: ['love song', 'romantic', 'r&b love', 'wedding'],
    colors: ['#ff9a9e', '#a18cd1'],
    accent: '#ff5c8a',
  },
  {
    id: 'angry',
    label: '화나요',
    emoji: '😤',
    // 한국 음악 키워드 (우선 노출)
    koTerms: ['k-hip hop', 'k-pop girl crush', 'korean rap', 'korean rock', 'k-rock'],
    // 해외 음악 키워드
    terms: ['metal', 'punk rock', 'hard rock', 'rage', 'heavy'],
    colors: ['#3a0000', '#c31432'],
    accent: '#ff4d4d',
  },
]

export const DEFAULT_THEME = {
  colors: ['#232526', '#414345'],
  accent: '#a78bfa',
}
