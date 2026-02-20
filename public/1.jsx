// import { useState, useEffect, useRef } from "react";

// // ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
// const theme = {
//   espresso: "#1C0F0A",
//   mahogany: "#2E1A12",
//   clay: "#7B3F2A",
//   terracotta: "#C0603A",
//   amber: "#E8A45A",
//   cream: "#F5EFE6",
//   parchment: "#EDE4D3",
//   sage: "#6B7F6A",
//   dustyRose: "#C4907A",
//   charcoal: "#2C2C2C",
// };

// // ─── STYLES ──────────────────────────────────────────────────────────────────
// const style = document.createElement("style");
// style.textContent = `
//   @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Jost:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap');

//   *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  
//   :root {
//     --espresso: #1C0F0A;
//     --mahogany: #2E1A12;
//     --clay: #7B3F2A;
//     --terracotta: #C0603A;
//     --amber: #E8A45A;
//     --cream: #F5EFE6;
//     --parchment: #EDE4D3;
//     --sage: #6B7F6A;
//     --dusty-rose: #C4907A;
//     --charcoal: #2C2C2C;
//   }

//   body {
//     font-family: 'Jost', sans-serif;
//     background: var(--cream);
//     color: var(--espresso);
//     min-height: 100vh;
//     overflow-x: hidden;
//   }

//   /* scrollbar */
//   ::-webkit-scrollbar { width: 6px; }
//   ::-webkit-scrollbar-track { background: var(--parchment); }
//   ::-webkit-scrollbar-thumb { background: var(--terracotta); border-radius: 3px; }

//   /* animations */
//   @keyframes fadeUp {
//     from { opacity: 0; transform: translateY(28px); }
//     to { opacity: 1; transform: translateY(0); }
//   }
//   @keyframes slideIn {
//     from { opacity: 0; transform: translateX(-20px); }
//     to { opacity: 1; transform: translateX(0); }
//   }
//   @keyframes pulse {
//     0%, 100% { transform: scale(1); }
//     50% { transform: scale(1.08); }
//   }
//   @keyframes shimmer {
//     0% { background-position: -200% center; }
//     100% { background-position: 200% center; }
//   }
//   @keyframes spin {
//     to { transform: rotate(360deg); }
//   }
//   @keyframes marquee {
//     from { transform: translateX(0); }
//     to { transform: translateX(-50%); }
//   }

//   .fade-up { animation: fadeUp 0.6s ease forwards; }
//   .fade-up-1 { animation: fadeUp 0.6s 0.1s ease both; }
//   .fade-up-2 { animation: fadeUp 0.6s 0.2s ease both; }
//   .fade-up-3 { animation: fadeUp 0.6s 0.3s ease both; }
//   .fade-up-4 { animation: fadeUp 0.6s 0.4s ease both; }
//   .fade-up-5 { animation: fadeUp 0.6s 0.5s ease both; }

//   /* Nav */
//   nav {
//     position: fixed; top: 0; left: 0; right: 0; z-index: 100;
//     background: rgba(28,15,10,0.97);
//     backdrop-filter: blur(12px);
//     border-bottom: 1px solid rgba(192,96,58,0.25);
//   }
//   .nav-inner {
//     max-width: 1400px; margin: 0 auto;
//     display: flex; align-items: center; justify-content: space-between;
//     padding: 0 2rem; height: 68px;
//   }
//   .logo {
//     font-family: 'Playfair Display', serif;
//     font-size: 1.5rem; font-weight: 700;
//     color: var(--amber); letter-spacing: 0.04em;
//     cursor: pointer;
//   }
//   .logo span { color: var(--terracotta); }
//   .nav-links {
//     display: flex; gap: 2rem; list-style: none;
//   }
//   .nav-links a {
//     font-size: 0.82rem; font-weight: 500; letter-spacing: 0.12em;
//     text-transform: uppercase; color: var(--parchment); text-decoration: none;
//     transition: color 0.2s;
//   }
//   .nav-links a:hover { color: var(--amber); }
//   .nav-actions {
//     display: flex; gap: 1rem; align-items: center;
//   }
//   .nav-btn {
//     background: none; border: none; cursor: pointer;
//     color: var(--parchment); font-size: 1.1rem;
//     width: 36px; height: 36px; display: flex; align-items: center;
//     justify-content: center; border-radius: 50%;
//     transition: background 0.2s, color 0.2s; position: relative;
//   }
//   .nav-btn:hover { background: rgba(192,96,58,0.2); color: var(--amber); }
//   .badge {
//     position: absolute; top: -2px; right: -2px;
//     background: var(--terracotta); color: white;
//     font-size: 0.62rem; width: 16px; height: 16px;
//     border-radius: 50%; display: flex; align-items: center; justify-content: center;
//     font-weight: 600;
//   }

//   /* Page wrapper */
//   .page { min-height: 100vh; padding-top: 68px; }

//   /* Buttons */
//   .btn-primary {
//     background: var(--terracotta); color: white;
//     border: none; cursor: pointer;
//     font-family: 'Jost', sans-serif;
//     font-size: 0.8rem; font-weight: 600;
//     letter-spacing: 0.14em; text-transform: uppercase;
//     padding: 0.85rem 2rem; border-radius: 2px;
//     transition: background 0.2s, transform 0.15s;
//   }
//   .btn-primary:hover { background: var(--clay); transform: translateY(-1px); }
//   .btn-secondary {
//     background: transparent; color: var(--espresso);
//     border: 1.5px solid var(--clay);
//     font-family: 'Jost', sans-serif;
//     font-size: 0.8rem; font-weight: 600;
//     letter-spacing: 0.14em; text-transform: uppercase;
//     padding: 0.85rem 2rem; border-radius: 2px; cursor: pointer;
//     transition: all 0.2s;
//   }
//   .btn-secondary:hover { background: var(--clay); color: white; }
//   .btn-ghost {
//     background: transparent; color: var(--terracotta);
//     border: none; cursor: pointer;
//     font-family: 'Jost', sans-serif;
//     font-size: 0.8rem; font-weight: 600;
//     letter-spacing: 0.1em; text-transform: uppercase;
//     padding: 0.5rem 0;
//     border-bottom: 1.5px solid var(--terracotta);
//     transition: opacity 0.2s;
//   }
//   .btn-ghost:hover { opacity: 0.7; }

//   /* Cards */
//   .product-card {
//     background: white; border-radius: 4px;
//     overflow: hidden; cursor: pointer;
//     transition: transform 0.3s, box-shadow 0.3s;
//     position: relative;
//   }
//   .product-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(28,15,10,0.15); }
//   .product-card img { width: 100%; aspect-ratio: 3/4; object-fit: cover; display: block; }
//   .card-img-placeholder {
//     width: 100%; aspect-ratio: 3/4;
//     display: flex; align-items: center; justify-content: center;
//     font-size: 3rem;
//   }
//   .product-card-body { padding: 1.1rem; }
//   .card-tag {
//     font-size: 0.68rem; letter-spacing: 0.14em; text-transform: uppercase;
//     color: var(--terracotta); font-weight: 600; margin-bottom: 0.3rem;
//   }
//   .card-title {
//     font-family: 'Playfair Display', serif; font-size: 1rem;
//     color: var(--espresso); margin-bottom: 0.4rem;
//   }
//   .card-price {
//     font-size: 0.92rem; font-weight: 600; color: var(--clay);
//   }
//   .card-price s { color: #aaa; font-weight: 400; margin-left: 0.4rem; }
//   .card-wishlist {
//     position: absolute; top: 12px; right: 12px;
//     background: rgba(245,239,230,0.92); border: none; cursor: pointer;
//     width: 32px; height: 32px; border-radius: 50%;
//     display: flex; align-items: center; justify-content: center;
//     font-size: 0.9rem; transition: all 0.2s;
//   }
//   .card-wishlist:hover { background: var(--terracotta); color: white; }
//   .card-badge {
//     position: absolute; top: 12px; left: 12px;
//     background: var(--terracotta); color: white;
//     font-size: 0.65rem; font-weight: 700; letter-spacing: 0.1em;
//     padding: 3px 8px; border-radius: 2px; text-transform: uppercase;
//   }

//   /* Grid */
//   .product-grid {
//     display: grid;
//     grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
//     gap: 1.5rem;
//   }

//   /* Section */
//   .section { max-width: 1400px; margin: 0 auto; padding: 5rem 2rem; }
//   .section-title {
//     font-family: 'Playfair Display', serif;
//     font-size: clamp(2rem, 4vw, 3rem);
//     color: var(--espresso); margin-bottom: 0.5rem;
//   }
//   .section-subtitle {
//     color: var(--dusty-rose); font-size: 0.85rem;
//     letter-spacing: 0.12em; text-transform: uppercase; font-weight: 500;
//   }
//   .section-divider {
//     width: 48px; height: 2px; background: var(--terracotta);
//     margin: 1rem 0 2.5rem;
//   }

//   /* Input */
//   .input {
//     width: 100%; padding: 0.85rem 1rem;
//     border: 1.5px solid var(--parchment);
//     border-radius: 2px; background: white;
//     font-family: 'Jost', sans-serif; font-size: 0.9rem;
//     color: var(--espresso); outline: none;
//     transition: border-color 0.2s;
//   }
//   .input:focus { border-color: var(--terracotta); }
//   .input-label {
//     font-size: 0.75rem; font-weight: 600;
//     letter-spacing: 0.1em; text-transform: uppercase;
//     color: var(--clay); margin-bottom: 0.4rem; display: block;
//   }

//   /* Chips / Tags */
//   .chip {
//     display: inline-flex; align-items: center;
//     padding: 0.4rem 1rem; border-radius: 100px;
//     font-size: 0.78rem; font-weight: 500; cursor: pointer;
//     border: 1.5px solid var(--parchment);
//     transition: all 0.2s; background: white; color: var(--espresso);
//   }
//   .chip.active { background: var(--terracotta); border-color: var(--terracotta); color: white; }
//   .chip:hover:not(.active) { border-color: var(--terracotta); color: var(--terracotta); }

//   /* Sidebar */
//   .sidebar-drawer {
//     position: fixed; top: 0; right: 0; bottom: 0;
//     width: 400px; background: var(--cream);
//     box-shadow: -8px 0 40px rgba(28,15,10,0.2);
//     z-index: 200; overflow-y: auto;
//     transform: translateX(100%);
//     transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
//   }
//   .sidebar-drawer.open { transform: translateX(0); }
//   .overlay {
//     position: fixed; inset: 0; background: rgba(28,15,10,0.5);
//     z-index: 190; opacity: 0; pointer-events: none;
//     transition: opacity 0.3s;
//   }
//   .overlay.open { opacity: 1; pointer-events: all; }

