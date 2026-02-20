// // import { useState, useEffect, useReducer, createContext, useContext, useCallback } from "react";

// // // ============================================================
// // // GLOBAL STYLES
// // // ============================================================
// // const GlobalStyle = () => (
// //   <style>{`
// //     @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

// //     *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

// //     :root {
// //       --sand: #f5f0e8;
// //       --cream: #faf7f2;
// //       --charcoal: #1a1a18;
// //       --warm-gray: #7a7570;
// //       --taupe: #c4b8a8;
// //       --terracotta: #b5644a;
// //       --olive: #5c6445;
// //       --gold: #c9a84c;
// //       --card-bg: #fff;
// //       --border: #e8e2d9;
// //     }

// //     html { scroll-behavior: smooth; }

// //     body {
// //       font-family: 'DM Sans', sans-serif;
// //       background: var(--cream);
// //       color: var(--charcoal);
// //       line-height: 1.6;
// //       min-height: 100vh;
// //     }

// //     h1, h2, h3, h4, h5 {
// //       font-family: 'Cormorant Garamond', serif;
// //       font-weight: 400;
// //       line-height: 1.2;
// //     }

// //     button { cursor: pointer; border: none; background: none; font-family: inherit; }
// //     a { text-decoration: none; color: inherit; }
// //     input, select, textarea { font-family: inherit; }

// //     ::-webkit-scrollbar { width: 6px; }
// //     ::-webkit-scrollbar-track { background: var(--sand); }
// //     ::-webkit-scrollbar-thumb { background: var(--taupe); border-radius: 3px; }

// //     /* Animations */
// //     @keyframes fadeIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
// //     @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
// //     @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
// //     @keyframes spin { to { transform: rotate(360deg); } }

// //     .fade-in { animation: fadeIn 0.5s ease forwards; }

// //     /* Toast */
// //     .toast {
// //       position: fixed; bottom: 24px; right: 24px; z-index: 9999;
// //       background: var(--charcoal); color: white;
// //       padding: 14px 24px; border-radius: 4px;
// //       font-size: 14px; animation: slideIn 0.3s ease;
// //       box-shadow: 0 8px 32px rgba(0,0,0,0.2);
// //     }
// //     .toast.success { border-left: 3px solid var(--olive); }
// //     .toast.error { border-left: 3px solid var(--terracotta); }

// //     /* Badge */
// //     .badge {
// //       display: inline-flex; align-items: center; justify-content: center;
// //       background: var(--terracotta); color: white;
// //       width: 18px; height: 18px; border-radius: 50%;
// //       font-size: 10px; font-weight: 600;
// //       position: absolute; top: -6px; right: -6px;
// //     }

// //     /* Buttons */
// //     .btn-primary {
// //       background: var(--charcoal); color: white;
// //       padding: 12px 32px; border-radius: 2px;
// //       font-size: 13px; font-weight: 500; letter-spacing: 1.5px;
// //       text-transform: uppercase; transition: all 0.2s;
// //       display: inline-flex; align-items: center; gap: 8px;
// //     }
// //     .btn-primary:hover { background: var(--terracotta); transform: translateY(-1px); }

// //     .btn-outline {
// //       border: 1px solid var(--charcoal); color: var(--charcoal);
// //       padding: 11px 32px; border-radius: 2px;
// //       font-size: 13px; font-weight: 500; letter-spacing: 1.5px;
// //       text-transform: uppercase; transition: all 0.2s;
// //       display: inline-flex; align-items: center; gap: 8px;
// //     }
// //     .btn-outline:hover { background: var(--charcoal); color: white; }

// //     .btn-sm {
// //       padding: 8px 20px; font-size: 12px;
// //     }

// //     /* Cards */
// //     .card {
// //       background: var(--card-bg);
// //       border: 1px solid var(--border);
// //       border-radius: 4px;
// //       overflow: hidden;
// //     }

// //     /* Product Card */
// //     .product-card {
// //       background: var(--card-bg);
// //       border: 1px solid var(--border);
// //       border-radius: 4px;
// //       overflow: hidden;
// //       transition: all 0.3s ease;
// //       cursor: pointer;
// //     }
// //     .product-card:hover { transform: translateY(-4px); box-shadow: 0 16px 48px rgba(0,0,0,0.08); }
// //     .product-card:hover .product-img { transform: scale(1.04); }

// //     .product-img-wrap { overflow: hidden; aspect-ratio: 3/4; background: var(--sand); position: relative; }
// //     .product-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }

// //     /* Input styles */
// //     .input {
// //       width: 100%; padding: 12px 16px;
// //       border: 1px solid var(--border);
// //       border-radius: 2px; background: white;
// //       font-size: 14px; color: var(--charcoal);
// //       transition: border-color 0.2s; outline: none;
// //     }
// //     .input:focus { border-color: var(--charcoal); }

// //     .label {
// //       display: block; font-size: 12px;
// //       font-weight: 500; letter-spacing: 1px;
// //       text-transform: uppercase; color: var(--warm-gray);
// //       margin-bottom: 6px;
// //     }

// //     /* Grid layouts */
// //     .product-grid {
// //       display: grid;
// //       grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
// //       gap: 24px;
// //     }

// //     /* Star rating */
// //     .stars { color: var(--gold); letter-spacing: 2px; font-size: 14px; }

// //     /* Tags */
// //     .tag {
// //       display: inline-block; padding: 4px 12px;
// //       border: 1px solid var(--border); border-radius: 20px;
// //       font-size: 12px; color: var(--warm-gray);
// //       cursor: pointer; transition: all 0.2s;
// //     }
// //     .tag:hover, .tag.active { background: var(--charcoal); color: white; border-color: var(--charcoal); }

// //     /* Admin sidebar */
// //     .admin-sidebar {
// //       width: 240px; min-height: calc(100vh - 64px);
// //       background: var(--charcoal); color: white;
// //       padding: 32px 0; flex-shrink: 0;
// //     }

// //     .admin-nav-item {
// //       display: flex; align-items: center; gap: 12px;
// //       padding: 14px 24px; font-size: 13px; font-weight: 500;
// //       cursor: pointer; transition: all 0.2s; letter-spacing: 0.5px;
// //       color: rgba(255,255,255,0.65);
// //     }
// //     .admin-nav-item:hover, .admin-nav-item.active {
// //       background: rgba(255,255,255,0.08);
// //       color: white;
// //       border-left: 3px solid var(--terracotta);
// //     }

// //     /* Status chips */
// //     .status {
// //       display: inline-flex; align-items: center; gap: 6px;
// //       padding: 4px 12px; border-radius: 20px;
// //       font-size: 12px; font-weight: 500;
// //     }
// //     .status::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
// //     .status.pending { background: #fef3c7; color: #92400e; }
// //     .status.processing { background: #dbeafe; color: #1e40af; }
// //     .status.shipped { background: #d1fae5; color: #065f46; }
// //     .status.delivered { background: #ecfdf5; color: #047857; }
// //     .status.cancelled { background: #fee2e2; color: #991b1b; }

// //     /* Divider */
// //     .divider { border: none; border-top: 1px solid var(--border); margin: 24px 0; }

// //     /* Section padding */
// //     .section { padding: 80px 0; }
// //     .container { max-width: 1280px; margin: 0 auto; padding: 0 24px; }

// //     /* Table */
// //     table { width: 100%; border-collapse: collapse; }
// //     th { text-align: left; font-size: 11px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: var(--warm-gray); padding: 12px 16px; border-bottom: 1px solid var(--border); background: var(--sand); }
// //     td { padding: 14px 16px; border-bottom: 1px solid var(--border); font-size: 14px; vertical-align: middle; }
// //     tr:last-child td { border-bottom: none; }
// //     tr:hover td { background: var(--sand); }

// //     /* Overlay */
// //     .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 900; }

// //     /* Modal */
// //     .modal {
// //       position: fixed; top: 50%; left: 50%; transform: translate(-50%,-50%);
// //       background: white; border-radius: 8px; padding: 40px;
// //       z-index: 1000; width: 90%; max-width: 500px;
// //       box-shadow: 0 32px 80px rgba(0,0,0,0.2);
// //     }

// //     /* Quantity control */
// //     .qty-ctrl { display: flex; align-items: center; border: 1px solid var(--border); border-radius: 2px; overflow: hidden; }
// //     .qty-ctrl button { width: 36px; height: 36px; font-size: 16px; transition: background 0.2s; }
// //     .qty-ctrl button:hover { background: var(--sand); }
// //     .qty-ctrl span { min-width: 40px; text-align: center; font-size: 14px; border-left: 1px solid var(--border); border-right: 1px solid var(--border); height: 36px; display: flex; align-items: center; justify-content: center; }

// //     /* Loader */
// //     .loader { width: 40px; height: 40px; border: 3px solid var(--border); border-top-color: var(--charcoal); border-radius: 50%; animation: spin 0.8s linear infinite; margin: 80px auto; }

// //     /* Responsive */
// //     @media (max-width: 768px) {
// //       .product-grid { grid-template-columns: repeat(2, 1fr); gap: 16px; }
// //       .hide-mobile { display: none !important; }
// //       .section { padding: 48px 0; }
// //     }
// //     @media (max-width: 480px) {
// //       .product-grid { grid-template-columns: 1fr; }
// //     }
// //   `}</style>
// // );

// // // ============================================================
// // // MOCK DATA
// // // ============================================================
// // const PRODUCTS = [
// //   { id: 1, name: "Linen Wrap Coat", price: 248, originalPrice: 320, category: "Outerwear", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80", rating: 4.8, reviews: 124, stock: 15, description: "Crafted from premium Belgian linen, this wrap coat drapes effortlessly for a relaxed yet polished silhouette. Features deep side pockets and a self-tie belt.", badge: "Bestseller" },
// //   { id: 2, name: "Silk Slip Dress", price: 189, originalPrice: null, category: "Dresses", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80", rating: 4.6, reviews: 89, stock: 8, description: "Pure silk charmeuse in a bias cut that skims the body beautifully. Adjustable spaghetti straps and a delicate lace trim.", badge: "New" },
// //   { id: 3, name: "Wide-Leg Trousers", price: 145, originalPrice: 180, category: "Bottoms", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80", rating: 4.7, reviews: 203, stock: 22, description: "Tailored in fluid crepe fabric with a high waist and wide silhouette. Side zip closure and invisible pockets.", badge: null },
// //   { id: 4, name: "Cashmere Turtleneck", price: 320, originalPrice: null, category: "Knitwear", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80", rating: 4.9, reviews: 67, stock: 11, description: "Grade-A Mongolian cashmere in a relaxed fit. Ribbed cuffs, hem, and collar for a polished finish.", badge: "Premium" },
// //   { id: 5, name: "Structured Blazer", price: 295, originalPrice: 380, category: "Outerwear", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80", rating: 4.5, reviews: 156, stock: 9, description: "Italian wool blend with a modern slim silhouette. Notch lapel, welt pockets, and a single-button closure.", badge: "Sale" },
// //   { id: 6, name: "Linen Midi Skirt", price: 98, originalPrice: null, category: "Bottoms", image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80", rating: 4.4, reviews: 92, stock: 30, description: "Breezy linen in a relaxed A-line cut. Elastic waistband and a raw hem for an effortlessly undone look.", badge: null },
// //   { id: 7, name: "Oversized Cotton Shirt", price: 85, originalPrice: null, category: "Tops", image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80", rating: 4.6, reviews: 318, stock: 45, description: "100% organic cotton with a generous, slouchy fit. Perfect for tucking in or wearing oversized.", badge: "Bestseller" },
// //   { id: 8, name: "Merino Cardigan", price: 175, originalPrice: 220, category: "Knitwear", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80", rating: 4.7, reviews: 141, stock: 17, description: "Extra-fine merino wool with a relaxed open-front silhouette. Ribbed texture and dropped shoulders.", badge: "Sale" },
// //   { id: 9, name: "Tailored Shorts", price: 112, originalPrice: null, category: "Bottoms", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600&q=80", rating: 4.3, reviews: 74, stock: 20, description: "Tailored in a cotton-linen blend with a pleated front and turn-up cuffs. Side pockets and zip fly.", badge: "New" },
// //   { id: 10, name: "Slip Skirt", price: 128, originalPrice: null, category: "Bottoms", image: "https://images.unsplash.com/photo-1562572159-4efd90232c9e?w=600&q=80", rating: 4.5, reviews: 88, stock: 14, description: "Satin-finish slip skirt with lace trim at the hem. Invisible zip at the back.", badge: null },
// //   { id: 11, name: "Raw Denim Jacket", price: 210, originalPrice: 265, category: "Outerwear", image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80", rating: 4.6, reviews: 112, stock: 7, description: "Japanese selvedge denim with a classic trucker silhouette. Gets better with every wash.", badge: "Sale" },
// //   { id: 12, name: "Ribbed Tank Top", price: 55, originalPrice: null, category: "Tops", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80", rating: 4.8, reviews: 445, stock: 60, description: "Fine-rib cotton in a body-skimming fit. Versatile and minimal—a wardrobe essential.", badge: "Bestseller" },
// // ];

// // const CATEGORIES = ["All", "Outerwear", "Dresses", "Bottoms", "Knitwear", "Tops"];

// // const ORDERS = [
// //   { id: "ORD-2024-001", date: "2024-01-15", status: "delivered", total: 433, items: [{ productId: 1, name: "Linen Wrap Coat", qty: 1, price: 248 }, { productId: 6, name: "Linen Midi Skirt", qty: 1, price: 98 }, { productId: 12, name: "Ribbed Tank Top", qty: 1, price: 55 }] },
// //   { id: "ORD-2024-002", date: "2024-02-03", status: "shipped", total: 189, items: [{ productId: 2, name: "Silk Slip Dress", qty: 1, price: 189 }] },
// //   { id: "ORD-2024-003", date: "2024-02-18", status: "processing", total: 320, items: [{ productId: 4, name: "Cashmere Turtleneck", qty: 1, price: 320 }] },
// // ];

// // const USERS = [
// //   { id: 1, name: "Aria Singh", email: "aria@example.com", role: "user", orders: 5, joined: "2023-10-01", blocked: false },
// //   { id: 2, name: "Marcus Chen", email: "marcus@example.com", role: "user", orders: 2, joined: "2023-11-14", blocked: false },
// //   { id: 3, name: "Elena Rossi", email: "elena@example.com", role: "user", orders: 8, joined: "2023-09-05", blocked: false },
// //   { id: 4, name: "Noah Williams", email: "noah@example.com", role: "admin", orders: 0, joined: "2023-08-01", blocked: false },
// // ];

// // // ============================================================
// // // CONTEXT
// // // ============================================================
// // const AppContext = createContext();

// // function cartReducer(state, action) {
// //   switch (action.type) {
// //     case 'ADD': {
// //       const exists = state.items.find(i => i.id === action.product.id);
// //       if (exists) return { ...state, items: state.items.map(i => i.id === action.product.id ? { ...i, qty: i.qty + 1 } : i) };
// //       return { ...state, items: [...state.items, { ...action.product, qty: 1 }] };
// //     }
// //     case 'REMOVE': return { ...state, items: state.items.filter(i => i.id !== action.id) };
// //     case 'UPDATE_QTY': return { ...state, items: state.items.map(i => i.id === action.id ? { ...i, qty: Math.max(1, action.qty) } : i) };
// //     case 'CLEAR': return { ...state, items: [] };
// //     default: return state;
// //   }
// // }

// // function AppProvider({ children }) {
// //   const [cart, dispatch] = useReducer(cartReducer, { items: [] });
// //   const [wishlist, setWishlist] = useState([]);
// //   const [user, setUser] = useState(null);
// //   const [toast, setToast] = useState(null);
// //   const [page, setPage] = useState('home');
// //   const [selectedProduct, setSelectedProduct] = useState(null);
// //   const [selectedOrder, setSelectedOrder] = useState(null);
// //   const [orders, setOrders] = useState(ORDERS);
// //   const [products, setProducts] = useState(PRODUCTS);
// //   const [users, setUsers] = useState(USERS);

// //   const showToast = useCallback((msg, type = 'success') => {
// //     setToast({ msg, type });
// //     setTimeout(() => setToast(null), 3000);
// //   }, []);

// //   const addToCart = useCallback((product) => {
// //     dispatch({ type: 'ADD', product });
// //     showToast(`${product.name} added to cart`);
// //   }, [showToast]);

// //   const toggleWishlist = useCallback((product) => {
// //     setWishlist(prev => {
// //       const exists = prev.find(i => i.id === product.id);
// //       if (exists) { showToast(`Removed from wishlist`); return prev.filter(i => i.id !== product.id); }
// //       showToast(`Added to wishlist ♥`);
// //       return [...prev, product];
// //     });
// //   }, [showToast]);

// //   const placeOrder = useCallback((shippingInfo) => {
// //     const newOrder = {
// //       id: `ORD-2024-${String(orders.length + 1).padStart(3, '0')}`,
// //       date: new Date().toISOString().split('T')[0],
// //       status: 'pending',
// //       total: cart.items.reduce((s, i) => s + i.price * i.qty, 0),
// //       items: cart.items.map(i => ({ productId: i.id, name: i.name, qty: i.qty, price: i.price })),
// //       ...shippingInfo,
// //     };
// //     setOrders(prev => [newOrder, ...prev]);
// //     dispatch({ type: 'CLEAR' });
// //     return newOrder;
// //   }, [cart.items, orders.length]);

// //   const cartCount = cart.items.reduce((s, i) => s + i.qty, 0);
// //   const cartTotal = cart.items.reduce((s, i) => s + i.price * i.qty, 0);

// //   return (
// //     <AppContext.Provider value={{ cart, dispatch, cartCount, cartTotal, wishlist, user, setUser, toast, showToast, page, setPage, selectedProduct, setSelectedProduct, selectedOrder, setSelectedOrder, orders, setOrders, products, setProducts, users, setUsers, addToCart, toggleWishlist, placeOrder }}>
// //       {children}
// //     </AppContext.Provider>
// //   );
// // }

// // const useApp = () => useContext(AppContext);

// // // ============================================================
// // // ICONS
// // // ============================================================
// // const Icon = ({ name, size = 20 }) => {
// //   const icons = {
// //     cart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>,
// //     heart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
// //     'heart-fill': <svg width={size} height={size} viewBox="0 0 24 24" fill="#b5644a" stroke="#b5644a" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
// //     user: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
// //     search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
// //     menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
// //     x: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
// //     chevron: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="9 18 15 12 9 6"/></svg>,
// //     'chevron-down': <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="6 9 12 15 18 9"/></svg>,
// //     arrow: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
// //     check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>,
// //     trash: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>,
// //     edit: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
// //     package: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
// //     chart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
// //     users: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
// //     home: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
// //     logout: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
// //     plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
// //     info: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
// //     star: '★',
// //   };
// //   const icon = icons[name];
// //   if (typeof icon === 'string') return <span>{icon}</span>;
// //   return icon || null;
// // };

// // const Stars = ({ rating }) => (
// //   <div className="stars">{'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}</div>
// // );

// // // ============================================================
// // // NAVBAR
// // // ============================================================
// // function Navbar() {
// //   const { cartCount, wishlist, user, setUser, setPage, page, showToast } = useApp();
// //   const [scrolled, setScrolled] = useState(false);
// //   const [mobileMenu, setMobileMenu] = useState(false);

// //   useEffect(() => {
// //     const fn = () => setScrolled(window.scrollY > 20);
// //     window.addEventListener('scroll', fn);
// //     return () => window.removeEventListener('scroll', fn);
// //   }, []);

// //   const nav = (p) => { setPage(p); setMobileMenu(false); };

// //   return (
// //     <>
// //       <header style={{
// //         position: 'sticky', top: 0, zIndex: 800,
// //         background: scrolled ? 'rgba(250,247,242,0.95)' : 'var(--cream)',
// //         backdropFilter: 'blur(12px)',
// //         borderBottom: '1px solid var(--border)',
// //         transition: 'all 0.3s',
// //       }}>
// //         <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
// //           {/* Logo */}
// //           <div onClick={() => nav('home')} style={{ cursor: 'pointer' }}>
// //             <h1 style={{ fontFamily: 'Cormorant Garamond', fontSize: 26, fontWeight: 300, letterSpacing: 4, textTransform: 'uppercase' }}>Maison</h1>
// //             <div style={{ fontSize: 9, letterSpacing: 6, color: 'var(--warm-gray)', textTransform: 'uppercase', marginTop: -4 }}>Atelier</div>
// //           </div>

// //           {/* Nav */}
// //           <nav className="hide-mobile" style={{ display: 'flex', gap: 36 }}>
// //             {['home', 'shop', 'categories'].map(p => (
// //               <span key={p} onClick={() => nav(p)} style={{
// //                 fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', cursor: 'pointer',
// //                 fontWeight: 500, color: page === p ? 'var(--terracotta)' : 'var(--charcoal)',
// //                 paddingBottom: 4, borderBottom: page === p ? '1px solid var(--terracotta)' : '1px solid transparent',
// //                 transition: 'all 0.2s',
// //               }}>{p}</span>
// //             ))}
// //           </nav>

// //           {/* Actions */}
// //           <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
// //             <button onClick={() => nav('shop')} style={{ color: 'var(--charcoal)', transition: 'color 0.2s' }}><Icon name="search" size={18} /></button>

// //             <button onClick={() => nav('wishlist')} style={{ position: 'relative', color: 'var(--charcoal)' }}>
// //               <Icon name="heart" size={18} />
// //               {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
// //             </button>

// //             <button onClick={() => nav('cart')} style={{ position: 'relative', color: 'var(--charcoal)' }}>
// //               <Icon name="cart" size={18} />
// //               {cartCount > 0 && <span className="badge">{cartCount}</span>}
// //             </button>

// //             <button onClick={() => {
// //               if (user) nav('profile');
// //               else nav('login');
// //             }} style={{ color: 'var(--charcoal)' }}>
// //               {user ? (
// //                 <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'var(--charcoal)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600 }}>
// //                   {user.name?.[0]}
// //                 </div>
// //               ) : <Icon name="user" size={18} />}
// //             </button>

