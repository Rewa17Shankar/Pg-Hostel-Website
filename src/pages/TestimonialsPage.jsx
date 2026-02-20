import { TESTIMONIALS } from "../data/testimonials";

export default function TestimonialsPage() {
  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Resident Stories</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Testimonials</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)' }}>Hear from the people who call GreenNest home.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="card" style={{ padding: 32 }}>
                <div className="stars" style={{ fontSize: 20, marginBottom: 18 }}>{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</div>
                <p style={{ fontFamily: 'Playfair Display', fontSize: 17, lineHeight: 1.7, color: 'var(--charcoal)', marginBottom: 24, fontStyle: 'italic' }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
                  <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--sage-dark)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Playfair Display', fontSize: 20, fontWeight: 700, flexShrink: 0 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--warm-gray)', marginTop: 2 }}>{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 64, background: 'var(--sand)', borderRadius: 24, padding: 48, textAlign: 'center' }}>
            <div style={{ fontFamily: 'Playfair Display', fontSize: 52, color: 'var(--sage-dark)', marginBottom: 12, fontStyle: 'italic' }}>4.8/5</div>
            <div className="stars" style={{ fontSize: 28, marginBottom: 16 }}>★★★★★</div>
            <p style={{ color: 'var(--warm-gray)', fontSize: 16 }}>Based on 200+ verified resident reviews</p>
          </div>
        </div>
      </section>
    </div>
  );
}