//   /* Table */
//   table { width: 100%; border-collapse: collapse; }
//   th {
//     font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase;
//     font-weight: 600; color: var(--clay); padding: 0.75rem 1rem;
//     text-align: left; border-bottom: 2px solid var(--parchment);
//   }
//   td {
//     padding: 1rem; border-bottom: 1px solid var(--parchment);
//     font-size: 0.88rem; color: var(--charcoal);
//   }
//   tr:hover td { background: rgba(237,228,211,0.5); }

//   /* Status badge */
//   .status {
//     display: inline-block; padding: 3px 10px; border-radius: 100px;
//     font-size: 0.68rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
//   }
//   .status-delivered { background: #d4edda; color: #155724; }
//   .status-shipped { background: #cce5ff; color: #004085; }
//   .status-pending { background: #fff3cd; color: #856404; }
//   .status-cancelled { background: #f8d7da; color: #721c24; }

//   /* Marquee */
//   .marquee-track {
//     overflow: hidden; background: var(--espresso); padding: 10px 0;
//   }
//   .marquee-inner {
//     display: flex; white-space: nowrap;
//     animation: marquee 20s linear infinite;
//     width: max-content;
//   }
//   .marquee-item {
//     font-size: 0.75rem; letter-spacing: 0.18em; text-transform: uppercase;
//     color: var(--amber); padding: 0 2rem; font-weight: 500;
//   }

//   /* Sidebar panel */
//   .sidebar-panel {
//     width: 260px; background: white; min-height: calc(100vh - 68px);
//     padding: 2rem 1.5rem; border-right: 1px solid var(--parchment);
//     flex-shrink: 0;
//   }

//   /* Admin card */
//   .stat-card {
//     background: white; border-radius: 8px;
//     padding: 1.5rem; position: relative; overflow: hidden;
//   }
//   .stat-card::before {
//     content: ''; position: absolute; top: 0; left: 0;
//     width: 4px; height: 100%;
//   }
//   .stat-card.tc::before { background: var(--terracotta); }
//   .stat-card.amber::before { background: var(--amber); }
//   .stat-card.sage::before { background: var(--sage); }
//   .stat-card.dusty::before { background: var(--dusty-rose); }

//   /* Rating stars */
//   .stars { color: var(--amber); font-size: 0.9rem; }

//   /* Image placeholder gradient */
//   .img-ph {
//     background: linear-gradient(135deg, var(--parchment) 0%, var(--dusty-rose) 100%);
//     display: flex; align-items: center; justify-content: center;
//     font-size: 2.5rem;
//   }

//   /* Loader */
//   .loader {
//     width: 32px; height: 32px; border: 3px solid var(--parchment);
//     border-top-color: var(--terracotta); border-radius: 50%;
//     animation: spin 0.7s linear infinite;
//   }

//   /* Responsive */
//   @media (max-width: 768px) {
//     .nav-links { display: none; }
//     .section { padding: 3rem 1rem; }
//     .sidebar-drawer { width: 100%; }
//   }

//   /* Toast */
//   .toast {
//     position: fixed; bottom: 2rem; right: 2rem;
//     background: var(--espresso); color: var(--cream);
//     padding: 1rem 1.5rem; border-radius: 4px;
//     font-size: 0.85rem; z-index: 1000;
//     border-left: 3px solid var(--terracotta);
//     animation: slideIn 0.3s ease;
//     max-width: 300px;
//   }

//   /* Hero */
//   .hero {
//     min-height: calc(100vh - 68px);
//     display: grid; grid-template-columns: 1fr 1fr;
//     align-items: center;
//   }
//   @media (max-width: 900px) {
//     .hero { grid-template-columns: 1fr; min-height: auto; }
//   }

//   /* Misc */
//   select {
//     width: 100%; padding: 0.85rem 1rem;
//     border: 1.5px solid var(--parchment); border-radius: 2px;
//     background: white; font-family: 'Jost', sans-serif;
//     font-size: 0.9rem; color: var(--espresso); outline: none;
//     cursor: pointer;
//   }
//   select:focus { border-color: var(--terracotta); }

//   textarea {
//     width: 100%; padding: 0.85rem 1rem;
//     border: 1.5px solid var(--parchment); border-radius: 2px;
//     background: white; font-family: 'Jost', sans-serif;
//     font-size: 0.9rem; color: var(--espresso); outline: none;
//     resize: vertical; min-height: 100px;
//     transition: border-color 0.2s;
//   }
//   textarea:focus { border-color: var(--terracotta); }

//   .tab {
//     padding: 0.7rem 1.5rem; background: none; border: none;
//     cursor: pointer; font-family: 'Jost', sans-serif;
//     font-size: 0.82rem; font-weight: 600; letter-spacing: 0.1em;
//     text-transform: uppercase; color: var(--dusty-rose);
//     border-bottom: 2px solid transparent;
//     transition: all 0.2s;
//   }
//   .tab.active { color: var(--terracotta); border-bottom-color: var(--terracotta); }

//   .breadcrumb {
//     display: flex; gap: 0.5rem; align-items: center;
//     font-size: 0.78rem; color: var(--dusty-rose);
//     margin-bottom: 1.5rem;
//   }
//   .breadcrumb span { color: var(--terracotta); }

//   /* chart bars */
//   .bar {
//     background: linear-gradient(to top, var(--terracotta), var(--amber));
//     border-radius: 4px 4px 0 0;
//     transition: height 0.6s ease;
//   }
// `;
// document.head.appendChild(style);

// // ─── DATA ────────────────────────────────────────────────────────────────────
// const PRODUCTS = [
//   { id: 1, name: "Terracotta Linen Dress", price: 128, oldPrice: 165, category: "Women", tag: "New", emoji: "👗", color: "#C4907A" },
//   { id: 2, name: "Amber Knit Sweater", price: 89, category: "Women", tag: "Bestseller", emoji: "🧶", color: "#E8A45A" },
//   { id: 3, name: "Espresso Leather Tote", price: 245, oldPrice: 310, category: "Bags", tag: "Sale", emoji: "👜", color: "#1C0F0A" },
//   { id: 4, name: "Clay Oxford Shirt", price: 72, category: "Men", emoji: "👔", color: "#7B3F2A" },
//   { id: 5, name: "Sage Linen Trousers", price: 95, oldPrice: 118, category: "Men", tag: "Sale", emoji: "👖", color: "#6B7F6A" },
//   { id: 6, name: "Dusty Rose Silk Blouse", price: 110, category: "Women", tag: "New", emoji: "👚", color: "#C4907A" },
//   { id: 7, name: "Parchment Wool Coat", price: 320, category: "Women", tag: "New", emoji: "🧥", color: "#EDE4D3" },
//   { id: 8, name: "Mahogany Belt", price: 58, category: "Accessories", emoji: "🪢", color: "#2E1A12" },
//   { id: 9, name: "Amber Crossbody Bag", price: 145, category: "Bags", tag: "Bestseller", emoji: "👛", color: "#E8A45A" },
//   { id: 10, name: "Sage Wool Beanie", price: 34, category: "Accessories", emoji: "🎩", color: "#6B7F6A" },
//   { id: 11, name: "Clay Canvas Sneakers", price: 88, oldPrice: 110, category: "Shoes", tag: "Sale", emoji: "👟", color: "#7B3F2A" },
//   { id: 12, name: "Cream Cashmere Scarf", price: 78, category: "Accessories", tag: "Bestseller", emoji: "🧣", color: "#F5EFE6" },
// ];

// const CATEGORIES = ["All", "Women", "Men", "Bags", "Shoes", "Accessories"];

// const ORDERS = [
//   { id: "#ORD-8821", date: "Feb 14, 2025", status: "Delivered", items: 3, total: 342, product: "Terracotta Linen Dress +2" },
//   { id: "#ORD-8810", date: "Feb 2, 2025", status: "Shipped", items: 1, total: 245, product: "Espresso Leather Tote" },
//   { id: "#ORD-8799", date: "Jan 20, 2025", status: "Delivered", items: 2, total: 167, product: "Clay Oxford Shirt +1" },
//   { id: "#ORD-8788", date: "Jan 8, 2025", status: "Cancelled", items: 1, total: 95, product: "Sage Linen Trousers" },
// ];

// const USERS = [
//   { id: 1, name: "Sophie Laurent", email: "sophie@email.com", orders: 12, spent: "$1,840", joined: "Jan 2024", status: "Active" },
//   { id: 2, name: "Marcus Webb", email: "marcus@email.com", orders: 4, spent: "$620", joined: "Mar 2024", status: "Active" },
//   { id: 3, name: "Priya Sharma", email: "priya@email.com", orders: 8, spent: "$1,240", joined: "Oct 2023", status: "Active" },
//   { id: 4, name: "James Kofi", email: "james@email.com", orders: 1, spent: "$128", joined: "Feb 2025", status: "New" },
// ];

// const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb"];
// const REVENUE = [42, 58, 51, 73, 89, 112, 96, 125];

// // ─── COMPONENTS ──────────────────────────────────────────────────────────────

// function Toast({ msg, onClose }) {
//   useEffect(() => {
//     const t = setTimeout(onClose, 3000);
//     return () => clearTimeout(t);
//   }, []);
//   return <div className="toast">{msg}</div>;
// }

