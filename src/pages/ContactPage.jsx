import { useState } from "react";
import { useApp } from "../context/AppContext";
import { I } from "../components/ui/Icons";

export default function ContactPage() {
  const { contactInfo, showToast } = useApp();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', roomType: '' });
  const [submitted, setSubmitted] = useState(false);
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { showToast('Please fill all required fields', 'error'); return; }
    setSubmitted(true);
    showToast("Message sent! We'll get back to you shortly.");
  };

  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Get In Touch</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Contact Us</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)' }}>Have questions? We're here to help. Reach out any time.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 48, alignItems: 'start' }}>
            <div>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(26px, 4vw, 36px)', marginBottom: 28 }}>Let's Talk</h2>
              {[
                { icon: 'phone', label: 'Phone', val: contactInfo.phone },
                { icon: 'mail', label: 'Email', val: contactInfo.email },
                { icon: 'pin', label: 'Address', val: contactInfo.address },
                { icon: 'home', label: 'Office Hours', val: contactInfo.hours },
              ].map(({ icon, label, val }) => (
                <div key={label} style={{ display: 'flex', gap: 14, marginBottom: 16, padding: 18, background: 'var(--sand)', borderRadius: 16 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--sage-dark)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <I n={icon} s={18} />
                  </div>
                  <div>
                    <div className="label" style={{ marginBottom: 2 }}>{label}</div>
                    <div style={{ fontSize: 14, color: 'var(--charcoal)' }}>{val}</div>
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 24, padding: 22, background: 'var(--sage-dark)', borderRadius: 20, color: 'white' }}>
                <div style={{ fontFamily: 'Playfair Display', fontSize: 20, marginBottom: 8 }}>Visit Us</div>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>We love giving tours! Drop by or schedule a visit and we'll show you around our beautiful spaces.</p>
              </div>
            </div>

            <div className="card" style={{ padding: 'clamp(20px, 4vw, 40px)' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(77,113,82,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 36 }}>✅</div>
                  <h3 style={{ fontFamily: 'Playfair Display', fontSize: 28, marginBottom: 12 }}>Message Sent!</h3>
                  <p style={{ color: 'var(--warm-gray)', fontSize: 15 }}>We'll get back to you within 24 hours.</p>
                  <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => setSubmitted(false)}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(22px, 3vw, 28px)', marginBottom: 24 }}>Send a Message</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 14 }}>
                    <div>
                      <label className="label">Name *</label>
                      <input className="input" value={form.name} onChange={e => upd('name', e.target.value)} placeholder="Your name" required />
                    </div>
                    <div>
                      <label className="label">Email *</label>
                      <input className="input" type="email" value={form.email} onChange={e => upd('email', e.target.value)} placeholder="you@email.com" required />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 14 }}>
                    <div>
                      <label className="label">Phone</label>
                      <input className="input" value={form.phone} onChange={e => upd('phone', e.target.value)} placeholder="+91..." />
                    </div>
                    <div>
                      <label className="label">Room Type</label>
                      <select className="input" value={form.roomType} onChange={e => upd('roomType', e.target.value)}>
                        <option value="">Any</option>
                        <option value="Shared">Shared</option>
                        <option value="Private">Private</option>
                        <option value="Suite">Suite</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ marginBottom: 22 }}>
                    <label className="label">Message *</label>
                    <textarea className="input" rows={5} value={form.message} onChange={e => upd('message', e.target.value)} placeholder="Tell us about your requirements..." required style={{ resize: 'vertical' }} />
                  </div>
                  <button className="btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center', fontSize: 15 }}>Send Message <I n="arrow" s={18} /></button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}