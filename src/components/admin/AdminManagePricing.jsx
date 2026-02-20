import { useState } from "react";
import { useApp } from "../../context/AppContext";

export default function AdminManagePricing() {
  const { pricing, savePricing, showToast } = useApp();
  const [form, setForm] = useState({
    shared: { ...pricing.shared, features: pricing.shared.features.join('\n') },
    private: { ...pricing.private, features: pricing.private.features.join('\n') },
    suite: { ...pricing.suite, features: pricing.suite.features.join('\n') },
  });

  const save = () => {
    savePricing({
      shared: { ...form.shared, price: +form.shared.price, features: form.shared.features.split('\n').filter(Boolean) },
      private: { ...form.private, price: +form.private.price, features: form.private.features.split('\n').filter(Boolean) },
      suite: { ...form.suite, price: +form.suite.price, features: form.suite.features.split('\n').filter(Boolean) },
    });
    showToast('Pricing updated!');
  };

  return (
    <div className="fade-in">
      <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 32 }}>Manage Pricing</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
        {['shared', 'private', 'suite'].map(key => (
          <div key={key} className="card" style={{ padding: 28 }}>
            <h3 style={{ fontFamily: 'Playfair Display', fontSize: 22, marginBottom: 20, textTransform: 'capitalize' }}>{key} Plan</h3>
            <div style={{ marginBottom: 16 }}>
              <label className="label">Monthly Price (₹)</label>
              <input className="input" type="number" value={form[key].price} onChange={e => setForm(f => ({ ...f, [key]: { ...f[key], price: e.target.value } }))} />
            </div>
            <div>
              <label className="label">Features (one per line)</label>
              <textarea className="input" rows={8} value={form[key].features} onChange={e => setForm(f => ({ ...f, [key]: { ...f[key], features: e.target.value } }))} style={{ resize: 'vertical' }} />
            </div>
          </div>
        ))}
      </div>
      <button className="btn-primary" style={{ marginTop: 24 }} onClick={save}>Save Pricing</button>
    </div>
  );
}