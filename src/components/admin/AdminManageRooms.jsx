import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { I } from "../ui/Icons";
import AdminAddRoom from "./AdminAddRoom";

export default function AdminManageRooms() {
  const { rooms, saveRooms, showToast } = useApp();
  const [editingRoom, setEditingRoom] = useState(null);

  if (editingRoom) return <AdminAddRoom editRoom={editingRoom} onDone={() => setEditingRoom(null)} />;

  const deleteRoom = (id) => {
    saveRooms(rooms.filter(r => r.id !== id));
    showToast('Room deleted');
  };

  return (
    <div className="fade-in">
      <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 32 }}>Manage Rooms ({rooms.length})</h2>
      <div className="card">
        <table>
          <thead><tr><th>Room</th><th>Type</th><th>Price</th><th>Status</th><th>Rating</th><th>Actions</th></tr></thead>
          <tbody>
            {rooms.map(r => (
              <tr key={r.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img src={r.image} style={{ width: 56, height: 44, objectFit: 'cover', borderRadius: 8 }} alt={r.title} onError={e => e.target.style.display = 'none'} />
                    <div style={{ fontWeight: 500 }}>{r.title}</div>
                  </div>
                </td>
                <td style={{ color: 'var(--warm-gray)' }}>{r.type}</td>
                <td style={{ fontWeight: 600 }}>₹{r.price.toLocaleString()}/mo</td>
                <td><span className={`badge ${r.available ? 'badge-sage' : 'badge-terra'}`}>{r.available ? 'Available' : 'Full'}</span></td>
                <td><span style={{ color: '#f59e0b' }}>★</span> {r.rating}</td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={() => setEditingRoom(r)} style={{ padding: '7px 14px', background: 'rgba(77,113,82,0.1)', color: 'var(--sage-dark)', borderRadius: 8, fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6, border: 'none', cursor: 'pointer' }}><I n="edit" s={14} />Edit</button>
                    <button className="btn-danger" onClick={() => deleteRoom(r.id)}><I n="trash" s={14} />Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}