// function ProductCard({ product, onAddCart, onAddWish, onClick }) {
//   return (
//     <div className="product-card fade-up" onClick={onClick}>
//       {product.tag && <div className="card-badge">{product.tag}</div>}
//       <button className="card-wishlist" onClick={e => { e.stopPropagation(); onAddWish(product); }}>♡</button>
//       <div className="img-ph card-img-placeholder" style={{ background: `linear-gradient(135deg, ${product.color}22, ${product.color}66)` }}>
//         <span style={{ fontSize: "3.5rem" }}>{product.emoji}</span>
//       </div>
//       <div className="product-card-body">
//         <div className="card-tag">{product.category}</div>
//         <div className="card-title">{product.name}</div>
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "0.75rem" }}>
//           <div className="card-price">
//             ${product.price} {product.oldPrice && <s>${product.oldPrice}</s>}
//           </div>
//           <button className="btn-primary" style={{ padding: "0.5rem 0.9rem", fontSize: "0.7rem" }}
//             onClick={e => { e.stopPropagation(); onAddCart(product); }}>
//             Add
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Navbar({ page, setPage, cartCount, wishCount }) {
//   return (
//     <nav>
//       <div className="nav-inner">
//         <div className="logo" onClick={() => setPage("home")}>
//           M<span>a</span>ison
//         </div>
//         <ul className="nav-links">
//           {["Shop", "Women", "Men", "Bags"].map(l => (
//             <li key={l}>
//               <a href="#" onClick={e => { e.preventDefault(); setPage(l.toLowerCase() === "shop" ? "shop" : "category"); }}>
//                 {l}
//               </a>
//             </li>
//           ))}
//         </ul>
//         <div className="nav-actions">
//           <button className="nav-btn" onClick={() => setPage("wishlist")} title="Wishlist">
//             ♡ {wishCount > 0 && <span className="badge">{wishCount}</span>}
//           </button>
//           <button className="nav-btn" onClick={() => setPage("cart")} title="Cart">
//             🛒 {cartCount > 0 && <span className="badge">{cartCount}</span>}
//           </button>
//           <button className="nav-btn" onClick={() => setPage("profile")} title="Account">
//             👤
//           </button>
//         </div>
//       </div>
//     </nav>
//   );
// }

// function Footer({ setPage }) {
//   return (
//     <footer style={{ background: "var(--espresso)", color: "var(--parchment)", padding: "4rem 2rem 2rem" }}>
//       <div style={{ maxWidth: 1400, margin: "0 auto" }}>
//         <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }}>
//           <div>
//             <div className="logo" style={{ marginBottom: "1rem" }}>M<span>a</span>ison</div>
//             <p style={{ color: "#aaa", fontSize: "0.85rem", lineHeight: 1.7, maxWidth: 260 }}>
//               Curated fashion with a sense of place. Crafted for those who believe style is a quiet language.
//             </p>
//           </div>
//           {[
//             { title: "Shop", links: ["Women", "Men", "Bags", "Accessories", "Sale"] },
//             { title: "Help", links: ["Contact", "Shipping", "Returns", "FAQ"] },
//             { title: "Company", links: ["About", "Careers", "Press", "Sustainability"] },
//           ].map(col => (
//             <div key={col.title}>
//               <div style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--amber)", fontWeight: 600, marginBottom: "1rem" }}>{col.title}</div>
//               {col.links.map(l => (
//                 <div key={l} style={{ marginBottom: "0.6rem" }}>
//                   <a href="#" style={{ color: "#aaa", fontSize: "0.85rem", textDecoration: "none", transition: "color 0.2s" }}
//                     onMouseEnter={e => e.target.style.color = "var(--cream)"}
//                     onMouseLeave={e => e.target.style.color = "#aaa"}>
//                     {l}
//                   </a>
//                 </div>
//               ))}
//             </div>
//           ))}
//         </div>
//         <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <div style={{ fontSize: "0.78rem", color: "#666" }}>© 2025 Maison. All rights reserved.</div>
//           <div style={{ display: "flex", gap: "1rem" }}>
//             {["Twitter", "Instagram", "Pinterest"].map(s => (
//               <a key={s} href="#" style={{ color: "#666", fontSize: "0.78rem", textDecoration: "none" }}
//                 onMouseEnter={e => e.target.style.color = "var(--amber)"}
//                 onMouseLeave={e => e.target.style.color = "#666"}>
//                 {s}
//               </a>
//             ))}
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

// // ─── PAGES ───────────────────────────────────────────────────────────────────

// // 1. HOME
// function HomePage({ products, onAddCart, onAddWish, setPage, setSelectedProduct }) {
//   return (
//     <div className="page">
//       {/* Marquee */}
//       <div className="marquee-track">
//         <div className="marquee-inner">
//           {[...Array(8)].map((_, i) => (
//             <span key={i} className="marquee-item">✦ New Arrivals &nbsp;&nbsp;&nbsp; Free Shipping Over $150 &nbsp;&nbsp;&nbsp; Sustainable Fashion &nbsp;&nbsp;&nbsp; Handcrafted Quality</span>
//           ))}
//         </div>
//       </div>

//       {/* Hero */}
//       <section className="hero" style={{ padding: "0 0 0 0", background: "var(--espresso)", overflow: "hidden" }}>
//         <div style={{ padding: "4rem 3rem 4rem 5rem" }}>
//           <div className="fade-up-1" style={{ fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--amber)", marginBottom: "1rem", fontWeight: 600 }}>
//             ✦ Spring Collection 2025
//           </div>
//           <h1 className="fade-up-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem, 5vw, 4.5rem)", color: "var(--cream)", lineHeight: 1.1, marginBottom: "1.5rem" }}>
//             Style as a<br /><em>quiet</em> language
//           </h1>
//           <p className="fade-up-3" style={{ color: "#aaa", fontSize: "1rem", lineHeight: 1.8, maxWidth: 420, marginBottom: "2.5rem" }}>
//             Curated pieces crafted from natural materials, designed to transcend seasons and trends.
//           </p>
//           <div className="fade-up-4" style={{ display: "flex", gap: "1rem" }}>
//             <button className="btn-primary" style={{ fontSize: "0.85rem" }} onClick={() => setPage("shop")}>Explore Collection</button>
//             <button className="btn-secondary" style={{ color: "var(--parchment)", borderColor: "rgba(245,239,230,0.4)" }} onClick={() => setPage("category")}>View Lookbook</button>
//           </div>
//         </div>
//         <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", minHeight: 500, background: "linear-gradient(135deg, var(--mahogany), #4A2518)" }}>
//           <div style={{ fontSize: "12rem", opacity: 0.25, position: "absolute" }}>👗</div>
//           <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
//             <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", color: "var(--amber)", fontStyle: "italic" }}>New in</div>
//             <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "3rem", color: "var(--cream)" }}>Terracotta<br />Linen Dress</div>
//             <div style={{ color: "var(--dusty-rose)", fontSize: "1.2rem", marginTop: "0.5rem" }}>$128</div>
//             <button className="btn-primary" style={{ marginTop: "1.5rem" }} onClick={() => { setSelectedProduct(products[0]); setPage("product"); }}>
//               Shop Now
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Featured Products */}
//       <section className="section">
//         <div style={{ marginBottom: "0.5rem" }} className="section-subtitle">Curated For You</div>
//         <h2 className="section-title">New Arrivals</h2>
//         <div className="section-divider"></div>
//         <div className="product-grid">
//           {products.slice(0, 4).map((p, i) => (
//             <div key={p.id} className={`fade-up-${i + 1}`}>
//               <ProductCard product={p} onAddCart={onAddCart} onAddWish={onAddWish}
//                 onClick={() => { setSelectedProduct(p); setPage("product"); }} />
//             </div>
//           ))}
//         </div>
//         <div style={{ textAlign: "center", marginTop: "3rem" }}>
//           <button className="btn-secondary" onClick={() => setPage("shop")}>View All Products</button>
//         </div>
//       </section>

//       {/* Category Banners */}
//       <section style={{ background: "var(--parchment)", padding: "4rem 2rem" }}>
//         <div style={{ maxWidth: 1400, margin: "0 auto" }}>
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
//             {[
//               { cat: "Women", emoji: "👗", color: "#C4907A", count: "48 pieces" },
//               { cat: "Men", emoji: "👔", color: "#7B3F2A", count: "32 pieces" },
//               { cat: "Accessories", emoji: "👜", color: "#1C0F0A", count: "24 pieces" },
//             ].map(c => (
//               <div key={c.cat} onClick={() => setPage("category")}
//                 style={{ background: `linear-gradient(135deg, ${c.color}18, ${c.color}40)`, borderRadius: 8, padding: "3rem 2rem", cursor: "pointer", textAlign: "center", border: `1px solid ${c.color}30`, transition: "transform 0.2s" }}
//                 onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
//                 onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
//                 <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>{c.emoji}</div>
//                 <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "var(--espresso)" }}>{c.cat}</div>
//                 <div style={{ color: "var(--dusty-rose)", fontSize: "0.82rem", marginTop: "0.3rem" }}>{c.count}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* More Products */}
//       <section className="section">
//         <div className="section-subtitle">Shop The Edit</div>
//         <h2 className="section-title">Bestsellers</h2>
//         <div className="section-divider"></div>
//         <div className="product-grid">
//           {products.slice(4, 8).map((p, i) => (
//             <div key={p.id} className={`fade-up-${i + 1}`}>
//               <ProductCard product={p} onAddCart={onAddCart} onAddWish={onAddWish}
//                 onClick={() => { setSelectedProduct(p); setPage("product"); }} />
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Newsletter */}
//       <section style={{ background: "var(--espresso)", padding: "5rem 2rem", textAlign: "center" }}>
//         <div style={{ maxWidth: 600, margin: "0 auto" }}>
//           <div style={{ fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--amber)", marginBottom: "1rem" }}>Stay in the loop</div>
//           <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", color: "var(--cream)", marginBottom: "1rem" }}>Join the Maison Circle</h2>
//           <p style={{ color: "#999", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "2rem" }}>Early access to collections, styling notes, and invitations to private events.</p>
//           <div style={{ display: "flex", gap: "0.75rem", maxWidth: 440, margin: "0 auto" }}>
//             <input className="input" placeholder="your@email.com" style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.15)", color: "var(--cream)" }} />
//             <button className="btn-primary" style={{ whiteSpace: "nowrap" }}>Subscribe</button>
//           </div>
//         </div>
//       </section>

//       <Footer setPage={() => {}} />
//     </div>
//   );
// }

// // 2. SHOP
// function ShopPage({ products, onAddCart, onAddWish, setPage, setSelectedProduct }) {
//   const [cat, setCat] = useState("All");
//   const [sort, setSort] = useState("default");
//   const [search, setSearch] = useState("");

//   let filtered = products.filter(p =>
//     (cat === "All" || p.category === cat) &&
//     (p.name.toLowerCase().includes(search.toLowerCase()))
//   );
//   if (sort === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
//   if (sort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);

//   return (
//     <div className="page" style={{ background: "var(--cream)" }}>
//       <section className="section">
//         <div className="breadcrumb"><span>Home</span> / Shop</div>
//         <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
//           <div>
//             <div className="section-subtitle">The Collection</div>
//             <h1 className="section-title" style={{ marginBottom: 0 }}>All Products</h1>
//           </div>
//           <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
//             <input className="input" placeholder="Search..." style={{ width: 200 }} value={search} onChange={e => setSearch(e.target.value)} />
//             <select value={sort} onChange={e => setSort(e.target.value)} style={{ width: 160 }}>
//               <option value="default">Featured</option>
//               <option value="price-asc">Price: Low–High</option>
//               <option value="price-desc">Price: High–Low</option>
//             </select>
//           </div>
//         </div>
//         <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
//           {CATEGORIES.map(c => (
//             <button key={c} className={`chip ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>
//           ))}
//         </div>
//         <div style={{ marginBottom: "1rem", color: "var(--dusty-rose)", fontSize: "0.82rem" }}>
//           {filtered.length} products
//         </div>
//         <div className="product-grid">
//           {filtered.map((p, i) => (
//             <ProductCard key={p.id} product={p} onAddCart={onAddCart} onAddWish={onAddWish}
//               onClick={() => { setSelectedProduct(p); setPage("product"); }} />
//           ))}
//         </div>
//       </section>
//       <Footer />
//     </div>
//   );
// }

// // 3. PRODUCT DETAILS
// function ProductDetailPage({ product, onAddCart, onAddWish, setPage, products, setSelectedProduct }) {
//   const [qty, setQty] = useState(1);
//   const [tab, setTab] = useState("desc");
//   if (!product) return <div className="page" style={{ padding: "6rem 2rem", textAlign: "center" }}>No product selected. <button className="btn-ghost" onClick={() => setPage("shop")}>Go to Shop</button></div>;

