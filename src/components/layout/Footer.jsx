import { useApp } from "../../context/AppContext";

export default function Footer() {
  const { setPage } = useApp();
  return (
    <footer style={{ background: 'var(--charcoal)', color: 'white', padding: '64px 0 32px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: 24 }}>🌿</span>
              <div>
                <div style={{ fontFamily: 'Playfair Display', fontSize: 22, fontWeight: 700 }}>GreenNest</div>
                <div style={{ fontSize: 10, letterSpacing: 2, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Co-Living</div>
              </div>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8 }}>Premium co-living spaces designed for comfort, community, and growth. Your home away from home.</p>
          </div>
          {[
            { title: 'Explore', links: [['Home', 'home'], ['About Us', 'about'], ['Rooms', 'rooms'], ['Amenities', 'amenities']] },
            { title: 'Info', links: [['Gallery', 'gallery'], ['Pricing', 'pricing'], ['Testimonials', 'testimonials'], ['FAQ', 'faq']] },
            { title: 'Connect', links: [['Contact Us', 'contact'], ['Book a Tour', 'contact'], ['Admin Login', 'admin-login']] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>{col.title}</div>
              {col.links.map(([label, p]) => (
                <div key={label} onClick={() => setPage(p)} style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', marginBottom: 10, cursor: 'pointer', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'white'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.65)'}
                >{label}</div>
              ))}
            </div>
          ))}
        </div>
        <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', margin: '0 0 24px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>© 2024 GreenNest Co-Living. All rights reserved.</span>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>Bengaluru, India</span>
        </div>
      </div>
    </footer>
  );
}