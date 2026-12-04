export default function AlbumGrid({ albums, onOpen }) {
  return (
    <div className="album-grid">
      {albums.map((a) => (
        <button key={a.id} type="button" className="album-card" onClick={() => onOpen(a)}>
          <img src={a.artwork} alt="" loading="lazy" />
          <strong title={a.name}>{a.name}</strong>
          <span>{[a.year, a.trackCount && `${a.trackCount}곡`].filter(Boolean).join(' · ')}</span>
        </button>
      ))}
    </div>
  )
}