// //             <button className="hide-mobile" onClick={() => { setMobileMenu(false); }} style={{ display: 'none' }}></button>
// //             <button style={{ color: 'var(--charcoal)' }} onClick={() => setMobileMenu(!mobileMenu)}
// //               className="show-mobile">
// //               <Icon name="menu" size={20} />
// //             </button>
// //           </div>
// //         </div>

// //         {/* Announcement */}
// //         <div style={{ background: 'var(--charcoal)', color: 'white', textAlign: 'center', padding: '8px 16px', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>
// //           Complimentary shipping on orders over $200 · <span style={{ color: 'var(--gold)', cursor: 'pointer' }} onClick={() => nav('shop')}>Shop Now</span>
// //         </div>
// //       </header>

// //       {/* Mobile menu */}
// //       {mobileMenu && (
// //         <>
// //           <div className="overlay" onClick={() => setMobileMenu(false)} />
// //           <div style={{ position: 'fixed', top: 0, left: 0, width: '80%', maxWidth: 320, height: '100vh', background: 'white', zIndex: 850, padding: 40, animation: 'slideIn 0.3s ease' }}>
// //             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
// //               <span style={{ fontFamily: 'Cormorant Garamond', fontSize: 22 }}>Maison</span>
// //               <button onClick={() => setMobileMenu(false)}><Icon name="x" size={20} /></button>
// //             </div>
// //             {['home', 'shop', 'categories', 'wishlist', 'cart', user ? 'profile' : 'login'].map(p => (
// //               <div key={p} onClick={() => nav(p)} style={{ padding: '16px 0', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}>{p}</div>
// //             ))}
// //             {user?.role === 'admin' && (
// //               <div onClick={() => nav('admin')} style={{ padding: '16px 0', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', borderBottom: '1px solid var(--border)', cursor: 'pointer', color: 'var(--terracotta)' }}>Admin Panel</div>
// //             )}
// //             {user && (
// //               <div onClick={() => { setUser(null); setMobileMenu(false); showToast('Logged out'); }} style={{ padding: '16px 0', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', cursor: 'pointer', color: 'var(--warm-gray)' }}>Logout</div>
// //             )}
// //           </div>
// //         </>
// //       )}
// //     </>
// //   );
// // }

// // // ============================================================
// // // FOOTER
// // // ============================================================
// // function Footer() {
// //   const { setPage } = useApp();
// //   return (
// //     <footer style={{ background: 'var(--charcoal)', color: 'white', padding: '64px 0 32px' }}>
// //       <div className="container">
// //         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 48, marginBottom: 48 }}>
// //           <div>
// //             <h3 style={{ fontSize: 22, fontWeight: 300, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 16 }}>Maison</h3>
// //             <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, maxWidth: 220 }}>Curated garments crafted with intention. For those who value quality over quantity.</p>
// //           </div>
// //           {[
// //             { title: 'Shop', links: [['New Arrivals', 'shop'], ['Outerwear', 'categories'], ['Knitwear', 'categories'], ['Sale', 'shop']] },
// //             { title: 'Help', links: [['Sizing Guide', 'shop'], ['Returns', 'shop'], ['Track Order', 'orders'], ['Contact', 'shop']] },
// //             { title: 'Account', links: [['Login', 'login'], ['Register', 'login'], ['My Orders', 'orders'], ['Profile', 'profile']] },
// //           ].map(col => (
// //             <div key={col.title}>
// //               <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20, color: 'var(--taupe)' }}>{col.title}</div>
// //               {col.links.map(([label, p]) => (
// //                 <div key={label} onClick={() => setPage(p)} style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 10, cursor: 'pointer', transition: 'color 0.2s' }}
// //                   onMouseEnter={e => e.target.style.color = 'white'}
// //                   onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
// //                 >{label}</div>
// //               ))}
// //             </div>
// //           ))}
// //         </div>
// //         <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', margin: '0 0 24px' }} />
// //         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
// //           <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>© 2024 Maison Atelier. All rights reserved.</span>
// //           <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>Made with craftsmanship</span>
// //         </div>
// //       </div>
// //     </footer>
// //   );
// // }

// // // ============================================================
// // // PRODUCT CARD
// // // ============================================================
// // function ProductCard({ product }) {
// //   const { addToCart, toggleWishlist, wishlist, setPage, setSelectedProduct } = useApp();
// //   const inWishlist = wishlist.find(i => i.id === product.id);
// //   const [hovered, setHovered] = useState(false);

// //   return (
// //     <div className="product-card" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
// //       <div className="product-img-wrap" onClick={() => { setSelectedProduct(product); setPage('product'); }}>
// //         <img src={product.image} alt={product.name} className="product-img" loading="lazy" />
// //         {product.badge && (
// //           <span style={{
// //             position: 'absolute', top: 12, left: 12,
// //             background: product.badge === 'Sale' ? 'var(--terracotta)' : product.badge === 'Premium' ? 'var(--gold)' : 'var(--charcoal)',
// //             color: 'white', fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase',
// //             padding: '4px 10px', borderRadius: 2,
// //           }}>{product.badge}</span>
// //         )}
// //         <button
// //           onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
// //           style={{ position: 'absolute', top: 12, right: 12, background: 'white', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: hovered ? 1 : 0, transition: 'opacity 0.2s', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
// //         >
// //           <Icon name={inWishlist ? 'heart-fill' : 'heart'} size={16} />
// //         </button>
// //         <button
// //           className="btn-primary"
// //           onClick={(e) => { e.stopPropagation(); addToCart(product); }}
// //           style={{ position: 'absolute', bottom: 0, left: 0, right: 0, borderRadius: 0, opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(8px)', transition: 'all 0.3s', justifyContent: 'center' }}
// //         >
// //           Add to Cart
// //         </button>
// //       </div>
// //       <div style={{ padding: '16px' }} onClick={() => { setSelectedProduct(product); setPage('product'); }}>
// //         <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 4 }}>{product.category}</div>
// //         <div style={{ fontFamily: 'Cormorant Garamond', fontSize: 17, marginBottom: 6 }}>{product.name}</div>
// //         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
// //           <div>
// //             <span style={{ fontSize: 15, fontWeight: 600 }}>${product.price}</span>
// //             {product.originalPrice && <span style={{ fontSize: 13, color: 'var(--warm-gray)', textDecoration: 'line-through', marginLeft: 8 }}>${product.originalPrice}</span>}
// //           </div>
// //           <div style={{ fontSize: 12, color: 'var(--warm-gray)' }}>
// //             <span style={{ color: 'var(--gold)' }}>★</span> {product.rating}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // PAGE: HOME
// // // ============================================================
// // function HomePage() {
// //   const { setPage, products, addToCart } = useApp();
// //   const featured = products.filter(p => p.badge === 'Bestseller').slice(0, 4);

// //   return (
// //     <div className="fade-in">
// //       {/* Hero */}
// //       <section style={{ position: 'relative', height: '90vh', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
// //         <img
// //           src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
// //           alt="Hero"
// //           style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
// //         />
// //         <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 60%)' }} />
// //         <div className="container" style={{ position: 'relative', zIndex: 1, paddingBottom: 80 }}>
// //           <div style={{ maxWidth: 520 }}>
// //             <p style={{ fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: 16 }}>Spring / Summer 2024</p>
// //             <h1 style={{ fontSize: 'clamp(48px, 7vw, 88px)', fontWeight: 300, lineHeight: 1, color: 'white', marginBottom: 24 }}>
// //               Dressed<br/>in Silence
// //             </h1>
// //             <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.8)', marginBottom: 36, lineHeight: 1.7 }}>A collection for those who let their clothes speak without saying a word.</p>
// //             <div style={{ display: 'flex', gap: 16 }}>
// //               <button className="btn-primary" onClick={() => setPage('shop')} style={{ background: 'white', color: 'var(--charcoal)' }}>Explore Collection <Icon name="arrow" size={16} /></button>
// //               <button className="btn-outline" onClick={() => setPage('categories')} style={{ borderColor: 'white', color: 'white' }}>Categories</button>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Category strips */}
// //       <section className="section" style={{ background: 'var(--sand)' }}>
// //         <div className="container">
// //           <div style={{ textAlign: 'center', marginBottom: 48 }}>
// //             <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 12 }}>Explore</p>
// //             <h2 style={{ fontSize: 42 }}>Shop by Category</h2>
// //           </div>
// //           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
// //             {[
// //               { name: 'Outerwear', img: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500&q=80' },
// //               { name: 'Dresses', img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&q=80' },
// //               { name: 'Knitwear', img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&q=80' },
// //               { name: 'Bottoms', img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&q=80' },
// //               { name: 'Tops', img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=500&q=80' },
// //             ].map(cat => (
// //               <div key={cat.name} onClick={() => setPage('categories')} style={{ position: 'relative', aspectRatio: '3/4', borderRadius: 4, overflow: 'hidden', cursor: 'pointer' }}>
// //                 <img src={cat.img} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
// //                   onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
// //                   onMouseLeave={e => e.target.style.transform = 'scale(1)'}
// //                 />
// //                 <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)', display: 'flex', alignItems: 'flex-end', padding: 20 }}>
// //                   <span style={{ color: 'white', fontSize: 16, fontFamily: 'Cormorant Garamond', letterSpacing: 1 }}>{cat.name}</span>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Bestsellers */}
// //       <section className="section">
// //         <div className="container">
// //           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
// //             <div>
// //               <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 8 }}>Most Loved</p>
// //               <h2 style={{ fontSize: 40 }}>Bestsellers</h2>
// //             </div>
// //             <button className="btn-outline" onClick={() => setPage('shop')}>View All</button>
// //           </div>
// //           <div className="product-grid">
// //             {featured.map(p => <ProductCard key={p.id} product={p} />)}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Philosophy */}
// //       <section style={{ background: 'var(--charcoal)', padding: '100px 0' }}>
// //         <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
// //           <div>
// //             <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&q=80" alt="Philosophy" style={{ width: '100%', height: 500, objectFit: 'cover', borderRadius: 4 }} />
// //           </div>
// //           <div style={{ color: 'white' }}>
// //             <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--taupe)', marginBottom: 20 }}>Our Philosophy</p>
// //             <h2 style={{ fontSize: 48, fontWeight: 300, lineHeight: 1.1, marginBottom: 24 }}>Slow fashion,<br/>lasting beauty.</h2>
// //             <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: 32 }}>Every garment is crafted with intention — from ethically sourced natural fibres to artisan workshops committed to fair practices. We believe in fewer, better pieces.</p>
// //             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 40 }}>
// //               {[['100%', 'Natural Fibres'], ['30+', 'Artisan Makers'], ['4', 'Collections/Year'], ['0', 'Fast Fashion']].map(([n, l]) => (
// //                 <div key={l}>
// //                   <div style={{ fontSize: 36, fontFamily: 'Cormorant Garamond', color: 'var(--gold)' }}>{n}</div>
// //                   <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', letterSpacing: 1, textTransform: 'uppercase' }}>{l}</div>
// //                 </div>
// //               ))}
// //             </div>
// //             <button className="btn-primary" onClick={() => setPage('shop')} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.3)', color: 'white' }}>Discover More</button>
// //           </div>
// //         </div>
// //       </section>

// //       {/* New Arrivals */}
// //       <section className="section">
// //         <div className="container">
// //           <div style={{ textAlign: 'center', marginBottom: 48 }}>
// //             <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 8 }}>Just In</p>
// //             <h2 style={{ fontSize: 42 }}>New Arrivals</h2>
// //           </div>
// //           <div className="product-grid">
// //             {products.filter(p => p.badge === 'New' || !p.badge).slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Newsletter */}
// //       <section style={{ background: 'var(--sand)', padding: '80px 0' }}>
// //         <div className="container" style={{ maxWidth: 560, textAlign: 'center' }}>
// //           <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 16 }}>Join Us</p>
// //           <h2 style={{ fontSize: 42, marginBottom: 16 }}>Stay in the Know</h2>
// //           <p style={{ fontSize: 14, color: 'var(--warm-gray)', marginBottom: 32 }}>Subscribe for early access to new collections, editorial features, and exclusive offers.</p>
// //           <div style={{ display: 'flex', gap: 0, maxWidth: 420, margin: '0 auto' }}>
// //             <input className="input" type="email" placeholder="Your email address" style={{ borderRadius: '2px 0 0 2px', flex: 1 }} />
// //             <button className="btn-primary" style={{ borderRadius: '0 2px 2px 0', whiteSpace: 'nowrap' }}>Subscribe</button>
// //           </div>
// //         </div>
// //       </section>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // PAGE: SHOP
// // // ============================================================
// // function ShopPage() {
// //   const { products } = useApp();
// //   const [search, setSearch] = useState('');
// //   const [category, setCategory] = useState('All');
// //   const [sort, setSort] = useState('default');
// //   const [page, setLocalPage] = useState(1);
// //   const PER_PAGE = 8;

// //   let filtered = products.filter(p => {
// //     const matchCat = category === 'All' || p.category === category;
// //     const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
// //     return matchCat && matchSearch;
// //   });

// //   if (sort === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
// //   if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
// //   if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

// //   const total = filtered.length;
// //   const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
// //   const totalPages = Math.ceil(total / PER_PAGE);

// //   return (
// //     <div className="fade-in">
// //       {/* Header */}
// //       <div style={{ background: 'var(--sand)', padding: '60px 0 40px', textAlign: 'center' }}>
// //         <div className="container">
// //           <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 12 }}>Collection</p>
// //           <h1 style={{ fontSize: 52, fontWeight: 300 }}>All Products</h1>
// //         </div>
// //       </div>

// //       <div className="container" style={{ paddingTop: 48, paddingBottom: 80 }}>
// //         {/* Filters */}
// //         <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 32, alignItems: 'center', justifyContent: 'space-between' }}>
// //           <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
// //             {CATEGORIES.map(c => (
// //               <button key={c} className={`tag ${category === c ? 'active' : ''}`} onClick={() => { setCategory(c); setLocalPage(1); }}>{c}</button>
// //             ))}
// //           </div>
// //           <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
// //             <div style={{ position: 'relative' }}>
// //               <input className="input" placeholder="Search..." value={search} onChange={e => { setSearch(e.target.value); setLocalPage(1); }} style={{ paddingLeft: 40, width: 200 }} />
// //               <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--warm-gray)' }}><Icon name="search" size={16} /></span>
// //             </div>
// //             <select className="input" value={sort} onChange={e => setSort(e.target.value)} style={{ width: 'auto' }}>
// //               <option value="default">Featured</option>
// //               <option value="price-asc">Price: Low to High</option>
// //               <option value="price-desc">Price: High to Low</option>
// //               <option value="rating">Top Rated</option>
// //             </select>
// //           </div>
// //         </div>

// //         <p style={{ fontSize: 13, color: 'var(--warm-gray)', marginBottom: 24 }}>{total} results</p>

// //         <div className="product-grid">
// //           {paginated.map(p => <ProductCard key={p.id} product={p} />)}
// //         </div>

// //         {/* Pagination */}
// //         {totalPages > 1 && (
// //           <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 48 }}>
// //             {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
// //               <button key={n} onClick={() => setLocalPage(n)} style={{
// //                 width: 40, height: 40, border: '1px solid', borderRadius: 2,
// //                 borderColor: page === n ? 'var(--charcoal)' : 'var(--border)',
// //                 background: page === n ? 'var(--charcoal)' : 'white',
// //                 color: page === n ? 'white' : 'var(--charcoal)',
// //                 fontSize: 13, fontWeight: 500, transition: 'all 0.2s',
// //               }}>{n}</button>
// //             ))}
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // PAGE: PRODUCT DETAILS
// // // ============================================================
// // function ProductPage() {
// //   const { selectedProduct: product, addToCart, toggleWishlist, wishlist, setPage, products } = useApp();
// //   const [qty, setQty] = useState(1);
// //   const [selectedSize, setSelectedSize] = useState('M');
// //   const [tab, setTab] = useState('details');
// //   const inWishlist = wishlist.find(i => i.id === product?.id);

// //   if (!product) return <div className="loader" />;

// //   const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

// //   return (
// //     <div className="fade-in">
// //       <div className="container" style={{ padding: '60px 24px' }}>
// //         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
// //           {/* Images */}
// //           <div>
// //             <div style={{ aspectRatio: '3/4', borderRadius: 4, overflow: 'hidden', background: 'var(--sand)' }}>
// //               <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
// //             </div>
// //           </div>

// //           {/* Info */}
// //           <div style={{ position: 'sticky', top: 100 }}>
// //             <p style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 8 }}>{product.category}</p>
// //             <h1 style={{ fontSize: 42, fontWeight: 300, marginBottom: 16 }}>{product.name}</h1>
// //             <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
// //               <Stars rating={product.rating} />
// //               <span style={{ fontSize: 13, color: 'var(--warm-gray)' }}>{product.rating} ({product.reviews} reviews)</span>
// //             </div>
// //             <div style={{ marginBottom: 28 }}>
// //               <span style={{ fontSize: 28, fontWeight: 600 }}>${product.price}</span>
// //               {product.originalPrice && <span style={{ fontSize: 18, color: 'var(--warm-gray)', textDecoration: 'line-through', marginLeft: 12 }}>${product.originalPrice}</span>}
// //             </div>

// //             {/* Size */}
// //             <div style={{ marginBottom: 28 }}>
// //               <label className="label" style={{ marginBottom: 12 }}>Size — {selectedSize}</label>
// //               <div style={{ display: 'flex', gap: 8 }}>
// //                 {['XS', 'S', 'M', 'L', 'XL'].map(s => (
// //                   <button key={s} onClick={() => setSelectedSize(s)} style={{
// //                     width: 44, height: 44, border: '1px solid', borderRadius: 2, fontSize: 12, fontWeight: 500,
// //                     borderColor: selectedSize === s ? 'var(--charcoal)' : 'var(--border)',
// //                     background: selectedSize === s ? 'var(--charcoal)' : 'white',
// //                     color: selectedSize === s ? 'white' : 'var(--charcoal)',
// //                     transition: 'all 0.2s',
// //                   }}>{s}</button>
// //                 ))}
// //               </div>
// //             </div>

// //             {/* Qty */}
// //             <div style={{ marginBottom: 28 }}>
// //               <label className="label" style={{ marginBottom: 12 }}>Quantity</label>
// //               <div className="qty-ctrl">
// //                 <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
// //                 <span>{qty}</span>
// //                 <button onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button>
// //               </div>
// //               <p style={{ fontSize: 12, color: 'var(--warm-gray)', marginTop: 8 }}>{product.stock} in stock</p>
// //             </div>

// //             <div style={{ display: 'flex', gap: 12, marginBottom: 32 }}>
// //               <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { for (let i = 0; i < qty; i++) addToCart(product); }}>
// //                 Add to Cart
// //               </button>
// //               <button onClick={() => toggleWishlist(product)} style={{ width: 52, height: 48, border: '1px solid var(--border)', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'border-color 0.2s' }}>
// //                 <Icon name={inWishlist ? 'heart-fill' : 'heart'} size={18} />
// //               </button>
// //             </div>

// //             {/* Tabs */}
// //             <div style={{ borderTop: '1px solid var(--border)' }}>
// //               <div style={{ display: 'flex', gap: 0 }}>
// //                 {['details', 'materials', 'care'].map(t => (
// //                   <button key={t} onClick={() => setTab(t)} style={{
// //                     flex: 1, padding: '16px', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase',
// //                     borderBottom: `2px solid ${tab === t ? 'var(--charcoal)' : 'transparent'}`,
// //                     fontWeight: tab === t ? 600 : 400, color: tab === t ? 'var(--charcoal)' : 'var(--warm-gray)',
// //                     transition: 'all 0.2s',
// //                   }}>{t}</button>
// //                 ))}
// //               </div>
// //               <div style={{ padding: '24px 0', fontSize: 14, color: 'var(--warm-gray)', lineHeight: 1.8 }}>
// //                 {tab === 'details' && product.description}
// //                 {tab === 'materials' && 'Crafted from premium natural fibres, ethically sourced from certified suppliers. This garment is designed to last a lifetime with proper care.'}
// //                 {tab === 'care' && 'Hand wash cold or dry clean. Lay flat to dry. Do not tumble dry. Iron on low heat. Store folded in a cool, dry place.'}
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Related */}
// //         {related.length > 0 && (
// //           <div style={{ marginTop: 80 }}>
// //             <h2 style={{ fontSize: 36, marginBottom: 32 }}>You May Also Like</h2>
// //             <div className="product-grid">
// //               {related.map(p => <ProductCard key={p.id} product={p} />)}
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // PAGE: CATEGORIES
// // // ============================================================
// // function CategoriesPage() {
// //   const { products, setPage, addToCart } = useApp();
// //   const [activeCategory, setActiveCategory] = useState('All');

// //   const filtered = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);

// //   return (
// //     <div className="fade-in">
// //       <div style={{ background: 'var(--sand)', padding: '60px 0 40px', textAlign: 'center' }}>
// //         <div className="container">
// //           <h1 style={{ fontSize: 52, fontWeight: 300, marginBottom: 32 }}>Categories</h1>
// //           <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
// //             {CATEGORIES.map(c => (
// //               <button key={c} className={`tag ${activeCategory === c ? 'active' : ''}`} onClick={() => setActiveCategory(c)}>{c}</button>
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //       <div className="container" style={{ paddingTop: 48, paddingBottom: 80 }}>
// //         <div className="product-grid">
// //           {filtered.map(p => <ProductCard key={p.id} product={p} />)}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // PAGE: CART
// // // ============================================================
// // function CartPage() {
// //   const { cart, dispatch, cartTotal, setPage } = useApp();

// //   if (cart.items.length === 0) return (
// //     <div style={{ textAlign: 'center', padding: '120px 24px' }} className="fade-in">
// //       <Icon name="cart" size={64} />
// //       <h2 style={{ fontSize: 36, marginTop: 24, marginBottom: 12 }}>Your cart is empty</h2>
// //       <p style={{ color: 'var(--warm-gray)', marginBottom: 32 }}>Looks like you haven't added anything yet.</p>
// //       <button className="btn-primary" onClick={() => setPage('shop')}>Continue Shopping</button>
// //     </div>
// //   );

