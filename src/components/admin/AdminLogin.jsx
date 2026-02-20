import { useState } from "react";
import { useApp, setLS } from "../../context/AppContext";

export default function AdminLogin() {
  const { setAdminLoggedIn, setPage, showToast } = useApp();
  const [form, setForm] = useState({ user: '', pass: '' });

  const handle = (e) => {
    e.preventDefault();
    if (form.user === 'admin' && form.pass === 'greennest2024') {
      setAdminLoggedIn(true);
      setLS('hostel_admin', true);
      setPage('admin');
      showToast('Welcome back, Admin!');
    } else {
      showToast('Invalid credentials', 'error');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--sand)' }}>
      <div className="card" style={{ padding: 48, width: '100%', maxWidth: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🌿</div>
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: 32, marginBottom: 6 }}>Admin Login</h2>
          <p style={{ color: 'var(--warm-gray)', fontSize: 14 }}>GreenNest Management Portal</p>
        </div>
        <form onSubmit={handle}>
          <div style={{ marginBottom: 16 }}>
            <label className="label">Username</label>
            <input className="input" value={form.user} onChange={e => setForm(f => ({ ...f, user: e.target.value }))} placeholder="admin" />
          </div>
          <div style={{ marginBottom: 28 }}>
            <label className="label">Password</label>
            <input className="input" type="password" value={form.pass} onChange={e => setForm(f => ({ ...f, pass: e.target.value }))} placeholder="••••••••••" />
          </div>
          <button className="btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>Sign In</button>
        </form>
        <div style={{ marginTop: 20, padding: 14, background: 'var(--sand)', borderRadius: 10, fontSize: 12, color: 'var(--warm-gray)', textAlign: 'center' }}>
          Credentials: <strong>admin</strong> / <strong>greennest2024</strong>
        </div>
      </div>
    </div>
  );
}