//   return (
//     <div className="page" style={{ background: "var(--cream)" }}>
//       <div className="section">
//         <div className="breadcrumb"><span onClick={() => setPage("home")}>Home</span> / <span onClick={() => setPage("shop")}>Shop</span> / {product.name}</div>
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
//           <div style={{ borderRadius: 8, overflow: "hidden" }}>
//             <div className="img-ph" style={{ aspectRatio: "3/4", background: `linear-gradient(135deg, ${product.color}22, ${product.color}66)`, fontSize: "8rem" }}>
//               {product.emoji}
//             </div>
//             <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.75rem" }}>
//               {[0, 1, 2].map(i => (
//                 <div key={i} className="img-ph" style={{ flex: 1, aspectRatio: "1/1", borderRadius: 4, cursor: "pointer", fontSize: "2rem", background: `linear-gradient(135deg, ${product.color}11, ${product.color}44)` }}>
//                   {product.emoji}
//                 </div>
//               ))}
//             </div>
//           </div>
//           <div>
//             {product.tag && <div className="card-badge" style={{ position: "static", display: "inline-block", marginBottom: "1rem" }}>{product.tag}</div>}
//             <div className="card-tag">{product.category}</div>
//             <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", color: "var(--espresso)", margin: "0.5rem 0 0.75rem", lineHeight: 1.2 }}>{product.name}</h1>
//             <div className="stars" style={{ marginBottom: "0.5rem" }}>★★★★☆ <span style={{ color: "var(--dusty-rose)", fontSize: "0.8rem" }}>(48 reviews)</span></div>
//             <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", color: "var(--terracotta)", marginBottom: "1.5rem" }}>
//               ${product.price} {product.oldPrice && <s style={{ fontSize: "1.2rem", color: "#aaa" }}>${product.oldPrice}</s>}
//             </div>
//             <p style={{ color: "var(--charcoal)", lineHeight: 1.8, fontSize: "0.92rem", marginBottom: "2rem" }}>
//               Crafted from 100% natural linen, this piece combines effortless style with sustainable elegance. The relaxed silhouette and earthy palette make it a wardrobe essential.
//             </p>

//             {/* Size */}
//             <div style={{ marginBottom: "1.5rem" }}>
//               <div className="input-label">Size</div>
//               <div style={{ display: "flex", gap: "0.5rem" }}>
//                 {["XS", "S", "M", "L", "XL"].map(s => (
//                   <button key={s} style={{ width: 42, height: 42, border: "1.5px solid var(--parchment)", background: "white", borderRadius: 2, cursor: "pointer", fontFamily: "'Jost', sans-serif", fontSize: "0.82rem", transition: "all 0.2s" }}
//                     onMouseEnter={e => { e.target.style.borderColor = "var(--terracotta)"; e.target.style.color = "var(--terracotta)"; }}
//                     onMouseLeave={e => { e.target.style.borderColor = "var(--parchment)"; e.target.style.color = "inherit"; }}>
//                     {s}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Qty */}
//             <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "2rem" }}>
//               <div style={{ display: "flex", border: "1.5px solid var(--parchment)", borderRadius: 2, overflow: "hidden" }}>
//                 <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 40, height: 44, background: "white", border: "none", cursor: "pointer", fontSize: "1.1rem" }}>−</button>
//                 <div style={{ width: 50, height: 44, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>{qty}</div>
//                 <button onClick={() => setQty(q => q + 1)} style={{ width: 40, height: 44, background: "white", border: "none", cursor: "pointer", fontSize: "1.1rem" }}>+</button>
//               </div>
//               <button className="btn-primary" style={{ flex: 1, fontSize: "0.85rem" }} onClick={() => onAddCart(product)}>Add to Cart — ${product.price * qty}</button>
//               <button onClick={() => onAddWish(product)} style={{ width: 46, height: 46, border: "1.5px solid var(--parchment)", borderRadius: 2, background: "white", cursor: "pointer", fontSize: "1.1rem" }}>♡</button>
//             </div>

//             {/* Tabs */}
//             <div style={{ borderBottom: "1px solid var(--parchment)", marginBottom: "1rem" }}>
//               {["desc", "care", "shipping"].map(t => (
//                 <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
//                   {t === "desc" ? "Description" : t === "care" ? "Care" : "Shipping"}
//                 </button>
//               ))}
//             </div>
//             <p style={{ color: "var(--charcoal)", fontSize: "0.88rem", lineHeight: 1.8 }}>
//               {tab === "desc" && "Our signature linen blend is sourced from sustainable farms in Portugal. Each piece is pre-washed for a relaxed feel and finished by hand."}
//               {tab === "care" && "Machine wash cold. Gentle cycle. Tumble dry low. Iron on low heat. Do not bleach. Store hanging to maintain shape."}
//               {tab === "shipping" && "Free standard shipping on orders over $150. Express delivery in 2-3 business days. Free returns within 30 days."}
//             </p>
//           </div>
//         </div>

//         {/* Related */}
//         <div style={{ marginTop: "5rem" }}>
//           <div className="section-subtitle">You May Also Like</div>
//           <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>Related Products</h2>
//           <div className="section-divider"></div>
//           <div className="product-grid">
//             {products.filter(p => p.id !== product.id).slice(0, 4).map(p => (
//               <ProductCard key={p.id} product={p} onAddCart={onAddCart} onAddWish={onAddWish}
//                 onClick={() => setSelectedProduct(p)} />
//             ))}
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// }

// // 4. CATEGORY PAGE
// function CategoryPage({ products, onAddCart, onAddWish, setPage, setSelectedProduct }) {
//   const [active, setActive] = useState("Women");
//   const cats = ["Women", "Men", "Bags", "Shoes", "Accessories"];
//   const filtered = products.filter(p => p.category === active);
//   return (
//     <div className="page" style={{ background: "var(--cream)" }}>
//       <div style={{ background: "var(--parchment)", borderBottom: "1px solid var(--dusty-rose)22", padding: "3rem 2rem" }}>
//         <div style={{ maxWidth: 1400, margin: "0 auto" }}>
//           <div className="section-subtitle">Browse By Category</div>
//           <h1 className="section-title">{active}</h1>
//           <div className="section-divider"></div>
//           <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
//             {cats.map(c => (
//               <button key={c} className={`chip ${active === c ? "active" : ""}`} onClick={() => setActive(c)}>{c}</button>
//             ))}
//           </div>
//         </div>
//       </div>
//       <section className="section">
//         <div className="product-grid">
//           {filtered.map(p => (
//             <ProductCard key={p.id} product={p} onAddCart={onAddCart} onAddWish={onAddWish}
//               onClick={() => { setSelectedProduct(p); setPage("product"); }} />
//           ))}
//         </div>
//         {filtered.length === 0 && (
//           <div style={{ textAlign: "center", padding: "4rem", color: "var(--dusty-rose)" }}>
//             No products in this category yet.
//           </div>
//         )}
//       </section>
//       <Footer />
//     </div>
//   );
// }

// // 5. CART
// function CartPage({ cart, setCart, setPage }) {
//   const total = cart.reduce((s, i) => s + i.price * (i.qty || 1), 0);
//   const removeItem = (id) => setCart(c => c.filter(i => i.id !== id));
//   const updateQty = (id, delta) => setCart(c => c.map(i => i.id === id ? { ...i, qty: Math.max(1, (i.qty || 1) + delta) } : i));

//   return (
//     <div className="page" style={{ background: "var(--cream)" }}>
//       <section className="section">
//         <div className="breadcrumb"><span>Home</span> / Cart</div>
//         <h1 className="section-title">Your Cart</h1>
//         <div className="section-divider"></div>
//         {cart.length === 0 ? (
//           <div style={{ textAlign: "center", padding: "5rem 2rem" }}>
//             <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🛒</div>
//             <h2 style={{ fontFamily: "'Playfair Display', serif", color: "var(--espresso)", marginBottom: "1rem" }}>Your cart is empty</h2>
//             <button className="btn-primary" onClick={() => setPage("shop")}>Start Shopping</button>
//           </div>
//         ) : (
//           <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "3rem", alignItems: "start" }}>
//             <div>
//               {cart.map(item => (
//                 <div key={item.id} style={{ display: "flex", gap: "1.5rem", padding: "1.5rem 0", borderBottom: "1px solid var(--parchment)" }}>
//                   <div className="img-ph" style={{ width: 100, height: 120, borderRadius: 4, flexShrink: 0, fontSize: "2.5rem", background: `linear-gradient(135deg, ${item.color}22, ${item.color}55)` }}>
//                     {item.emoji}
//                   </div>
//                   <div style={{ flex: 1 }}>
//                     <div className="card-tag">{item.category}</div>
//                     <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", margin: "0.3rem 0 0.75rem" }}>{item.name}</div>
//                     <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
//                       <div style={{ display: "flex", border: "1px solid var(--parchment)", borderRadius: 2, overflow: "hidden" }}>
//                         <button onClick={() => updateQty(item.id, -1)} style={{ width: 32, height: 32, background: "white", border: "none", cursor: "pointer" }}>−</button>
//                         <div style={{ width: 40, height: 32, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: "0.9rem" }}>{item.qty || 1}</div>
//                         <button onClick={() => updateQty(item.id, 1)} style={{ width: 32, height: 32, background: "white", border: "none", cursor: "pointer" }}>+</button>
//                       </div>
//                       <button onClick={() => removeItem(item.id)} style={{ background: "none", border: "none", color: "var(--dusty-rose)", cursor: "pointer", fontSize: "0.8rem", fontFamily: "'Jost', sans-serif" }}>Remove</button>
//                     </div>
//                   </div>
//                   <div style={{ fontWeight: 600, fontSize: "1.1rem", color: "var(--terracotta)" }}>
//                     ${item.price * (item.qty || 1)}
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <div style={{ background: "white", padding: "2rem", borderRadius: 8, border: "1px solid var(--parchment)" }}>
//               <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: "1.5rem" }}>Order Summary</h3>
//               <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem", fontSize: "0.9rem" }}>
//                 <span style={{ color: "var(--dusty-rose)" }}>Subtotal</span><span>${total}</span>
//               </div>
//               <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem", fontSize: "0.9rem" }}>
//                 <span style={{ color: "var(--dusty-rose)" }}>Shipping</span><span style={{ color: "var(--sage)" }}>Free</span>
//               </div>
//               <div style={{ borderTop: "1px solid var(--parchment)", margin: "1rem 0", paddingTop: "1rem", display: "flex", justifyContent: "space-between", fontFamily: "'Playfair Display', serif", fontSize: "1.3rem" }}>
//                 <span>Total</span><span style={{ color: "var(--terracotta)" }}>${total}</span>
//               </div>
//               <div style={{ marginBottom: "1rem" }}>
//                 <input className="input" placeholder="Promo code" />
//               </div>
//               <button className="btn-primary" style={{ width: "100%", padding: "1rem" }} onClick={() => setPage("checkout")}>
//                 Proceed to Checkout
//               </button>
//               <button className="btn-ghost" style={{ width: "100%", textAlign: "center", marginTop: "1rem" }} onClick={() => setPage("shop")}>
//                 Continue Shopping
//               </button>
//             </div>
//           </div>
//         )}
//       </section>
//       <Footer />
//     </div>
//   );
// }