// //   return (
// //     <div className="fade-in">
// //       <div style={{ background: 'var(--sand)', padding: '60px 0 40px', textAlign: 'center' }}>
// //         <div className="container">
// //           <h1 style={{ fontSize: 52, fontWeight: 300 }}>Shopping Cart</h1>
// //         </div>
// //       </div>

// //       <div className="container" style={{ paddingTop: 48, paddingBottom: 80 }}>
// //         <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 48, alignItems: 'start' }}>
// //           {/* Items */}
// //           <div>
// //             {cart.items.map(item => (
// //               <div key={item.id} style={{ display: 'flex', gap: 20, padding: '24px 0', borderBottom: '1px solid var(--border)' }}>
// //                 <img src={item.image} alt={item.name} style={{ width: 120, height: 160, objectFit: 'cover', borderRadius: 4, background: 'var(--sand)', flexShrink: 0 }} />
// //                 <div style={{ flex: 1 }}>
// //                   <p style={{ fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 4 }}>{item.category}</p>
// //                   <h3 style={{ fontFamily: 'Cormorant Garamond', fontSize: 22, marginBottom: 12 }}>{item.name}</h3>
// //                   <p style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>${item.price}</p>
// //                   <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
// //                     <div className="qty-ctrl">
// //                       <button onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty - 1 })}>−</button>
// //                       <span>{item.qty}</span>
// //                       <button onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty + 1 })}>+</button>
// //                     </div>
// //                     <button onClick={() => dispatch({ type: 'REMOVE', id: item.id })} style={{ color: 'var(--warm-gray)', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--terracotta)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--warm-gray)'}>
// //                       <Icon name="trash" size={16} />
// //                     </button>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>

// //           {/* Summary */}
// //           <div className="card" style={{ padding: 32, position: 'sticky', top: 100 }}>
// //             <h3 style={{ fontFamily: 'Cormorant Garamond', fontSize: 26, marginBottom: 24 }}>Order Summary</h3>
// //             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14 }}>
// //               <span style={{ color: 'var(--warm-gray)' }}>Subtotal</span>
// //               <span>${cartTotal}</span>
// //             </div>
// //             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14 }}>
// //               <span style={{ color: 'var(--warm-gray)' }}>Shipping</span>
// //               <span style={{ color: 'var(--olive)' }}>{cartTotal > 200 ? 'Free' : '$12'}</span>
// //             </div>
// //             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14 }}>
// //               <span style={{ color: 'var(--warm-gray)' }}>Tax (8%)</span>
// //               <span>${(cartTotal * 0.08).toFixed(2)}</span>
// //             </div>
// //             <hr className="divider" />
// //             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24, fontSize: 18, fontWeight: 600 }}>
// //               <span>Total</span>
// //               <span>${(cartTotal + (cartTotal > 200 ? 0 : 12) + cartTotal * 0.08).toFixed(2)}</span>
// //             </div>
// //             <div style={{ marginBottom: 16 }}>
// //               <input className="input" placeholder="Promo code" style={{ marginBottom: 8 }} />
// //               <button className="btn-outline" style={{ width: '100%', justifyContent: 'center' }}>Apply</button>
// //             </div>
// //             <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setPage('checkout')}>
// //               Proceed to Checkout
// //             </button>
// //             <button style={{ width: '100%', textAlign: 'center', marginTop: 12, fontSize: 13, color: 'var(--warm-gray)' }} onClick={() => setPage('shop')}>
// //               Continue Shopping
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // PAGE: WISHLIST
// // // ============================================================
// // function WishlistPage() {
// //   const { wishlist, toggleWishlist, addToCart, setPage } = useApp();

// //   if (wishlist.length === 0) return (
// //     <div style={{ textAlign: 'center', padding: '120px 24px' }} className="fade-in">
// //       <Icon name="heart" size={64} />
// //       <h2 style={{ fontSize: 36, marginTop: 24, marginBottom: 12 }}>Your wishlist is empty</h2>
// //       <p style={{ color: 'var(--warm-gray)', marginBottom: 32 }}>Save pieces you love for later.</p>
// //       <button className="btn-primary" onClick={() => setPage('shop')}>Explore Collection</button>
// //     </div>
// //   );

// //   return (
// //     <div className="fade-in">
// //       <div style={{ background: 'var(--sand)', padding: '60px 0 40px', textAlign: 'center' }}>
// //         <div className="container">
// //           <h1 style={{ fontSize: 52, fontWeight: 300 }}>Wishlist ({wishlist.length})</h1>
// //         </div>
// //       </div>
// //       <div className="container" style={{ paddingTop: 48, paddingBottom: 80 }}>
// //         <div className="product-grid">
// //           {wishlist.map(p => (
// //             <div key={p.id} className="product-card">
// //               <div className="product-img-wrap" style={{ position: 'relative' }}>
// //                 <img src={p.image} alt={p.name} className="product-img" />
// //                 <button
// //                   onClick={() => toggleWishlist(p)}
// //                   style={{ position: 'absolute', top: 12, right: 12, background: 'white', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
// //                 >
// //                   <Icon name="heart-fill" size={16} />
// //                 </button>
// //               </div>
// //               <div style={{ padding: 16 }}>
// //                 <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 4 }}>{p.category}</div>
// //                 <div style={{ fontFamily: 'Cormorant Garamond', fontSize: 17, marginBottom: 8 }}>{p.name}</div>
// //                 <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>${p.price}</div>
// //                 <button className="btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }} onClick={() => addToCart(p)}>Add to Cart</button>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // PAGE: CHECKOUT
// // // ============================================================
// // function CheckoutPage() {
// //   const { cartTotal, cart, placeOrder, setPage, showToast, user } = useApp();
// //   const [step, setStep] = useState(1);
// //   const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: '', address: '', city: '', zip: '', country: 'United States', payment: 'card', cardNum: '', expiry: '', cvv: '' });

// //   const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

// //   const handleOrder = () => {
// //     if (!form.address || !form.city) { showToast('Please fill all fields', 'error'); return; }
// //     const order = placeOrder({ shippingAddress: { name: form.name, address: form.address, city: form.city } });
// //     setPage('order-success');
// //   };

// //   const shipping = cartTotal > 200 ? 0 : 12;
// //   const tax = +(cartTotal * 0.08).toFixed(2);
// //   const total = +(cartTotal + shipping + tax).toFixed(2);

// //   return (
// //     <div className="fade-in">
// //       <div style={{ background: 'var(--sand)', padding: '40px 0 30px', textAlign: 'center' }}>
// //         <div className="container">
// //           <h1 style={{ fontSize: 42, fontWeight: 300, marginBottom: 24 }}>Checkout</h1>
// //           {/* Steps */}
// //           <div style={{ display: 'flex', justifyContent: 'center', gap: 0 }}>
// //             {['Shipping', 'Payment', 'Review'].map((s, i) => (
// //               <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
// //                 <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
// //                   <div style={{ width: 32, height: 32, borderRadius: '50%', background: step > i + 1 ? 'var(--olive)' : step === i + 1 ? 'var(--charcoal)' : 'var(--border)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600 }}>
// //                     {step > i + 1 ? <Icon name="check" size={14} /> : i + 1}
// //                   </div>
// //                   <span style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: step === i + 1 ? 'var(--charcoal)' : 'var(--warm-gray)' }}>{s}</span>
// //                 </div>
// //                 {i < 2 && <div style={{ width: 60, height: 1, background: 'var(--border)', margin: '0 8px 20px' }} />}
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>

// //       <div className="container" style={{ paddingTop: 48, paddingBottom: 80 }}>
// //         <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 48, alignItems: 'start' }}>
// //           <div className="card" style={{ padding: 36 }}>
// //             {step === 1 && (
// //               <>
// //                 <h3 style={{ fontFamily: 'Cormorant Garamond', fontSize: 26, marginBottom: 24 }}>Shipping Information</h3>
// //                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
// //                   {[['name', 'Full Name', 'text'], ['email', 'Email', 'email'], ['phone', 'Phone', 'tel'], ['address', 'Address', 'text']].map(([k, l, t]) => (
// //                     <div key={k} style={{ gridColumn: k === 'address' ? 'span 2' : 'auto' }}>
// //                       <label className="label">{l}</label>
// //                       <input className="input" type={t} value={form[k]} onChange={e => update(k, e.target.value)} />
// //                     </div>
// //                   ))}
// //                   {[['city', 'City'], ['zip', 'ZIP Code']].map(([k, l]) => (
// //                     <div key={k}>
// //                       <label className="label">{l}</label>
// //                       <input className="input" value={form[k]} onChange={e => update(k, e.target.value)} />
// //                     </div>
// //                   ))}
// //                   <div style={{ gridColumn: 'span 2' }}>
// //                     <label className="label">Country</label>
// //                     <select className="input" value={form.country} onChange={e => update('country', e.target.value)}>
// //                       {['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'India'].map(c => <option key={c}>{c}</option>)}
// //                     </select>
// //                   </div>
// //                 </div>
// //                 <button className="btn-primary" style={{ marginTop: 24, width: '100%', justifyContent: 'center' }} onClick={() => setStep(2)}>Continue to Payment</button>
// //               </>
// //             )}
// //             {step === 2 && (
// //               <>
// //                 <h3 style={{ fontFamily: 'Cormorant Garamond', fontSize: 26, marginBottom: 24 }}>Payment Method</h3>
// //                 <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
// //                   {[['card', 'Credit Card'], ['paypal', 'PayPal'], ['cod', 'Cash on Delivery']].map(([k, l]) => (
// //                     <button key={k} onClick={() => update('payment', k)} style={{
// //                       flex: 1, padding: 16, border: `2px solid ${form.payment === k ? 'var(--charcoal)' : 'var(--border)'}`,
// //                       borderRadius: 4, fontSize: 13, fontWeight: 500, transition: 'all 0.2s',
// //                       background: form.payment === k ? 'var(--sand)' : 'white',
// //                     }}>{l}</button>
// //                   ))}
// //                 </div>
// //                 {form.payment === 'card' && (
// //                   <div style={{ display: 'grid', gap: 16 }}>
// //                     <div>
// //                       <label className="label">Card Number</label>
// //                       <input className="input" placeholder="1234 5678 9012 3456" value={form.cardNum} onChange={e => update('cardNum', e.target.value)} />
// //                     </div>
// //                     <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
// //                       <div><label className="label">Expiry</label><input className="input" placeholder="MM/YY" value={form.expiry} onChange={e => update('expiry', e.target.value)} /></div>
// //                       <div><label className="label">CVV</label><input className="input" placeholder="123" value={form.cvv} onChange={e => update('cvv', e.target.value)} /></div>
// //                     </div>
// //                   </div>
// //                 )}
// //                 {form.payment === 'paypal' && <div style={{ textAlign: 'center', padding: 40, color: 'var(--warm-gray)', border: '1px dashed var(--border)', borderRadius: 4 }}>You will be redirected to PayPal</div>}
// //                 {form.payment === 'cod' && <div style={{ textAlign: 'center', padding: 40, color: 'var(--warm-gray)', border: '1px dashed var(--border)', borderRadius: 4 }}>Pay when your order arrives</div>}
// //                 <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
// //                   <button className="btn-outline" onClick={() => setStep(1)}>Back</button>
// //                   <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(3)}>Review Order</button>
// //                 </div>
// //               </>
// //             )}
// //             {step === 3 && (
// //               <>
// //                 <h3 style={{ fontFamily: 'Cormorant Garamond', fontSize: 26, marginBottom: 24 }}>Review & Place Order</h3>
// //                 <div style={{ background: 'var(--sand)', borderRadius: 4, padding: 20, marginBottom: 20 }}>
// //                   <div style={{ fontSize: 12, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 12 }}>Shipping To</div>
// //                   <p style={{ fontSize: 14 }}>{form.name} · {form.address}, {form.city}</p>
// //                 </div>
// //                 <div style={{ background: 'var(--sand)', borderRadius: 4, padding: 20, marginBottom: 24 }}>
// //                   <div style={{ fontSize: 12, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 12 }}>Payment</div>
// //                   <p style={{ fontSize: 14 }}>{form.payment === 'card' ? `Card ending in ${form.cardNum.slice(-4) || '****'}` : form.payment === 'paypal' ? 'PayPal' : 'Cash on Delivery'}</p>
// //                 </div>
// //                 {cart.items.map(item => (
// //                   <div key={item.id} style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'center' }}>
// //                     <img src={item.image} style={{ width: 56, height: 72, objectFit: 'cover', borderRadius: 2 }} alt={item.name} />
// //                     <div style={{ flex: 1 }}>
// //                       <div style={{ fontSize: 14, fontWeight: 500 }}>{item.name}</div>
// //                       <div style={{ fontSize: 12, color: 'var(--warm-gray)' }}>Qty: {item.qty}</div>
// //                     </div>
// //                     <div style={{ fontWeight: 600 }}>${item.price * item.qty}</div>
// //                   </div>
// //                 ))}
// //                 <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
// //                   <button className="btn-outline" onClick={() => setStep(2)}>Back</button>
// //                   <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={handleOrder}>Place Order — ${total}</button>
// //                 </div>
// //               </>
// //             )}
// //           </div>

// //           {/* Summary */}
// //           <div className="card" style={{ padding: 28, position: 'sticky', top: 100 }}>
// //             <h4 style={{ fontFamily: 'Cormorant Garamond', fontSize: 22, marginBottom: 20 }}>Order Summary</h4>
// //             {cart.items.map(i => (
// //               <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8, gap: 12 }}>
// //                 <span style={{ color: 'var(--warm-gray)' }}>{i.name} × {i.qty}</span>
// //                 <span>${i.price * i.qty}</span>
// //               </div>
// //             ))}
// //             <hr className="divider" />
// //             {[['Subtotal', `$${cartTotal}`], ['Shipping', shipping === 0 ? 'Free' : `$${shipping}`], ['Tax', `$${tax}`]].map(([l, v]) => (
// //               <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
// //                 <span style={{ color: 'var(--warm-gray)' }}>{l}</span><span>{v}</span>
// //               </div>
// //             ))}
// //             <hr className="divider" />
// //             <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: 16 }}>
// //               <span>Total</span><span>${total}</span>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // PAGE: ORDER SUCCESS
// // // ============================================================
// // function OrderSuccessPage() {
// //   const { orders, setPage } = useApp();
// //   const latest = orders[0];

// //   return (
// //     <div className="fade-in" style={{ textAlign: 'center', padding: '100px 24px' }}>
// //       <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--olive)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px' }}>
// //         <Icon name="check" size={40} />
// //       </div>
// //       <h1 style={{ fontSize: 52, fontWeight: 300, marginBottom: 16 }}>Order Placed!</h1>
// //       {latest && <p style={{ color: 'var(--warm-gray)', fontSize: 16, marginBottom: 8 }}>Order #{latest.id}</p>}
// //       <p style={{ color: 'var(--warm-gray)', fontSize: 15, marginBottom: 48, maxWidth: 400, margin: '0 auto 48px' }}>
// //         Thank you for your purchase. We'll send a confirmation email shortly.
// //       </p>
// //       <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
// //         <button className="btn-primary" onClick={() => setPage('orders')}>Track Order</button>
// //         <button className="btn-outline" onClick={() => setPage('shop')}>Continue Shopping</button>
// //       </div>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // PAGE: MY ORDERS
// // // ============================================================
// // function OrdersPage() {
// //   const { orders, setPage, setSelectedOrder } = useApp();

// //   if (orders.length === 0) return (
// //     <div style={{ textAlign: 'center', padding: '120px 24px' }} className="fade-in">
// //       <Icon name="package" size={64} />
// //       <h2 style={{ fontSize: 36, marginTop: 24, marginBottom: 12 }}>No orders yet</h2>
// //       <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => setPage('shop')}>Start Shopping</button>
// //     </div>
// //   );

// //   return (
// //     <div className="fade-in">
// //       <div style={{ background: 'var(--sand)', padding: '60px 0 40px', textAlign: 'center' }}>
// //         <div className="container">
// //           <h1 style={{ fontSize: 52, fontWeight: 300 }}>My Orders</h1>
// //         </div>
// //       </div>
// //       <div className="container" style={{ paddingTop: 48, paddingBottom: 80 }}>
// //         <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
// //           {orders.map(order => (
// //             <div key={order.id} className="card" style={{ padding: 24 }}>
// //               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
// //                 <div>
// //                   <div style={{ fontWeight: 600, marginBottom: 4 }}>{order.id}</div>
// //                   <div style={{ fontSize: 13, color: 'var(--warm-gray)', marginBottom: 8 }}>{order.date} · {order.items.length} item(s)</div>
// //                   <span className={`status ${order.status}`}>{order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
// //                 </div>
// //                 <div style={{ textAlign: 'right' }}>
// //                   <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>${order.total}</div>
// //                   <button className="btn-outline btn-sm" onClick={() => { setSelectedOrder(order); setPage('order-details'); }}>View Details</button>
// //                 </div>
// //               </div>
// //               <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
// //                 {order.items.slice(0, 4).map((item, i) => {
// //                   const prod = PRODUCTS.find(p => p.id === item.productId);
// //                   return prod ? <img key={i} src={prod.image} style={{ width: 60, height: 72, objectFit: 'cover', borderRadius: 2 }} alt={item.name} /> : null;
// //                 })}
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // PAGE: ORDER DETAILS
// // // ============================================================
// // function OrderDetailsPage() {
// //   const { selectedOrder: order, setPage } = useApp();
// //   if (!order) return null;

// //   return (
// //     <div className="fade-in">
// //       <div style={{ background: 'var(--sand)', padding: '60px 0 40px' }}>
// //         <div className="container">
// //           <button onClick={() => setPage('orders')} style={{ fontSize: 13, color: 'var(--warm-gray)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
// //             ← Back to Orders
// //           </button>
// //           <h1 style={{ fontSize: 40, fontWeight: 300 }}>{order.id}</h1>
// //           <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginTop: 8 }}>
// //             <span className={`status ${order.status}`}>{order.status}</span>
// //             <span style={{ fontSize: 13, color: 'var(--warm-gray)' }}>Placed {order.date}</span>
// //           </div>
// //         </div>
// //       </div>
// //       <div className="container" style={{ paddingTop: 48, paddingBottom: 80 }}>
// //         <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 40, alignItems: 'start' }}>
// //           <div>
// //             <div className="card" style={{ padding: 24 }}>
// //               <h3 style={{ fontFamily: 'Cormorant Garamond', fontSize: 24, marginBottom: 20 }}>Items</h3>
// //               {order.items.map((item, i) => {
// //                 const prod = PRODUCTS.find(p => p.id === item.productId);
// //                 return (
// //                   <div key={i} style={{ display: 'flex', gap: 16, paddingBottom: 16, borderBottom: '1px solid var(--border)', marginBottom: 16 }}>
// //                     {prod && <img src={prod.image} style={{ width: 80, height: 100, objectFit: 'cover', borderRadius: 2 }} alt={item.name} />}
// //                     <div>
// //                       <div style={{ fontWeight: 500, marginBottom: 4 }}>{item.name}</div>
// //                       <div style={{ fontSize: 13, color: 'var(--warm-gray)' }}>Qty: {item.qty}</div>
// //                       <div style={{ fontSize: 15, fontWeight: 600, marginTop: 8 }}>${item.price}</div>
// //                     </div>
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //           <div>
// //             <div className="card" style={{ padding: 24, marginBottom: 16 }}>
// //               <h4 style={{ fontFamily: 'Cormorant Garamond', fontSize: 20, marginBottom: 16 }}>Order Total</h4>
// //               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 600 }}>
// //                 <span>Total</span><span>${order.total}</span>
// //               </div>
// //             </div>
// //             {order.shippingAddress && (
// //               <div className="card" style={{ padding: 24 }}>
// //                 <h4 style={{ fontFamily: 'Cormorant Garamond', fontSize: 20, marginBottom: 12 }}>Shipped To</h4>
// //                 <p style={{ fontSize: 14, color: 'var(--warm-gray)', lineHeight: 1.8 }}>
// //                   {order.shippingAddress.name}<br/>
// //                   {order.shippingAddress.address}, {order.shippingAddress.city}
// //                 </p>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // PAGE: PROFILE
// // // ============================================================
// // function ProfilePage() {
// //   const { user, setUser, setPage, showToast } = useApp();
// //   const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: '' });
// //   const [tab, setTab] = useState('profile');

// //   if (!user) { setPage('login'); return null; }

// //   return (
// //     <div className="fade-in">
// //       <div style={{ background: 'var(--sand)', padding: '60px 0 40px', textAlign: 'center' }}>
// //         <div className="container">
// //           <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--charcoal)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontFamily: 'Cormorant Garamond', margin: '0 auto 16px' }}>{user.name?.[0]}</div>
// //           <h1 style={{ fontSize: 40, fontWeight: 300 }}>{user.name}</h1>
// //           <p style={{ color: 'var(--warm-gray)', marginTop: 4 }}>{user.email}</p>
// //           {user.role === 'admin' && (
// //             <button className="btn-primary btn-sm" style={{ marginTop: 16 }} onClick={() => setPage('admin')}>Admin Dashboard</button>
// //           )}
// //         </div>
// //       </div>

