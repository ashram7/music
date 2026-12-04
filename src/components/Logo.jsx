import { LogoMark } from './icons/LogoMarks'

// 로고: 01 헤드폰 노트 (헤드폰 + 노란 음표) + "Mood Music"
export default function Logo({ size = 30 }) {
  return (
    <span className="brand">
      <LogoMark id="01" size={size} color="#fff" />
      <span className="brand-word">Mood Music</span>
    </span>
  )
}