// // 6. WISHLIST
// function WishlistPage({ wishlist, setWishlist, onAddCart, setPage, setSelectedProduct }) {
//   return (
//     <div className="page" style={{ background: "var(--cream)" }}>
//       <section className="section">
//         <div className="breadcrumb"><span>Home</span> / Wishlist</div>
//         <h1 className="section-title">Wishlist ♡</h1>
//         <div className="section-divider"></div>
//         {wishlist.length === 0 ? (
//           <div style={{ textAlign: "center", padding: "5rem 2rem" }}>
//             <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>♡</div>
//             <h2 style={{ fontFamily: "'Playfair Display', serif", color: "var(--espresso)", marginBottom: "1rem" }}>Your wishlist is empty</h2>
//             <button className="btn-primary" onClick={() => setPage("shop")}>Discover Pieces</button>
//           </div>
//         ) : (
//           <div className="product-grid">
//             {wishlist.map(p => (
//               <div key={p.id} style={{ position: "relative" }}>
//                 <button onClick={() => setWishlist(w => w.filter(i => i.id !== p.id))}
//                   style={{ position: "absolute", top: 12, right: 12, zIndex: 2, background: "var(--terracotta)", color: "white", border: "none", borderRadius: "50%", width: 28, height: 28, cursor: "pointer", fontSize: "0.7rem" }}>✕</button>
//                 <ProductCard product={p} onAddCart={onAddCart} onAddWish={() => {}}
//                   onClick={() => { setSelectedProduct(p); setPage("product"); }} />
//               </div>
//             ))}
//           </div>
//         )}
//       </section>
//       <Footer />
//     </div>
//   );
// }

// // 7. CHECKOUT
// function CheckoutPage({ cart, setCart, setPage }) {
//   const total = cart.reduce((s, i) => s + i.price * (i.qty || 1), 0);
//   const [step, setStep] = useState(1);

//   return (
//     <div className="page" style={{ background: "var(--cream)" }}>
//       <section className="section">
//         <div className="breadcrumb"><span>Cart</span> / Checkout</div>
//         <h1 className="section-title">Checkout</h1>
//         <div className="section-divider"></div>

//         {/* Steps */}
//         <div style={{ display: "flex", gap: "2rem", marginBottom: "3rem" }}>
//           {["Shipping", "Payment", "Review"].map((s, i) => (
//             <div key={s} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
//               <div style={{ width: 28, height: 28, borderRadius: "50%", background: step > i ? "var(--terracotta)" : step === i + 1 ? "var(--terracotta)" : "var(--parchment)", color: step >= i + 1 ? "white" : "var(--dusty-rose)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: 700, transition: "all 0.3s" }}>
//                 {step > i + 1 ? "✓" : i + 1}
//               </div>
//               <span style={{ fontSize: "0.82rem", fontWeight: 600, color: step === i + 1 ? "var(--terracotta)" : "var(--dusty-rose)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{s}</span>
//               {i < 2 && <div style={{ width: 40, height: 1, background: "var(--parchment)", marginLeft: "0.5rem" }} />}
//             </div>
//           ))}
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: "3rem", alignItems: "start" }}>
//           <div style={{ background: "white", padding: "2.5rem", borderRadius: 8, border: "1px solid var(--parchment)" }}>
//             {step === 1 && (
//               <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
//                 <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: "0.5rem" }}>Shipping Address</h3>
//                 <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
//                   <div><label className="input-label">First Name</label><input className="input" placeholder="Sophie" /></div>
//                   <div><label className="input-label">Last Name</label><input className="input" placeholder="Laurent" /></div>
//                 </div>
//                 <div><label className="input-label">Email</label><input className="input" placeholder="sophie@email.com" /></div>
//                 <div><label className="input-label">Address</label><input className="input" placeholder="123 Rue de Rivoli" /></div>
//                 <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
//                   <div><label className="input-label">City</label><input className="input" placeholder="Paris" /></div>
//                   <div><label className="input-label">Zip</label><input className="input" placeholder="75001" /></div>
//                 </div>
//                 <button className="btn-primary" style={{ marginTop: "0.5rem" }} onClick={() => setStep(2)}>Continue to Payment →</button>
//               </div>
//             )}
//             {step === 2 && (
//               <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
//                 <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: "0.5rem" }}>Payment Details</h3>
//                 <div><label className="input-label">Card Number</label><input className="input" placeholder="4242 4242 4242 4242" /></div>
//                 <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
//                   <div><label className="input-label">Expiry</label><input className="input" placeholder="MM / YY" /></div>
//                   <div><label className="input-label">CVV</label><input className="input" placeholder="123" /></div>
//                 </div>
//                 <div><label className="input-label">Name on Card</label><input className="input" placeholder="Sophie Laurent" /></div>
//                 <div style={{ display: "flex", gap: "1rem" }}>
//                   <button className="btn-secondary" onClick={() => setStep(1)}>← Back</button>
//                   <button className="btn-primary" style={{ flex: 1 }} onClick={() => setStep(3)}>Review Order →</button>
//                 </div>
//               </div>
//             )}
//             {step === 3 && (
//               <div>
//                 <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: "1.5rem" }}>Review Your Order</h3>
//                 {cart.map(i => (
//                   <div key={i.id} style={{ display: "flex", gap: "1rem", padding: "0.75rem 0", borderBottom: "1px solid var(--parchment)", alignItems: "center" }}>
//                     <div style={{ fontSize: "1.5rem" }}>{i.emoji}</div>
//                     <div style={{ flex: 1, fontSize: "0.88rem" }}>{i.name}</div>
//                     <div style={{ fontWeight: 600, color: "var(--terracotta)" }}>${i.price * (i.qty || 1)}</div>
//                   </div>
//                 ))}
//                 <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
//                   <button className="btn-secondary" onClick={() => setStep(2)}>← Back</button>
//                   <button className="btn-primary" style={{ flex: 1 }} onClick={() => { setCart([]); setPage("order-success"); }}>
//                     Place Order — ${total}
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Summary */}
//           <div style={{ background: "var(--parchment)", padding: "2rem", borderRadius: 8 }}>
//             <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: "1.5rem" }}>Summary</h3>
//             {cart.map(i => (
//               <div key={i.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem", fontSize: "0.88rem" }}>
//                 <span style={{ color: "var(--charcoal)" }}>{i.name} ×{i.qty || 1}</span>
//                 <span style={{ fontWeight: 600 }}>${i.price * (i.qty || 1)}</span>
//               </div>
//             ))}
//             <div style={{ borderTop: "1px solid var(--dusty-rose)55", marginTop: "1rem", paddingTop: "1rem", display: "flex", justifyContent: "space-between", fontFamily: "'Playfair Display', serif", fontSize: "1.2rem" }}>
//               <span>Total</span><span style={{ color: "var(--terracotta)" }}>${total}</span>
//             </div>
//           </div>
//         </div>
//       </section>
//       <Footer />
//     </div>
//   );
// }

// // 8. ORDER SUCCESS
// function OrderSuccessPage({ setPage }) {
//   return (
//     <div className="page" style={{ background: "var(--cream)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 68px)" }}>
//       <div style={{ textAlign: "center", padding: "3rem", maxWidth: 500, animation: "fadeUp 0.6s ease" }}>
//         <div style={{ width: 80, height: 80, borderRadius: "50%", background: "var(--sage)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", margin: "0 auto 2rem", animation: "pulse 2s ease infinite" }}>✓</div>
//         <div style={{ fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "1rem" }}>Order Confirmed</div>
//         <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", color: "var(--espresso)", marginBottom: "1rem" }}>Thank you, Sophie!</h1>
//         <p style={{ color: "var(--charcoal)", lineHeight: 1.8, marginBottom: "0.5rem", fontSize: "0.92rem" }}>
//           Your order <strong>#ORD-8830</strong> has been received. We'll send a confirmation to your email shortly.
//         </p>
//         <p style={{ color: "var(--dusty-rose)", fontSize: "0.85rem", marginBottom: "2.5rem" }}>Estimated delivery: <strong>Feb 22–24, 2025</strong></p>
//         <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
//           <button className="btn-primary" onClick={() => setPage("orders")}>Track Order</button>
//           <button className="btn-secondary" onClick={() => setPage("shop")}>Continue Shopping</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // 9. MY ORDERS
// function MyOrdersPage({ setPage }) {
//   return (
//     <div className="page" style={{ background: "var(--cream)" }}>
//       <section className="section">
//         <div className="breadcrumb"><span>Account</span> / Orders</div>
//         <h1 className="section-title">My Orders</h1>
//         <div className="section-divider"></div>
//         <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", overflow: "hidden" }}>
//           <table>
//             <thead>
//               <tr>
//                 <th>Order ID</th><th>Date</th><th>Product</th><th>Items</th><th>Total</th><th>Status</th><th></th>
//               </tr>
//             </thead>
//             <tbody>
//               {ORDERS.map(o => (
//                 <tr key={o.id} style={{ cursor: "pointer" }} onClick={() => setPage("order-detail")}>
//                   <td style={{ fontWeight: 600, color: "var(--espresso)", fontFamily: "'Jost', sans-serif" }}>{o.id}</td>
//                   <td>{o.date}</td>
//                   <td style={{ color: "var(--charcoal)" }}>{o.product}</td>
//                   <td>{o.items}</td>
//                   <td style={{ fontWeight: 600, color: "var(--terracotta)" }}>${o.total}</td>
//                   <td><span className={`status status-${o.status.toLowerCase()}`}>{o.status}</span></td>
//                   <td><button className="btn-ghost" style={{ fontSize: "0.75rem" }}>View →</button></td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </section>
//       <Footer />
//     </div>
//   );
// }

// // 10. ORDER DETAILS
// function OrderDetailPage({ setPage }) {
//   const order = ORDERS[0];
//   return (
//     <div className="page" style={{ background: "var(--cream)" }}>
//       <section className="section">
//         <div className="breadcrumb"><span onClick={() => setPage("orders")}>Orders</span> / {order.id}</div>
//         <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
//           <div>
//             <h1 className="section-title" style={{ marginBottom: "0.25rem" }}>Order {order.id}</h1>
//             <div style={{ color: "var(--dusty-rose)", fontSize: "0.85rem" }}>Placed on {order.date}</div>
//           </div>
//           <span className="status status-delivered" style={{ fontSize: "0.78rem", padding: "6px 16px" }}>{order.status}</span>
//         </div>
//         <div className="section-divider"></div>

