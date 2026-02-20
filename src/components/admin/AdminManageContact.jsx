import { useState } from "react";
import { useApp } from "../../context/AppContext";

export default function AdminManageContact() {
  const { contactInfo, saveContactInfo, showToast } = useApp();
  const [form, setForm] = useState({ ...contactInfo });

  const save = () => { saveContactInfo(form); showToast('Contact info updated!'); };

  return (
    <div className="fade-in" style={{ maxWidth: 600 }}>
      <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 32 }}>Manage Contact Info</h2>
      <div className="card" style={{ padding: 36 }}>
        {[['phone', 'Phone Number'], ['email', 'Email Address'], ['address', 'Address'], ['hours', 'Office Hours']].map(([k, l]) => (
          <div key={k} style={{ marginBottom: 20 }}>
            <label className="label">{l}</label>
            <input className="input" value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
          </div>
        ))}
        <button className="btn-primary" onClick={save}>Save Changes</button>
      </div>
    </div>
  );
}