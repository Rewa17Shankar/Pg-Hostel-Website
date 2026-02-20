import { useApp } from "../context/AppContext";
import RoomCard from "../components/ui/RoomCard";
import { TESTIMONIALS } from "../data/testimonials";

export default function HomePage() {
  const { setPage, rooms } = useApp();

  return (
    <div>
      {/* Hero */}
      <section style={{ position: 'relative', minHeight: '92vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <img src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1600&q=80" alt="Hero"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(28,28,26,0.75) 0%, rgba(28,28,26,0.35) 100%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, padding: '80px 24px' }}>
          <div style={{ maxWidth: 640 }}>
            <div className="hero-badge fade-up">
              <span className="dot" /> Premium Co-Living Spaces · Bengaluru
            </div>
            <h1 className="fade-up-2" style={{ fontSize: 'clamp(40px, 6vw, 76px)', fontWeight: 700, color: 'white', lineHeight: 1.1, marginBottom: 24 }}>
              Your Perfect<br />
              <span style={{ color: 'var(--sage-light)', fontStyle: 'italic' }}>Home Away</span><br />
              From Home
            </h1>
            <p className="fade-up-3" style={{ fontSize: 17, color: 'rgba(255,255,255,0.8)', lineHeight: 1.8, marginBottom: 40, maxWidth: 500 }}>
              Thoughtfully designed PG accommodations with modern amenities, warm community vibes, and unbeatable value.
            </p>
            <div className="hero-btns fade-up-3" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <button className="btn-primary" onClick={() => setPage('rooms')} style={{ fontSize: 15, padding: '15px 36px' }}>
                Explore Rooms →
              </button>
              <button onClick={() => setPage('contact')} style={{ padding: '15px 36px', border: '2px solid rgba(255,255,255,0.5)', borderRadius: 50, color: 'white', fontSize: 15, fontWeight: 500, transition: 'all 0.3s', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = 'var(--charcoal)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; }}
              >Book a Visit</button>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-around', padding: '20px 24px', flexWrap: 'wrap', gap: 12 }}>
            {[['200+', 'Happy Residents'], ['4', 'Room Types'], ['100 Mbps', 'WiFi Speed'], ['24/7', 'Security']].map(([n, l]) => (
              <div key={l} style={{ textAlign: 'center', color: 'white', minWidth: 80 }}>
                <div style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 700 }}>{n}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', letterSpacing: 0.5 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ background: 'var(--sand)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div className="section-tag">Why GreenNest</div>
            <h2 className="section-title">Living, Reimagined</h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>We've thought of everything so you can focus on what matters — your work, your growth, your life.</p>
          </div>
          <div className="grid-4">
            {[
              { icon: '🌿', title: 'Eco-Conscious', desc: 'Solar panels, composting, and plastic-free initiatives for a sustainable community.' },
              { icon: '🤝', title: 'Community First', desc: 'Regular events, skill shares, and social activities to help you build real connections.' },
              { icon: '🔒', title: 'Safe & Secure', desc: 'Biometric entry, CCTV surveillance, and 24/7 security staff for your peace of mind.' },
              { icon: '⚡', title: 'Always On', desc: 'Power backup, fast WiFi, and on-call maintenance so nothing disrupts your flow.' },
            ].map(f => (
              <div key={f.title} style={{ textAlign: 'center', padding: 28 }}>
                <div style={{ fontSize: 44, marginBottom: 16, animation: 'float 3s ease-in-out infinite' }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'Playfair Display', fontSize: 20, marginBottom: 10 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--warm-gray)', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
            <div>
              <div className="section-tag">Accommodations</div>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Our Rooms</h2>
            </div>
            <button className="btn-outline" onClick={() => setPage('rooms')}>View All</button>
          </div>
          <div className="grid-3">
            {rooms.slice(0, 3).map(r => <RoomCard key={r.id} room={r} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--sage-dark)', padding: '80px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(28px, 4vw, 48px)', color: 'white', marginBottom: 20 }}>Ready to Find Your New Home?</h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.75)', marginBottom: 36, maxWidth: 480, margin: '0 auto 36px' }}>Schedule a free tour and see why 200+ residents call GreenNest home.</p>
          <div className="cta-btns" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => setPage('contact')} style={{ padding: '15px 36px', background: 'white', color: 'var(--sage-dark)', borderRadius: 50, fontWeight: 600, fontSize: 15, transition: 'all 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >Book a Free Tour</button>
            <button onClick={() => setPage('pricing')} style={{ padding: '15px 36px', border: '2px solid rgba(255,255,255,0.5)', background: 'transparent', color: 'white', borderRadius: 50, fontWeight: 500, fontSize: 15, transition: 'all 0.3s' }}>View Pricing</button>
          </div>
        </div>
      </section>

      {/* Quick Testimonials */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-tag">Happy Residents</div>
            <h2 className="section-title">What People Say</h2>
          </div>
          <div className="grid-3">
            {TESTIMONIALS.slice(0, 3).map(t => (
              <div key={t.id} className="card" style={{ padding: 28 }}>
                <div className="stars" style={{ marginBottom: 12 }}>{'★'.repeat(t.rating)}</div>
                <p style={{ fontSize: 14, color: 'var(--warm-gray)', lineHeight: 1.8, marginBottom: 20, fontStyle: 'italic' }}>"{t.text.slice(0, 120)}..."</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--sage-dark)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Playfair Display', fontSize: 18, fontWeight: 700 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--warm-gray)' }}>{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <button className="btn-outline" onClick={() => setPage('testimonials')}>Read More Stories</button>
          </div>
        </div>
      </section>
    </div>
  );
}