//         <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "2rem", alignItems: "start" }}>
//           <div>
//             <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", overflow: "hidden", marginBottom: "1.5rem" }}>
//               <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--parchment)", fontWeight: 600, fontFamily: "'Playfair Display', serif" }}>Items</div>
//               {PRODUCTS.slice(0, 3).map(p => (
//                 <div key={p.id} style={{ display: "flex", gap: "1rem", padding: "1rem 1.5rem", borderBottom: "1px solid var(--parchment)", alignItems: "center" }}>
//                   <div style={{ fontSize: "1.8rem" }}>{p.emoji}</div>
//                   <div style={{ flex: 1 }}>
//                     <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>{p.name}</div>
//                     <div style={{ color: "var(--dusty-rose)", fontSize: "0.78rem" }}>Size: M · Qty: 1</div>
//                   </div>
//                   <div style={{ fontWeight: 600, color: "var(--terracotta)" }}>${p.price}</div>
//                 </div>
//               ))}
//             </div>

//             {/* Tracking */}
//             <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "1.5rem" }}>
//               <div style={{ fontWeight: 600, fontFamily: "'Playfair Display', serif", marginBottom: "1.5rem" }}>Tracking</div>
//               {[
//                 { label: "Order Placed", date: "Feb 14 · 9:00 AM", done: true },
//                 { label: "Processing", date: "Feb 14 · 2:30 PM", done: true },
//                 { label: "Shipped", date: "Feb 15 · 10:15 AM", done: true },
//                 { label: "Out for Delivery", date: "Feb 18 · 8:45 AM", done: true },
//                 { label: "Delivered", date: "Feb 18 · 1:30 PM", done: true },
//               ].map((t, i) => (
//                 <div key={i} style={{ display: "flex", gap: "1rem", alignItems: "flex-start", marginBottom: "1rem" }}>
//                   <div style={{ width: 20, height: 20, borderRadius: "50%", background: t.done ? "var(--sage)" : "var(--parchment)", color: t.done ? "white" : "var(--dusty-rose)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", flexShrink: 0, marginTop: 2 }}>
//                     {t.done ? "✓" : i + 1}
//                   </div>
//                   <div>
//                     <div style={{ fontWeight: 500, fontSize: "0.88rem" }}>{t.label}</div>
//                     <div style={{ color: "var(--dusty-rose)", fontSize: "0.78rem" }}>{t.date}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
//             <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "1.5rem" }}>
//               <div style={{ fontWeight: 600, fontFamily: "'Playfair Display', serif", marginBottom: "1rem" }}>Shipping Address</div>
//               <div style={{ fontSize: "0.88rem", lineHeight: 1.8, color: "var(--charcoal)" }}>
//                 Sophie Laurent<br />123 Rue de Rivoli<br />Paris, 75001<br />France
//               </div>
//             </div>
//             <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "1.5rem" }}>
//               <div style={{ fontWeight: 600, fontFamily: "'Playfair Display', serif", marginBottom: "1rem" }}>Summary</div>
//               {[["Subtotal", "$342"], ["Shipping", "Free"], ["Total", "$342"]].map(([l, v]) => (
//                 <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", marginBottom: "0.5rem" }}>
//                   <span style={{ color: "var(--dusty-rose)" }}>{l}</span>
//                   <span style={{ fontWeight: l === "Total" ? 700 : 400, color: l === "Total" ? "var(--terracotta)" : "inherit" }}>{v}</span>
//                 </div>
//               ))}
//             </div>
//             <button className="btn-secondary">Request Return</button>
//           </div>
//         </div>
//       </section>
//       <Footer />
//     </div>
//   );
// }

// // 11. PROFILE
// function ProfilePage({ setPage }) {
//   const [tab, setTab] = useState("profile");
//   return (
//     <div className="page" style={{ background: "var(--cream)" }}>
//       <section className="section">
//         <div style={{ display: "flex", gap: "3rem", alignItems: "flex-start" }}>
//           {/* Sidebar */}
//           <div style={{ width: 240, background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "2rem", flexShrink: 0 }}>
//             <div style={{ textAlign: "center", marginBottom: "2rem" }}>
//               <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg, var(--terracotta), var(--amber))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", margin: "0 auto 1rem" }}>👤</div>
//               <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }}>Sophie Laurent</div>
//               <div style={{ color: "var(--dusty-rose)", fontSize: "0.8rem" }}>Member since Jan 2024</div>
//             </div>
//             {["profile", "orders", "wishlist", "settings"].map(t => (
//               <button key={t} onClick={() => t === "orders" ? setPage("orders") : t === "wishlist" ? setPage("wishlist") : setTab(t)}
//                 style={{ width: "100%", padding: "0.75rem 1rem", background: tab === t ? "var(--parchment)" : "transparent", border: "none", cursor: "pointer", textAlign: "left", fontFamily: "'Jost', sans-serif", fontSize: "0.85rem", fontWeight: 500, color: tab === t ? "var(--terracotta)" : "var(--charcoal)", borderRadius: 4, transition: "all 0.2s", textTransform: "capitalize", marginBottom: 4 }}>
//                 {t}
//               </button>
//             ))}
//           </div>

//           {/* Content */}
//           <div style={{ flex: 1, background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "2.5rem" }}>
//             <h2 style={{ fontFamily: "'Playfair Display', serif", marginBottom: "2rem" }}>My Profile</h2>
//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
//               <div><label className="input-label">First Name</label><input className="input" defaultValue="Sophie" /></div>
//               <div><label className="input-label">Last Name</label><input className="input" defaultValue="Laurent" /></div>
//               <div><label className="input-label">Email</label><input className="input" defaultValue="sophie@email.com" /></div>
//               <div><label className="input-label">Phone</label><input className="input" defaultValue="+33 6 12 34 56 78" /></div>
//             </div>
//             <div style={{ marginTop: "1.25rem" }}><label className="input-label">Address</label><input className="input" defaultValue="123 Rue de Rivoli, Paris 75001" /></div>
//             <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
//               <button className="btn-primary">Save Changes</button>
//               <button className="btn-secondary">Change Password</button>
//             </div>
//           </div>
//         </div>
//       </section>
//       <Footer />
//     </div>
//   );
// }

// // 12. LOGIN / REGISTER
// function LoginPage({ setPage }) {
//   const [mode, setMode] = useState("login");
//   return (
//     <div className="page" style={{ background: "var(--parchment)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 68px)" }}>
//       <div style={{ width: "100%", maxWidth: 420, padding: "1rem" }}>
//         <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
//           <div className="logo" style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>M<span>a</span>ison</div>
//           <div style={{ color: "var(--dusty-rose)", fontSize: "0.85rem" }}>
//             {mode === "login" ? "Welcome back" : "Create your account"}
//           </div>
//         </div>
//         <div style={{ background: "white", borderRadius: 12, padding: "2.5rem", boxShadow: "0 12px 40px rgba(28,15,10,0.1)" }}>
//           <div style={{ display: "flex", gap: "0", marginBottom: "2rem", border: "1.5px solid var(--parchment)", borderRadius: 4, overflow: "hidden" }}>
//             <button onClick={() => setMode("login")} style={{ flex: 1, padding: "0.75rem", background: mode === "login" ? "var(--terracotta)" : "transparent", color: mode === "login" ? "white" : "var(--charcoal)", border: "none", cursor: "pointer", fontFamily: "'Jost', sans-serif", fontWeight: 600, fontSize: "0.82rem", letterSpacing: "0.1em", textTransform: "uppercase", transition: "all 0.2s" }}>Login</button>
//             <button onClick={() => setMode("register")} style={{ flex: 1, padding: "0.75rem", background: mode === "register" ? "var(--terracotta)" : "transparent", color: mode === "register" ? "white" : "var(--charcoal)", border: "none", cursor: "pointer", fontFamily: "'Jost', sans-serif", fontWeight: 600, fontSize: "0.82rem", letterSpacing: "0.1em", textTransform: "uppercase", transition: "all 0.2s" }}>Register</button>
//           </div>
//           <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
//             {mode === "register" && (
//               <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
//                 <div><label className="input-label">First Name</label><input className="input" placeholder="Sophie" /></div>
//                 <div><label className="input-label">Last Name</label><input className="input" placeholder="Laurent" /></div>
//               </div>
//             )}
//             <div><label className="input-label">Email</label><input className="input" placeholder="your@email.com" /></div>
//             <div><label className="input-label">Password</label><input className="input" type="password" placeholder="••••••••" /></div>
//             {mode === "register" && <div><label className="input-label">Confirm Password</label><input className="input" type="password" placeholder="••••••••" /></div>}
//             {mode === "login" && <div style={{ textAlign: "right" }}><button className="btn-ghost" style={{ fontSize: "0.78rem" }}>Forgot password?</button></div>}
//             <button className="btn-primary" style={{ width: "100%", padding: "1rem", marginTop: "0.5rem" }} onClick={() => setPage("home")}>
//               {mode === "login" ? "Sign In" : "Create Account"}
//             </button>
//           </div>
//         </div>
//         <div style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.82rem", color: "var(--dusty-rose)" }}>
//           By continuing you agree to our <a href="#" style={{ color: "var(--terracotta)" }}>Terms</a> and <a href="#" style={{ color: "var(--terracotta)" }}>Privacy Policy</a>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── ADMIN PAGES ─────────────────────────────────────────────────────────────

// function AdminLayout({ children, page, setPage }) {
//   const navItems = [
//     { key: "admin-dashboard", label: "Dashboard", icon: "📊" },
//     { key: "admin-add-product", label: "Add Product", icon: "➕" },
//     { key: "admin-products", label: "Products", icon: "📦" },
//     { key: "admin-orders", label: "Orders", icon: "🚚" },
//     { key: "admin-users", label: "Users", icon: "👥" },
//     { key: "admin-analytics", label: "Analytics", icon: "📈" },
//     { key: "admin-profile", label: "Profile", icon: "⚙️" },
//   ];
//   return (
//     <div style={{ display: "flex", minHeight: "calc(100vh - 68px)" }}>
//       <div style={{ width: 220, background: "var(--espresso)", padding: "2rem 1.25rem", flexShrink: 0, borderRight: "1px solid rgba(255,255,255,0.06)" }}>
//         <div style={{ fontSize: "0.68rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(245,239,230,0.4)", marginBottom: "1.5rem", fontWeight: 600 }}>Admin Panel</div>
//         {navItems.map(item => (
//           <button key={item.key} onClick={() => setPage(item.key)}
//             style={{ width: "100%", padding: "0.75rem 1rem", background: page === item.key ? "rgba(192,96,58,0.2)" : "transparent", border: `none`, borderLeft: `3px solid ${page === item.key ? "var(--terracotta)" : "transparent"}`, cursor: "pointer", textAlign: "left", fontFamily: "'Jost', sans-serif", fontSize: "0.85rem", fontWeight: 500, color: page === item.key ? "var(--amber)" : "rgba(245,239,230,0.65)", borderRadius: "0 4px 4px 0", transition: "all 0.2s", marginBottom: 4, display: "flex", alignItems: "center", gap: "0.75rem" }}>
//             <span style={{ fontSize: "1rem" }}>{item.icon}</span> {item.label}
//           </button>
//         ))}
//       </div>
//       <div style={{ flex: 1, background: "#F8F4EF", padding: "2.5rem", overflow: "auto" }}>
//         {children}
//       </div>
//     </div>
//   );
// }

