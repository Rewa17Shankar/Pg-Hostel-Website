import { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { I } from "../ui/Icons";

export default function Navbar() {
  const { page, setPage, mobileMenu, setMobileMenu, adminLoggedIn } = useApp();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = [
    { label: 'Home', p: 'home' }, { label: 'About', p: 'about' },
    { label: 'Rooms', p: 'rooms' }, { label: 'Amenities', p: 'amenities' },
    { label: 'Gallery', p: 'gallery' }, { label: 'Pricing', p: 'pricing' },
    { label: 'Testimonials', p: 'testimonials' }, { label: 'FAQ', p: 'faq' },
    { label: 'Contact', p: 'contact' },
  ];

  return (
    <>
      <style>{`
        @media (max-width: 768px) { .hide-mobile { display: none !important; } .show-mobile { display: flex !important; } }
        @media (min-width: 769px) { .show-mobile { display: none !important; } }
      `}</style>
      <nav style={{
        position: 'sticky', top: 0, zIndex: 700,
        background: scrolled ? 'rgba(253,251,248,0.96)' : 'var(--warm-white)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
        transition: 'all 0.3s',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.06)' : 'none',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
          <div onClick={() => setPage('home')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--sage-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17 }}>🌿</div>
            <div>
              <div style={{ fontFamily: 'Playfair Display', fontSize: 19, fontWeight: 700, color: 'var(--charcoal)', lineHeight: 1 }}>GreenNest</div>
              <div style={{ fontSize: 9, letterSpacing: 2, color: 'var(--warm-gray)', textTransform: 'uppercase' }}>Co-Living</div>
            </div>
          </div>

          <div className="hide-mobile" style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            {links.slice(0, 6).map(l => (
              <span key={l.p} className={`nav-link ${page === l.p ? 'active' : ''}`} onClick={() => setPage(l.p)}>{l.label}</span>
            ))}
          </div>

          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button className="btn-primary btn-sm" onClick={() => setPage('contact')}>Book a Visit</button>
            {adminLoggedIn && <button className="btn-outline btn-sm" onClick={() => setPage('admin')}>Admin</button>}
          </div>

          <button className="show-mobile" onClick={() => setMobileMenu(!mobileMenu)}
            style={{ display: 'none', color: 'var(--charcoal)', padding: 8, borderRadius: 8, alignItems: 'center', justifyContent: 'center' }}>
            <I n={mobileMenu ? 'x' : 'menu'} s={22} />
          </button>
        </div>
      </nav>

      {mobileMenu && (
        <>
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 800, backdropFilter: 'blur(2px)' }} onClick={() => setMobileMenu(false)} />
          <div style={{ position: 'fixed', top: 0, right: 0, width: '80%', maxWidth: 300, height: '100vh', background: 'white', zIndex: 850, overflow: 'auto', boxShadow: '-8px 0 40px rgba(0,0,0,0.12)', animation: 'slideIn 0.28s ease' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontFamily: 'Playfair Display', fontSize: 18, fontWeight: 700 }}>Menu</div>
              <button onClick={() => setMobileMenu(false)} style={{ color: 'var(--warm-gray)' }}><I n="x" s={20} /></button>
            </div>
            <div style={{ padding: '12px 16px 32px' }}>
              {links.map(l => (
                <div key={l.p} onClick={() => setPage(l.p)} style={{
                  padding: '13px 16px', borderRadius: 12, cursor: 'pointer',
                  fontWeight: 500, fontSize: 15, transition: 'all 0.2s', marginBottom: 2,
                  background: page === l.p ? 'rgba(77,113,82,0.1)' : 'transparent',
                  color: page === l.p ? 'var(--sage-dark)' : 'var(--charcoal)',
                }}>{l.label}</div>
              ))}
              <div style={{ borderTop: '1px solid var(--border)', marginTop: 16, paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setPage('contact')}>Book a Visit</button>
                {adminLoggedIn
                  ? <button className="btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setPage('admin')}>Admin Panel</button>
                  : <button onClick={() => setPage('admin-login')} style={{ textAlign: 'center', padding: '10px', fontSize: 13, color: 'var(--warm-gray)' }}>Admin Login</button>
                }
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}