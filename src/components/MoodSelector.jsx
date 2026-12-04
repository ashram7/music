import { MOODS, MOOD_ICON_SET } from '../data/moods'
import { MoodIcon } from './icons/MoodIcons'

// Figma 홈 퀵메뉴(3열 아이콘 + 라벨) 형태의 감정 선택
export default function MoodSelector({ selected, onSelect, disabled }) {
  return (
    <div className="mood-grid" role="radiogroup" aria-label="기분 선택">
      {MOODS.map((mood) => {
        const active = selected === mood.id
        const set = MOOD_ICON_SET[mood.id]
        // A(라인 페이스)는 평소 회색, 선택 시 감정 색 / B·C는 항상 감정 색
        const color = set === 'A' && !active ? undefined : mood.primary
        return (
          <button
            key={mood.id}
            type="button"
            role="radio"
            aria-checked={active}
            className={`mood-item ${active ? 'active' : ''}`}
            style={{ '--mood': mood.primary }}
            onClick={() => onSelect(mood.id)}
            disabled={disabled}
          >
            <MoodIcon mood={mood.id} set={set} size={44} color={color} />
            <span>{mood.label}</span>
          </button>
        )
      })}
    </div>
  )
}