// //       <div className="container" style={{ paddingTop: 48, paddingBottom: 80, maxWidth: 700 }}>
// //         <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', marginBottom: 32 }}>
// //           {['profile', 'orders'].map(t => (
// //             <button key={t} onClick={() => setTab(t)} style={{
// //               padding: '12px 24px', fontSize: 13, letterSpacing: 1, textTransform: 'uppercase', fontWeight: 500,
// //               borderBottom: `2px solid ${tab === t ? 'var(--charcoal)' : 'transparent'}`,
// //               color: tab === t ? 'var(--charcoal)' : 'var(--warm-gray)',
// //               transition: 'all 0.2s',
// //             }}>{t}</button>
// //           ))}
// //         </div>
// //         {tab === 'profile' && (
// //           <div className="card" style={{ padding: 36 }}>
// //             <h3 style={{ fontFamily: 'Cormorant Garamond', fontSize: 26, marginBottom: 24 }}>Personal Information</h3>
// //             <div style={{ display: 'grid', gap: 20 }}>
// //               {[['name', 'Full Name', 'text'], ['email', 'Email', 'email'], ['phone', 'Phone', 'tel']].map(([k, l, t]) => (
// //                 <div key={k}>
// //                   <label className="label">{l}</label>
// //                   <input className="input" type={t} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
// //                 </div>
// //               ))}
// //             </div>
// //             <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
// //               <button className="btn-primary" onClick={() => { setUser({ ...user, name: form.name, email: form.email }); showToast('Profile updated'); }}>Save Changes</button>
// //               <button className="btn-outline" onClick={() => { setUser(null); setPage('home'); showToast('Logged out'); }}>
// //                 <Icon name="logout" size={16} /> Logout
// //               </button>
// //             </div>
// //           </div>
// //         )}
// //         {tab === 'orders' && <div><button className="btn-outline" onClick={() => setPage('orders')}>View All Orders</button></div>}
// //       </div>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // PAGE: LOGIN / REGISTER
// // // ============================================================
// // function LoginPage() {
// //   const { setUser, setPage, showToast } = useApp();
// //   const [mode, setMode] = useState('login');
// //   const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });

// //   const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

// //   const handle = () => {
// //     if (!form.email || !form.password) { showToast('Please fill all fields', 'error'); return; }
// //     const u = { name: form.name || form.email.split('@')[0], email: form.email, role: form.email.includes('admin') ? 'admin' : 'user' };
// //     setUser(u);
// //     showToast(`Welcome back, ${u.name}!`);
// //     setPage('home');
// //   };

// //   return (
// //     <div className="fade-in" style={{ display: 'flex', minHeight: 'calc(100vh - 120px)' }}>
// //       <div style={{ flex: 1, background: 'var(--sand)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
// //         <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80" alt="Fashion" style={{ width: '100%', height: '100%', objectFit: 'cover', maxHeight: 700 }} />
// //       </div>
// //       <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48 }}>
// //         <div style={{ width: '100%', maxWidth: 400 }}>
// //           <div onClick={() => setPage('home')} style={{ cursor: 'pointer', marginBottom: 48 }}>
// //             <h1 style={{ fontFamily: 'Cormorant Garamond', fontSize: 28, letterSpacing: 4, textTransform: 'uppercase' }}>Maison</h1>
// //           </div>
// //           <h2 style={{ fontSize: 36, fontWeight: 300, marginBottom: 8 }}>{mode === 'login' ? 'Welcome back' : 'Create account'}</h2>
// //           <p style={{ fontSize: 14, color: 'var(--warm-gray)', marginBottom: 36 }}>
// //             {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
// //             <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} style={{ color: 'var(--terracotta)', fontWeight: 500 }}>
// //               {mode === 'login' ? 'Sign up' : 'Sign in'}
// //             </button>
// //           </p>

// //           <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
// //             {mode === 'register' && (
// //               <div>
// //                 <label className="label">Full Name</label>
// //                 <input className="input" value={form.name} onChange={e => update('name', e.target.value)} placeholder="Your name" />
// //               </div>
// //             )}
// //             <div>
// //               <label className="label">Email</label>
// //               <input className="input" type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com" />
// //             </div>
// //             <div>
// //               <label className="label">Password</label>
// //               <input className="input" type="password" value={form.password} onChange={e => update('password', e.target.value)} placeholder="••••••••" />
// //             </div>
// //           </div>

// //           {mode === 'login' && (
// //             <div style={{ textAlign: 'right', marginTop: 8 }}>
// //               <button style={{ fontSize: 13, color: 'var(--warm-gray)' }}>Forgot password?</button>
// //             </div>
// //           )}

// //           <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 28 }} onClick={handle}>
// //             {mode === 'login' ? 'Sign In' : 'Create Account'}
// //           </button>

// //           <div style={{ marginTop: 20, padding: 12, background: 'var(--sand)', borderRadius: 4, fontSize: 12, color: 'var(--warm-gray)' }}>
// //             💡 Use <strong>admin@example.com</strong> to get admin access
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // ADMIN LAYOUT
// // // ============================================================
// // function AdminLayout({ children, activePage }) {
// //   const { user, setPage, setUser, showToast } = useApp();
// //   const navItems = [
// //     { icon: 'home', label: 'Dashboard', page: 'admin' },
// //     { icon: 'plus', label: 'Add Product', page: 'admin-add-product' },
// //     { icon: 'package', label: 'Products', page: 'admin-products' },
// //     { icon: 'package', label: 'Orders', page: 'admin-orders' },
// //     { icon: 'users', label: 'Users', page: 'admin-users' },
// //     { icon: 'chart', label: 'Analytics', page: 'admin-analytics' },
// //     { icon: 'user', label: 'Admin Profile', page: 'admin-profile' },
// //   ];

// //   return (
// //     <div style={{ display: 'flex' }}>
// //       <div className="admin-sidebar">
// //         <div style={{ padding: '0 24px 32px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
// //           <div style={{ fontFamily: 'Cormorant Garamond', fontSize: 20, letterSpacing: 3, textTransform: 'uppercase', color: 'white' }}>Maison</div>
// //           <div style={{ fontSize: 10, letterSpacing: 2, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginTop: 2 }}>Admin Panel</div>
// //         </div>
// //         <nav style={{ marginTop: 16 }}>
// //           {navItems.map(({ icon, label, page }) => (
// //             <div key={page} className={`admin-nav-item ${activePage === page ? 'active' : ''}`} onClick={() => setPage(page)}>
// //               <Icon name={icon} size={16} />{label}
// //             </div>
// //           ))}
// //           <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.08)', margin: '16px 0' }} />
// //           <div className="admin-nav-item" onClick={() => { setPage('home'); }}>
// //             <Icon name="arrow" size={16} style={{ transform: 'rotate(180deg)' }} /> Back to Store
// //           </div>
// //           <div className="admin-nav-item" onClick={() => { setUser(null); setPage('home'); showToast('Logged out'); }}>
// //             <Icon name="logout" size={16} /> Logout
// //           </div>
// //         </nav>
// //       </div>
// //       <div style={{ flex: 1, padding: 40, minHeight: 'calc(100vh - 64px)', background: 'var(--cream)' }}>
// //         {children}
// //       </div>
// //     </div>
// //   );
// // }

// // // ============================================================
// // // PAGE: ADMIN DASHBOARD
// // // ============================================================
// // function AdminDashboard() {
// //   const { orders, products, users, setPage } = useApp();
// //   const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
// //   const stats = [
// //     { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, sub: '+12% this month', color: 'var(--olive)' },
// //     { label: 'Total Orders', value: orders.length, sub: `${orders.filter(o => o.status === 'pending').length} pending`, color: 'var(--terracotta)' },
// //     { label: 'Products', value: products.length, sub: `${products.filter(p => p.stock < 10).length} low stock`, color: 'var(--gold)' },
// //     { label: 'Customers', value: users.filter(u => u.role === 'user').length, sub: 'Registered users', color: '#6b7280' },
// //   ];

// //   return (
// //     <AdminLayout activePage="admin">
// //       <div className="fade-in">
// //         <h2 style={{ fontFamily: 'Cormorant Garamond', fontSize: 36, marginBottom: 8 }}>Dashboard</h2>
// //         <p style={{ color: 'var(--warm-gray)', marginBottom: 36 }}>Welcome back! Here's what's happening today.</p>

// //         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 40 }}>
// //           {stats.map(s => (
// //             <div key={s.label} className="card" style={{ padding: 24, borderLeft: `4px solid ${s.color}` }}>
// //               <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 8 }}>{s.label}</div>
// //               <div style={{ fontSize: 32, fontFamily: 'Cormorant Garamond', marginBottom: 4 }}>{s.value}</div>
// //               <div style={{ fontSize: 12, color: s.color }}>{s.sub}</div>
// //             </div>
// //           ))}
// //         </div>

// //         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
// //           {/* Recent Orders */}
// //           <div className="card" style={{ padding: 24 }}>
// //             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
// //               <h3 style={{ fontFamily: 'Cormorant Garamond', fontSize: 22 }}>Recent Orders</h3>
// //               <button onClick={() => setPage('admin-orders')} style={{ fontSize: 12, color: 'var(--terracotta)' }}>View All</button>
// //             </div>
// //             <table>
// //               <thead><tr><th>Order</th><th>Status</th><th>Total</th></tr></thead>
// //               <tbody>
// //                 {orders.slice(0, 4).map(o => (
// //                   <tr key={o.id}>
// //                     <td style={{ fontSize: 13 }}>{o.id}</td>
// //                     <td><span className={`status ${o.status}`}>{o.status}</span></td>
// //                     <td style={{ fontWeight: 600 }}>${o.total}</td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //           </div>

// //           {/* Low Stock */}
// //           <div className="card" style={{ padding: 24 }}>
// //             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
// //               <h3 style={{ fontFamily: 'Cormorant Garamond', fontSize: 22 }}>Low Stock</h3>
// //               <button onClick={() => setPage('admin-products')} style={{ fontSize: 12, color: 'var(--terracotta)' }}>Manage</button>
// //             </div>
// //             {products.filter(p => p.stock < 12).slice(0, 5).map(p => (
// //               <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
// //                 <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
// //                   <img src={p.image} style={{ width: 40, height: 48, objectFit: 'cover', borderRadius: 2 }} alt={p.name} />
// //                   <span style={{ fontSize: 13 }}>{p.name}</span>
// //                 </div>
// //                 <span style={{ fontSize: 13, fontWeight: 600, color: p.stock < 10 ? 'var(--terracotta)' : 'var(--warm-gray)' }}>{p.stock} left</span>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     </AdminLayout>
// //   );
// // }

// // // ============================================================
// // // PAGE: ADD PRODUCT
// // // ============================================================
// // function AddProductPage({ editProduct = null }) {
// //   const { setProducts, setPage, showToast } = useApp();
// //   const [form, setForm] = useState({
// //     name: editProduct?.name || '',
// //     price: editProduct?.price || '',
// //     originalPrice: editProduct?.originalPrice || '',
// //     category: editProduct?.category || 'Outerwear',
// //     stock: editProduct?.stock || '',
// //     description: editProduct?.description || '',
// //     image: editProduct?.image || 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80',
// //     badge: editProduct?.badge || '',
// //   });
// //   const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

// //   const handleSave = () => {
// //     if (!form.name || !form.price) { showToast('Name and price are required', 'error'); return; }
// //     if (editProduct) {
// //       setProducts(prev => prev.map(p => p.id === editProduct.id ? { ...p, ...form, price: +form.price, stock: +form.stock } : p));
// //       showToast('Product updated');
// //     } else {
// //       setProducts(prev => [...prev, { ...form, id: Date.now(), price: +form.price, originalPrice: form.originalPrice ? +form.originalPrice : null, stock: +form.stock, rating: 4.5, reviews: 0 }]);
// //       showToast('Product added');
// //     }
// //     setPage('admin-products');
// //   };

// //   return (
// //     <AdminLayout activePage={editProduct ? 'admin-products' : 'admin-add-product'}>
// //       <div className="fade-in">
// //         <h2 style={{ fontFamily: 'Cormorant Garamond', fontSize: 36, marginBottom: 32 }}>{editProduct ? 'Edit Product' : 'Add New Product'}</h2>
// //         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
// //           <div className="card" style={{ padding: 32 }}>
// //             <div style={{ display: 'grid', gap: 20 }}>
// //               {[['name', 'Product Name', 'text'], ['price', 'Price ($)', 'number'], ['originalPrice', 'Original Price ($)', 'number'], ['stock', 'Stock Quantity', 'number']].map(([k, l, t]) => (
// //                 <div key={k}>
// //                   <label className="label">{l}</label>
// //                   <input className="input" type={t} value={form[k]} onChange={e => update(k, e.target.value)} />
// //                 </div>
// //               ))}
// //               <div>
// //                 <label className="label">Category</label>
// //                 <select className="input" value={form.category} onChange={e => update('category', e.target.value)}>
// //                   {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
// //                 </select>
// //               </div>
// //               <div>
// //                 <label className="label">Badge</label>
// //                 <select className="input" value={form.badge} onChange={e => update('badge', e.target.value)}>
// //                   {['', 'Bestseller', 'New', 'Sale', 'Premium'].map(b => <option key={b} value={b}>{b || 'None'}</option>)}
// //                 </select>
// //               </div>
// //             </div>
// //           </div>
// //           <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
// //             <div className="card" style={{ padding: 32 }}>
// //               <label className="label">Description</label>
// //               <textarea className="input" rows={5} value={form.description} onChange={e => update('description', e.target.value)} style={{ resize: 'vertical' }} />
// //             </div>
// //             <div className="card" style={{ padding: 32 }}>
// //               <label className="label">Image URL</label>
// //               <input className="input" value={form.image} onChange={e => update('image', e.target.value)} style={{ marginBottom: 12 }} />
// //               {form.image && <img src={form.image} style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 4 }} alt="preview" />}
// //             </div>
// //           </div>
// //         </div>
// //         <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
// //           <button className="btn-primary" onClick={handleSave}>{editProduct ? 'Save Changes' : 'Add Product'}</button>
// //           <button className="btn-outline" onClick={() => setPage('admin-products')}>Cancel</button>
// //         </div>
// //       </div>
// //     </AdminLayout>
// //   );
// // }

// // // ============================================================
// // // PAGE: MANAGE PRODUCTS
// // // ============================================================
// // function ManageProductsPage() {
// //   const { products, setProducts, setPage, showToast } = useApp();
// //   const [editingProduct, setEditingProduct] = useState(null);
// //   const [search, setSearch] = useState('');

// //   if (editingProduct) return <AddProductPage editProduct={editingProduct} />;

// //   const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

// //   const deleteProduct = (id) => {
// //     setProducts(prev => prev.filter(p => p.id !== id));
// //     showToast('Product deleted');
// //   };

// //   return (
// //     <AdminLayout activePage="admin-products">
// //       <div className="fade-in">
// //         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
// //           <h2 style={{ fontFamily: 'Cormorant Garamond', fontSize: 36 }}>Products ({products.length})</h2>
// //           <button className="btn-primary" onClick={() => setPage('admin-add-product')}><Icon name="plus" size={16} />Add Product</button>
// //         </div>
// //         <div style={{ marginBottom: 20 }}>
// //           <input className="input" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 300 }} />
// //         </div>
// //         <div className="card">
// //           <table>
// //             <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Actions</th></tr></thead>
// //             <tbody>
// //               {filtered.map(p => (
// //                 <tr key={p.id}>
// //                   <td>
// //                     <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
// //                       <img src={p.image} style={{ width: 48, height: 60, objectFit: 'cover', borderRadius: 2 }} alt={p.name} />
// //                       <div>
// //                         <div style={{ fontWeight: 500 }}>{p.name}</div>
// //                         {p.badge && <span style={{ fontSize: 10, background: 'var(--sand)', padding: '2px 8px', borderRadius: 10 }}>{p.badge}</span>}
// //                       </div>
// //                     </div>
// //                   </td>
// //                   <td style={{ color: 'var(--warm-gray)' }}>{p.category}</td>
// //                   <td>${p.price}</td>
// //                   <td><span style={{ color: p.stock < 10 ? 'var(--terracotta)' : 'var(--charcoal)', fontWeight: p.stock < 10 ? 600 : 400 }}>{p.stock}</span></td>
// //                   <td><span style={{ color: 'var(--gold)' }}>★</span> {p.rating}</td>
// //                   <td>
// //                     <div style={{ display: 'flex', gap: 8 }}>
// //                       <button onClick={() => setEditingProduct(p)} style={{ color: 'var(--charcoal)', padding: 6 }}><Icon name="edit" size={16} /></button>
// //                       <button onClick={() => deleteProduct(p.id)} style={{ color: 'var(--terracotta)', padding: 6 }}><Icon name="trash" size={16} /></button>
// //                     </div>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </AdminLayout>
// //   );
// // }

// // // ============================================================
// // // PAGE: MANAGE ORDERS
// // // ============================================================
// // function ManageOrdersPage() {
// //   const { orders, setOrders, showToast } = useApp();
// //   const statuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

// //   const updateStatus = (id, status) => {
// //     setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
// //     showToast(`Order status updated to ${status}`);
// //   };

// //   return (
// //     <AdminLayout activePage="admin-orders">
// //       <div className="fade-in">
// //         <h2 style={{ fontFamily: 'Cormorant Garamond', fontSize: 36, marginBottom: 32 }}>Manage Orders</h2>
// //         <div className="card">
// //           <table>
// //             <thead><tr><th>Order ID</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th><th>Update</th></tr></thead>
// //             <tbody>
// //               {orders.map(o => (
// //                 <tr key={o.id}>
// //                   <td style={{ fontWeight: 600 }}>{o.id}</td>
// //                   <td style={{ color: 'var(--warm-gray)' }}>{o.date}</td>
// //                   <td>{o.items.length} item(s)</td>
// //                   <td style={{ fontWeight: 600 }}>${o.total}</td>
// //                   <td><span className={`status ${o.status}`}>{o.status}</span></td>
// //                   <td>
// //                     <select className="input" value={o.status} onChange={e => updateStatus(o.id, e.target.value)} style={{ padding: '6px 12px', fontSize: 12 }}>
// //                       {statuses.map(s => <option key={s} value={s}>{s}</option>)}
// //                     </select>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </AdminLayout>
// //   );
// // }

// // // ============================================================
// // // PAGE: MANAGE USERS
// // // ============================================================
// // function ManageUsersPage() {
// //   const { users, setUsers, showToast } = useApp();

// //   const toggleBlock = (id) => {
// //     setUsers(prev => prev.map(u => u.id === id ? { ...u, blocked: !u.blocked } : u));
// //     showToast('User status updated');
// //   };

// //   return (
// //     <AdminLayout activePage="admin-users">
// //       <div className="fade-in">
// //         <h2 style={{ fontFamily: 'Cormorant Garamond', fontSize: 36, marginBottom: 32 }}>Manage Users</h2>
// //         <div className="card">
// //           <table>
// //             <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Orders</th><th>Joined</th><th>Status</th><th>Actions</th></tr></thead>
// //             <tbody>
// //               {users.map(u => (
// //                 <tr key={u.id} style={{ opacity: u.blocked ? 0.6 : 1 }}>
// //                   <td>
// //                     <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
// //                       <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--charcoal)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600 }}>{u.name[0]}</div>
// //                       <span style={{ fontWeight: 500 }}>{u.name}</span>
// //                     </div>
// //                   </td>
// //                   <td style={{ color: 'var(--warm-gray)' }}>{u.email}</td>
// //                   <td><span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 12, background: u.role === 'admin' ? '#fef3c7' : '#f3f4f6', fontWeight: 600 }}>{u.role}</span></td>
// //                   <td>{u.orders}</td>
// //                   <td style={{ color: 'var(--warm-gray)' }}>{u.joined}</td>
// //                   <td><span style={{ fontSize: 12, color: u.blocked ? 'var(--terracotta)' : 'var(--olive)', fontWeight: 600 }}>{u.blocked ? 'Blocked' : 'Active'}</span></td>
// //                   <td>
// //                     <button onClick={() => toggleBlock(u.id)} className="btn-outline btn-sm" style={{ fontSize: 11 }}>
// //                       {u.blocked ? 'Unblock' : 'Block'}
// //                     </button>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </AdminLayout>
// //   );
// // }

// // // ============================================================
// // // PAGE: SALES ANALYTICS
// // // ============================================================
// // function AnalyticsPage() {
// //   const { orders, products } = useApp();
// //   const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// //   const salesData = [18, 24, 22, 30, 28, 35, 32, 40, 38, 45, 42, 50];
// //   const maxSales = Math.max(...salesData);

// //   const catData = CATEGORIES.filter(c => c !== 'All').map(c => ({
// //     name: c,
// //     count: products.filter(p => p.category === c).length,
// //     revenue: products.filter(p => p.category === c).reduce((s, p) => s + p.price, 0),
// //   }));

// //   return (
// //     <AdminLayout activePage="admin-analytics">
// //       <div className="fade-in">
// //         <h2 style={{ fontFamily: 'Cormorant Garamond', fontSize: 36, marginBottom: 32 }}>Sales Analytics</h2>

// //         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
// //           <div className="card" style={{ padding: 8 }}>
// //             {[{ label: 'Total Revenue', val: `$${orders.reduce((s, o) => s + o.total, 0).toLocaleString()}` },
// //               { label: 'Average Order Value', val: `$${Math.round(orders.reduce((s, o) => s + o.total, 0) / (orders.length || 1))}` },
// //               { label: 'Conversion Rate', val: '3.4%' },
// //             ].map(({ label, val }) => (
// //               <div key={label} style={{ padding: 20, borderBottom: '1px solid var(--border)' }}>
// //                 <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 4 }}>{label}</div>
// //                 <div style={{ fontSize: 28, fontFamily: 'Cormorant Garamond' }}>{val}</div>
// //               </div>
// //             ))}
// //           </div>

