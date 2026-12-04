import { MOODS } from '../data/moods'

export default function MoodSelector({ selected, onSelect, disabled }) {
  return (
    <div className="mood-selector" role="radiogroup" aria-label="기분 선택">
      {MOODS.map((mood) => (
        <button
          key={mood.id}
          type="button"
          role="radio"
          aria-checked={selected === mood.id}
          className={`mood-btn ${selected === mood.id ? 'active' : ''}`}
          onClick={() => onSelect(mood.id)}
          disabled={disabled}
        >
          <span className="mood-emoji" aria-hidden="true">{mood.emoji}</span>
          <span>{mood.label}</span>
        </button>
      ))}
    </div>
  )
}
