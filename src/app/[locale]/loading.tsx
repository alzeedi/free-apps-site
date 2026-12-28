export default function Loading() {
  return (
    <section aria-busy="true" aria-label="loading">
      <div className="skeleton" style={{ minHeight: 220, marginBottom: 22 }}>
        <div className="sk-line" style={{ width: "38%", height: 30 }} />
        <div className="sk-line" style={{ width: "62%" }} />
        <div className="sk-line" style={{ width: "48%" }} />
      </div>
      <div className="grid">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div className="skeleton" key={i}>
            <div className="sk-icon" />
            <div className="sk-line" style={{ width: "72%" }} />
            <div className="sk-line" style={{ width: "52%" }} />
            <div className="sk-line" style={{ width: "88%" }} />
            <div className="sk-line" style={{ width: "40%", height: 38, borderRadius: 12 }} />
          </div>
        ))}
      </div>
    </section>
  );
}