// //           {/* Bar Chart */}
// //           <div className="card" style={{ padding: 24 }}>
// //             <h3 style={{ fontFamily: 'Cormorant Garamond', fontSize: 22, marginBottom: 24 }}>Monthly Sales (×$1k)</h3>
// //             <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 180 }}>
// //               {salesData.map((v, i) => (
// //                 <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
// //                   <div style={{ width: '100%', background: i === new Date().getMonth() ? 'var(--terracotta)' : 'var(--charcoal)', borderRadius: '2px 2px 0 0', height: `${(v / maxSales) * 150}px`, transition: 'height 0.5s ease' }} />
// //                   <span style={{ fontSize: 9, color: 'var(--warm-gray)', letterSpacing: 0.5 }}>{months[i]}</span>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Category Table */}
// //         <div className="card" style={{ padding: 24 }}>
// //           <h3 style={{ fontFamily: 'Cormorant Garamond', fontSize: 22, marginBottom: 20 }}>Category Performance</h3>
// //           <table>
// //             <thead><tr><th>Category</th><th>Products</th><th>Avg Price</th><th>Share</th></tr></thead>
// //             <tbody>
// //               {catData.map(c => (
// //                 <tr key={c.name}>
// //                   <td style={{ fontWeight: 500 }}>{c.name}</td>
// //                   <td>{c.count}</td>
// //                   <td>${Math.round(c.revenue / c.count)}</td>
// //                   <td>
// //                     <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
// //                       <div style={{ flex: 1, height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
// //                         <div style={{ width: `${(c.count / products.length) * 100}%`, height: '100%', background: 'var(--terracotta)', borderRadius: 3 }} />
// //                       </div>
// //                       <span style={{ fontSize: 12, color: 'var(--warm-gray)' }}>{Math.round((c.count / products.length) * 100)}%</span>
// //                     </div>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </AdminLayout>
// //   );
// // }

// // // ============================================================
// // // PAGE: ADMIN PROFILE
// // // ============================================================
// // function AdminProfilePage() {
// //   const { user, setUser, showToast } = useApp();
// //   const [form, setForm] = useState({ name: user?.name || 'Admin', email: user?.email || '', currentPassword: '', newPassword: '' });

// //   return (
// //     <AdminLayout activePage="admin-profile">
// //       <div className="fade-in" style={{ maxWidth: 600 }}>
// //         <h2 style={{ fontFamily: 'Cormorant Garamond', fontSize: 36, marginBottom: 32 }}>Admin Profile</h2>
// //         <div className="card" style={{ padding: 36, marginBottom: 24 }}>
// //           <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
// //             <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--charcoal)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontFamily: 'Cormorant Garamond' }}>{user?.name?.[0] || 'A'}</div>
// //             <div>
// //               <div style={{ fontFamily: 'Cormorant Garamond', fontSize: 26 }}>{form.name}</div>
// //               <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 12, background: '#fef3c7', fontWeight: 600, letterSpacing: 1 }}>ADMIN</span>
// //             </div>
// //           </div>
// //           <div style={{ display: 'grid', gap: 20 }}>
// //             {[['name', 'Display Name'], ['email', 'Email Address']].map(([k, l]) => (
// //               <div key={k}>
// //                 <label className="label">{l}</label>
// //                 <input className="input" value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
// //               </div>
// //             ))}
// //           </div>
// //           <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => { setUser({ ...user, name: form.name }); showToast('Profile updated'); }}>Save Changes</button>
// //         </div>
// //         <div className="card" style={{ padding: 36 }}>
// //           <h3 style={{ fontFamily: 'Cormorant Garamond', fontSize: 24, marginBottom: 24 }}>Change Password</h3>
// //           <div style={{ display: 'grid', gap: 20 }}>
// //             {[['currentPassword', 'Current Password'], ['newPassword', 'New Password']].map(([k, l]) => (
// //               <div key={k}>
// //                 <label className="label">{l}</label>
// //                 <input className="input" type="password" value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} placeholder="••••••••" />
// //               </div>
// //             ))}
// //           </div>
// //           <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => showToast('Password updated')}>Update Password</button>
// //         </div>
// //       </div>
// //     </AdminLayout>
// //   );
// // }

// // // ============================================================
// // // ROUTER
// // // ============================================================
// // function Router() {
// //   const { page, user } = useApp();

// //   const adminPages = ['admin', 'admin-add-product', 'admin-products', 'admin-orders', 'admin-users', 'admin-analytics', 'admin-profile'];
// //   if (adminPages.includes(page) && user?.role !== 'admin') {
// //     return <LoginPage />;
// //   }

// //   const pages = {
// //     home: <HomePage />,
// //     shop: <ShopPage />,
// //     product: <ProductPage />,
// //     categories: <CategoriesPage />,
// //     cart: <CartPage />,
// //     wishlist: <WishlistPage />,
// //     checkout: <CheckoutPage />,
// //     'order-success': <OrderSuccessPage />,
// //     orders: <OrdersPage />,
// //     'order-details': <OrderDetailsPage />,
// //     profile: <ProfilePage />,
// //     login: <LoginPage />,
// //     admin: <AdminDashboard />,
// //     'admin-add-product': <AddProductPage />,
// //     'admin-products': <ManageProductsPage />,
// //     'admin-orders': <ManageOrdersPage />,
// //     'admin-users': <ManageUsersPage />,
// //     'admin-analytics': <AnalyticsPage />,
// //     'admin-profile': <AdminProfilePage />,
// //   };

// //   return pages[page] || <HomePage />;
// // }

// // // ============================================================
// // // APP
// // // ============================================================
// // export default function App() {
// //   const isAdminPage = (page) => ['admin', 'admin-add-product', 'admin-products', 'admin-orders', 'admin-users', 'admin-analytics', 'admin-profile'].includes(page);

// //   return (
// //     <AppProvider>
// //       <GlobalStyle />
// //       <AppContent />
// //     </AppProvider>
// //   );
// // }

// // function AppContent() {
// //   const { toast, page } = useApp();
// //   const adminPages = ['admin', 'admin-add-product', 'admin-products', 'admin-orders', 'admin-users', 'admin-analytics', 'admin-profile'];
// //   const showNavFooter = !adminPages.includes(page);

// //   return (
// //     <>
// //       {showNavFooter && <Navbar />}
// //       <main>
// //         <Router />
// //       </main>
// //       {showNavFooter && <Footer />}
// //       {toast && (
// //         <div className={`toast ${toast.type}`}>{toast.msg}</div>
// //       )}
// //     </>
// //   );
// // }























// // pg-hostel website


// import { useState, useEffect, useContext, createContext, useCallback, useRef } from "react";

// // ─────────────────────────────────────────────
// //  GLOBAL STYLES
// // ─────────────────────────────────────────────
// const GlobalStyle = () => (
//   <style>{`
//     @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap');

//     *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//     :root {
//       --sage: #7a9e7e;
//       --sage-light: #a8c5ab;
//       --sage-dark: #4d7152;
//       --cream: #faf6f0;
//       --sand: #f0e8d8;
//       --warm-white: #fdfbf8;
//       --charcoal: #1c1c1a;
//       --warm-gray: #6b6460;
//       --taupe: #b8a99a;
//       --terracotta: #c17f5a;
//       --border: #e8e0d4;
//       --card: #ffffff;
//       --shadow: 0 4px 24px rgba(28,28,26,0.07);
//       --shadow-lg: 0 16px 48px rgba(28,28,26,0.12);
//     }

//     html { scroll-behavior: smooth; font-size: 16px; }

//     body {
//       font-family: 'Outfit', sans-serif;
//       background: var(--warm-white);
//       color: var(--charcoal);
//       line-height: 1.6;
//       overflow-x: hidden;
//     }

//     h1,h2,h3,h4,h5 {
//       font-family: 'Playfair Display', serif;
//       line-height: 1.2;
//     }

//     a { text-decoration: none; color: inherit; }
//     button { cursor: pointer; font-family: 'Outfit', sans-serif; border: none; background: none; }
//     input, textarea, select { font-family: 'Outfit', sans-serif; }

//     ::selection { background: var(--sage-light); color: white; }

//     ::-webkit-scrollbar { width: 5px; }
//     ::-webkit-scrollbar-track { background: var(--sand); }
//     ::-webkit-scrollbar-thumb { background: var(--sage); border-radius: 10px; }

//     /* ── Animations ── */
//     @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
//     @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
//     @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
//     @keyframes shimmer { 0% { background-position:200% center; } 100% { background-position:-200% center; } }
//     @keyframes slideIn { from { transform:translateX(-100%); } to { transform:translateX(0); } }
//     @keyframes spin { to { transform:rotate(360deg); } }

//     .fade-up { animation: fadeUp 0.6s ease both; }
//     .fade-up-2 { animation: fadeUp 0.6s 0.15s ease both; }
//     .fade-up-3 { animation: fadeUp 0.6s 0.3s ease both; }

//     /* ── Buttons ── */
//     .btn-primary {
//       display: inline-flex; align-items: center; gap: 8px;
//       background: var(--sage-dark); color: white;
//       padding: 13px 30px; border-radius: 50px;
//       font-size: 14px; font-weight: 500; letter-spacing: 0.5px;
//       transition: all 0.3s; box-shadow: 0 4px 16px rgba(77,113,82,0.3);
//     }
//     .btn-primary:hover { background: var(--sage); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(77,113,82,0.35); }

//     .btn-outline {
//       display: inline-flex; align-items: center; gap: 8px;
//       border: 1.5px solid var(--sage-dark); color: var(--sage-dark);
//       padding: 12px 28px; border-radius: 50px;
//       font-size: 14px; font-weight: 500; letter-spacing: 0.5px;
//       transition: all 0.3s;
//     }
//     .btn-outline:hover { background: var(--sage-dark); color: white; transform: translateY(-2px); }

//     .btn-danger {
//       display: inline-flex; align-items: center; gap: 6px;
//       background: #fee2e2; color: #991b1b;
//       padding: 8px 16px; border-radius: 8px;
//       font-size: 13px; font-weight: 500; transition: all 0.2s;
//     }
//     .btn-danger:hover { background: #fecaca; }

//     .btn-sm {
//       padding: 8px 20px; font-size: 13px;
//     }

//     /* ── Cards ── */
//     .card {
//       background: var(--card);
//       border: 1px solid var(--border);
//       border-radius: 20px;
//       overflow: hidden;
//       box-shadow: var(--shadow);
//       transition: all 0.3s;
//     }
//     .card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }

//     /* ── Inputs ── */
//     .input {
//       width: 100%; padding: 13px 18px;
//       border: 1.5px solid var(--border);
//       border-radius: 12px; background: var(--warm-white);
//       font-size: 14px; color: var(--charcoal);
//       transition: border-color 0.2s, box-shadow 0.2s; outline: none;
//     }
//     .input:focus { border-color: var(--sage); box-shadow: 0 0 0 3px rgba(122,158,126,0.15); }

//     .label {
//       display: block; font-size: 12px;
//       font-weight: 600; letter-spacing: 0.8px;
//       text-transform: uppercase; color: var(--warm-gray);
//       margin-bottom: 6px;
//     }

//     /* ── Section ── */
//     .section { padding: 96px 0; }
//     .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }

//     /* ── Section Title ── */
//     .section-tag {
//       display: inline-flex; align-items: center; gap: 8px;
//       font-size: 12px; font-weight: 600; letter-spacing: 2px;
//       text-transform: uppercase; color: var(--sage-dark);
//       background: rgba(122,158,126,0.1); padding: 6px 14px;
//       border-radius: 50px; margin-bottom: 16px;
//     }
//     .section-title { font-size: clamp(30px, 4vw, 48px); margin-bottom: 16px; }
//     .section-sub { font-size: 16px; color: var(--warm-gray); max-width: 520px; line-height: 1.7; }

//     /* ── Grid ── */
//     .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
//     .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; }
//     .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }

//     /* ── Toast ── */
//     .toast {
//       position: fixed; bottom: 28px; right: 28px; z-index: 9999;
//       background: var(--charcoal); color: white;
//       padding: 14px 24px; border-radius: 12px;
//       font-size: 14px; animation: fadeUp 0.3s ease;
//       box-shadow: 0 8px 32px rgba(0,0,0,0.2);
//       display: flex; align-items: center; gap: 10px;
//     }
//     .toast.success { border-left: 4px solid var(--sage); }
//     .toast.error { border-left: 4px solid var(--terracotta); }

//     /* ── Badge ── */
//     .badge {
//       display: inline-block; padding: 4px 12px;
//       border-radius: 50px; font-size: 12px; font-weight: 600;
//     }
//     .badge-sage { background: rgba(122,158,126,0.15); color: var(--sage-dark); }
//     .badge-terra { background: rgba(193,127,90,0.15); color: #9a5d38; }
//     .badge-gray { background: var(--sand); color: var(--warm-gray); }

//     /* ── Tag ── */
//     .tag {
//       display: inline-flex; align-items: center; gap: 6px;
//       padding: 6px 14px; border-radius: 50px;
//       font-size: 13px; border: 1.5px solid var(--border);
//       cursor: pointer; transition: all 0.2s; color: var(--warm-gray);
//     }
//     .tag:hover, .tag.active { border-color: var(--sage-dark); background: var(--sage-dark); color: white; }

//     /* ── Room Card ── */
//     .room-card { background: white; border-radius: 20px; overflow: hidden; box-shadow: var(--shadow); transition: all 0.3s; border: 1px solid var(--border); }
//     .room-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
//     .room-img { width: 100%; aspect-ratio: 4/3; object-fit: cover; }

//     /* ── Amenity chip ── */
//     .chip {
//       display: inline-flex; align-items: center; gap: 5px;
//       background: var(--sand); padding: 5px 12px;
//       border-radius: 50px; font-size: 12px; color: var(--warm-gray);
//     }

//     /* ── FAQ ── */
//     .faq-item { border: 1.5px solid var(--border); border-radius: 14px; overflow: hidden; margin-bottom: 12px; }
//     .faq-q { padding: 20px 24px; font-weight: 500; cursor: pointer; display: flex; justify-content: space-between; align-items: center; transition: background 0.2s; }
//     .faq-q:hover { background: var(--sand); }
//     .faq-a { padding: 0 24px 20px; color: var(--warm-gray); font-size: 14px; line-height: 1.8; }

//     /* ── Nav ── */
//     .nav-link {
//       font-size: 14px; font-weight: 500; color: var(--warm-gray);
//       padding: 6px 2px; border-bottom: 2px solid transparent;
//       cursor: pointer; transition: all 0.2s; letter-spacing: 0.3px;
//     }
//     .nav-link:hover, .nav-link.active { color: var(--sage-dark); border-bottom-color: var(--sage-dark); }

//     /* ── Admin ── */
//     .admin-sidebar {
//       width: 260px; min-height: 100vh;
//       background: var(--charcoal); color: white; flex-shrink: 0;
//     }
//     .admin-nav { padding: 10px 16px; display: flex; align-items: center; gap: 12px; border-radius: 10px; margin: 2px 12px; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; color: rgba(255,255,255,0.65); }
//     .admin-nav:hover, .admin-nav.active { background: rgba(255,255,255,0.1); color: white; }
//     .admin-nav.active { border-left: 3px solid var(--sage); }

//     /* ── Star Rating ── */
//     .stars { color: #f59e0b; letter-spacing: 2px; }

//     /* ── Hero ── */
//     .hero-badge {
//       display: inline-flex; align-items: center; gap: 8px;
//       background: rgba(255,255,255,0.15); backdrop-filter: blur(10px);
//       border: 1px solid rgba(255,255,255,0.25); border-radius: 50px;
//       padding: 8px 18px; font-size: 13px; color: white; margin-bottom: 24px;
//     }
//     .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--sage-light); animation: float 2s ease-in-out infinite; }

//     /* ── Gallery ── */
//     .gal-img { width: 100%; object-fit: cover; border-radius: 16px; cursor: pointer; transition: all 0.3s; }
//     .gal-img:hover { transform: scale(1.03); box-shadow: var(--shadow-lg); }

//     /* ── Scroll to top ── */
//     .scroll-top {
//       position: fixed; bottom: 28px; left: 28px; z-index: 900;
//       width: 44px; height: 44px; border-radius: 50%;
//       background: var(--sage-dark); color: white;
//       display: flex; align-items: center; justify-content: center;
//       box-shadow: 0 4px 16px rgba(77,113,82,0.4);
//       cursor: pointer; transition: all 0.3s;
//     }
//     .scroll-top:hover { background: var(--sage); transform: translateY(-3px); }

//     /* ── Pricing ── */
//     .price-card {
//       background: white; border-radius: 24px; padding: 36px;
//       border: 2px solid var(--border); text-align: center;
//       transition: all 0.3s; position: relative; overflow: hidden;
//     }
//     .price-card:hover, .price-card.featured { border-color: var(--sage); transform: scale(1.03); box-shadow: 0 20px 60px rgba(77,113,82,0.15); }
//     .price-card.featured::before { content: 'Most Popular'; position: absolute; top: 20px; right: -28px; background: var(--sage-dark); color: white; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 6px 40px; transform: rotate(45deg); }

//     /* ── Responsive ── */
//     @media (max-width: 900px) {
//       .grid-3 { grid-template-columns: repeat(2, 1fr); }
//       .grid-4 { grid-template-columns: repeat(2, 1fr); }
//     }
//     @media (max-width: 640px) {
//       .grid-3, .grid-2, .grid-4 { grid-template-columns: 1fr; }
//       .section { padding: 64px 0; }
//       .hide-mobile { display: none !important; }
//     }

//     /* ── Divider ── */
//     hr.divider { border: none; border-top: 1px solid var(--border); margin: 24px 0; }

//     /* ── Table ── */
//     table { width: 100%; border-collapse: collapse; }
//     th { text-align: left; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: var(--warm-gray); padding: 12px 16px; background: var(--sand); border-bottom: 1px solid var(--border); }
//     td { padding: 14px 16px; border-bottom: 1px solid var(--border); font-size: 14px; vertical-align: middle; }
//     tr:last-child td { border-bottom: none; }
//     tr:hover td { background: var(--warm-white); }
//   `}</style>
// );

// // ─────────────────────────────────────────────
// //  MOCK DATA
// // ─────────────────────────────────────────────
// const DEFAULT_ROOMS = [
//   { id: 1, title: "Deluxe Private Room", price: 8500, type: "Private", description: "A spacious private room with attached bathroom, fully furnished with a study desk, wardrobe, and natural lighting. Perfect for working professionals.", amenities: ["AC", "WiFi", "Attached Bathroom", "Study Desk", "Daily Housekeeping"], image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80", available: true, rating: 4.8 },
//   { id: 2, title: "Twin Sharing Room", price: 5500, type: "Shared", description: "Comfortable twin sharing setup with individual beds, study areas, and lockers. Great for students looking for a social living experience.", amenities: ["WiFi", "Shared Bathroom", "Study Desk", "Locker", "Fan"], image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&q=80", available: true, rating: 4.5 },
//   { id: 3, title: "Triple Sharing Room", price: 4000, type: "Shared", description: "Budget-friendly triple sharing room ideal for students. All beds come with personal storage. Common bathroom on the floor.", amenities: ["WiFi", "Fan", "Locker", "Common Bathroom", "Laundry"], image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80", available: true, rating: 4.2 },
//   { id: 4, title: "Premium Suite", price: 14000, type: "Suite", description: "Our most luxurious offering — a self-contained studio suite with a separate sitting area, kitchenette, and attached bathroom with premium fittings.", amenities: ["AC", "WiFi", "Kitchenette", "Attached Bathroom", "Smart TV", "Daily Housekeeping", "Balcony"], image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80", available: false, rating: 4.9 },
// ];

// const DEFAULT_GALLERY = [
//   { id: 1, url: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80", caption: "Common Lounge" },
//   { id: 2, url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&q=80", caption: "Reading Corner" },
//   { id: 3, url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80", caption: "Dining Hall" },
//   { id: 4, url: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800&q=80", caption: "Rooftop Terrace" },
//   { id: 5, url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80", caption: "Private Room" },
//   { id: 6, url: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80", caption: "Sharing Room" },
//   { id: 7, url: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&q=80", caption: "Kitchen Area" },
//   { id: 8, url: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?w=800&q=80", caption: "Study Room" },
// ];

// const TESTIMONIALS = [
//   { id: 1, name: "Priya Sharma", location: "Software Engineer, Bengaluru", text: "GreenNest has been my home for the past 2 years. The staff is incredibly warm and the facilities are always top-notch. The study room has been a lifesaver during work-from-home days.", rating: 5, avatar: "P" },
//   { id: 2, name: "Rahul Mehta", location: "MBA Student, Delhi", text: "I was nervous about PG living but GreenNest completely changed my perception. The rooms are clean, the food is great, and I've made lifelong friends here.", rating: 5, avatar: "R" },
//   { id: 3, name: "Ananya Iyer", location: "Data Analyst, Hyderabad", text: "The premium suite is absolutely worth it. Having a kitchenette and my own space while being in a community environment is the best of both worlds.", rating: 4, avatar: "A" },
//   { id: 4, name: "Karan Patel", location: "CA Student, Mumbai", text: "Perfect for students! The quiet hours policy is strictly followed which helps a lot during exam season. WiFi is super fast and reliable.", rating: 5, avatar: "K" },
//   { id: 5, name: "Divya Nair", location: "UX Designer, Pune", text: "Moved in 8 months ago and I genuinely love it here. The rooftop is my favourite spot — great for sunsets and weekend hangouts with fellow residents.", rating: 4, avatar: "D" },
//   { id: 6, name: "Aditya Singh", location: "IIT Graduate Student", text: "Great value for money. The maintenance team is always prompt and the overall cleanliness standard is excellent. Would highly recommend!", rating: 5, avatar: "A" },
// ];

// const FAQS = [
//   { q: "What documents are required for admission?", a: "You'll need a government photo ID (Aadhaar/Passport/Driving License), a recent passport-size photo, and address proof. For students, a bonafide certificate from your institution is also required." },
//   { q: "Is food included in the rent?", a: "Yes! Our standard plans include breakfast and dinner. Lunch is available as an optional add-on. We have a dedicated in-house chef who prepares fresh vegetarian meals daily." },
//   { q: "What are the visiting hours for guests?", a: "Guests are welcome between 9 AM and 9 PM daily. Overnight guests are not permitted to maintain the safety and comfort of all residents." },
//   { q: "Is there a security deposit? Is it refundable?", a: "Yes, we collect 2 months' rent as a security deposit at the time of joining. It is fully refundable within 15 working days after you vacate, provided there is no damage to the room." },
//   { q: "What is the minimum lock-in period?", a: "Our minimum lock-in period is 3 months. We offer monthly billing after the initial period. Advance notice of 30 days is required before vacating." },
//   { q: "Are pets allowed?", a: "We love animals too, but unfortunately pets are not allowed in our hostel premises due to hygiene regulations and allergy considerations for fellow residents." },
//   { q: "Is the WiFi fast enough for video calls and remote work?", a: "Absolutely! We provide 100 Mbps dedicated broadband with a backup connection. Our study room even has Zoom-ready workstations with proper lighting." },
//   { q: "What amenities are available in common areas?", a: "Common areas include a fully equipped kitchen, a spacious lounge with TV, a quiet study room, a rooftop terrace, a laundry room, and a small gym." },
// ];

