import { useApp } from "../context/AppContext";
import { I } from "../components/ui/Icons";
import RoomCard from "../components/ui/RoomCard";

export default function RoomDetailsPage() {
  const { selectedRoom: room, setPage, rooms } = useApp();
  if (!room) return null;

  const related = rooms.filter(r => r.id !== room.id && r.type === room.type).slice(0, 2);

  return (
    <div className="fade-in">
      <div className="container" style={{ padding: '48px 24px 80px' }}>
        <button onClick={() => setPage('rooms')} style={{ fontSize: 14, color: 'var(--warm-gray)', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 6 }}>← Back to Rooms</button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40, alignItems: 'start' }}>
          <div>
            <img src={room.image} alt={room.title} style={{ width: '100%', borderRadius: 24, boxShadow: 'var(--shadow-lg)', marginBottom: 12 }} />
            <div style={{ display: 'flex', gap: 8 }}>
              {[room.image, room.image, room.image].map((img, i) => (
                <img key={i} src={img} alt="" style={{ width: 72, height: 54, objectFit: 'cover', borderRadius: 10, border: i === 0 ? '2px solid var(--sage)' : '2px solid transparent', opacity: i === 0 ? 1 : 0.6, cursor: 'pointer' }} />
              ))}
            </div>
          </div>

          <div style={{ position: 'sticky', top: 90 }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
              <span className={`badge ${room.available ? 'badge-sage' : 'badge-terra'}`}>{room.available ? '✓ Available' : 'Currently Full'}</span>
              <span className="badge badge-gray">{room.type}</span>
            </div>
            <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: 10 }}>{room.title}</h1>
            <div className="stars" style={{ marginBottom: 14 }}>{'★'.repeat(Math.round(room.rating))}{'☆'.repeat(5 - Math.round(room.rating))} <span style={{ fontFamily: 'Outfit', color: 'var(--warm-gray)', fontSize: 14 }}>({room.rating}/5)</span></div>
            <div style={{ marginBottom: 20 }}>
              <span style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(32px, 5vw, 44px)', fontWeight: 700, color: 'var(--sage-dark)' }}>₹{room.price.toLocaleString()}</span>
              <span style={{ fontSize: 15, color: 'var(--warm-gray)' }}>/month</span>
            </div>
            <p style={{ fontSize: 15, color: 'var(--warm-gray)', lineHeight: 1.8, marginBottom: 24 }}>{room.description}</p>

            <div style={{ marginBottom: 24 }}>
              <div className="label" style={{ marginBottom: 12 }}>What's Included</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {room.amenities.map(a => (
                  <span key={a} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(77,113,82,0.1)', padding: '7px 14px', borderRadius: 50, fontSize: 13, color: 'var(--sage-dark)', fontWeight: 500 }}>
                    <I n="check" s={14} /> {a}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn-primary" style={{ flex: 1, minWidth: 140, justifyContent: 'center' }} onClick={() => setPage('contact')}>Enquire Now</button>
              <button className="btn-outline" style={{ minWidth: 120, justifyContent: 'center' }} onClick={() => setPage('contact')}>Book Tour</button>
            </div>

            <div style={{ marginTop: 20, padding: 16, background: 'var(--sand)', borderRadius: 14, fontSize: 13, color: 'var(--warm-gray)' }}>
              📞 Call us at +91 98765 43210 · Mon–Sat 9 AM – 8 PM
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div style={{ marginTop: 64 }}>
            <h3 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(24px, 3vw, 32px)', marginBottom: 28 }}>Similar Rooms</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
              {related.map(r => <RoomCard key={r.id} room={r} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}