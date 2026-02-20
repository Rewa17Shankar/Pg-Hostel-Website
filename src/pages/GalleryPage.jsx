import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function GalleryPage() {
  const { gallery } = useApp();
  const [lightbox, setLightbox] = useState(null);

  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Visual Tour</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Gallery</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)' }}>A glimpse of life at GreenNest — click any photo to explore.</p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 24px 80px' }}>
        <div className="gallery-masonry" style={{ columns: '3 240px', gap: 16 }}>
          {gallery.map(img => (
            <div key={img.id} style={{ breakInside: 'avoid', marginBottom: 20 }} onClick={() => setLightbox(img)}>
              <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.querySelector('.gal-caption').style.opacity = '1'}
                onMouseLeave={e => e.currentTarget.querySelector('.gal-caption').style.opacity = '0'}
              >
                <img src={img.url} alt={img.caption} className="gal-img" />
                <div className="gal-caption" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'flex-end', padding: 20, opacity: 0, transition: 'opacity 0.3s' }}>
                  <span style={{ color: 'white', fontWeight: 500, fontSize: 15 }}>{img.caption}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setLightbox(null)}>
          <img src={lightbox.url} alt={lightbox.caption} style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain', borderRadius: 12 }} onClick={e => e.stopPropagation()} />
          <div style={{ position: 'absolute', bottom: 40, color: 'white', fontSize: 16, fontFamily: 'Playfair Display' }}>{lightbox.caption}</div>
          <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: 24, right: 28, color: 'white', fontSize: 32, background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
        </div>
      )}
    </div>
  );
}