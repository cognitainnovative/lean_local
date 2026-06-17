export default function Loading() {
  return (
    <div className="page-loading">
      <div className="hero hero--skeleton">
        <div className="container">
          <div className="skeleton skeleton--pill" style={{ width: 180, height: 32 }} />
          <div className="skeleton skeleton--line" style={{ width: '60%', height: 52, marginTop: 24 }} />
          <div className="skeleton skeleton--line" style={{ width: '40%', height: 52, marginTop: 8 }} />
          <div className="skeleton skeleton--line" style={{ width: '70%', height: 20, marginTop: 20 }} />
          <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
            <div className="skeleton skeleton--pill" style={{ width: 180, height: 48 }} />
            <div className="skeleton skeleton--pill" style={{ width: 180, height: 48 }} />
          </div>
        </div>
      </div>
      <div className="section">
        <div className="container">
          <div className="skeleton skeleton--line" style={{ width: 200, height: 32, marginBottom: 24 }} />
          <div className="show-grid">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton skeleton--card" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
