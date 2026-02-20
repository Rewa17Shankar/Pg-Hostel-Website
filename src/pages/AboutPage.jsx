export default function AboutPage() {
  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Our Story</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>About GreenNest</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)', maxWidth: 540, margin: '0 auto', lineHeight: 1.8 }}>A co-living community born from the belief that everyone deserves a beautiful, affordable, and supportive place to call home.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 60, alignItems: 'center' }}>
            <div>
              <img src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=700&q=80" alt="About" style={{ width: '100%', borderRadius: 24, boxShadow: 'var(--shadow-lg)' }} />
            </div>
            <div>
              <div className="section-tag">Since 2018</div>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(28px, 4vw, 42px)', marginBottom: 20 }}>Built with Love,<br/>Grown by Community</h2>
              <p style={{ fontSize: 15, color: 'var(--warm-gray)', lineHeight: 1.9, marginBottom: 20 }}>GreenNest was founded by a group of architects and community builders who were frustrated with the impersonal, uncomfortable PG options available in Bengaluru.</p>
              <p style={{ fontSize: 15, color: 'var(--warm-gray)', lineHeight: 1.9, marginBottom: 32 }}>We set out to create spaces that combine the best of hotel-grade facilities with the warmth of a close-knit community — places where residents don't just live, they thrive.</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {[['6+', 'Years of Excellence'], ['200+', 'Happy Residents'], ['98%', 'Occupancy Rate'], ['4.8★', 'Average Rating']].map(([n, l]) => (
                  <div key={l} style={{ padding: 18, background: 'var(--sand)', borderRadius: 16 }}>
                    <div style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(24px, 3vw, 32px)', color: 'var(--sage-dark)', marginBottom: 4 }}>{n}</div>
                    <div style={{ fontSize: 13, color: 'var(--warm-gray)', fontWeight: 500 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--sand)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(28px, 4vw, 42px)' }}>Meet the Team</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20 }}>
            {[
              { name: 'Arjun Menon', role: 'Founder & Visionary', emoji: '👨‍💼' },
              { name: 'Priya Raghavan', role: 'Operations Head', emoji: '👩‍💼' },
              { name: 'Suresh Kumar', role: 'Facility Manager', emoji: '🧑‍🔧' },
              { name: 'Kavya Iyer', role: 'Community Manager', emoji: '👩‍🤝‍👩' },
            ].map(m => (
              <div key={m.name} style={{ textAlign: 'center', padding: 24, background: 'white', borderRadius: 20, boxShadow: 'var(--shadow)' }}>
                <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--sage-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, margin: '0 auto 14px' }}>{m.emoji}</div>
                <div style={{ fontFamily: 'Playfair Display', fontSize: 17, marginBottom: 4 }}>{m.name}</div>
                <div style={{ fontSize: 13, color: 'var(--warm-gray)' }}>{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}