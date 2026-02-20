import { useApp } from "../../context/AppContext";
import { I } from "./Icons";

export default function RoomCard({ room }) {
  const { setSelectedRoom, setPage } = useApp();
  return (
    <div className="room-card">
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <img src={room.image} alt={room.title} className="room-img" style={{ transition: 'transform 0.5s' }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        <div style={{ position: 'absolute', top: 14, left: 14 }}>
          <span className={`badge ${room.available ? 'badge-sage' : 'badge-terra'}`}>
            {room.available ? '✓ Available' : 'Full'}
          </span>
        </div>
        <div style={{ position: 'absolute', top: 14, right: 14 }}>
          <span className="badge badge-gray">{room.type}</span>
        </div>
      </div>
      <div style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <h3 style={{ fontFamily: 'Playfair Display', fontSize: 20 }}>{room.title}</h3>
          <div>
            <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--sage-dark)' }}>₹{room.price.toLocaleString()}</span>
            <span style={{ fontSize: 12, color: 'var(--warm-gray)' }}>/mo</span>
          </div>
        </div>
        <div className="stars" style={{ marginBottom: 10 }}>{'★'.repeat(Math.round(room.rating))}{'☆'.repeat(5 - Math.round(room.rating))} <span style={{ fontSize: 13, color: 'var(--warm-gray)', fontFamily: 'Outfit' }}>{room.rating}</span></div>
        <p style={{ fontSize: 14, color: 'var(--warm-gray)', lineHeight: 1.7, marginBottom: 16 }}>{room.description.slice(0, 90)}...</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
          {room.amenities.slice(0, 4).map(a => <span key={a} className="chip">• {a}</span>)}
          {room.amenities.length > 4 && <span className="chip">+{room.amenities.length - 4}</span>}
        </div>
        <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => { setSelectedRoom(room); setPage('room-details'); }}>
          View Details <I n="arrow" s={16} />
        </button>
      </div>
    </div>
  );
}