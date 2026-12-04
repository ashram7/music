import { LogoMark } from './icons/LogoMarks'

// 로고: 05 무드 레코드 (6가지 감정 색 LP판) + "Mood·Music"
export default function Logo({ size = 30 }) {
  return (
    <span className="brand">
      <LogoMark id="05" size={size} color="#fff" />
      <span className="brand-word">Mood·Music</span>
    </span>
  )
}
