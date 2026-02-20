import { useState } from "react";
import { I } from "../components/ui/Icons";
import { FAQS } from "../data/faqs";

export default function FAQPage() {
  const [open, setOpen] = useState(null);
  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Got Questions?</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Frequently Asked Questions</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)' }}>Everything you need to know before moving in.</p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          {FAQS.map((f, i) => (
            <div key={i} className="faq-item">
              <div className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
                <span style={{ fontFamily: 'Playfair Display', fontSize: 18 }}>{f.q}</span>
                <span style={{ color: 'var(--sage-dark)', flexShrink: 0, transition: 'transform 0.3s', transform: open === i ? 'rotate(180deg)' : 'none' }}><I n="down" s={20} /></span>
              </div>
              {open === i && (
                <div className="faq-a" style={{ animation: 'fadeIn 0.3s ease' }}>{f.a}</div>
              )}
            </div>
          ))}

          <div style={{ marginTop: 48, padding: 36, background: 'var(--sage-dark)', borderRadius: 24, textAlign: 'center', color: 'white' }}>
            <h3 style={{ fontFamily: 'Playfair Display', fontSize: 28, marginBottom: 12 }}>Still have questions?</h3>
            <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 24 }}>Our team is happy to help. Call or message us anytime.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <span style={{ color: 'white', fontWeight: 500 }}>📞 +91 98765 43210</span>
              <span style={{ color: 'rgba(255,255,255,0.5)' }}>|</span>
              <span style={{ color: 'white', fontWeight: 500 }}>✉️ hello@greennest.in</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}