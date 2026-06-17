export default function Loading() {
  return (
    <div className="section" style={{ paddingTop: 40 }}>
      <div className="container">
        <div className="skeleton skeleton--line" style={{ width: 220, height: 36, marginBottom: 8 }} />
        <div className="skeleton skeleton--line" style={{ width: 160, height: 20, marginBottom: 32 }} />
        <div className="show-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="skeleton skeleton--card" />
          ))}
        </div>
      </div>
    </div>
  )
}