// const AMENITIES_LIST = [
//   { icon: "🌐", title: "High-Speed WiFi", desc: "100 Mbps dedicated broadband with backup connection across all rooms and common areas." },
//   { icon: "❄️", title: "Air Conditioning", desc: "Individual AC units in all private and suite rooms. Common areas are cooled centrally." },
//   { icon: "🍽️", title: "In-House Kitchen", desc: "Fresh vegetarian meals prepared by our dedicated chef — breakfast and dinner included." },
//   { icon: "📚", title: "Study Room", desc: "Quiet, well-lit study room with dedicated workstations, fast WiFi, and printing facility." },
//   { icon: "🧺", title: "Laundry Service", desc: "In-house washing machines available 24/7. Ironing board and iron provided free." },
//   { icon: "🏋️", title: "Mini Gym", desc: "Compact gym with essential equipment for your daily fitness routine." },
//   { icon: "🛡️", title: "24/7 Security", desc: "CCTV surveillance, biometric entry, and trained security personnel round the clock." },
//   { icon: "🌿", title: "Rooftop Terrace", desc: "A peaceful rooftop garden — perfect for morning yoga, evening chai, or weekend socials." },
//   { icon: "🚗", title: "Parking Space", desc: "Dedicated two-wheeler parking. Four-wheeler parking available on request." },
//   { icon: "🏥", title: "Medical Support", desc: "Tie-up with nearby clinic for emergencies. First-aid kit available on every floor." },
//   { icon: "👕", title: "Housekeeping", desc: "Daily room cleaning and fresh linen change twice a week for all room types." },
//   { icon: "📦", title: "Parcel Assistance", desc: "We receive and safely store your deliveries when you're out." },
// ];

// // ─────────────────────────────────────────────
// //  CONTEXT
// // ─────────────────────────────────────────────
// const AppContext = createContext();

// function getLS(key, def) {
//   try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; }
//   catch { return def; }
// }
// function setLS(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }

// function AppProvider({ children }) {
//   const [page, setPage] = useState('home');
//   const [selectedRoom, setSelectedRoom] = useState(null);
//   const [rooms, setRooms] = useState(() => getLS('hostel_rooms', DEFAULT_ROOMS));
//   const [gallery, setGallery] = useState(() => getLS('hostel_gallery', DEFAULT_GALLERY));
//   const [contactInfo, setContactInfo] = useState(() => getLS('hostel_contact', {
//     phone: "+91 98765 43210", email: "hello@greennest.in", address: "42, Elm Street, Koramangala, Bengaluru – 560034", hours: "Mon – Sat, 9 AM to 8 PM"
//   }));
//   const [pricing, setPricing] = useState(() => getLS('hostel_pricing', {
//     shared: { price: 4000, features: ['Shared room (3 sharing)', 'WiFi included', 'Common bathroom', 'Locker storage', 'Fan & lighting', 'Breakfast + Dinner'] },
//     private: { price: 8500, features: ['Private room', 'WiFi included', 'Attached bathroom', 'AC included', 'Study desk', 'Breakfast + Dinner', 'Daily housekeeping'] },
//     suite: { price: 14000, features: ['Studio suite', 'WiFi + Smart TV', 'Kitchenette', 'Premium bathroom', 'AC + Balcony', 'All meals', 'Priority housekeeping', 'Reserved parking'] }
//   }));
//   const [adminLoggedIn, setAdminLoggedIn] = useState(() => getLS('hostel_admin', false));
//   const [toast, setToast] = useState(null);
//   const [darkMode, setDarkMode] = useState(false);
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const [adminPage, setAdminPage] = useState('dashboard');

//   const saveRooms = useCallback((r) => { setRooms(r); setLS('hostel_rooms', r); }, []);
//   const saveGallery = useCallback((g) => { setGallery(g); setLS('hostel_gallery', g); }, []);
//   const saveContactInfo = useCallback((c) => { setContactInfo(c); setLS('hostel_contact', c); }, []);
//   const savePricing = useCallback((p) => { setPricing(p); setLS('hostel_pricing', p); }, []);

//   const showToast = useCallback((msg, type = 'success') => {
//     setToast({ msg, type });
//     setTimeout(() => setToast(null), 3000);
//   }, []);

//   const nav = useCallback((p) => { setPage(p); setMobileMenu(false); window.scrollTo(0, 0); }, []);

//   return (
//     <AppContext.Provider value={{ page, setPage: nav, selectedRoom, setSelectedRoom, rooms, saveRooms, gallery, saveGallery, contactInfo, saveContactInfo, pricing, savePricing, adminLoggedIn, setAdminLoggedIn, toast, showToast, darkMode, setDarkMode, mobileMenu, setMobileMenu, adminPage, setAdminPage }}>
//       {children}
//     </AppContext.Provider>
//   );
// }

// const useApp = () => useContext(AppContext);

// // ─────────────────────────────────────────────
// //  ICONS
// // ─────────────────────────────────────────────
// const I = ({ n, s = 18 }) => {
//   const icons = {
//     menu: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
//     x: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
//     arrow: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
//     check: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
//     plus: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
//     trash: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>,
//     edit: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
//     phone: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.02 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/></svg>,
//     mail: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
//     pin: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
//     home: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
//     bed: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 4v16M2 8h18a2 2 0 012 2v6H2"/><path d="M6 8v4"/></svg>,
//     img: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
//     users: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
//     logout: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
//     chart: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
//     up: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15"/></svg>,
//     down: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>,
//     dollar: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
//     leaf: '🌿',
//   };
//   return icons[n] || null;
// };

// // ─────────────────────────────────────────────
// //  NAVBAR
// // ─────────────────────────────────────────────
// function Navbar() {
//   const { page, setPage, mobileMenu, setMobileMenu, adminLoggedIn } = useApp();
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const fn = () => setScrolled(window.scrollY > 40);
//     window.addEventListener('scroll', fn);
//     return () => window.removeEventListener('scroll', fn);
//   }, []);

//   const links = [
//     { label: 'Home', p: 'home' }, { label: 'About', p: 'about' },
//     { label: 'Rooms', p: 'rooms' }, { label: 'Amenities', p: 'amenities' },
//     { label: 'Gallery', p: 'gallery' }, { label: 'Pricing', p: 'pricing' },
//     { label: 'Testimonials', p: 'testimonials' }, { label: 'FAQ', p: 'faq' },
//     { label: 'Contact', p: 'contact' },
//   ];

//   return (
//     <>
//       <nav style={{
//         position: 'sticky', top: 0, zIndex: 700,
//         background: scrolled ? 'rgba(253,251,248,0.95)' : 'var(--warm-white)',
//         backdropFilter: 'blur(16px)',
//         borderBottom: '1px solid var(--border)',
//         transition: 'all 0.3s',
//         boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.06)' : 'none',
//       }}>
//         <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>
//           {/* Logo */}
//           <div onClick={() => setPage('home')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
//             <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--sage-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🌿</div>
//             <div>
//               <div style={{ fontFamily: 'Playfair Display', fontSize: 20, fontWeight: 700, color: 'var(--charcoal)', lineHeight: 1 }}>GreenNest</div>
//               <div style={{ fontSize: 9, letterSpacing: 2, color: 'var(--warm-gray)', textTransform: 'uppercase' }}>Co-Living</div>
//             </div>
//           </div>

//           {/* Links */}
//           <div className="hide-mobile" style={{ display: 'flex', gap: 24 }}>
//             {links.slice(0, 6).map(l => (
//               <span key={l.p} className={`nav-link ${page === l.p ? 'active' : ''}`} onClick={() => setPage(l.p)}>{l.label}</span>
//             ))}
//           </div>

//           {/* Actions */}
//           <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//             <button
//               className="btn-primary btn-sm hide-mobile"
//               onClick={() => setPage('contact')}
//             >Book a Visit</button>
//             {adminLoggedIn && (
//               <button className="btn-outline btn-sm hide-mobile" onClick={() => setPage('admin')}>Admin</button>
//             )}
//             <button onClick={() => setMobileMenu(!mobileMenu)} style={{ color: 'var(--charcoal)' }}>
//               <I n={mobileMenu ? 'x' : 'menu'} />
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* Mobile Menu */}
//       {mobileMenu && (
//         <>
//           <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 800 }} onClick={() => setMobileMenu(false)} />
//           <div style={{ position: 'fixed', top: 0, right: 0, width: 280, height: '100vh', background: 'white', zIndex: 850, padding: '80px 32px 32px', overflow: 'auto', animation: 'slideIn 0.3s ease' }}>
//             <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
//               {links.map(l => (
//                 <div key={l.p} onClick={() => setPage(l.p)} style={{
//                   padding: '13px 16px', borderRadius: 12, cursor: 'pointer',
//                   fontWeight: 500, fontSize: 15, transition: 'all 0.2s',
//                   background: page === l.p ? 'rgba(77,113,82,0.1)' : 'transparent',
//                   color: page === l.p ? 'var(--sage-dark)' : 'var(--charcoal)',
//                 }}>{l.label}</div>
//               ))}
//               <div style={{ marginTop: 16 }}>
//                 <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setPage('contact')}>Book a Visit</button>
//               </div>
//               {adminLoggedIn && (
//                 <div style={{ marginTop: 8 }}>
//                   <button className="btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setPage('admin')}>Admin Panel</button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </>
//       )}
//     </>
//   );
// }

// // ─────────────────────────────────────────────
// //  FOOTER
// // ─────────────────────────────────────────────
// function Footer() {
//   const { setPage } = useApp();
//   return (
//     <footer style={{ background: 'var(--charcoal)', color: 'white', padding: '64px 0 32px' }}>
//       <div className="container">
//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48, marginBottom: 48 }}>
//           <div>
//             <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
//               <span style={{ fontSize: 24 }}>🌿</span>
//               <div>
//                 <div style={{ fontFamily: 'Playfair Display', fontSize: 22, fontWeight: 700 }}>GreenNest</div>
//                 <div style={{ fontSize: 10, letterSpacing: 2, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Co-Living</div>
//               </div>
//             </div>
//             <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8 }}>Premium co-living spaces designed for comfort, community, and growth. Your home away from home.</p>
//           </div>
//           {[
//             { title: 'Explore', links: [['Home', 'home'], ['About Us', 'about'], ['Rooms', 'rooms'], ['Amenities', 'amenities']] },
//             { title: 'Info', links: [['Gallery', 'gallery'], ['Pricing', 'pricing'], ['Testimonials', 'testimonials'], ['FAQ', 'faq']] },
//             { title: 'Connect', links: [['Contact Us', 'contact'], ['Book a Tour', 'contact'], ['Admin Login', 'admin-login']] },
//           ].map(col => (
//             <div key={col.title}>
//               <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>{col.title}</div>
//               {col.links.map(([label, p]) => (
//                 <div key={label} onClick={() => setPage(p)} style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', marginBottom: 10, cursor: 'pointer', transition: 'color 0.2s' }}
//                   onMouseEnter={e => e.target.style.color = 'white'}
//                   onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.65)'}
//                 >{label}</div>
//               ))}
//             </div>
//           ))}
//         </div>
//         <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', margin: '0 0 24px' }} />
//         <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
//           <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>© 2024 GreenNest Co-Living. All rights reserved.</span>
//           <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>Bengaluru, India</span>
//         </div>
//       </div>
//     </footer>
//   );
// }

// // ─────────────────────────────────────────────
// //  ROOM CARD
// // ─────────────────────────────────────────────
// function RoomCard({ room }) {
//   const { setSelectedRoom, setPage } = useApp();
//   return (
//     <div className="room-card">
//       <div style={{ position: 'relative', overflow: 'hidden' }}>
//         <img src={room.image} alt={room.title} className="room-img" style={{ transition: 'transform 0.5s' }}
//           onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
//           onMouseLeave={e => e.target.style.transform = 'scale(1)'}
//         />
//         <div style={{ position: 'absolute', top: 14, left: 14 }}>
//           <span className={`badge ${room.available ? 'badge-sage' : 'badge-terra'}`}>
//             {room.available ? '✓ Available' : 'Full'}
//           </span>
//         </div>
//         <div style={{ position: 'absolute', top: 14, right: 14 }}>
//           <span className="badge badge-gray">{room.type}</span>
//         </div>
//       </div>
//       <div style={{ padding: 24 }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
//           <h3 style={{ fontFamily: 'Playfair Display', fontSize: 20 }}>{room.title}</h3>
//           <div>
//             <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--sage-dark)' }}>₹{room.price.toLocaleString()}</span>
//             <span style={{ fontSize: 12, color: 'var(--warm-gray)' }}>/mo</span>
//           </div>
//         </div>
//         <div className="stars" style={{ marginBottom: 10 }}>{'★'.repeat(Math.round(room.rating))}{'☆'.repeat(5 - Math.round(room.rating))} <span style={{ fontSize: 13, color: 'var(--warm-gray)', fontFamily: 'Outfit' }}>{room.rating}</span></div>
//         <p style={{ fontSize: 14, color: 'var(--warm-gray)', lineHeight: 1.7, marginBottom: 16 }}>{room.description.slice(0, 90)}...</p>
//         <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
//           {room.amenities.slice(0, 4).map(a => <span key={a} className="chip">• {a}</span>)}
//           {room.amenities.length > 4 && <span className="chip">+{room.amenities.length - 4}</span>}
//         </div>
//         <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => { setSelectedRoom(room); setPage('room-details'); }}>
//           View Details <I n="arrow" s={16} />
//         </button>
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  PAGE: HOME
// // ─────────────────────────────────────────────
// function HomePage() {
//   const { setPage, rooms } = useApp();

//   return (
//     <div>
//       {/* Hero */}
//       <section style={{ position: 'relative', minHeight: '92vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
//         <img src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1600&q=80" alt="Hero"
//           style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
//         <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(28,28,26,0.75) 0%, rgba(28,28,26,0.35) 100%)' }} />
//         <div className="container" style={{ position: 'relative', zIndex: 1, padding: '80px 24px' }}>
//           <div style={{ maxWidth: 640 }}>
//             <div className="hero-badge fade-up">
//               <span className="dot" /> Premium Co-Living Spaces · Bengaluru
//             </div>
//             <h1 className="fade-up-2" style={{ fontSize: 'clamp(40px, 6vw, 76px)', fontWeight: 700, color: 'white', lineHeight: 1.1, marginBottom: 24 }}>
//               Your Perfect<br />
//               <span style={{ color: 'var(--sage-light)', fontStyle: 'italic' }}>Home Away</span><br />
//               From Home
//             </h1>
//             <p className="fade-up-3" style={{ fontSize: 17, color: 'rgba(255,255,255,0.8)', lineHeight: 1.8, marginBottom: 40, maxWidth: 500 }}>
//               Thoughtfully designed PG accommodations with modern amenities, warm community vibes, and unbeatable value.
//             </p>
//             <div className="fade-up-3" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
//               <button className="btn-primary" onClick={() => setPage('rooms')} style={{ fontSize: 15, padding: '15px 36px' }}>
//                 Explore Rooms <I n="arrow" s={18} />
//               </button>
//               <button onClick={() => setPage('contact')} style={{ padding: '15px 36px', border: '2px solid rgba(255,255,255,0.5)', borderRadius: 50, color: 'white', fontSize: 15, fontWeight: 500, transition: 'all 0.3s', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)' }}
//                 onMouseEnter={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = 'var(--charcoal)'; }}
//                 onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; }}
//               >Book a Visit</button>
//             </div>
//           </div>
//         </div>

//         {/* Stats strip */}
//         <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
//           <div className="container" style={{ display: 'flex', justifyContent: 'space-around', padding: '24px', flexWrap: 'wrap', gap: 16 }}>
//             {[['200+', 'Happy Residents'], ['4', 'Room Types'], ['100 Mbps', 'WiFi Speed'], ['24/7', 'Security']].map(([n, l]) => (
//               <div key={l} style={{ textAlign: 'center', color: 'white' }}>
//                 <div style={{ fontFamily: 'Playfair Display', fontSize: 28, fontWeight: 700 }}>{n}</div>
//                 <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', letterSpacing: 0.5 }}>{l}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Why Choose Us */}
//       <section className="section" style={{ background: 'var(--sand)' }}>
//         <div className="container">
//           <div style={{ textAlign: 'center', marginBottom: 60 }}>
//             <div className="section-tag">Why GreenNest</div>
//             <h2 className="section-title">Living, Reimagined</h2>
//             <p className="section-sub" style={{ margin: '0 auto' }}>We've thought of everything so you can focus on what matters — your work, your growth, your life.</p>
//           </div>
//           <div className="grid-4">
//             {[
//               { icon: '🌿', title: 'Eco-Conscious', desc: 'Solar panels, composting, and plastic-free initiatives for a sustainable community.' },
//               { icon: '🤝', title: 'Community First', desc: 'Regular events, skill shares, and social activities to help you build real connections.' },
//               { icon: '🔒', title: 'Safe & Secure', desc: 'Biometric entry, CCTV surveillance, and 24/7 security staff for your peace of mind.' },
//               { icon: '⚡', title: 'Always On', desc: 'Power backup, fast WiFi, and on-call maintenance so nothing disrupts your flow.' },
//             ].map(f => (
//               <div key={f.title} style={{ textAlign: 'center', padding: 28 }}>
//                 <div style={{ fontSize: 44, marginBottom: 16, animation: 'float 3s ease-in-out infinite' }}>{f.icon}</div>
//                 <h3 style={{ fontFamily: 'Playfair Display', fontSize: 20, marginBottom: 10 }}>{f.title}</h3>
//                 <p style={{ fontSize: 14, color: 'var(--warm-gray)', lineHeight: 1.7 }}>{f.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Featured Rooms */}
//       <section className="section">
//         <div className="container">
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
//             <div>
//               <div className="section-tag">Accommodations</div>
//               <h2 className="section-title" style={{ marginBottom: 0 }}>Our Rooms</h2>
//             </div>
//             <button className="btn-outline" onClick={() => setPage('rooms')}>View All</button>
//           </div>
//           <div className="grid-3">
//             {rooms.slice(0, 3).map(r => <RoomCard key={r.id} room={r} />)}
//           </div>
//         </div>
//       </section>

//       {/* CTA */}
//       <section style={{ background: 'var(--sage-dark)', padding: '80px 0' }}>
//         <div className="container" style={{ textAlign: 'center' }}>
//           <h2 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(28px, 4vw, 48px)', color: 'white', marginBottom: 20 }}>Ready to Find Your New Home?</h2>
//           <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.75)', marginBottom: 36, maxWidth: 480, margin: '0 auto 36px' }}>Schedule a free tour and see why 200+ residents call GreenNest home.</p>
//           <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
//             <button onClick={() => setPage('contact')} style={{ padding: '15px 36px', background: 'white', color: 'var(--sage-dark)', borderRadius: 50, fontWeight: 600, fontSize: 15, transition: 'all 0.3s' }}
//               onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
//               onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
//             >Book a Free Tour</button>
//             <button onClick={() => setPage('pricing')} style={{ padding: '15px 36px', border: '2px solid rgba(255,255,255,0.5)', background: 'transparent', color: 'white', borderRadius: 50, fontWeight: 500, fontSize: 15, transition: 'all 0.3s' }}>View Pricing</button>
//           </div>
//         </div>
//       </section>

//       {/* Quick Testimonials */}
//       <section className="section" style={{ background: 'var(--cream)' }}>
//         <div className="container">
//           <div style={{ textAlign: 'center', marginBottom: 48 }}>
//             <div className="section-tag">Happy Residents</div>
//             <h2 className="section-title">What People Say</h2>
//           </div>
//           <div className="grid-3">
//             {TESTIMONIALS.slice(0, 3).map(t => (
//               <div key={t.id} className="card" style={{ padding: 28 }}>
//                 <div className="stars" style={{ marginBottom: 12 }}>{'★'.repeat(t.rating)}</div>
//                 <p style={{ fontSize: 14, color: 'var(--warm-gray)', lineHeight: 1.8, marginBottom: 20, fontStyle: 'italic' }}>"{t.text.slice(0, 120)}..."</p>
//                 <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//                   <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--sage-dark)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Playfair Display', fontSize: 18, fontWeight: 700 }}>{t.avatar}</div>
//                   <div>
//                     <div style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</div>
//                     <div style={{ fontSize: 12, color: 'var(--warm-gray)' }}>{t.location}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//           <div style={{ textAlign: 'center', marginTop: 36 }}>
//             <button className="btn-outline" onClick={() => setPage('testimonials')}>Read More Stories</button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  PAGE: ABOUT
// // ─────────────────────────────────────────────
// function AboutPage() {
//   return (
//     <div className="fade-in">
//       <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
//         <div className="container">
//           <div className="section-tag">Our Story</div>
//           <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>About GreenNest</h1>
//           <p style={{ fontSize: 17, color: 'var(--warm-gray)', maxWidth: 540, margin: '0 auto', lineHeight: 1.8 }}>A co-living community born from the belief that everyone deserves a beautiful, affordable, and supportive place to call home.</p>
//         </div>
//       </div>

