import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { I } from "../ui/Icons";

export default function AdminManageGallery() {
  const { gallery, saveGallery, showToast } = useApp();
  const [newImg, setNewImg] = useState({ url: '', caption: '' });

  const addImg = () => {
    if (!newImg.url) { showToast('Please enter an image URL', 'error'); return; }
    saveGallery([...gallery, { id: Date.now(), ...newImg }]);
    setNewImg({ url: '', caption: '' });
    showToast('Image added to gallery!');
  };

  const deleteImg = (id) => {
    saveGallery(gallery.filter(g => g.id !== id));
    showToast('Image removed');
  };

  return (
    <div className="fade-in">
      <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 32 }}>Manage Gallery</h2>

      <div className="card" style={{ padding: 28, marginBottom: 32 }}>
        <h3 style={{ fontFamily: 'Playfair Display', fontSize: 22, marginBottom: 20 }}>Add New Image</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, alignItems: 'flex-end' }}>
          <div>
            <label className="label">Image URL</label>
            <input className="input" value={newImg.url} onChange={e => setNewImg(p => ({ ...p, url: e.target.value }))} placeholder="https://..." />
          </div>
          <div>
            <label className="label">Caption</label>
            <input className="input" value={newImg.caption} onChange={e => setNewImg(p => ({ ...p, caption: e.target.value }))} placeholder="Room name..." />
          </div>
          <button className="btn-primary" onClick={addImg} style={{ display: 'flex', alignItems: 'center', gap: 6 }}><I n="plus" s={16} />Add</button>
        </div>
        {newImg.url && <img src={newImg.url} alt="preview" style={{ width: 140, height: 100, objectFit: 'cover', borderRadius: 10, marginTop: 16 }} onError={e => e.target.style.display = 'none'} />}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
        {gallery.map(img => (
          <div key={img.id} style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
            <img src={img.url} alt={img.caption} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
            <div style={{ padding: '10px 12px', background: 'white' }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{img.caption || 'No caption'}</div>
            </div>
            <button onClick={() => deleteImg(img.id)} style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(255,255,255,0.9)', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444', border: 'none', cursor: 'pointer' }}>
              <I n="x" s={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}