// function AdminDashboard({ setPage }) {
//   const stats = [
//     { label: "Total Revenue", value: "$24,832", change: "+18%", type: "tc", icon: "💰" },
//     { label: "Total Orders", value: "1,284", change: "+12%", type: "amber", icon: "📦" },
//     { label: "Active Users", value: "3,456", change: "+8%", type: "sage", icon: "👥" },
//     { label: "Products", value: "128", change: "+3", type: "dusty", icon: "🛍️" },
//   ];
//   return (
//     <div>
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
//         <div>
//           <div style={{ fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.25rem" }}>Welcome back</div>
//           <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", color: "var(--espresso)" }}>Admin Dashboard</h1>
//         </div>
//         <div style={{ fontSize: "0.82rem", color: "var(--dusty-rose)" }}>Feb 19, 2025</div>
//       </div>

//       {/* Stats */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem", marginBottom: "2rem" }}>
//         {stats.map(s => (
//           <div key={s.label} className={`stat-card ${s.type}`}>
//             <div style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>{s.icon}</div>
//             <div style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--dusty-rose)", marginBottom: "0.25rem" }}>{s.label}</div>
//             <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", color: "var(--espresso)" }}>{s.value}</div>
//             <div style={{ fontSize: "0.78rem", color: "var(--sage)", marginTop: "0.25rem" }}>{s.change} this month</div>
//           </div>
//         ))}
//       </div>

//       {/* Recent Orders */}
//       <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", overflow: "hidden", marginBottom: "1.5rem" }}>
//         <div style={{ padding: "1.25rem 1.5rem", display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--parchment)" }}>
//           <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>Recent Orders</div>
//           <button className="btn-ghost" onClick={() => setPage("admin-orders")}>View All →</button>
//         </div>
//         <table>
//           <thead><tr><th>Order</th><th>Customer</th><th>Amount</th><th>Status</th></tr></thead>
//           <tbody>
//             {ORDERS.map(o => (
//               <tr key={o.id}>
//                 <td style={{ fontWeight: 600 }}>{o.id}</td>
//                 <td>{o.date}</td>
//                 <td style={{ color: "var(--terracotta)", fontWeight: 600 }}>${o.total}</td>
//                 <td><span className={`status status-${o.status.toLowerCase()}`}>{o.status}</span></td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// function AdminAddProduct() {
//   return (
//     <div>
//       <div style={{ marginBottom: "2rem" }}>
//         <div style={{ fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.25rem" }}>Admin</div>
//         <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", color: "var(--espresso)" }}>Add New Product</h1>
//       </div>
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "1.5rem", alignItems: "start" }}>
//         <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "2rem" }}>
//           <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
//             <div><label className="input-label">Product Name</label><input className="input" placeholder="e.g. Terracotta Linen Dress" /></div>
//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
//               <div><label className="input-label">Price</label><input className="input" placeholder="$0.00" /></div>
//               <div><label className="input-label">Compare Price</label><input className="input" placeholder="$0.00" /></div>
//             </div>
//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
//               <div><label className="input-label">Category</label>
//                 <select><option>Women</option><option>Men</option><option>Bags</option><option>Shoes</option><option>Accessories</option></select>
//               </div>
//               <div><label className="input-label">Tag</label>
//                 <select><option>None</option><option>New</option><option>Bestseller</option><option>Sale</option></select>
//               </div>
//             </div>
//             <div><label className="input-label">Description</label><textarea placeholder="Product description..." style={{ minHeight: 120 }} /></div>
//             <div><label className="input-label">Sizes Available</label>
//               <div style={{ display: "flex", gap: "0.5rem" }}>
//                 {["XS", "S", "M", "L", "XL"].map(s => (
//                   <button key={s} style={{ width: 42, height: 42, border: "1.5px solid var(--parchment)", borderRadius: 2, background: "white", cursor: "pointer", fontFamily: "'Jost', sans-serif", fontSize: "0.82rem" }}>{s}</button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//         <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
//           <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "2rem" }}>
//             <div style={{ fontFamily: "'Playfair Display', serif", marginBottom: "1rem" }}>Product Image</div>
//             <div style={{ border: "2px dashed var(--parchment)", borderRadius: 8, padding: "3rem", textAlign: "center", cursor: "pointer" }}
//               onMouseEnter={e => e.currentTarget.style.borderColor = "var(--terracotta)"}
//               onMouseLeave={e => e.currentTarget.style.borderColor = "var(--parchment)"}>
//               <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📷</div>
//               <div style={{ fontSize: "0.82rem", color: "var(--dusty-rose)" }}>Drop image here or click to upload</div>
//             </div>
//           </div>
//           <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "2rem" }}>
//             <div style={{ fontFamily: "'Playfair Display', serif", marginBottom: "1rem" }}>Stock & SKU</div>
//             <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
//               <div><label className="input-label">SKU</label><input className="input" placeholder="e.g. DRSS-TC-M" /></div>
//               <div><label className="input-label">Stock Quantity</label><input className="input" placeholder="0" /></div>
//             </div>
//           </div>
//           <button className="btn-primary" style={{ width: "100%", padding: "1rem" }}>Publish Product</button>
//           <button className="btn-secondary" style={{ width: "100%" }}>Save as Draft</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function AdminManageProducts({ setPage }) {
//   return (
//     <div>
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
//         <div>
//           <div style={{ fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.25rem" }}>Admin</div>
//           <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", color: "var(--espresso)" }}>Manage Products</h1>
//         </div>
//         <button className="btn-primary" onClick={() => setPage("admin-add-product")}>+ Add Product</button>
//       </div>
//       <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", overflow: "hidden" }}>
//         <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--parchment)" }}>
//           <input className="input" placeholder="Search products..." style={{ maxWidth: 280 }} />
//         </div>
//         <table>
//           <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
//           <tbody>
//             {PRODUCTS.map(p => (
//               <tr key={p.id}>
//                 <td>
//                   <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
//                     <div style={{ fontSize: "1.4rem" }}>{p.emoji}</div>
//                     <div style={{ fontWeight: 500 }}>{p.name}</div>
//                   </div>
//                 </td>
//                 <td><span className="chip" style={{ cursor: "default" }}>{p.category}</span></td>
//                 <td style={{ fontWeight: 600, color: "var(--terracotta)" }}>${p.price}</td>
//                 <td>{Math.floor(Math.random() * 50) + 5}</td>
//                 <td><span className="status status-delivered">Active</span></td>
//                 <td>
//                   <div style={{ display: "flex", gap: "0.5rem" }}>
//                     <button className="btn-ghost" style={{ fontSize: "0.72rem" }} onClick={() => setPage("admin-edit-product")}>Edit</button>
//                     <button style={{ background: "none", border: "none", color: "var(--dusty-rose)", cursor: "pointer", fontSize: "0.72rem", fontFamily: "'Jost', sans-serif" }}>Delete</button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// function AdminEditProduct() {
//   const product = PRODUCTS[0];
//   return (
//     <div>
//       <div style={{ marginBottom: "2rem" }}>
//         <div style={{ fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.25rem" }}>Products / Edit</div>
//         <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", color: "var(--espresso)" }}>Edit Product</h1>
//       </div>
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "1.5rem", alignItems: "start" }}>
//         <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "2rem" }}>
//           <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
//             <div><label className="input-label">Product Name</label><input className="input" defaultValue={product.name} /></div>
//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
//               <div><label className="input-label">Price</label><input className="input" defaultValue={`$${product.price}`} /></div>
//               <div><label className="input-label">Compare Price</label><input className="input" defaultValue={product.oldPrice ? `$${product.oldPrice}` : ""} /></div>
//             </div>
//             <div><label className="input-label">Category</label>
//               <select defaultValue={product.category}>
//                 {CATEGORIES.slice(1).map(c => <option key={c}>{c}</option>)}
//               </select>
//             </div>
//             <div><label className="input-label">Description</label><textarea defaultValue="Crafted from 100% natural linen..." /></div>
//           </div>
//         </div>
//         <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
//           <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "2rem", textAlign: "center" }}>
//             <div style={{ fontSize: "5rem", marginBottom: "1rem" }}>{product.emoji}</div>
//             <button className="btn-secondary" style={{ width: "100%" }}>Change Image</button>
//           </div>
//           <button className="btn-primary" style={{ width: "100%", padding: "1rem" }}>Update Product</button>
//           <button className="btn-secondary" style={{ width: "100%", color: "#c00", borderColor: "#c00" }}>Delete Product</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function AdminManageOrders() {
//   return (
//     <div>
//       <div style={{ marginBottom: "2rem" }}>
//         <div style={{ fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.25rem" }}>Admin</div>
//         <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", color: "var(--espresso)" }}>Manage Orders</h1>
//       </div>
//       <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem" }}>
//         {["All", "Pending", "Shipped", "Delivered", "Cancelled"].map(f => (
//           <button key={f} className={`chip ${f === "All" ? "active" : ""}`}>{f}</button>
//         ))}
//       </div>
//       <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", overflow: "hidden" }}>
//         <table>
//           <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
//           <tbody>
//             {USERS.map((u, i) => (
//               <tr key={u.id}>
//                 <td style={{ fontWeight: 600 }}>#ORD-{8820 + i}</td>
//                 <td>{u.name}</td>
//                 <td>Feb {14 - i * 3}, 2025</td>
//                 <td>{i + 1}</td>
//                 <td style={{ fontWeight: 600, color: "var(--terracotta)" }}>${(i + 1) * 128}</td>
//                 <td><span className={`status ${["status-delivered", "status-shipped", "status-pending", "status-cancelled"][i]}`}>{["Delivered", "Shipped", "Pending", "Cancelled"][i]}</span></td>
//                 <td>
//                   <select style={{ width: "auto", padding: "4px 8px", fontSize: "0.78rem" }}>
//                     <option>Update Status</option>
//                     <option>Pending</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option>
//                   </select>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// function AdminManageUsers() {
//   return (
//     <div>
//       <div style={{ marginBottom: "2rem" }}>
//         <div style={{ fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.25rem" }}>Admin</div>
//         <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", color: "var(--espresso)" }}>Manage Users</h1>
//       </div>
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginBottom: "2rem" }}>
//         {[["Total Users", "3,456", "👥"], ["Active Today", "284", "🟢"], ["New This Month", "48", "✨"], ["Premium Members", "182", "⭐"]].map(([l, v, i]) => (
//           <div key={l} style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "1.5rem", textAlign: "center" }}>
//             <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{i}</div>
//             <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "var(--espresso)" }}>{v}</div>
//             <div style={{ fontSize: "0.75rem", color: "var(--dusty-rose)", marginTop: "0.25rem" }}>{l}</div>
//           </div>
//         ))}
//       </div>
//       <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", overflow: "hidden" }}>
//         <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--parchment)" }}>
//           <input className="input" placeholder="Search users..." style={{ maxWidth: 280 }} />
//         </div>
//         <table>
//           <thead><tr><th>User</th><th>Email</th><th>Orders</th><th>Total Spent</th><th>Joined</th><th>Status</th><th>Actions</th></tr></thead>
//           <tbody>
//             {USERS.map(u => (
//               <tr key={u.id}>
//                 <td style={{ fontWeight: 600 }}>{u.name}</td>
//                 <td style={{ color: "var(--dusty-rose)" }}>{u.email}</td>
//                 <td>{u.orders}</td>
//                 <td style={{ color: "var(--terracotta)", fontWeight: 600 }}>{u.spent}</td>
//                 <td>{u.joined}</td>
//                 <td><span className={`status ${u.status === "Active" ? "status-delivered" : "status-shipped"}`}>{u.status}</span></td>
//                 <td>
//                   <div style={{ display: "flex", gap: "0.5rem" }}>
//                     <button className="btn-ghost" style={{ fontSize: "0.72rem" }}>View</button>
//                     <button style={{ background: "none", border: "none", color: "var(--dusty-rose)", cursor: "pointer", fontSize: "0.72rem", fontFamily: "'Jost', sans-serif" }}>Suspend</button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// function AdminAnalytics() {
//   const maxRev = Math.max(...REVENUE);
//   return (
//     <div>
//       <div style={{ marginBottom: "2rem" }}>
//         <div style={{ fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.25rem" }}>Admin</div>
//         <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", color: "var(--espresso)" }}>Sales Analytics</h1>
//       </div>