//       <section className="section">
//         <div className="container">
//           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
//             <div>
//               <img src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=700&q=80" alt="About" style={{ width: '100%', borderRadius: 24, boxShadow: 'var(--shadow-lg)' }} />
//             </div>
//             <div>
//               <div className="section-tag">Since 2018</div>
//               <h2 style={{ fontFamily: 'Playfair Display', fontSize: 42, marginBottom: 20 }}>Built with Love,<br/>Grown by Community</h2>
//               <p style={{ fontSize: 15, color: 'var(--warm-gray)', lineHeight: 1.9, marginBottom: 20 }}>GreenNest was founded by a group of architects and community builders who were frustrated with the impersonal, uncomfortable PG options available in Bengaluru.</p>
//               <p style={{ fontSize: 15, color: 'var(--warm-gray)', lineHeight: 1.9, marginBottom: 32 }}>We set out to create spaces that combine the best of hotel-grade facilities with the warmth of a close-knit community — places where residents don't just live, they thrive.</p>
//               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
//                 {[['6+', 'Years of Excellence'], ['200+', 'Happy Residents'], ['98%', 'Occupancy Rate'], ['4.8★', 'Average Rating']].map(([n, l]) => (
//                   <div key={l} style={{ padding: 20, background: 'var(--sand)', borderRadius: 16 }}>
//                     <div style={{ fontFamily: 'Playfair Display', fontSize: 32, color: 'var(--sage-dark)', marginBottom: 4 }}>{n}</div>
//                     <div style={{ fontSize: 13, color: 'var(--warm-gray)', fontWeight: 500 }}>{l}</div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="section" style={{ background: 'var(--sand)' }}>
//         <div className="container">
//           <div style={{ textAlign: 'center', marginBottom: 56 }}>
//             <h2 style={{ fontFamily: 'Playfair Display', fontSize: 42 }}>Meet the Team</h2>
//           </div>
//           <div className="grid-4">
//             {[
//               { name: 'Arjun Menon', role: 'Founder & Visionary', emoji: '👨‍💼' },
//               { name: 'Priya Raghavan', role: 'Operations Head', emoji: '👩‍💼' },
//               { name: 'Suresh Kumar', role: 'Facility Manager', emoji: '🧑‍🔧' },
//               { name: 'Kavya Iyer', role: 'Community Manager', emoji: '👩‍🤝‍👩' },
//             ].map(m => (
//               <div key={m.name} style={{ textAlign: 'center', padding: 28, background: 'white', borderRadius: 20, boxShadow: 'var(--shadow)' }}>
//                 <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--sage-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 16px' }}>{m.emoji}</div>
//                 <div style={{ fontFamily: 'Playfair Display', fontSize: 18, marginBottom: 4 }}>{m.name}</div>
//                 <div style={{ fontSize: 13, color: 'var(--warm-gray)' }}>{m.role}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  PAGE: ROOMS
// // ─────────────────────────────────────────────
// function RoomsPage() {
//   const { rooms } = useApp();
//   const [search, setSearch] = useState('');
//   const [filter, setFilter] = useState('All');
//   const [maxPrice, setMaxPrice] = useState(20000);

//   const types = ['All', 'Private', 'Shared', 'Suite'];
//   const filtered = rooms.filter(r => {
//     const matchType = filter === 'All' || r.type === filter;
//     const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase());
//     const matchPrice = r.price <= maxPrice;
//     return matchType && matchSearch && matchPrice;
//   });

//   return (
//     <div className="fade-in">
//       <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
//         <div className="container">
//           <div className="section-tag">Accommodations</div>
//           <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Our Rooms</h1>
//           <p style={{ fontSize: 17, color: 'var(--warm-gray)', maxWidth: 480, margin: '0 auto' }}>From budget-friendly shared spaces to premium private suites — find your perfect fit.</p>
//         </div>
//       </div>

//       <div className="container" style={{ padding: '48px 24px 80px' }}>
//         {/* Filters */}
//         <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 36, alignItems: 'center', justifyContent: 'space-between' }}>
//           <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
//             {types.map(t => <button key={t} className={`tag ${filter === t ? 'active' : ''}`} onClick={() => setFilter(t)}>{t}</button>)}
//           </div>
//           <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
//             <input className="input" placeholder="Search rooms..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 220 }} />
//           </div>
//         </div>

//         <div style={{ marginBottom: 28 }}>
//           <label className="label">Max Price: ₹{maxPrice.toLocaleString()}/mo</label>
//           <input type="range" min={4000} max={20000} step={500} value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} style={{ width: 220, accentColor: 'var(--sage-dark)' }} />
//         </div>

//         <p style={{ fontSize: 13, color: 'var(--warm-gray)', marginBottom: 28 }}>{filtered.length} room(s) found</p>

//         {filtered.length === 0 ? (
//           <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--warm-gray)' }}>
//             <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
//             <h3 style={{ fontFamily: 'Playfair Display', fontSize: 26 }}>No rooms match your criteria</h3>
//             <p style={{ marginTop: 8 }}>Try adjusting your filters</p>
//           </div>
//         ) : (
//           <div className="grid-3">
//             {filtered.map(r => <RoomCard key={r.id} room={r} />)}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  PAGE: ROOM DETAILS
// // ─────────────────────────────────────────────
// function RoomDetailsPage() {
//   const { selectedRoom: room, setPage, rooms, setSelectedRoom } = useApp();
//   if (!room) return null;

//   const related = rooms.filter(r => r.id !== room.id && r.type === room.type).slice(0, 2);

//   return (
//     <div className="fade-in">
//       <div className="container" style={{ padding: '60px 24px 80px' }}>
//         <button onClick={() => setPage('rooms')} style={{ fontSize: 14, color: 'var(--warm-gray)', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 6 }}>← Back to Rooms</button>

//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>
//           <div>
//             <img src={room.image} alt={room.title} style={{ width: '100%', borderRadius: 24, boxShadow: 'var(--shadow-lg)', marginBottom: 16 }} />
//             <div style={{ display: 'flex', gap: 10 }}>
//               {[room.image, room.image, room.image].map((img, i) => (
//                 <img key={i} src={img} alt="" style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 10, border: i === 0 ? '2px solid var(--sage)' : '2px solid transparent', opacity: i === 0 ? 1 : 0.6, cursor: 'pointer' }} />
//               ))}
//             </div>
//           </div>

//           <div style={{ position: 'sticky', top: 100 }}>
//             <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
//               <span className={`badge ${room.available ? 'badge-sage' : 'badge-terra'}`}>{room.available ? '✓ Available' : 'Currently Full'}</span>
//               <span className="badge badge-gray">{room.type}</span>
//             </div>
//             <h1 style={{ fontFamily: 'Playfair Display', fontSize: 40, marginBottom: 10 }}>{room.title}</h1>
//             <div className="stars" style={{ marginBottom: 16 }}>{'★'.repeat(Math.round(room.rating))}{'☆'.repeat(5 - Math.round(room.rating))} <span style={{ fontFamily: 'Outfit', color: 'var(--warm-gray)', fontSize: 14 }}>({room.rating}/5)</span></div>
//             <div style={{ marginBottom: 24 }}>
//               <span style={{ fontFamily: 'Playfair Display', fontSize: 44, fontWeight: 700, color: 'var(--sage-dark)' }}>₹{room.price.toLocaleString()}</span>
//               <span style={{ fontSize: 15, color: 'var(--warm-gray)' }}>/month</span>
//             </div>
//             <p style={{ fontSize: 15, color: 'var(--warm-gray)', lineHeight: 1.8, marginBottom: 28 }}>{room.description}</p>

//             <div style={{ marginBottom: 28 }}>
//               <div className="label" style={{ marginBottom: 14 }}>What's Included</div>
//               <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
//                 {room.amenities.map(a => (
//                   <span key={a} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(77,113,82,0.1)', padding: '7px 14px', borderRadius: 50, fontSize: 13, color: 'var(--sage-dark)', fontWeight: 500 }}>
//                     <I n="check" s={14} /> {a}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             <div style={{ display: 'flex', gap: 12 }}>
//               <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setPage('contact')}>
//                 Enquire Now
//               </button>
//               <button className="btn-outline" onClick={() => setPage('contact')}>Book Tour</button>
//             </div>

//             <div style={{ marginTop: 24, padding: 20, background: 'var(--sand)', borderRadius: 14, fontSize: 13, color: 'var(--warm-gray)' }}>
//               📞 Call us at +91 98765 43210 · Mon–Sat 9 AM – 8 PM
//             </div>
//           </div>
//         </div>

//         {related.length > 0 && (
//           <div style={{ marginTop: 72 }}>
//             <h3 style={{ fontFamily: 'Playfair Display', fontSize: 32, marginBottom: 32 }}>Similar Rooms</h3>
//             <div className="grid-2">
//               {related.map(r => <RoomCard key={r.id} room={r} />)}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  PAGE: AMENITIES
// // ─────────────────────────────────────────────
// function AmenitiesPage() {
//   return (
//     <div className="fade-in">
//       <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
//         <div className="container">
//           <div className="section-tag">What We Offer</div>
//           <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>World-Class Amenities</h1>
//           <p style={{ fontSize: 17, color: 'var(--warm-gray)', maxWidth: 480, margin: '0 auto', lineHeight: 1.8 }}>Everything you need to live comfortably, work productively, and connect meaningfully.</p>
//         </div>
//       </div>

//       <section className="section">
//         <div className="container">
//           <div className="grid-3">
//             {AMENITIES_LIST.map(a => (
//               <div key={a.title} className="card" style={{ padding: 32, transition: 'all 0.3s' }}>
//                 <div style={{ fontSize: 44, marginBottom: 20 }}>{a.icon}</div>
//                 <h3 style={{ fontFamily: 'Playfair Display', fontSize: 22, marginBottom: 12 }}>{a.title}</h3>
//                 <p style={{ fontSize: 14, color: 'var(--warm-gray)', lineHeight: 1.8 }}>{a.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section style={{ background: 'var(--charcoal)', padding: '64px 0' }}>
//         <div className="container" style={{ textAlign: 'center' }}>
//           <h2 style={{ fontFamily: 'Playfair Display', fontSize: 40, color: 'white', marginBottom: 20 }}>Everything Under One Roof</h2>
//           <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16, marginBottom: 40 }}>Unlike traditional PGs, GreenNest offers a complete living ecosystem.</p>
//           <div style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
//             {['No hidden charges', 'Bills included', 'Maintenance on call', 'Pest-free guarantee'].map(f => (
//               <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'white', fontSize: 15 }}>
//                 <span style={{ color: 'var(--sage-light)' }}><I n="check" s={20} /></span> {f}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  PAGE: GALLERY
// // ─────────────────────────────────────────────
// function GalleryPage() {
//   const { gallery } = useApp();
//   const [lightbox, setLightbox] = useState(null);

//   return (
//     <div className="fade-in">
//       <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
//         <div className="container">
//           <div className="section-tag">Visual Tour</div>
//           <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Gallery</h1>
//           <p style={{ fontSize: 17, color: 'var(--warm-gray)' }}>A glimpse of life at GreenNest — click any photo to explore.</p>
//         </div>
//       </div>

//       <div className="container" style={{ padding: '60px 24px 80px' }}>
//         <div style={{ columns: '3 280px', gap: 20 }}>
//           {gallery.map(img => (
//             <div key={img.id} style={{ breakInside: 'avoid', marginBottom: 20 }} onClick={() => setLightbox(img)}>
//               <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', cursor: 'pointer' }}
//                 onMouseEnter={e => e.currentTarget.querySelector('.gal-caption').style.opacity = '1'}
//                 onMouseLeave={e => e.currentTarget.querySelector('.gal-caption').style.opacity = '0'}
//               >
//                 <img src={img.url} alt={img.caption} className="gal-img" />
//                 <div className="gal-caption" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'flex-end', padding: 20, opacity: 0, transition: 'opacity 0.3s' }}>
//                   <span style={{ color: 'white', fontWeight: 500, fontSize: 15 }}>{img.caption}</span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Lightbox */}
//       {lightbox && (
//         <>
//           <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setLightbox(null)}>
//             <img src={lightbox.url} alt={lightbox.caption} style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain', borderRadius: 12 }} onClick={e => e.stopPropagation()} />
//             <div style={{ position: 'absolute', bottom: 40, color: 'white', fontSize: 16, fontFamily: 'Playfair Display' }}>{lightbox.caption}</div>
//             <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: 24, right: 28, color: 'white', fontSize: 32 }}>✕</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  PAGE: PRICING
// // ─────────────────────────────────────────────
// function PricingPage() {
//   const { pricing, setPage } = useApp();
//   return (
//     <div className="fade-in">
//       <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
//         <div className="container">
//           <div className="section-tag">Transparent Pricing</div>
//           <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Simple, Honest Plans</h1>
//           <p style={{ fontSize: 17, color: 'var(--warm-gray)', maxWidth: 480, margin: '0 auto' }}>No hidden charges. No surprises. Just great living at the right price.</p>
//         </div>
//       </div>

//       <section className="section">
//         <div className="container">
//           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
//             {[
//               { key: 'shared', label: 'Shared', sub: 'Best for students' },
//               { key: 'private', label: 'Private', sub: 'Best for professionals', featured: true },
//               { key: 'suite', label: 'Suite', sub: 'Best for long stays' },
//             ].map(({ key, label, sub, featured }) => {
//               const plan = pricing[key];
//               return (
//                 <div key={key} className={`price-card ${featured ? 'featured' : ''}`}>
//                   <div style={{ fontFamily: 'Playfair Display', fontSize: 26, marginBottom: 6 }}>{label}</div>
//                   <div style={{ fontSize: 13, color: 'var(--warm-gray)', marginBottom: 28 }}>{sub}</div>
//                   <div style={{ marginBottom: 28 }}>
//                     <span style={{ fontFamily: 'Playfair Display', fontSize: 52, fontWeight: 700, color: featured ? 'var(--sage-dark)' : 'var(--charcoal)' }}>₹{plan.price.toLocaleString()}</span>
//                     <span style={{ fontSize: 14, color: 'var(--warm-gray)' }}>/month</span>
//                   </div>
//                   <hr className="divider" />
//                   <div style={{ marginBottom: 32 }}>
//                     {plan.features.map(f => (
//                       <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', fontSize: 14, color: 'var(--charcoal)' }}>
//                         <span style={{ color: 'var(--sage-dark)', flexShrink: 0 }}><I n="check" s={16} /></span> {f}
//                       </div>
//                     ))}
//                   </div>
//                   <button
//                     className={featured ? 'btn-primary' : 'btn-outline'}
//                     style={{ width: '100%', justifyContent: 'center' }}
//                     onClick={() => setPage('contact')}
//                   >Get Started</button>
//                 </div>
//               );
//             })}
//           </div>

//           <div style={{ marginTop: 56, padding: 40, background: 'var(--sand)', borderRadius: 24, textAlign: 'center' }}>
//             <h3 style={{ fontFamily: 'Playfair Display', fontSize: 28, marginBottom: 16 }}>Security Deposit</h3>
//             <p style={{ color: 'var(--warm-gray)', fontSize: 15, lineHeight: 1.8 }}>A refundable security deposit of <strong>2 months' rent</strong> is required at the time of joining. Returned within 15 working days of vacating.</p>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  PAGE: CONTACT
// // ─────────────────────────────────────────────
// function ContactPage() {
//   const { contactInfo, showToast } = useApp();
//   const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', roomType: '' });
//   const [submitted, setSubmitted] = useState(false);
//   const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!form.name || !form.email || !form.message) { showToast('Please fill all required fields', 'error'); return; }
//     setSubmitted(true);
//     showToast('Message sent! We\'ll get back to you shortly.');
//   };

//   return (
//     <div className="fade-in">
//       <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
//         <div className="container">
//           <div className="section-tag">Get In Touch</div>
//           <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Contact Us</h1>
//           <p style={{ fontSize: 17, color: 'var(--warm-gray)' }}>Have questions? We're here to help. Reach out any time.</p>
//         </div>
//       </div>

//       <section className="section">
//         <div className="container">
//           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 64, alignItems: 'start' }}>
//             <div>
//               <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 32 }}>Let's Talk</h2>
//               {[
//                 { icon: 'phone', label: 'Phone', val: contactInfo.phone },
//                 { icon: 'mail', label: 'Email', val: contactInfo.email },
//                 { icon: 'pin', label: 'Address', val: contactInfo.address },
//                 { icon: 'home', label: 'Office Hours', val: contactInfo.hours },
//               ].map(({ icon, label, val }) => (
//                 <div key={label} style={{ display: 'flex', gap: 16, marginBottom: 24, padding: 20, background: 'var(--sand)', borderRadius: 16 }}>
//                   <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--sage-dark)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
//                     <I n={icon} s={20} />
//                   </div>
//                   <div>
//                     <div className="label" style={{ marginBottom: 2 }}>{label}</div>
//                     <div style={{ fontSize: 14, color: 'var(--charcoal)' }}>{val}</div>
//                   </div>
//                 </div>
//               ))}

//               <div style={{ marginTop: 32, padding: 24, background: 'var(--sage-dark)', borderRadius: 20, color: 'white' }}>
//                 <div style={{ fontFamily: 'Playfair Display', fontSize: 22, marginBottom: 10 }}>Visit Us</div>
//                 <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>We love giving tours! Drop by or schedule a visit and we'll show you around our beautiful spaces.</p>
//               </div>
//             </div>

//             <div className="card" style={{ padding: 40 }}>
//               {submitted ? (
//                 <div style={{ textAlign: 'center', padding: '40px 0' }}>
//                   <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(77,113,82,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 36 }}>✅</div>
//                   <h3 style={{ fontFamily: 'Playfair Display', fontSize: 28, marginBottom: 12 }}>Message Sent!</h3>
//                   <p style={{ color: 'var(--warm-gray)', fontSize: 15 }}>We'll get back to you within 24 hours.</p>
//                   <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => setSubmitted(false)}>Send Another</button>
//                 </div>
//               ) : (
//                 <form onSubmit={handleSubmit}>
//                   <h3 style={{ fontFamily: 'Playfair Display', fontSize: 28, marginBottom: 28 }}>Send a Message</h3>
//                   <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
//                     <div>
//                       <label className="label">Name *</label>
//                       <input className="input" value={form.name} onChange={e => upd('name', e.target.value)} placeholder="Your name" required />
//                     </div>
//                     <div>
//                       <label className="label">Email *</label>
//                       <input className="input" type="email" value={form.email} onChange={e => upd('email', e.target.value)} placeholder="you@email.com" required />
//                     </div>
//                   </div>
//                   <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
//                     <div>
//                       <label className="label">Phone</label>
//                       <input className="input" value={form.phone} onChange={e => upd('phone', e.target.value)} placeholder="+91..." />
//                     </div>
//                     <div>
//                       <label className="label">Room Type</label>
//                       <select className="input" value={form.roomType} onChange={e => upd('roomType', e.target.value)}>
//                         <option value="">Any</option>
//                         <option value="Shared">Shared</option>
//                         <option value="Private">Private</option>
//                         <option value="Suite">Suite</option>
//                       </select>
//                     </div>
//                   </div>
//                   <div style={{ marginBottom: 24 }}>
//                     <label className="label">Message *</label>
//                     <textarea className="input" rows={5} value={form.message} onChange={e => upd('message', e.target.value)} placeholder="Tell us about your requirements..." required style={{ resize: 'vertical' }} />
//                   </div>
//                   <button className="btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center', fontSize: 15 }}>Send Message <I n="arrow" s={18} /></button>
//                 </form>
//               )}
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  PAGE: FAQ
// // ─────────────────────────────────────────────
// function FAQPage() {
//   const [open, setOpen] = useState(null);
//   return (
//     <div className="fade-in">
//       <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
//         <div className="container">
//           <div className="section-tag">Got Questions?</div>
//           <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Frequently Asked Questions</h1>
//           <p style={{ fontSize: 17, color: 'var(--warm-gray)' }}>Everything you need to know before moving in.</p>
//         </div>
//       </div>

//       <section className="section">
//         <div className="container" style={{ maxWidth: 760 }}>
//           {FAQS.map((f, i) => (
//             <div key={i} className="faq-item">
//               <div className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
//                 <span style={{ fontFamily: 'Playfair Display', fontSize: 18 }}>{f.q}</span>
//                 <span style={{ color: 'var(--sage-dark)', flexShrink: 0, transition: 'transform 0.3s', transform: open === i ? 'rotate(180deg)' : 'none' }}><I n="down" s={20} /></span>
//               </div>
//               {open === i && (
//                 <div className="faq-a" style={{ animation: 'fadeIn 0.3s ease' }}>{f.a}</div>
//               )}
//             </div>
//           ))}

//           <div style={{ marginTop: 48, padding: 36, background: 'var(--sage-dark)', borderRadius: 24, textAlign: 'center', color: 'white' }}>
//             <h3 style={{ fontFamily: 'Playfair Display', fontSize: 28, marginBottom: 12 }}>Still have questions?</h3>
//             <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 24 }}>Our team is happy to help. Call or message us anytime.</p>
//             <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
//               <span style={{ color: 'white', fontWeight: 500 }}>📞 +91 98765 43210</span>
//               <span style={{ color: 'rgba(255,255,255,0.5)' }}>|</span>
//               <span style={{ color: 'white', fontWeight: 500 }}>✉️ hello@greennest.in</span>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  PAGE: TESTIMONIALS
// // ─────────────────────────────────────────────
// function TestimonialsPage() {
//   return (
//     <div className="fade-in">
//       <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
//         <div className="container">
//           <div className="section-tag">Resident Stories</div>
//           <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Testimonials</h1>
//           <p style={{ fontSize: 17, color: 'var(--warm-gray)' }}>Hear from the people who call GreenNest home.</p>
//         </div>
//       </div>

