import { useState } from "react";
import { useApp } from "../../context/AppContext";

export default function AdminAddRoom({ editRoom = null, onDone }) {
  const { saveRooms, rooms, showToast } = useApp();
  const [form, setForm] = useState({
    title: editRoom?.title || '',
    price: editRoom?.price || '',
    type: editRoom?.type || 'Shared',
    description: editRoom?.description || '',
    amenities: editRoom?.amenities?.join(', ') || '',
    image: editRoom?.image || '',
    available: editRoom?.available ?? true,
  });
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.title || !form.price) { showToast('Title and price are required', 'error'); return; }
    const newRoom = {
      id: editRoom?.id || Date.now(),
      title: form.title,
      price: +form.price,
      type: form.type,
      description: form.description,
      amenities: form.amenities.split(',').map(s => s.trim()).filter(Boolean),
      image: form.image || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80',
      available: form.available,
      rating: editRoom?.rating || 4.5,
    };
    if (editRoom) {
      saveRooms(rooms.map(r => r.id === editRoom.id ? newRoom : r));
      showToast('Room updated successfully!');
    } else {
      saveRooms([...rooms, newRoom]);
      showToast('Room added successfully!');
    }
    if (onDone) onDone();
    else setForm({ title: '', price: '', type: 'Shared', description: '', amenities: '', image: '', available: true });
  };

  return (
    <div className="fade-in">
      <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 32 }}>{editRoom ? 'Edit Room' : 'Add New Room'}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
        <div className="card" style={{ padding: 32 }}>
          <div style={{ display: 'grid', gap: 20 }}>
            {[['title', 'Room Title', 'text', 'e.g. Deluxe Private Room'], ['price', 'Monthly Price (₹)', 'number', 'e.g. 8500'], ['image', 'Image URL', 'url', 'https://...']].map(([k, l, t, ph]) => (
              <div key={k}>
                <label className="label">{l}</label>
                <input className="input" type={t} value={form[k]} onChange={e => upd(k, e.target.value)} placeholder={ph} />
              </div>
            ))}
            <div>
              <label className="label">Room Type</label>
              <select className="input" value={form.type} onChange={e => upd('type', e.target.value)}>
                {['Shared', 'Private', 'Suite'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Availability</label>
              <select className="input" value={form.available} onChange={e => upd('available', e.target.value === 'true')}>
                <option value="true">Available</option>
                <option value="false">Full / Occupied</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card" style={{ padding: 32 }}>
            <label className="label">Description</label>
            <textarea className="input" rows={4} value={form.description} onChange={e => upd('description', e.target.value)} placeholder="Describe the room..." style={{ resize: 'vertical' }} />
          </div>
          <div className="card" style={{ padding: 32 }}>
            <label className="label">Amenities (comma-separated)</label>
            <textarea className="input" rows={3} value={form.amenities} onChange={e => upd('amenities', e.target.value)} placeholder="WiFi, AC, Study Desk, ..." style={{ resize: 'vertical' }} />
            {form.amenities && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                {form.amenities.split(',').filter(Boolean).map(a => (
                  <span key={a} className="chip">{a.trim()}</span>
                ))}
              </div>
            )}
          </div>
          {form.image && (
            <div className="card" style={{ overflow: 'hidden' }}>
              <img src={form.image} alt="Preview" style={{ width: '100%', height: 180, objectFit: 'cover' }} onError={e => e.target.style.display = 'none'} />
            </div>
          )}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
        <button className="btn-primary" onClick={handleSave}>{editRoom ? 'Save Changes' : 'Add Room'}</button>
        {onDone && <button className="btn-outline" onClick={onDone}>Cancel</button>}
      </div>
    </div>
  );
}