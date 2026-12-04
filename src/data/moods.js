// 감정별 검색 키워드와 배경 테마
export const MOODS = [
  {
    id: 'happy',
    label: '행복해요',
    emoji: '😊',
    terms: ['happy', 'sunshine pop', 'feel good', 'k-pop dance', 'good vibes'],
    colors: ['#ffd86f', '#fc6262'],
    accent: '#ff7a45',
  },
  {
    id: 'sad',
    label: '슬퍼요',
    emoji: '😢',
    terms: ['sad ballad', 'heartbreak', '발라드', 'rainy day', 'lonely'],
    colors: ['#4b6cb7', '#182848'],
    accent: '#8fb3ff',
  },
  {
    id: 'energetic',
    label: '신나요',
    emoji: '🔥',
    terms: ['workout', 'edm', 'party', 'rock anthem', 'hip hop'],
    colors: ['#f12711', '#f5af19'],
    accent: '#ffdd00',
  },
  {
    id: 'calm',
    label: '평온해요',
    emoji: '🌿',
    terms: ['acoustic chill', 'lofi', 'piano relax', 'ambient', 'jazz cafe'],
    colors: ['#43cea2', '#185a9d'],
    accent: '#a8ffdf',
  },
  {
    id: 'romantic',
    label: '설레요',
    emoji: '💗',
    terms: ['love song', 'romantic', 'r&b love', '사랑', 'wedding'],
    colors: ['#ff9a9e', '#a18cd1'],
    accent: '#ff5c8a',
  },
  {
    id: 'angry',
    label: '화나요',
    emoji: '😤',
    terms: ['metal', 'punk rock', 'hard rock', 'rage', 'heavy'],
    colors: ['#3a0000', '#c31432'],
    accent: '#ff4d4d',
  },
]

export const DEFAULT_THEME = {
  colors: ['#232526', '#414345'],
  accent: '#a78bfa',
}