//       <section className="section">
//         <div className="container">
//           <div className="grid-3">
//             {TESTIMONIALS.map(t => (
//               <div key={t.id} className="card" style={{ padding: 32 }}>
//                 <div className="stars" style={{ fontSize: 20, marginBottom: 18 }}>{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</div>
//                 <p style={{ fontFamily: 'Playfair Display', fontSize: 17, lineHeight: 1.7, color: 'var(--charcoal)', marginBottom: 24, fontStyle: 'italic' }}>"{t.text}"</p>
//                 <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
//                   <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--sage-dark)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Playfair Display', fontSize: 20, fontWeight: 700, flexShrink: 0 }}>{t.avatar}</div>
//                   <div>
//                     <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
//                     <div style={{ fontSize: 12, color: 'var(--warm-gray)', marginTop: 2 }}>{t.location}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div style={{ marginTop: 64, background: 'var(--sand)', borderRadius: 24, padding: 48, textAlign: 'center' }}>
//             <div style={{ fontFamily: 'Playfair Display', fontSize: 52, color: 'var(--sage-dark)', marginBottom: 12, fontStyle: 'italic' }}>4.8/5</div>
//             <div className="stars" style={{ fontSize: 28, marginBottom: 16 }}>★★★★★</div>
//             <p style={{ color: 'var(--warm-gray)', fontSize: 16 }}>Based on 200+ verified resident reviews</p>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  ADMIN: LOGIN
// // ─────────────────────────────────────────────
// function AdminLogin() {
//   const { setAdminLoggedIn, setPage, showToast } = useApp();
//   const [form, setForm] = useState({ user: '', pass: '' });

//   const handle = (e) => {
//     e.preventDefault();
//     if (form.user === 'admin' && form.pass === 'greennest2024') {
//       setAdminLoggedIn(true);
//       setLS('hostel_admin', true);
//       setPage('admin');
//       showToast('Welcome back, Admin!');
//     } else {
//       showToast('Invalid credentials', 'error');
//     }
//   };

//   return (
//     <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--sand)' }}>
//       <div className="card" style={{ padding: 48, width: '100%', maxWidth: 420 }}>
//         <div style={{ textAlign: 'center', marginBottom: 36 }}>
//           <div style={{ fontSize: 48, marginBottom: 12 }}>🌿</div>
//           <h2 style={{ fontFamily: 'Playfair Display', fontSize: 32, marginBottom: 6 }}>Admin Login</h2>
//           <p style={{ color: 'var(--warm-gray)', fontSize: 14 }}>GreenNest Management Portal</p>
//         </div>
//         <form onSubmit={handle}>
//           <div style={{ marginBottom: 16 }}>
//             <label className="label">Username</label>
//             <input className="input" value={form.user} onChange={e => setForm(f => ({ ...f, user: e.target.value }))} placeholder="admin" />
//           </div>
//           <div style={{ marginBottom: 28 }}>
//             <label className="label">Password</label>
//             <input className="input" type="password" value={form.pass} onChange={e => setForm(f => ({ ...f, pass: e.target.value }))} placeholder="••••••••••" />
//           </div>
//           <button className="btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>Sign In</button>
//         </form>
//         <div style={{ marginTop: 20, padding: 14, background: 'var(--sand)', borderRadius: 10, fontSize: 12, color: 'var(--warm-gray)', textAlign: 'center' }}>
//           Credentials: <strong>admin</strong> / <strong>greennest2024</strong>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  ADMIN: DASHBOARD
// // ─────────────────────────────────────────────
// function AdminDashboard() {
//   const { rooms, gallery, setAdminLoggedIn, setPage, adminPage, setAdminPage, showToast } = useApp();

//   const navItems = [
//     { icon: 'chart', label: 'Dashboard', p: 'dashboard' },
//     { icon: 'bed', label: 'Add Room', p: 'add-room' },
//     { icon: 'home', label: 'Manage Rooms', p: 'manage-rooms' },
//     { icon: 'img', label: 'Gallery', p: 'manage-gallery' },
//     { icon: 'dollar', label: 'Pricing', p: 'manage-pricing' },
//     { icon: 'phone', label: 'Contact Info', p: 'manage-contact' },
//   ];

//   const logout = () => {
//     setAdminLoggedIn(false);
//     setLS('hostel_admin', false);
//     setPage('home');
//     showToast('Logged out successfully');
//   };

//   const renderPanel = () => {
//     if (adminPage === 'dashboard') return <AdminDashboardPanel />;
//     if (adminPage === 'add-room') return <AdminAddRoom />;
//     if (adminPage === 'manage-rooms') return <AdminManageRooms />;
//     if (adminPage === 'manage-gallery') return <AdminManageGallery />;
//     if (adminPage === 'manage-pricing') return <AdminManagePricing />;
//     if (adminPage === 'manage-contact') return <AdminManageContact />;
//     return null;
//   };

//   return (
//     <div style={{ display: 'flex', minHeight: '100vh' }}>
//       <div className="admin-sidebar">
//         <div style={{ padding: '28px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
//             <span style={{ fontSize: 24 }}>🌿</span>
//             <div>
//               <div style={{ fontFamily: 'Playfair Display', fontSize: 18 }}>GreenNest</div>
//               <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', letterSpacing: 2, textTransform: 'uppercase' }}>Admin Panel</div>
//             </div>
//           </div>
//         </div>
//         <nav style={{ padding: '16px 0' }}>
//           {navItems.map(({ icon, label, p }) => (
//             <div key={p} className={`admin-nav ${adminPage === p ? 'active' : ''}`} onClick={() => setAdminPage(p)}>
//               <I n={icon} s={16} /> {label}
//             </div>
//           ))}
//           <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.08)', margin: '12px 0' }} />
//           <div className="admin-nav" onClick={() => setPage('home')}><I n="home" s={16} /> Back to Site</div>
//           <div className="admin-nav" onClick={logout}><I n="logout" s={16} /> Logout</div>
//         </nav>
//       </div>
//       <div style={{ flex: 1, padding: '40px 48px', background: 'var(--cream)', overflowY: 'auto' }}>
//         {renderPanel()}
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  ADMIN: DASHBOARD PANEL
// // ─────────────────────────────────────────────
// function AdminDashboardPanel() {
//   const { rooms, gallery } = useApp();
//   const available = rooms.filter(r => r.available).length;
//   const avgPrice = Math.round(rooms.reduce((s, r) => s + r.price, 0) / rooms.length);

//   return (
//     <div className="fade-in">
//       <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 8 }}>Dashboard</h2>
//       <p style={{ color: 'var(--warm-gray)', marginBottom: 36 }}>Overview of GreenNest properties</p>

//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 40 }}>
//         {[
//           { label: 'Total Rooms', val: rooms.length, icon: '🛏️', color: 'var(--sage-dark)' },
//           { label: 'Available', val: available, icon: '✅', color: '#059669' },
//           { label: 'Avg Price', val: `₹${avgPrice.toLocaleString()}`, icon: '💰', color: 'var(--terracotta)' },
//           { label: 'Gallery Photos', val: gallery.length, icon: '🖼️', color: '#7c3aed' },
//         ].map(s => (
//           <div key={s.label} className="card" style={{ padding: 24 }}>
//             <div style={{ fontSize: 32, marginBottom: 8 }}>{s.icon}</div>
//             <div style={{ fontFamily: 'Playfair Display', fontSize: 36, color: s.color }}>{s.val}</div>
//             <div style={{ fontSize: 12, color: 'var(--warm-gray)', marginTop: 4, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>{s.label}</div>
//           </div>
//         ))}
//       </div>

//       <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
//         <div className="card" style={{ padding: 28 }}>
//           <h3 style={{ fontFamily: 'Playfair Display', fontSize: 22, marginBottom: 20 }}>Rooms Overview</h3>
//           <table>
//             <thead><tr><th>Room</th><th>Type</th><th>Price</th><th>Status</th></tr></thead>
//             <tbody>
//               {rooms.map(r => (
//                 <tr key={r.id}>
//                   <td style={{ fontWeight: 500 }}>{r.title}</td>
//                   <td style={{ color: 'var(--warm-gray)' }}>{r.type}</td>
//                   <td>₹{r.price.toLocaleString()}</td>
//                   <td><span className={`badge ${r.available ? 'badge-sage' : 'badge-terra'}`}>{r.available ? 'Available' : 'Full'}</span></td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//         <div className="card" style={{ padding: 28 }}>
//           <h3 style={{ fontFamily: 'Playfair Display', fontSize: 22, marginBottom: 20 }}>Quick Actions</h3>
//           <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
//             {[['➕ Add New Room', 'add-room'], ['🖼️ Upload Gallery Photo', 'manage-gallery'], ['💰 Update Pricing', 'manage-pricing'], ['📞 Edit Contact Info', 'manage-contact']].map(([label, p]) => (
//               <button key={p} onClick={() => { useApp.prototype; }} style={{ textAlign: 'left', padding: '14px 18px', background: 'var(--sand)', borderRadius: 12, fontSize: 14, fontWeight: 500, transition: 'all 0.2s' }}
//                 onMouseEnter={e => { e.currentTarget.style.background = 'rgba(77,113,82,0.1)'; e.currentTarget.style.color = 'var(--sage-dark)'; }}
//                 onMouseLeave={e => { e.currentTarget.style.background = 'var(--sand)'; e.currentTarget.style.color = 'var(--charcoal)'; }}
//               >{label}</button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  ADMIN: ADD ROOM
// // ─────────────────────────────────────────────
// function AdminAddRoom({ editRoom = null, onDone }) {
//   const { saveRooms, rooms, showToast } = useApp();
//   const [form, setForm] = useState({
//     title: editRoom?.title || '',
//     price: editRoom?.price || '',
//     type: editRoom?.type || 'Shared',
//     description: editRoom?.description || '',
//     amenities: editRoom?.amenities?.join(', ') || '',
//     image: editRoom?.image || '',
//     available: editRoom?.available ?? true,
//   });
//   const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

//   const handleSave = () => {
//     if (!form.title || !form.price) { showToast('Title and price are required', 'error'); return; }
//     const newRoom = {
//       id: editRoom?.id || Date.now(),
//       title: form.title,
//       price: +form.price,
//       type: form.type,
//       description: form.description,
//       amenities: form.amenities.split(',').map(s => s.trim()).filter(Boolean),
//       image: form.image || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80',
//       available: form.available,
//       rating: editRoom?.rating || 4.5,
//     };
//     if (editRoom) {
//       saveRooms(rooms.map(r => r.id === editRoom.id ? newRoom : r));
//       showToast('Room updated successfully!');
//     } else {
//       saveRooms([...rooms, newRoom]);
//       showToast('Room added successfully!');
//     }
//     if (onDone) onDone();
//     else setForm({ title: '', price: '', type: 'Shared', description: '', amenities: '', image: '', available: true });
//   };

//   return (
//     <div className="fade-in">
//       <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 32 }}>{editRoom ? 'Edit Room' : 'Add New Room'}</h2>
//       <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
//         <div className="card" style={{ padding: 32 }}>
//           <div style={{ display: 'grid', gap: 20 }}>
//             {[['title', 'Room Title', 'text', 'e.g. Deluxe Private Room'], ['price', 'Monthly Price (₹)', 'number', 'e.g. 8500'], ['image', 'Image URL', 'url', 'https://...']].map(([k, l, t, ph]) => (
//               <div key={k}>
//                 <label className="label">{l}</label>
//                 <input className="input" type={t} value={form[k]} onChange={e => upd(k, e.target.value)} placeholder={ph} />
//               </div>
//             ))}
//             <div>
//               <label className="label">Room Type</label>
//               <select className="input" value={form.type} onChange={e => upd('type', e.target.value)}>
//                 {['Shared', 'Private', 'Suite'].map(t => <option key={t}>{t}</option>)}
//               </select>
//             </div>
//             <div>
//               <label className="label">Availability</label>
//               <select className="input" value={form.available} onChange={e => upd('available', e.target.value === 'true')}>
//                 <option value="true">Available</option>
//                 <option value="false">Full / Occupied</option>
//               </select>
//             </div>
//           </div>
//         </div>
//         <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
//           <div className="card" style={{ padding: 32 }}>
//             <label className="label">Description</label>
//             <textarea className="input" rows={4} value={form.description} onChange={e => upd('description', e.target.value)} placeholder="Describe the room..." style={{ resize: 'vertical' }} />
//           </div>
//           <div className="card" style={{ padding: 32 }}>
//             <label className="label">Amenities (comma-separated)</label>
//             <textarea className="input" rows={3} value={form.amenities} onChange={e => upd('amenities', e.target.value)} placeholder="WiFi, AC, Study Desk, ..." style={{ resize: 'vertical' }} />
//             {form.amenities && (
//               <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
//                 {form.amenities.split(',').filter(Boolean).map(a => (
//                   <span key={a} className="chip">{a.trim()}</span>
//                 ))}
//               </div>
//             )}
//           </div>
//           {form.image && (
//             <div className="card" style={{ overflow: 'hidden' }}>
//               <img src={form.image} alt="Preview" style={{ width: '100%', height: 180, objectFit: 'cover' }} onError={e => e.target.style.display = 'none'} />
//             </div>
//           )}
//         </div>
//       </div>
//       <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
//         <button className="btn-primary" onClick={handleSave}>{editRoom ? 'Save Changes' : 'Add Room'}</button>
//         {onDone && <button className="btn-outline" onClick={onDone}>Cancel</button>}
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  ADMIN: MANAGE ROOMS
// // ─────────────────────────────────────────────
// function AdminManageRooms() {
//   const { rooms, saveRooms, showToast } = useApp();
//   const [editingRoom, setEditingRoom] = useState(null);

//   if (editingRoom) return <AdminAddRoom editRoom={editingRoom} onDone={() => setEditingRoom(null)} />;

//   const deleteRoom = (id) => {
//     saveRooms(rooms.filter(r => r.id !== id));
//     showToast('Room deleted');
//   };

//   return (
//     <div className="fade-in">
//       <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 32 }}>Manage Rooms ({rooms.length})</h2>
//       <div className="card">
//         <table>
//           <thead><tr><th>Room</th><th>Type</th><th>Price</th><th>Status</th><th>Rating</th><th>Actions</th></tr></thead>
//           <tbody>
//             {rooms.map(r => (
//               <tr key={r.id}>
//                 <td>
//                   <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//                     <img src={r.image} style={{ width: 56, height: 44, objectFit: 'cover', borderRadius: 8 }} alt={r.title} onError={e => e.target.style.display = 'none'} />
//                     <div style={{ fontWeight: 500 }}>{r.title}</div>
//                   </div>
//                 </td>
//                 <td style={{ color: 'var(--warm-gray)' }}>{r.type}</td>
//                 <td style={{ fontWeight: 600 }}>₹{r.price.toLocaleString()}/mo</td>
//                 <td><span className={`badge ${r.available ? 'badge-sage' : 'badge-terra'}`}>{r.available ? 'Available' : 'Full'}</span></td>
//                 <td><span style={{ color: '#f59e0b' }}>★</span> {r.rating}</td>
//                 <td>
//                   <div style={{ display: 'flex', gap: 8 }}>
//                     <button onClick={() => setEditingRoom(r)} style={{ padding: '7px 14px', background: 'rgba(77,113,82,0.1)', color: 'var(--sage-dark)', borderRadius: 8, fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}><I n="edit" s={14} />Edit</button>
//                     <button className="btn-danger" onClick={() => deleteRoom(r.id)}><I n="trash" s={14} />Delete</button>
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

// // ─────────────────────────────────────────────
// //  ADMIN: MANAGE GALLERY
// // ─────────────────────────────────────────────
// function AdminManageGallery() {
//   const { gallery, saveGallery, showToast } = useApp();
//   const [newImg, setNewImg] = useState({ url: '', caption: '' });

//   const addImg = () => {
//     if (!newImg.url) { showToast('Please enter an image URL', 'error'); return; }
//     saveGallery([...gallery, { id: Date.now(), ...newImg }]);
//     setNewImg({ url: '', caption: '' });
//     showToast('Image added to gallery!');
//   };

//   const deleteImg = (id) => {
//     saveGallery(gallery.filter(g => g.id !== id));
//     showToast('Image removed');
//   };

//   return (
//     <div className="fade-in">
//       <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 32 }}>Manage Gallery</h2>

//       <div className="card" style={{ padding: 28, marginBottom: 32 }}>
//         <h3 style={{ fontFamily: 'Playfair Display', fontSize: 22, marginBottom: 20 }}>Add New Image</h3>
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 16, alignItems: 'flex-end' }}>
//           <div>
//             <label className="label">Image URL</label>
//             <input className="input" value={newImg.url} onChange={e => setNewImg(p => ({ ...p, url: e.target.value }))} placeholder="https://..." />
//           </div>
//           <div>
//             <label className="label">Caption</label>
//             <input className="input" value={newImg.caption} onChange={e => setNewImg(p => ({ ...p, caption: e.target.value }))} placeholder="Room name..." />
//           </div>
//           <button className="btn-primary" onClick={addImg}><I n="plus" s={16} />Add</button>
//         </div>
//         {newImg.url && <img src={newImg.url} alt="preview" style={{ width: 140, height: 100, objectFit: 'cover', borderRadius: 10, marginTop: 16 }} onError={e => e.target.style.display = 'none'} />}
//       </div>

//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
//         {gallery.map(img => (
//           <div key={img.id} style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
//             <img src={img.url} alt={img.caption} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
//             <div style={{ padding: '10px 12px', background: 'white' }}>
//               <div style={{ fontSize: 13, fontWeight: 500 }}>{img.caption || 'No caption'}</div>
//             </div>
//             <button onClick={() => deleteImg(img.id)} style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(255,255,255,0.9)', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444' }}>
//               <I n="x" s={16} />
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  ADMIN: MANAGE PRICING
// // ─────────────────────────────────────────────
// function AdminManagePricing() {
//   const { pricing, savePricing, showToast } = useApp();
//   const [form, setForm] = useState({
//     shared: { ...pricing.shared, features: pricing.shared.features.join('\n') },
//     private: { ...pricing.private, features: pricing.private.features.join('\n') },
//     suite: { ...pricing.suite, features: pricing.suite.features.join('\n') },
//   });

//   const save = () => {
//     savePricing({
//       shared: { ...form.shared, price: +form.shared.price, features: form.shared.features.split('\n').filter(Boolean) },
//       private: { ...form.private, price: +form.private.price, features: form.private.features.split('\n').filter(Boolean) },
//       suite: { ...form.suite, price: +form.suite.price, features: form.suite.features.split('\n').filter(Boolean) },
//     });
//     showToast('Pricing updated!');
//   };

//   return (
//     <div className="fade-in">
//       <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 32 }}>Manage Pricing</h2>
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
//         {['shared', 'private', 'suite'].map(key => (
//           <div key={key} className="card" style={{ padding: 28 }}>
//             <h3 style={{ fontFamily: 'Playfair Display', fontSize: 22, marginBottom: 20, textTransform: 'capitalize' }}>{key} Plan</h3>
//             <div style={{ marginBottom: 16 }}>
//               <label className="label">Monthly Price (₹)</label>
//               <input className="input" type="number" value={form[key].price} onChange={e => setForm(f => ({ ...f, [key]: { ...f[key], price: e.target.value } }))} />
//             </div>
//             <div>
//               <label className="label">Features (one per line)</label>
//               <textarea className="input" rows={8} value={form[key].features} onChange={e => setForm(f => ({ ...f, [key]: { ...f[key], features: e.target.value } }))} style={{ resize: 'vertical' }} />
//             </div>
//           </div>
//         ))}
//       </div>
//       <button className="btn-primary" style={{ marginTop: 24 }} onClick={save}>Save Pricing</button>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  ADMIN: MANAGE CONTACT
// // ─────────────────────────────────────────────
// function AdminManageContact() {
//   const { contactInfo, saveContactInfo, showToast } = useApp();
//   const [form, setForm] = useState({ ...contactInfo });

//   const save = () => { saveContactInfo(form); showToast('Contact info updated!'); };

//   return (
//     <div className="fade-in" style={{ maxWidth: 600 }}>
//       <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 32 }}>Manage Contact Info</h2>
//       <div className="card" style={{ padding: 36 }}>
//         {[['phone', 'Phone Number'], ['email', 'Email Address'], ['address', 'Address'], ['hours', 'Office Hours']].map(([k, l]) => (
//           <div key={k} style={{ marginBottom: 20 }}>
//             <label className="label">{l}</label>
//             <input className="input" value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
//           </div>
//         ))}
//         <button className="btn-primary" onClick={save}>Save Changes</button>
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// //  ROUTER
// // ─────────────────────────────────────────────
// function Router() {
//   const { page, adminLoggedIn } = useApp();

//   if (page === 'admin-login') return <AdminLogin />;
//   if (page === 'admin') return adminLoggedIn ? <AdminDashboard /> : <AdminLogin />;

//   const pages = {
//     home: <HomePage />,
//     about: <AboutPage />,
//     rooms: <RoomsPage />,
//     'room-details': <RoomDetailsPage />,
//     amenities: <AmenitiesPage />,
//     gallery: <GalleryPage />,
//     pricing: <PricingPage />,
//     contact: <ContactPage />,
//     faq: <FAQPage />,
//     testimonials: <TestimonialsPage />,
//   };

//   return pages[page] || <HomePage />;
// }

// // ─────────────────────────────────────────────
// //  SCROLL TO TOP
// // ─────────────────────────────────────────────
// function ScrollTop() {
//   const [show, setShow] = useState(false);
//   useEffect(() => {
//     const fn = () => setShow(window.scrollY > 300);
//     window.addEventListener('scroll', fn);
//     return () => window.removeEventListener('scroll', fn);
//   }, []);
//   if (!show) return null;
//   return (
//     <button className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
//       <I n="up" s={20} />
//     </button>
//   );
// }

// // ─────────────────────────────────────────────
// //  APP CONTENT
// // ─────────────────────────────────────────────
// function AppContent() {
//   const { page, toast } = useApp();
//   const isAdmin = page === 'admin' || page === 'admin-login';

//   return (
//     <>
//       {!isAdmin && <Navbar />}
//       <main>
//         <Router />
//       </main>
//       {!isAdmin && <Footer />}
//       {!isAdmin && <ScrollTop />}
//       {toast && <div className={`toast ${toast.type}`}>
//         <span>{toast.type === 'success' ? '✅' : '❌'}</span>
//         {toast.msg}
//       </div>}
//     </>
//   );
// }

// // ─────────────────────────────────────────────
// //  MAIN EXPORT
// // ─────────────────────────────────────────────
// export default function App() {
//   return (
//     <AppProvider>
//       <GlobalStyle />
//       <AppContent />
//     </AppProvider>
//   );
// }













