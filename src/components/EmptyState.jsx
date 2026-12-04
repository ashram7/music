export default function EmptyState({ icon: Icon, title, desc, children }) {
  return (
    <div className="empty">
      {Icon && <Icon size={44} strokeWidth={1.5} className="empty-icon" aria-hidden="true" />}
      <p className="empty-title">{title}</p>
      {desc && <p className="empty-desc">{desc}</p>}
      {children}
    </div>
  )
}
