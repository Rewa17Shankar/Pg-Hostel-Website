import { useApp } from "../../context/AppContext";

export default function AdminDashboardPanel() {
  const { rooms, gallery, setAdminPage } = useApp();
  const available = rooms.filter(r => r.available).length;
  const avgPrice = Math.round(rooms.reduce((s, r) => s + r.price, 0) / rooms.length);

  return (
    <div className="fade-in">
      <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 8 }}>Dashboard</h2>
      <p style={{ color: 'var(--warm-gray)', marginBottom: 36 }}>Overview of GreenNest properties</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16, marginBottom: 32 }}>
        {[
          { label: 'Total Rooms', val: rooms.length, icon: '🛏️', color: 'var(--sage-dark)' },
          { label: 'Available', val: available, icon: '✅', color: '#059669' },
          { label: 'Avg Price', val: `₹${avgPrice.toLocaleString()}`, icon: '💰', color: 'var(--terracotta)' },
          { label: 'Gallery Photos', val: gallery.length, icon: '🖼️', color: '#7c3aed' },
        ].map(s => (
          <div key={s.label} className="card" style={{ padding: 24 }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontFamily: 'Playfair Display', fontSize: 36, color: s.color }}>{s.val}</div>
            <div style={{ fontSize: 12, color: 'var(--warm-gray)', marginTop: 4, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
        <div className="card" style={{ padding: 28 }}>
          <h3 style={{ fontFamily: 'Playfair Display', fontSize: 22, marginBottom: 20 }}>Rooms Overview</h3>
          <table>
            <thead><tr><th>Room</th><th>Type</th><th>Price</th><th>Status</th></tr></thead>
            <tbody>
              {rooms.map(r => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 500 }}>{r.title}</td>
                  <td style={{ color: 'var(--warm-gray)' }}>{r.type}</td>
                  <td>₹{r.price.toLocaleString()}</td>
                  <td><span className={`badge ${r.available ? 'badge-sage' : 'badge-terra'}`}>{r.available ? 'Available' : 'Full'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card" style={{ padding: 28 }}>
          <h3 style={{ fontFamily: 'Playfair Display', fontSize: 22, marginBottom: 20 }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[['➕ Add New Room', 'add-room'], ['🖼️ Upload Gallery Photo', 'manage-gallery'], ['💰 Update Pricing', 'manage-pricing'], ['📞 Edit Contact Info', 'manage-contact']].map(([label, p]) => (
              <button key={p} onClick={() => setAdminPage(p)} style={{ textAlign: 'left', padding: '14px 18px', background: 'var(--sand)', borderRadius: 12, fontSize: 14, fontWeight: 500, transition: 'all 0.2s', border: 'none', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(77,113,82,0.1)'; e.currentTarget.style.color = 'var(--sage-dark)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--sand)'; e.currentTarget.style.color = 'var(--charcoal)'; }}
              >{label}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}