//       {/* Revenue chart */}
//       <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "2rem", marginBottom: "1.5rem" }}>
//         <div style={{ fontFamily: "'Playfair Display', serif", marginBottom: "2rem" }}>Revenue Overview</div>
//         <div style={{ display: "flex", alignItems: "flex-end", gap: "1rem", height: 180, padding: "0 0.5rem" }}>
//           {MONTHS.map((m, i) => (
//             <div key={m} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
//               <div style={{ fontSize: "0.72rem", color: "var(--terracotta)", fontWeight: 600 }}>${REVENUE[i]}k</div>
//               <div className="bar" style={{ width: "100%", height: `${(REVENUE[i] / maxRev) * 140}px`, minHeight: 20 }} />
//               <div style={{ fontSize: "0.7rem", color: "var(--dusty-rose)" }}>{m}</div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Stats grid */}
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
//         <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "2rem" }}>
//           <div style={{ fontFamily: "'Playfair Display', serif", marginBottom: "1.5rem" }}>Top Categories</div>
//           {[["Women", 42], ["Men", 28], ["Bags", 18], ["Accessories", 12]].map(([cat, pct]) => (
//             <div key={cat} style={{ marginBottom: "1rem" }}>
//               <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", marginBottom: "0.4rem" }}>
//                 <span>{cat}</span><span style={{ fontWeight: 600, color: "var(--terracotta)" }}>{pct}%</span>
//               </div>
//               <div style={{ height: 6, background: "var(--parchment)", borderRadius: 3, overflow: "hidden" }}>
//                 <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(to right, var(--terracotta), var(--amber))", borderRadius: 3 }} />
//               </div>
//             </div>
//           ))}
//         </div>
//         <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "2rem" }}>
//           <div style={{ fontFamily: "'Playfair Display', serif", marginBottom: "1.5rem" }}>Key Metrics</div>
//           {[
//             ["Avg. Order Value", "$145"],
//             ["Conversion Rate", "3.8%"],
//             ["Return Rate", "4.2%"],
//             ["Customer LTV", "$824"],
//             ["Cart Abandonment", "62%"],
//           ].map(([l, v]) => (
//             <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "0.75rem 0", borderBottom: "1px solid var(--parchment)", fontSize: "0.88rem" }}>
//               <span style={{ color: "var(--charcoal)" }}>{l}</span>
//               <span style={{ fontWeight: 700, color: "var(--espresso)" }}>{v}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// function AdminProfilePage() {
//   return (
//     <div>
//       <div style={{ marginBottom: "2rem" }}>
//         <div style={{ fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.25rem" }}>Admin</div>
//         <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", color: "var(--espresso)" }}>Admin Profile</h1>
//       </div>
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", maxWidth: 800 }}>
//         <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "2.5rem", gridColumn: "1 / -1", display: "flex", gap: "2rem", alignItems: "center" }}>
//           <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg, var(--espresso), var(--terracotta))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem", flexShrink: 0 }}>👤</div>
//           <div>
//             <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", color: "var(--espresso)" }}>Admin User</div>
//             <div style={{ color: "var(--dusty-rose)", fontSize: "0.85rem" }}>admin@maison.com</div>
//             <div style={{ marginTop: "0.5rem" }}><span className="status status-delivered">Super Admin</span></div>
//           </div>
//         </div>
//         <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "2rem" }}>
//           <div style={{ fontFamily: "'Playfair Display', serif", marginBottom: "1.5rem" }}>Account Details</div>
//           <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
//             <div><label className="input-label">Name</label><input className="input" defaultValue="Admin User" /></div>
//             <div><label className="input-label">Email</label><input className="input" defaultValue="admin@maison.com" /></div>
//             <button className="btn-primary">Save Changes</button>
//           </div>
//         </div>
//         <div style={{ background: "white", borderRadius: 8, border: "1px solid var(--parchment)", padding: "2rem" }}>
//           <div style={{ fontFamily: "'Playfair Display', serif", marginBottom: "1.5rem" }}>Change Password</div>
//           <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
//             <div><label className="input-label">Current Password</label><input className="input" type="password" placeholder="••••••••" /></div>
//             <div><label className="input-label">New Password</label><input className="input" type="password" placeholder="••••••••" /></div>
//             <button className="btn-secondary">Update Password</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── APP ─────────────────────────────────────────────────────────────────────
// const ADMIN_PAGES = ["admin-dashboard", "admin-add-product", "admin-products", "admin-edit-product", "admin-orders", "admin-users", "admin-analytics", "admin-profile"];

// export default function App() {
//   const [page, setPage] = useState("home");
//   const [cart, setCart] = useState([]);
//   const [wishlist, setWishlist] = useState([]);
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [toast, setToast] = useState(null);

//   const showToast = (msg) => setToast(msg);

//   const addToCart = (product) => {
//     setCart(c => {
//       const exists = c.find(i => i.id === product.id);
//       if (exists) return c.map(i => i.id === product.id ? { ...i, qty: (i.qty || 1) + 1 } : i);
//       return [...c, { ...product, qty: 1 }];
//     });
//     showToast(`Added "${product.name}" to cart`);
//   };

//   const addToWishlist = (product) => {
//     setWishlist(w => {
//       if (w.find(i => i.id === product.id)) return w;
//       showToast(`Saved to wishlist`);
//       return [...w, product];
//     });
//   };

//   const isAdmin = ADMIN_PAGES.includes(page);

//   const renderPage = () => {
//     switch (page) {
//       case "home": return <HomePage products={PRODUCTS} onAddCart={addToCart} onAddWish={addToWishlist} setPage={setPage} setSelectedProduct={setSelectedProduct} />;
//       case "shop": return <ShopPage products={PRODUCTS} onAddCart={addToCart} onAddWish={addToWishlist} setPage={setPage} setSelectedProduct={setSelectedProduct} />;
//       case "product": return <ProductDetailPage product={selectedProduct} onAddCart={addToCart} onAddWish={addToWishlist} setPage={setPage} products={PRODUCTS} setSelectedProduct={setSelectedProduct} />;
//       case "category": return <CategoryPage products={PRODUCTS} onAddCart={addToCart} onAddWish={addToWishlist} setPage={setPage} setSelectedProduct={setSelectedProduct} />;
//       case "cart": return <CartPage cart={cart} setCart={setCart} setPage={setPage} />;
//       case "wishlist": return <WishlistPage wishlist={wishlist} setWishlist={setWishlist} onAddCart={addToCart} setPage={setPage} setSelectedProduct={setSelectedProduct} />;
//       case "checkout": return <CheckoutPage cart={cart} setCart={setCart} setPage={setPage} />;
//       case "order-success": return <OrderSuccessPage setPage={setPage} />;
//       case "orders": return <MyOrdersPage setPage={setPage} />;
//       case "order-detail": return <OrderDetailPage setPage={setPage} />;
//       case "profile": return <ProfilePage setPage={setPage} />;
//       case "login": return <LoginPage setPage={setPage} />;
//       // Admin
//       case "admin-dashboard": return <AdminDashboard setPage={setPage} />;
//       case "admin-add-product": return <AdminAddProduct />;
//       case "admin-products": return <AdminManageProducts setPage={setPage} />;
//       case "admin-edit-product": return <AdminEditProduct />;
//       case "admin-orders": return <AdminManageOrders />;
//       case "admin-users": return <AdminManageUsers />;
//       case "admin-analytics": return <AdminAnalytics />;
//       case "admin-profile": return <AdminProfilePage />;
//       default: return <HomePage products={PRODUCTS} onAddCart={addToCart} onAddWish={addToWishlist} setPage={setPage} setSelectedProduct={setSelectedProduct} />;
//     }
//   };

//   return (
//     <>
//       <Navbar page={page} setPage={setPage} cartCount={cart.reduce((s, i) => s + (i.qty || 1), 0)} wishCount={wishlist.length} />

//       {isAdmin ? (
//         <div style={{ paddingTop: 68 }}>
//           <AdminLayout page={page} setPage={setPage}>
//             {renderPage()}
//           </AdminLayout>
//         </div>
//       ) : (
//         renderPage()
//       )}

//       {/* Admin toggle button */}
//       <button
//         onClick={() => setPage(isAdmin ? "home" : "admin-dashboard")}
//         style={{ position: "fixed", bottom: "2rem", left: "2rem", background: "var(--espresso)", color: "var(--amber)", border: "none", borderRadius: 100, padding: "0.6rem 1.2rem", cursor: "pointer", fontFamily: "'Jost', sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", boxShadow: "0 4px 20px rgba(28,15,10,0.3)", zIndex: 50 }}>
//         {isAdmin ? "← User View" : "Admin Panel"}
//       </button>

//       {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
//     </>
//   );
// }








