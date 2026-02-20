import { I } from "../components/ui/Icons";
import { AMENITIES_LIST } from "../data/amenities";

export default function AmenitiesPage() {
  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">What We Offer</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>World-Class Amenities</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)', maxWidth: 480, margin: '0 auto', lineHeight: 1.8 }}>Everything you need to live comfortably, work productively, and connect meaningfully.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {AMENITIES_LIST.map(a => (
              <div key={a.title} className="card" style={{ padding: 32, transition: 'all 0.3s' }}>
                <div style={{ fontSize: 44, marginBottom: 20 }}>{a.icon}</div>
                <h3 style={{ fontFamily: 'Playfair Display', fontSize: 22, marginBottom: 12 }}>{a.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--warm-gray)', lineHeight: 1.8 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--charcoal)', padding: '64px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: 40, color: 'white', marginBottom: 20 }}>Everything Under One Roof</h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16, marginBottom: 40 }}>Unlike traditional PGs, GreenNest offers a complete living ecosystem.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
            {['No hidden charges', 'Bills included', 'Maintenance on call', 'Pest-free guarantee'].map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'white', fontSize: 15 }}>
                <span style={{ color: 'var(--sage-light)' }}><I n="check" s={20} /></span> {f}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}