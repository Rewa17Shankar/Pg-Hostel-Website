import { useApp } from "../context/AppContext";
import { I } from "../components/ui/Icons";

export default function PricingPage() {
  const { pricing, setPage } = useApp();
  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Transparent Pricing</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Simple, Honest Plans</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)', maxWidth: 480, margin: '0 auto' }}>No hidden charges. No surprises. Just great living at the right price.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {[
              { key: 'shared', label: 'Shared', sub: 'Best for students' },
              { key: 'private', label: 'Private', sub: 'Best for professionals', featured: true },
              { key: 'suite', label: 'Suite', sub: 'Best for long stays' },
            ].map(({ key, label, sub, featured }) => {
              const plan = pricing[key];
              return (
                <div key={key} className={`price-card ${featured ? 'featured' : ''}`}>
                  <div style={{ fontFamily: 'Playfair Display', fontSize: 26, marginBottom: 6 }}>{label}</div>
                  <div style={{ fontSize: 13, color: 'var(--warm-gray)', marginBottom: 28 }}>{sub}</div>
                  <div style={{ marginBottom: 28 }}>
                    <span style={{ fontFamily: 'Playfair Display', fontSize: 52, fontWeight: 700, color: featured ? 'var(--sage-dark)' : 'var(--charcoal)' }}>₹{plan.price.toLocaleString()}</span>
                    <span style={{ fontSize: 14, color: 'var(--warm-gray)' }}>/month</span>
                  </div>
                  <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '0 0 24px' }} />
                  <div style={{ marginBottom: 32 }}>
                    {plan.features.map(f => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', fontSize: 14, color: 'var(--charcoal)' }}>
                        <span style={{ color: 'var(--sage-dark)', flexShrink: 0 }}><I n="check" s={16} /></span> {f}
                      </div>
                    ))}
                  </div>
                  <button
                    className={featured ? 'btn-primary' : 'btn-outline'}
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => setPage('contact')}
                  >Get Started</button>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 56, padding: 40, background: 'var(--sand)', borderRadius: 24, textAlign: 'center' }}>
            <h3 style={{ fontFamily: 'Playfair Display', fontSize: 28, marginBottom: 16 }}>Security Deposit</h3>
            <p style={{ color: 'var(--warm-gray)', fontSize: 15, lineHeight: 1.8 }}>A refundable security deposit of <strong>2 months' rent</strong> is required at the time of joining. Returned within 15 working days of vacating.</p>
          </div>
        </div>
      </section>
    </div>
  );
}