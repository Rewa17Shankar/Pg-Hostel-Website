import { useState } from "react";
import { useApp } from "../context/AppContext";
import RoomCard from "../components/ui/RoomCard";

export default function RoomsPage() {
  const { rooms } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [maxPrice, setMaxPrice] = useState(20000);

  const types = ['All', 'Private', 'Shared', 'Suite'];
  const filtered = rooms.filter(r => {
    const matchType = filter === 'All' || r.type === filter;
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase());
    const matchPrice = r.price <= maxPrice;
    return matchType && matchSearch && matchPrice;
  });

  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Accommodations</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Our Rooms</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)', maxWidth: 480, margin: '0 auto' }}>From budget-friendly shared spaces to premium private suites — find your perfect fit.</p>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 24px 80px' }}>
        <div className="rooms-filter" style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 28, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {types.map(t => <button key={t} className={`tag ${filter === t ? 'active' : ''}`} onClick={() => setFilter(t)}>{t}</button>)}
          </div>
          <input className="input" placeholder="Search rooms..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 220, maxWidth: '100%' }} />
        </div>

        <div style={{ marginBottom: 28 }}>
          <label className="label">Max Price: ₹{maxPrice.toLocaleString()}/mo</label>
          <input type="range" min={4000} max={20000} step={500} value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} style={{ width: 220, accentColor: 'var(--sage-dark)' }} />
        </div>

        <p style={{ fontSize: 13, color: 'var(--warm-gray)', marginBottom: 28 }}>{filtered.length} room(s) found</p>

        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--warm-gray)' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <h3 style={{ fontFamily: 'Playfair Display', fontSize: 26 }}>No rooms match your criteria</h3>
            <p style={{ marginTop: 8 }}>Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid-3">
            {filtered.map(r => <RoomCard key={r.id} room={r} />)}
          </div>
        )}
      </div>
    </div>
  );
}