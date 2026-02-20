import { useState, useEffect, useContext, createContext, useCallback, useRef } from "react";

// ─────────────────────────────────────────────
//  GLOBAL STYLES
// ─────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --sage: #7a9e7e;
      --sage-light: #a8c5ab;
      --sage-dark: #4d7152;
      --cream: #faf6f0;
      --sand: #f0e8d8;
      --warm-white: #fdfbf8;
      --charcoal: #1c1c1a;
      --warm-gray: #6b6460;
      --taupe: #b8a99a;
      --terracotta: #c17f5a;
      --border: #e8e0d4;
      --card: #ffffff;
      --shadow: 0 4px 24px rgba(28,28,26,0.07);
      --shadow-lg: 0 16px 48px rgba(28,28,26,0.12);
    }

    html { scroll-behavior: smooth; font-size: 16px; }

    body {
      font-family: 'Outfit', sans-serif;
      background: var(--warm-white);
      color: var(--charcoal);
      line-height: 1.6;
      overflow-x: hidden;
    }

    h1,h2,h3,h4,h5 {
      font-family: 'Playfair Display', serif;
      line-height: 1.2;
    }

    a { text-decoration: none; color: inherit; }
    button { cursor: pointer; font-family: 'Outfit', sans-serif; border: none; background: none; }
    input, textarea, select { font-family: 'Outfit', sans-serif; }

    ::selection { background: var(--sage-light); color: white; }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--sand); }
    ::-webkit-scrollbar-thumb { background: var(--sage); border-radius: 10px; }

    /* ── Animations ── */
    @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
    @keyframes shimmer { 0% { background-position:200% center; } 100% { background-position:-200% center; } }
    @keyframes slideIn { from { transform:translateX(-100%); } to { transform:translateX(0); } }
    @keyframes spin { to { transform:rotate(360deg); } }

    .fade-up { animation: fadeUp 0.6s ease both; }
    .fade-up-2 { animation: fadeUp 0.6s 0.15s ease both; }
    .fade-up-3 { animation: fadeUp 0.6s 0.3s ease both; }

    /* ── Buttons ── */
    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--sage-dark); color: white;
      padding: 13px 30px; border-radius: 50px;
      font-size: 14px; font-weight: 500; letter-spacing: 0.5px;
      transition: all 0.3s; box-shadow: 0 4px 16px rgba(77,113,82,0.3);
    }
    .btn-primary:hover { background: var(--sage); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(77,113,82,0.35); }

    .btn-outline {
      display: inline-flex; align-items: center; gap: 8px;
      border: 1.5px solid var(--sage-dark); color: var(--sage-dark);
      padding: 12px 28px; border-radius: 50px;
      font-size: 14px; font-weight: 500; letter-spacing: 0.5px;
      transition: all 0.3s;
    }
    .btn-outline:hover { background: var(--sage-dark); color: white; transform: translateY(-2px); }

    .btn-danger {
      display: inline-flex; align-items: center; gap: 6px;
      background: #fee2e2; color: #991b1b;
      padding: 8px 16px; border-radius: 8px;
      font-size: 13px; font-weight: 500; transition: all 0.2s;
    }
    .btn-danger:hover { background: #fecaca; }

    .btn-sm {
      padding: 8px 20px; font-size: 13px;
    }

    /* ── Cards ── */
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 20px;
      overflow: hidden;
      box-shadow: var(--shadow);
      transition: all 0.3s;
    }
    .card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }

    /* ── Inputs ── */
    .input {
      width: 100%; padding: 13px 18px;
      border: 1.5px solid var(--border);
      border-radius: 12px; background: var(--warm-white);
      font-size: 14px; color: var(--charcoal);
      transition: border-color 0.2s, box-shadow 0.2s; outline: none;
    }
    .input:focus { border-color: var(--sage); box-shadow: 0 0 0 3px rgba(122,158,126,0.15); }

    .label {
      display: block; font-size: 12px;
      font-weight: 600; letter-spacing: 0.8px;
      text-transform: uppercase; color: var(--warm-gray);
      margin-bottom: 6px;
    }

    /* ── Section ── */
    .section { padding: 96px 0; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }

    /* ── Section Title ── */
    .section-tag {
      display: inline-flex; align-items: center; gap: 8px;
      font-size: 12px; font-weight: 600; letter-spacing: 2px;
      text-transform: uppercase; color: var(--sage-dark);
      background: rgba(122,158,126,0.1); padding: 6px 14px;
      border-radius: 50px; margin-bottom: 16px;
    }
    .section-title { font-size: clamp(30px, 4vw, 48px); margin-bottom: 16px; }
    .section-sub { font-size: 16px; color: var(--warm-gray); max-width: 520px; line-height: 1.7; }

    /* ── Grid ── */
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }

    /* ── Toast ── */
    .toast {
      position: fixed; bottom: 28px; right: 28px; z-index: 9999;
      background: var(--charcoal); color: white;
      padding: 14px 24px; border-radius: 12px;
      font-size: 14px; animation: fadeUp 0.3s ease;
      box-shadow: 0 8px 32px rgba(0,0,0,0.2);
      display: flex; align-items: center; gap: 10px;
    }
    .toast.success { border-left: 4px solid var(--sage); }
    .toast.error { border-left: 4px solid var(--terracotta); }

    /* ── Badge ── */
    .badge {
      display: inline-block; padding: 4px 12px;
      border-radius: 50px; font-size: 12px; font-weight: 600;
    }
    .badge-sage { background: rgba(122,158,126,0.15); color: var(--sage-dark); }
    .badge-terra { background: rgba(193,127,90,0.15); color: #9a5d38; }
    .badge-gray { background: var(--sand); color: var(--warm-gray); }

    /* ── Tag ── */
    .tag {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 6px 14px; border-radius: 50px;
      font-size: 13px; border: 1.5px solid var(--border);
      cursor: pointer; transition: all 0.2s; color: var(--warm-gray);
    }
    .tag:hover, .tag.active { border-color: var(--sage-dark); background: var(--sage-dark); color: white; }

    /* ── Room Card ── */
    .room-card { background: white; border-radius: 20px; overflow: hidden; box-shadow: var(--shadow); transition: all 0.3s; border: 1px solid var(--border); }
    .room-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
    .room-img { width: 100%; aspect-ratio: 4/3; object-fit: cover; }

    /* ── Amenity chip ── */
    .chip {
      display: inline-flex; align-items: center; gap: 5px;
      background: var(--sand); padding: 5px 12px;
      border-radius: 50px; font-size: 12px; color: var(--warm-gray);
    }

    /* ── FAQ ── */
    .faq-item { border: 1.5px solid var(--border); border-radius: 14px; overflow: hidden; margin-bottom: 12px; }
    .faq-q { padding: 20px 24px; font-weight: 500; cursor: pointer; display: flex; justify-content: space-between; align-items: center; transition: background 0.2s; }
    .faq-q:hover { background: var(--sand); }
    .faq-a { padding: 0 24px 20px; color: var(--warm-gray); font-size: 14px; line-height: 1.8; }

    /* ── Nav ── */
    .nav-link {
      font-size: 14px; font-weight: 500; color: var(--warm-gray);
      padding: 6px 2px; border-bottom: 2px solid transparent;
      cursor: pointer; transition: all 0.2s; letter-spacing: 0.3px;
    }
    .nav-link:hover, .nav-link.active { color: var(--sage-dark); border-bottom-color: var(--sage-dark); }

    /* ── Admin ── */
    .admin-sidebar {
      width: 260px; min-height: 100vh;
      background: var(--charcoal); color: white; flex-shrink: 0;
    }
    .admin-nav { padding: 10px 16px; display: flex; align-items: center; gap: 12px; border-radius: 10px; margin: 2px 12px; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; color: rgba(255,255,255,0.65); }
    .admin-nav:hover, .admin-nav.active { background: rgba(255,255,255,0.1); color: white; }
    .admin-nav.active { border-left: 3px solid var(--sage); }

    /* ── Star Rating ── */
    .stars { color: #f59e0b; letter-spacing: 2px; }

    /* ── Hero ── */
    .hero-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(255,255,255,0.15); backdrop-filter: blur(10px);
      border: 1px solid rgba(255,255,255,0.25); border-radius: 50px;
      padding: 8px 18px; font-size: 13px; color: white; margin-bottom: 24px;
    }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--sage-light); animation: float 2s ease-in-out infinite; }

    /* ── Gallery ── */
    .gal-img { width: 100%; object-fit: cover; border-radius: 16px; cursor: pointer; transition: all 0.3s; }
    .gal-img:hover { transform: scale(1.03); box-shadow: var(--shadow-lg); }

    /* ── Scroll to top ── */
    .scroll-top {
      position: fixed; bottom: 28px; left: 28px; z-index: 900;
      width: 44px; height: 44px; border-radius: 50%;
      background: var(--sage-dark); color: white;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 4px 16px rgba(77,113,82,0.4);
      cursor: pointer; transition: all 0.3s;
    }
    .scroll-top:hover { background: var(--sage); transform: translateY(-3px); }

    /* ── Pricing ── */
    .price-card {
      background: white; border-radius: 24px; padding: 36px;
      border: 2px solid var(--border); text-align: center;
      transition: all 0.3s; position: relative; overflow: hidden;
    }
    .price-card:hover, .price-card.featured { border-color: var(--sage); transform: scale(1.03); box-shadow: 0 20px 60px rgba(77,113,82,0.15); }
    .price-card.featured::before { content: 'Most Popular'; position: absolute; top: 20px; right: -28px; background: var(--sage-dark); color: white; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 6px 40px; transform: rotate(45deg); }

    /* ── Responsive ── */
    @media (max-width: 1024px) {
      .container { padding: 0 20px; }
    }

    @media (max-width: 900px) {
      .grid-3 { grid-template-columns: repeat(2, 1fr); gap: 20px; }
      .grid-4 { grid-template-columns: repeat(2, 1fr); gap: 16px; }
      .grid-2 { grid-template-columns: 1fr; gap: 24px; }
      .admin-sidebar { width: 220px; }
    }

    @media (max-width: 768px) {
      .section { padding: 60px 0; }
      .hide-mobile { display: none !important; }
      .grid-3 { grid-template-columns: repeat(2, 1fr); gap: 16px; }

      /* Hero responsive */
      .hero-stats { flex-direction: row; flex-wrap: wrap; gap: 12px; justify-content: center; }

      /* Pricing grid */
      .pricing-grid { grid-template-columns: 1fr !important; max-width: 400px; margin: 0 auto; }

      /* Contact grid */
      .contact-grid { grid-template-columns: 1fr !important; gap: 32px !important; }

      /* About grid */
      .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }

      /* Room details grid */
      .room-detail-grid { grid-template-columns: 1fr !important; gap: 32px !important; }

      /* Admin */
      .admin-layout { flex-direction: column !important; }
      .admin-sidebar { width: 100% !important; min-height: auto !important; }
      .admin-nav-scroll { display: flex !important; overflow-x: auto; padding: 8px 12px !important; gap: 4px; }
      .admin-content { padding: 24px 20px !important; }
      .admin-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
      .admin-two-col { grid-template-columns: 1fr !important; }
      .admin-form-grid { grid-template-columns: 1fr !important; }
      .admin-pricing-grid { grid-template-columns: 1fr !important; }
      .admin-gallery-add { grid-template-columns: 1fr !important; }

      /* Contact form grid */
      .contact-form-grid { grid-template-columns: 1fr !important; }

      /* Footer */
      .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
    }

    @media (max-width: 640px) {
      .section { padding: 48px 0; }
      .grid-3, .grid-4 { grid-template-columns: 1fr; gap: 16px; }
      .grid-2 { grid-template-columns: 1fr; }

      .section-title { font-size: 28px !important; }
      .hero-h1 { font-size: 38px !important; }

      .btn-primary, .btn-outline { padding: 11px 22px; font-size: 13px; }

      /* Price card no ribbon on mobile */
      .price-card.featured { transform: none; }
      .price-card.featured::before { display: none; }

      /* Team grid */
      .team-grid { grid-template-columns: repeat(2, 1fr) !important; }

      /* Stats grid in about */
      .about-stats { grid-template-columns: repeat(2, 1fr) !important; }

      /* Admin stats */
      .admin-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
    }

    @media (max-width: 480px) {
      .container { padding: 0 16px; }
      .section { padding: 40px 0; }
      .grid-3, .grid-2, .grid-4 { grid-template-columns: 1fr; }
      .team-grid { grid-template-columns: 1fr !important; }
      .footer-grid { grid-template-columns: 1fr !important; }
      .admin-stats-grid { grid-template-columns: 1fr 1fr !important; }

      .room-thumbs { display: none; }
    }

    /* ── Touch & Mobile UX ── */
    @media (hover: none) {
      .room-card:hover, .card:hover { transform: none; box-shadow: var(--shadow); }
      .btn-primary:hover, .btn-outline:hover { transform: none; }
    }

    /* ── Gallery mobile columns ── */
    @media (max-width: 640px) {
      .gallery-masonry { columns: 2 160px !important; gap: 12px !important; }
    }
    @media (max-width: 400px) {
      .gallery-masonry { columns: 1 !important; }
    }

    /* ── Admin table mobile ── */
    @media (max-width: 640px) {
      table { display: block; overflow-x: auto; white-space: nowrap; }
      .price-card { padding: 24px !important; }
    }

    /* ── CTA buttons mobile ── */
    @media (max-width: 480px) {
      .cta-btns { flex-direction: column !important; align-items: center; }
      .cta-btns button { width: 100%; max-width: 280px; justify-content: center; }
      .hero-btns { flex-direction: column !important; }
      .hero-btns button { width: 100%; max-width: 280px; justify-content: center; }
    }

    /* ── Rooms filter mobile ── */
    @media (max-width: 640px) {
      .rooms-filter { flex-direction: column !important; align-items: stretch !important; }
      .rooms-filter input { width: 100% !important; }
    }

    /* ── Scroll top offset for mobile ── */
    @media (max-width: 768px) {
      .scroll-top { bottom: 20px; left: 20px; width: 40px; height: 40px; }
      .toast { bottom: 16px; right: 16px; left: 16px; right: 16px; font-size: 13px; }
    }

    /* ── Table ── */
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: var(--warm-gray); padding: 12px 16px; background: var(--sand); border-bottom: 1px solid var(--border); }
    td { padding: 14px 16px; border-bottom: 1px solid var(--border); font-size: 14px; vertical-align: middle; }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: var(--warm-white); }
  `}</style>
);

// ─────────────────────────────────────────────
//  MOCK DATA
// ─────────────────────────────────────────────
const DEFAULT_ROOMS = [
  { id: 1, title: "Deluxe Private Room", price: 8500, type: "Private", description: "A spacious private room with attached bathroom, fully furnished with a study desk, wardrobe, and natural lighting. Perfect for working professionals.", amenities: ["AC", "WiFi", "Attached Bathroom", "Study Desk", "Daily Housekeeping"], image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80", available: true, rating: 4.8 },
  { id: 2, title: "Twin Sharing Room", price: 5500, type: "Shared", description: "Comfortable twin sharing setup with individual beds, study areas, and lockers. Great for students looking for a social living experience.", amenities: ["WiFi", "Shared Bathroom", "Study Desk", "Locker", "Fan"], image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&q=80", available: true, rating: 4.5 },
  { id: 3, title: "Triple Sharing Room", price: 4000, type: "Shared", description: "Budget-friendly triple sharing room ideal for students. All beds come with personal storage. Common bathroom on the floor.", amenities: ["WiFi", "Fan", "Locker", "Common Bathroom", "Laundry"], image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80", available: true, rating: 4.2 },
  { id: 4, title: "Premium Suite", price: 14000, type: "Suite", description: "Our most luxurious offering — a self-contained studio suite with a separate sitting area, kitchenette, and attached bathroom with premium fittings.", amenities: ["AC", "WiFi", "Kitchenette", "Attached Bathroom", "Smart TV", "Daily Housekeeping", "Balcony"], image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80", available: false, rating: 4.9 },
];

const DEFAULT_GALLERY = [
  { id: 1, url: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80", caption: "Common Lounge" },
  { id: 2, url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&q=80", caption: "Reading Corner" },
  { id: 3, url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80", caption: "Dining Hall" },
  { id: 4, url: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800&q=80", caption: "Rooftop Terrace" },
  { id: 5, url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80", caption: "Private Room" },
  { id: 6, url: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80", caption: "Sharing Room" },
  { id: 7, url: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&q=80", caption: "Kitchen Area" },
  { id: 8, url: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?w=800&q=80", caption: "Study Room" },
];

const TESTIMONIALS = [
  { id: 1, name: "Priya Sharma", location: "Software Engineer, Bengaluru", text: "GreenNest has been my home for the past 2 years. The staff is incredibly warm and the facilities are always top-notch. The study room has been a lifesaver during work-from-home days.", rating: 5, avatar: "P" },
  { id: 2, name: "Rahul Mehta", location: "MBA Student, Delhi", text: "I was nervous about PG living but GreenNest completely changed my perception. The rooms are clean, the food is great, and I've made lifelong friends here.", rating: 5, avatar: "R" },
  { id: 3, name: "Ananya Iyer", location: "Data Analyst, Hyderabad", text: "The premium suite is absolutely worth it. Having a kitchenette and my own space while being in a community environment is the best of both worlds.", rating: 4, avatar: "A" },
  { id: 4, name: "Karan Patel", location: "CA Student, Mumbai", text: "Perfect for students! The quiet hours policy is strictly followed which helps a lot during exam season. WiFi is super fast and reliable.", rating: 5, avatar: "K" },
  { id: 5, name: "Divya Nair", location: "UX Designer, Pune", text: "Moved in 8 months ago and I genuinely love it here. The rooftop is my favourite spot — great for sunsets and weekend hangouts with fellow residents.", rating: 4, avatar: "D" },
  { id: 6, name: "Aditya Singh", location: "IIT Graduate Student", text: "Great value for money. The maintenance team is always prompt and the overall cleanliness standard is excellent. Would highly recommend!", rating: 5, avatar: "A" },
];

const FAQS = [
  { q: "What documents are required for admission?", a: "You'll need a government photo ID (Aadhaar/Passport/Driving License), a recent passport-size photo, and address proof. For students, a bonafide certificate from your institution is also required." },
  { q: "Is food included in the rent?", a: "Yes! Our standard plans include breakfast and dinner. Lunch is available as an optional add-on. We have a dedicated in-house chef who prepares fresh vegetarian meals daily." },
  { q: "What are the visiting hours for guests?", a: "Guests are welcome between 9 AM and 9 PM daily. Overnight guests are not permitted to maintain the safety and comfort of all residents." },
  { q: "Is there a security deposit? Is it refundable?", a: "Yes, we collect 2 months' rent as a security deposit at the time of joining. It is fully refundable within 15 working days after you vacate, provided there is no damage to the room." },
  { q: "What is the minimum lock-in period?", a: "Our minimum lock-in period is 3 months. We offer monthly billing after the initial period. Advance notice of 30 days is required before vacating." },
  { q: "Are pets allowed?", a: "We love animals too, but unfortunately pets are not allowed in our hostel premises due to hygiene regulations and allergy considerations for fellow residents." },
  { q: "Is the WiFi fast enough for video calls and remote work?", a: "Absolutely! We provide 100 Mbps dedicated broadband with a backup connection. Our study room even has Zoom-ready workstations with proper lighting." },
  { q: "What amenities are available in common areas?", a: "Common areas include a fully equipped kitchen, a spacious lounge with TV, a quiet study room, a rooftop terrace, a laundry room, and a small gym." },
];

const AMENITIES_LIST = [
  { icon: "🌐", title: "High-Speed WiFi", desc: "100 Mbps dedicated broadband with backup connection across all rooms and common areas." },
  { icon: "❄️", title: "Air Conditioning", desc: "Individual AC units in all private and suite rooms. Common areas are cooled centrally." },
  { icon: "🍽️", title: "In-House Kitchen", desc: "Fresh vegetarian meals prepared by our dedicated chef — breakfast and dinner included." },
  { icon: "📚", title: "Study Room", desc: "Quiet, well-lit study room with dedicated workstations, fast WiFi, and printing facility." },
  { icon: "🧺", title: "Laundry Service", desc: "In-house washing machines available 24/7. Ironing board and iron provided free." },
  { icon: "🏋️", title: "Mini Gym", desc: "Compact gym with essential equipment for your daily fitness routine." },
  { icon: "🛡️", title: "24/7 Security", desc: "CCTV surveillance, biometric entry, and trained security personnel round the clock." },
  { icon: "🌿", title: "Rooftop Terrace", desc: "A peaceful rooftop garden — perfect for morning yoga, evening chai, or weekend socials." },
  { icon: "🚗", title: "Parking Space", desc: "Dedicated two-wheeler parking. Four-wheeler parking available on request." },
  { icon: "🏥", title: "Medical Support", desc: "Tie-up with nearby clinic for emergencies. First-aid kit available on every floor." },
  { icon: "👕", title: "Housekeeping", desc: "Daily room cleaning and fresh linen change twice a week for all room types." },
  { icon: "📦", title: "Parcel Assistance", desc: "We receive and safely store your deliveries when you're out." },
];

// ─────────────────────────────────────────────
//  CONTEXT
// ─────────────────────────────────────────────
const AppContext = createContext();

function getLS(key, def) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; }
  catch { return def; }
}
function setLS(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }

function AppProvider({ children }) {
  const [page, setPage] = useState('home');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [rooms, setRooms] = useState(() => getLS('hostel_rooms', DEFAULT_ROOMS));
  const [gallery, setGallery] = useState(() => getLS('hostel_gallery', DEFAULT_GALLERY));
  const [contactInfo, setContactInfo] = useState(() => getLS('hostel_contact', {
    phone: "+91 98765 43210", email: "hello@greennest.in", address: "42, Elm Street, Koramangala, Bengaluru – 560034", hours: "Mon – Sat, 9 AM to 8 PM"
  }));
  const [pricing, setPricing] = useState(() => getLS('hostel_pricing', {
    shared: { price: 4000, features: ['Shared room (3 sharing)', 'WiFi included', 'Common bathroom', 'Locker storage', 'Fan & lighting', 'Breakfast + Dinner'] },
    private: { price: 8500, features: ['Private room', 'WiFi included', 'Attached bathroom', 'AC included', 'Study desk', 'Breakfast + Dinner', 'Daily housekeeping'] },
    suite: { price: 14000, features: ['Studio suite', 'WiFi + Smart TV', 'Kitchenette', 'Premium bathroom', 'AC + Balcony', 'All meals', 'Priority housekeeping', 'Reserved parking'] }
  }));
  const [adminLoggedIn, setAdminLoggedIn] = useState(() => getLS('hostel_admin', false));
  const [toast, setToast] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [adminPage, setAdminPage] = useState('dashboard');

  const saveRooms = useCallback((r) => { setRooms(r); setLS('hostel_rooms', r); }, []);
  const saveGallery = useCallback((g) => { setGallery(g); setLS('hostel_gallery', g); }, []);
  const saveContactInfo = useCallback((c) => { setContactInfo(c); setLS('hostel_contact', c); }, []);
  const savePricing = useCallback((p) => { setPricing(p); setLS('hostel_pricing', p); }, []);

  const showToast = useCallback((msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const nav = useCallback((p) => { setPage(p); setMobileMenu(false); window.scrollTo(0, 0); }, []);

  return (
    <AppContext.Provider value={{ page, setPage: nav, selectedRoom, setSelectedRoom, rooms, saveRooms, gallery, saveGallery, contactInfo, saveContactInfo, pricing, savePricing, adminLoggedIn, setAdminLoggedIn, toast, showToast, darkMode, setDarkMode, mobileMenu, setMobileMenu, adminPage, setAdminPage }}>
      {children}
    </AppContext.Provider>
  );
}

const useApp = () => useContext(AppContext);

// ─────────────────────────────────────────────
//  ICONS
// ─────────────────────────────────────────────
const I = ({ n, s = 18 }) => {
  const icons = {
    menu: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
    x: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    arrow: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    check: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
    plus: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    trash: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>,
    edit: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    phone: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.02 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/></svg>,
    mail: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    pin: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    home: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    bed: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 4v16M2 8h18a2 2 0 012 2v6H2"/><path d="M6 8v4"/></svg>,
    img: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
    users: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
    logout: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
    chart: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    up: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15"/></svg>,
    down: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>,
    dollar: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
    leaf: '🌿',
  };
  return icons[n] || null;
};

// ─────────────────────────────────────────────
//  NAVBAR
// ─────────────────────────────────────────────
function Navbar() {
  const { page, setPage, mobileMenu, setMobileMenu, adminLoggedIn } = useApp();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = [
    { label: 'Home', p: 'home' }, { label: 'About', p: 'about' },
    { label: 'Rooms', p: 'rooms' }, { label: 'Amenities', p: 'amenities' },
    { label: 'Gallery', p: 'gallery' }, { label: 'Pricing', p: 'pricing' },
    { label: 'Testimonials', p: 'testimonials' }, { label: 'FAQ', p: 'faq' },
    { label: 'Contact', p: 'contact' },
  ];

  return (
    <>
      <style>{`
        @media (max-width: 768px) { .hide-mobile { display: none !important; } .show-mobile { display: flex !important; } }
        @media (min-width: 769px) { .show-mobile { display: none !important; } }
      `}</style>
      <nav style={{
        position: 'sticky', top: 0, zIndex: 700,
        background: scrolled ? 'rgba(253,251,248,0.96)' : 'var(--warm-white)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
        transition: 'all 0.3s',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.06)' : 'none',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
          <div onClick={() => setPage('home')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--sage-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17 }}>🌿</div>
            <div>
              <div style={{ fontFamily: 'Playfair Display', fontSize: 19, fontWeight: 700, color: 'var(--charcoal)', lineHeight: 1 }}>GreenNest</div>
              <div style={{ fontSize: 9, letterSpacing: 2, color: 'var(--warm-gray)', textTransform: 'uppercase' }}>Co-Living</div>
            </div>
          </div>

          <div className="hide-mobile" style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            {links.slice(0, 6).map(l => (
              <span key={l.p} className={`nav-link ${page === l.p ? 'active' : ''}`} onClick={() => setPage(l.p)}>{l.label}</span>
            ))}
          </div>

          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button className="btn-primary btn-sm" onClick={() => setPage('contact')}>Book a Visit</button>
            {adminLoggedIn && <button className="btn-outline btn-sm" onClick={() => setPage('admin')}>Admin</button>}
          </div>

          <button className="show-mobile" onClick={() => setMobileMenu(!mobileMenu)}
            style={{ display: 'none', color: 'var(--charcoal)', padding: 8, borderRadius: 8, alignItems: 'center', justifyContent: 'center' }}>
            <I n={mobileMenu ? 'x' : 'menu'} s={22} />
          </button>
        </div>
      </nav>

      {mobileMenu && (
        <>
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 800, backdropFilter: 'blur(2px)' }} onClick={() => setMobileMenu(false)} />
          <div style={{ position: 'fixed', top: 0, right: 0, width: '80%', maxWidth: 300, height: '100vh', background: 'white', zIndex: 850, overflow: 'auto', boxShadow: '-8px 0 40px rgba(0,0,0,0.12)', animation: 'slideIn 0.28s ease' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontFamily: 'Playfair Display', fontSize: 18, fontWeight: 700 }}>Menu</div>
              <button onClick={() => setMobileMenu(false)} style={{ color: 'var(--warm-gray)' }}><I n="x" s={20} /></button>
            </div>
            <div style={{ padding: '12px 16px 32px' }}>
              {links.map(l => (
                <div key={l.p} onClick={() => setPage(l.p)} style={{
                  padding: '13px 16px', borderRadius: 12, cursor: 'pointer',
                  fontWeight: 500, fontSize: 15, transition: 'all 0.2s', marginBottom: 2,
                  background: page === l.p ? 'rgba(77,113,82,0.1)' : 'transparent',
                  color: page === l.p ? 'var(--sage-dark)' : 'var(--charcoal)',
                }}>{l.label}</div>
              ))}
              <div style={{ borderTop: '1px solid var(--border)', marginTop: 16, paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setPage('contact')}>Book a Visit</button>
                {adminLoggedIn
                  ? <button className="btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setPage('admin')}>Admin Panel</button>
                  : <button onClick={() => setPage('admin-login')} style={{ textAlign: 'center', padding: '10px', fontSize: 13, color: 'var(--warm-gray)' }}>Admin Login</button>
                }
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

// ─────────────────────────────────────────────
//  FOOTER
// ─────────────────────────────────────────────
function Footer() {
  const { setPage } = useApp();
  return (
    <footer style={{ background: 'var(--charcoal)', color: 'white', padding: '64px 0 32px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: 24 }}>🌿</span>
              <div>
                <div style={{ fontFamily: 'Playfair Display', fontSize: 22, fontWeight: 700 }}>GreenNest</div>
                <div style={{ fontSize: 10, letterSpacing: 2, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Co-Living</div>
              </div>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8 }}>Premium co-living spaces designed for comfort, community, and growth. Your home away from home.</p>
          </div>
          {[
            { title: 'Explore', links: [['Home', 'home'], ['About Us', 'about'], ['Rooms', 'rooms'], ['Amenities', 'amenities']] },
            { title: 'Info', links: [['Gallery', 'gallery'], ['Pricing', 'pricing'], ['Testimonials', 'testimonials'], ['FAQ', 'faq']] },
            { title: 'Connect', links: [['Contact Us', 'contact'], ['Book a Tour', 'contact'], ['Admin Login', 'admin-login']] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>{col.title}</div>
              {col.links.map(([label, p]) => (
                <div key={label} onClick={() => setPage(p)} style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', marginBottom: 10, cursor: 'pointer', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'white'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.65)'}
                >{label}</div>
              ))}
            </div>
          ))}
        </div>
        <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', margin: '0 0 24px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>© 2024 GreenNest Co-Living. All rights reserved.</span>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>Bengaluru, India</span>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────
//  ROOM CARD
// ─────────────────────────────────────────────
function RoomCard({ room }) {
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

// ─────────────────────────────────────────────
//  PAGE: HOME
// ─────────────────────────────────────────────
function HomePage() {
  const { setPage, rooms } = useApp();

  return (
    <div>
      {/* Hero */}
      <section style={{ position: 'relative', minHeight: '92vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <img src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1600&q=80" alt="Hero"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(28,28,26,0.75) 0%, rgba(28,28,26,0.35) 100%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, padding: '80px 24px' }}>
          <div style={{ maxWidth: 640 }}>
            <div className="hero-badge fade-up">
              <span className="dot" /> Premium Co-Living Spaces · Bengaluru
            </div>
            <h1 className="fade-up-2" style={{ fontSize: 'clamp(40px, 6vw, 76px)', fontWeight: 700, color: 'white', lineHeight: 1.1, marginBottom: 24 }}>
              Your Perfect<br />
              <span style={{ color: 'var(--sage-light)', fontStyle: 'italic' }}>Home Away</span><br />
              From Home
            </h1>
            <p className="fade-up-3" style={{ fontSize: 17, color: 'rgba(255,255,255,0.8)', lineHeight: 1.8, marginBottom: 40, maxWidth: 500 }}>
              Thoughtfully designed PG accommodations with modern amenities, warm community vibes, and unbeatable value.
            </p>
            <div className="hero-btns fade-up-3" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <button className="btn-primary" onClick={() => setPage('rooms')} style={{ fontSize: 15, padding: '15px 36px' }}>
                Explore Rooms <I n="arrow" s={18} />
              </button>
              <button onClick={() => setPage('contact')} style={{ padding: '15px 36px', border: '2px solid rgba(255,255,255,0.5)', borderRadius: 50, color: 'white', fontSize: 15, fontWeight: 500, transition: 'all 0.3s', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = 'var(--charcoal)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; }}
              >Book a Visit</button>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-around', padding: '20px 24px', flexWrap: 'wrap', gap: 12 }}>
            {[['200+', 'Happy Residents'], ['4', 'Room Types'], ['100 Mbps', 'WiFi Speed'], ['24/7', 'Security']].map(([n, l]) => (
              <div key={l} style={{ textAlign: 'center', color: 'white', minWidth: 80 }}>
                <div style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 700 }}>{n}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', letterSpacing: 0.5 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ background: 'var(--sand)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div className="section-tag">Why GreenNest</div>
            <h2 className="section-title">Living, Reimagined</h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>We've thought of everything so you can focus on what matters — your work, your growth, your life.</p>
          </div>
          <div className="grid-4">
            {[
              { icon: '🌿', title: 'Eco-Conscious', desc: 'Solar panels, composting, and plastic-free initiatives for a sustainable community.' },
              { icon: '🤝', title: 'Community First', desc: 'Regular events, skill shares, and social activities to help you build real connections.' },
              { icon: '🔒', title: 'Safe & Secure', desc: 'Biometric entry, CCTV surveillance, and 24/7 security staff for your peace of mind.' },
              { icon: '⚡', title: 'Always On', desc: 'Power backup, fast WiFi, and on-call maintenance so nothing disrupts your flow.' },
            ].map(f => (
              <div key={f.title} style={{ textAlign: 'center', padding: 28 }}>
                <div style={{ fontSize: 44, marginBottom: 16, animation: 'float 3s ease-in-out infinite' }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'Playfair Display', fontSize: 20, marginBottom: 10 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--warm-gray)', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
            <div>
              <div className="section-tag">Accommodations</div>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Our Rooms</h2>
            </div>
            <button className="btn-outline" onClick={() => setPage('rooms')}>View All</button>
          </div>
          <div className="grid-3">
            {rooms.slice(0, 3).map(r => <RoomCard key={r.id} room={r} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--sage-dark)', padding: '80px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(28px, 4vw, 48px)', color: 'white', marginBottom: 20 }}>Ready to Find Your New Home?</h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.75)', marginBottom: 36, maxWidth: 480, margin: '0 auto 36px' }}>Schedule a free tour and see why 200+ residents call GreenNest home.</p>
          <div className="cta-btns" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => setPage('contact')} style={{ padding: '15px 36px', background: 'white', color: 'var(--sage-dark)', borderRadius: 50, fontWeight: 600, fontSize: 15, transition: 'all 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >Book a Free Tour</button>
            <button onClick={() => setPage('pricing')} style={{ padding: '15px 36px', border: '2px solid rgba(255,255,255,0.5)', background: 'transparent', color: 'white', borderRadius: 50, fontWeight: 500, fontSize: 15, transition: 'all 0.3s' }}>View Pricing</button>
          </div>
        </div>
      </section>

      {/* Quick Testimonials */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-tag">Happy Residents</div>
            <h2 className="section-title">What People Say</h2>
          </div>
          <div className="grid-3">
            {TESTIMONIALS.slice(0, 3).map(t => (
              <div key={t.id} className="card" style={{ padding: 28 }}>
                <div className="stars" style={{ marginBottom: 12 }}>{'★'.repeat(t.rating)}</div>
                <p style={{ fontSize: 14, color: 'var(--warm-gray)', lineHeight: 1.8, marginBottom: 20, fontStyle: 'italic' }}>"{t.text.slice(0, 120)}..."</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--sage-dark)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Playfair Display', fontSize: 18, fontWeight: 700 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--warm-gray)' }}>{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <button className="btn-outline" onClick={() => setPage('testimonials')}>Read More Stories</button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
//  PAGE: ABOUT
// ─────────────────────────────────────────────
function AboutPage() {
  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Our Story</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>About GreenNest</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)', maxWidth: 540, margin: '0 auto', lineHeight: 1.8 }}>A co-living community born from the belief that everyone deserves a beautiful, affordable, and supportive place to call home.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 60, alignItems: 'center' }}>
            <div>
              <img src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=700&q=80" alt="About" style={{ width: '100%', borderRadius: 24, boxShadow: 'var(--shadow-lg)' }} />
            </div>
            <div>
              <div className="section-tag">Since 2018</div>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(28px, 4vw, 42px)', marginBottom: 20 }}>Built with Love,<br/>Grown by Community</h2>
              <p style={{ fontSize: 15, color: 'var(--warm-gray)', lineHeight: 1.9, marginBottom: 20 }}>GreenNest was founded by a group of architects and community builders who were frustrated with the impersonal, uncomfortable PG options available in Bengaluru.</p>
              <p style={{ fontSize: 15, color: 'var(--warm-gray)', lineHeight: 1.9, marginBottom: 32 }}>We set out to create spaces that combine the best of hotel-grade facilities with the warmth of a close-knit community — places where residents don't just live, they thrive.</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {[['6+', 'Years of Excellence'], ['200+', 'Happy Residents'], ['98%', 'Occupancy Rate'], ['4.8★', 'Average Rating']].map(([n, l]) => (
                  <div key={l} style={{ padding: 18, background: 'var(--sand)', borderRadius: 16 }}>
                    <div style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(24px, 3vw, 32px)', color: 'var(--sage-dark)', marginBottom: 4 }}>{n}</div>
                    <div style={{ fontSize: 13, color: 'var(--warm-gray)', fontWeight: 500 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--sand)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(28px, 4vw, 42px)' }}>Meet the Team</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20 }}>
            {[
              { name: 'Arjun Menon', role: 'Founder & Visionary', emoji: '👨‍💼' },
              { name: 'Priya Raghavan', role: 'Operations Head', emoji: '👩‍💼' },
              { name: 'Suresh Kumar', role: 'Facility Manager', emoji: '🧑‍🔧' },
              { name: 'Kavya Iyer', role: 'Community Manager', emoji: '👩‍🤝‍👩' },
            ].map(m => (
              <div key={m.name} style={{ textAlign: 'center', padding: 24, background: 'white', borderRadius: 20, boxShadow: 'var(--shadow)' }}>
                <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--sage-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, margin: '0 auto 14px' }}>{m.emoji}</div>
                <div style={{ fontFamily: 'Playfair Display', fontSize: 17, marginBottom: 4 }}>{m.name}</div>
                <div style={{ fontSize: 13, color: 'var(--warm-gray)' }}>{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
//  PAGE: ROOMS
// ─────────────────────────────────────────────
function RoomsPage() {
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

// ─────────────────────────────────────────────
//  PAGE: ROOM DETAILS
// ─────────────────────────────────────────────
function RoomDetailsPage() {
  const { selectedRoom: room, setPage, rooms, setSelectedRoom } = useApp();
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

// ─────────────────────────────────────────────
//  PAGE: AMENITIES
// ─────────────────────────────────────────────
function AmenitiesPage() {
  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">What We Offer</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>World-Class Amenities</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)', maxWidth: 480, margin: '0 auto', lineHeight: 1.8 }}>Everything you need to live comfortably, work productively, and connect meaningfully.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {AMENITIES_LIST.map(a => (
              <div key={a.title} className="card" style={{ padding: 32, transition: 'all 0.3s' }}>
                <div style={{ fontSize: 44, marginBottom: 20 }}>{a.icon}</div>
                <h3 style={{ fontFamily: 'Playfair Display', fontSize: 22, marginBottom: 12 }}>{a.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--warm-gray)', lineHeight: 1.8 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--charcoal)', padding: '64px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: 40, color: 'white', marginBottom: 20 }}>Everything Under One Roof</h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16, marginBottom: 40 }}>Unlike traditional PGs, GreenNest offers a complete living ecosystem.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
            {['No hidden charges', 'Bills included', 'Maintenance on call', 'Pest-free guarantee'].map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'white', fontSize: 15 }}>
                <span style={{ color: 'var(--sage-light)' }}><I n="check" s={20} /></span> {f}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
//  PAGE: GALLERY
// ─────────────────────────────────────────────
function GalleryPage() {
  const { gallery } = useApp();
  const [lightbox, setLightbox] = useState(null);

  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Visual Tour</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Gallery</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)' }}>A glimpse of life at GreenNest — click any photo to explore.</p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 24px 80px' }}>
        <div className="gallery-masonry" style={{ columns: '3 240px', gap: 16 }}>
          {gallery.map(img => (
            <div key={img.id} style={{ breakInside: 'avoid', marginBottom: 20 }} onClick={() => setLightbox(img)}>
              <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.querySelector('.gal-caption').style.opacity = '1'}
                onMouseLeave={e => e.currentTarget.querySelector('.gal-caption').style.opacity = '0'}
              >
                <img src={img.url} alt={img.caption} className="gal-img" />
                <div className="gal-caption" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'flex-end', padding: 20, opacity: 0, transition: 'opacity 0.3s' }}>
                  <span style={{ color: 'white', fontWeight: 500, fontSize: 15 }}>{img.caption}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <>
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setLightbox(null)}>
            <img src={lightbox.url} alt={lightbox.caption} style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain', borderRadius: 12 }} onClick={e => e.stopPropagation()} />
            <div style={{ position: 'absolute', bottom: 40, color: 'white', fontSize: 16, fontFamily: 'Playfair Display' }}>{lightbox.caption}</div>
            <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: 24, right: 28, color: 'white', fontSize: 32 }}>✕</button>
          </div>
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
//  PAGE: PRICING
// ─────────────────────────────────────────────
function PricingPage() {
  const { pricing, setPage } = useApp();
  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Transparent Pricing</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Simple, Honest Plans</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)', maxWidth: 480, margin: '0 auto' }}>No hidden charges. No surprises. Just great living at the right price.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {[
              { key: 'shared', label: 'Shared', sub: 'Best for students' },
              { key: 'private', label: 'Private', sub: 'Best for professionals', featured: true },
              { key: 'suite', label: 'Suite', sub: 'Best for long stays' },
            ].map(({ key, label, sub, featured }) => {
              const plan = pricing[key];
              return (
                <div key={key} className={`price-card ${featured ? 'featured' : ''}`}>
                  <div style={{ fontFamily: 'Playfair Display', fontSize: 26, marginBottom: 6 }}>{label}</div>
                  <div style={{ fontSize: 13, color: 'var(--warm-gray)', marginBottom: 28 }}>{sub}</div>
                  <div style={{ marginBottom: 28 }}>
                    <span style={{ fontFamily: 'Playfair Display', fontSize: 52, fontWeight: 700, color: featured ? 'var(--sage-dark)' : 'var(--charcoal)' }}>₹{plan.price.toLocaleString()}</span>
                    <span style={{ fontSize: 14, color: 'var(--warm-gray)' }}>/month</span>
                  </div>
                  <hr className="divider" />
                  <div style={{ marginBottom: 32 }}>
                    {plan.features.map(f => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', fontSize: 14, color: 'var(--charcoal)' }}>
                        <span style={{ color: 'var(--sage-dark)', flexShrink: 0 }}><I n="check" s={16} /></span> {f}
                      </div>
                    ))}
                  </div>
                  <button
                    className={featured ? 'btn-primary' : 'btn-outline'}
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => setPage('contact')}
                  >Get Started</button>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 56, padding: 40, background: 'var(--sand)', borderRadius: 24, textAlign: 'center' }}>
            <h3 style={{ fontFamily: 'Playfair Display', fontSize: 28, marginBottom: 16 }}>Security Deposit</h3>
            <p style={{ color: 'var(--warm-gray)', fontSize: 15, lineHeight: 1.8 }}>A refundable security deposit of <strong>2 months' rent</strong> is required at the time of joining. Returned within 15 working days of vacating.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
//  PAGE: CONTACT
// ─────────────────────────────────────────────
function ContactPage() {
  const { contactInfo, showToast } = useApp();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', roomType: '' });
  const [submitted, setSubmitted] = useState(false);
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { showToast('Please fill all required fields', 'error'); return; }
    setSubmitted(true);
    showToast('Message sent! We\'ll get back to you shortly.');
  };

  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Get In Touch</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Contact Us</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)' }}>Have questions? We're here to help. Reach out any time.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 48, alignItems: 'start' }}>
            <div>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(26px, 4vw, 36px)', marginBottom: 28 }}>Let's Talk</h2>
              {[
                { icon: 'phone', label: 'Phone', val: contactInfo.phone },
                { icon: 'mail', label: 'Email', val: contactInfo.email },
                { icon: 'pin', label: 'Address', val: contactInfo.address },
                { icon: 'home', label: 'Office Hours', val: contactInfo.hours },
              ].map(({ icon, label, val }) => (
                <div key={label} style={{ display: 'flex', gap: 14, marginBottom: 16, padding: 18, background: 'var(--sand)', borderRadius: 16 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--sage-dark)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <I n={icon} s={18} />
                  </div>
                  <div>
                    <div className="label" style={{ marginBottom: 2 }}>{label}</div>
                    <div style={{ fontSize: 14, color: 'var(--charcoal)' }}>{val}</div>
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 24, padding: 22, background: 'var(--sage-dark)', borderRadius: 20, color: 'white' }}>
                <div style={{ fontFamily: 'Playfair Display', fontSize: 20, marginBottom: 8 }}>Visit Us</div>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>We love giving tours! Drop by or schedule a visit and we'll show you around our beautiful spaces.</p>
              </div>
            </div>

            <div className="card" style={{ padding: 'clamp(20px, 4vw, 40px)' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(77,113,82,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 36 }}>✅</div>
                  <h3 style={{ fontFamily: 'Playfair Display', fontSize: 28, marginBottom: 12 }}>Message Sent!</h3>
                  <p style={{ color: 'var(--warm-gray)', fontSize: 15 }}>We'll get back to you within 24 hours.</p>
                  <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => setSubmitted(false)}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(22px, 3vw, 28px)', marginBottom: 24 }}>Send a Message</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 14 }}>
                    <div>
                      <label className="label">Name *</label>
                      <input className="input" value={form.name} onChange={e => upd('name', e.target.value)} placeholder="Your name" required />
                    </div>
                    <div>
                      <label className="label">Email *</label>
                      <input className="input" type="email" value={form.email} onChange={e => upd('email', e.target.value)} placeholder="you@email.com" required />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 14 }}>
                    <div>
                      <label className="label">Phone</label>
                      <input className="input" value={form.phone} onChange={e => upd('phone', e.target.value)} placeholder="+91..." />
                    </div>
                    <div>
                      <label className="label">Room Type</label>
                      <select className="input" value={form.roomType} onChange={e => upd('roomType', e.target.value)}>
                        <option value="">Any</option>
                        <option value="Shared">Shared</option>
                        <option value="Private">Private</option>
                        <option value="Suite">Suite</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ marginBottom: 22 }}>
                    <label className="label">Message *</label>
                    <textarea className="input" rows={5} value={form.message} onChange={e => upd('message', e.target.value)} placeholder="Tell us about your requirements..." required style={{ resize: 'vertical' }} />
                  </div>
                  <button className="btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center', fontSize: 15 }}>Send Message <I n="arrow" s={18} /></button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
//  PAGE: FAQ
// ─────────────────────────────────────────────
function FAQPage() {
  const [open, setOpen] = useState(null);
  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Got Questions?</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Frequently Asked Questions</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)' }}>Everything you need to know before moving in.</p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          {FAQS.map((f, i) => (
            <div key={i} className="faq-item">
              <div className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
                <span style={{ fontFamily: 'Playfair Display', fontSize: 18 }}>{f.q}</span>
                <span style={{ color: 'var(--sage-dark)', flexShrink: 0, transition: 'transform 0.3s', transform: open === i ? 'rotate(180deg)' : 'none' }}><I n="down" s={20} /></span>
              </div>
              {open === i && (
                <div className="faq-a" style={{ animation: 'fadeIn 0.3s ease' }}>{f.a}</div>
              )}
            </div>
          ))}

          <div style={{ marginTop: 48, padding: 36, background: 'var(--sage-dark)', borderRadius: 24, textAlign: 'center', color: 'white' }}>
            <h3 style={{ fontFamily: 'Playfair Display', fontSize: 28, marginBottom: 12 }}>Still have questions?</h3>
            <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 24 }}>Our team is happy to help. Call or message us anytime.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <span style={{ color: 'white', fontWeight: 500 }}>📞 +91 98765 43210</span>
              <span style={{ color: 'rgba(255,255,255,0.5)' }}>|</span>
              <span style={{ color: 'white', fontWeight: 500 }}>✉️ hello@greennest.in</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
//  PAGE: TESTIMONIALS
// ─────────────────────────────────────────────
function TestimonialsPage() {
  return (
    <div className="fade-in">
      <div style={{ background: 'var(--sand)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-tag">Resident Stories</div>
          <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 60px)', marginBottom: 20 }}>Testimonials</h1>
          <p style={{ fontSize: 17, color: 'var(--warm-gray)' }}>Hear from the people who call GreenNest home.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="card" style={{ padding: 32 }}>
                <div className="stars" style={{ fontSize: 20, marginBottom: 18 }}>{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</div>
                <p style={{ fontFamily: 'Playfair Display', fontSize: 17, lineHeight: 1.7, color: 'var(--charcoal)', marginBottom: 24, fontStyle: 'italic' }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
                  <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--sage-dark)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Playfair Display', fontSize: 20, fontWeight: 700, flexShrink: 0 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--warm-gray)', marginTop: 2 }}>{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 64, background: 'var(--sand)', borderRadius: 24, padding: 48, textAlign: 'center' }}>
            <div style={{ fontFamily: 'Playfair Display', fontSize: 52, color: 'var(--sage-dark)', marginBottom: 12, fontStyle: 'italic' }}>4.8/5</div>
            <div className="stars" style={{ fontSize: 28, marginBottom: 16 }}>★★★★★</div>
            <p style={{ color: 'var(--warm-gray)', fontSize: 16 }}>Based on 200+ verified resident reviews</p>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
//  ADMIN: LOGIN
// ─────────────────────────────────────────────
function AdminLogin() {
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

// ─────────────────────────────────────────────
//  ADMIN: DASHBOARD
// ─────────────────────────────────────────────
function AdminDashboard() {
  const { rooms, gallery, setAdminLoggedIn, setPage, adminPage, setAdminPage, showToast } = useApp();

  const navItems = [
    { icon: 'chart', label: 'Dashboard', p: 'dashboard' },
    { icon: 'bed', label: 'Add Room', p: 'add-room' },
    { icon: 'home', label: 'Manage Rooms', p: 'manage-rooms' },
    { icon: 'img', label: 'Gallery', p: 'manage-gallery' },
    { icon: 'dollar', label: 'Pricing', p: 'manage-pricing' },
    { icon: 'phone', label: 'Contact Info', p: 'manage-contact' },
  ];

  const logout = () => {
    setAdminLoggedIn(false);
    setLS('hostel_admin', false);
    setPage('home');
    showToast('Logged out successfully');
  };

  const renderPanel = () => {
    if (adminPage === 'dashboard') return <AdminDashboardPanel />;
    if (adminPage === 'add-room') return <AdminAddRoom />;
    if (adminPage === 'manage-rooms') return <AdminManageRooms />;
    if (adminPage === 'manage-gallery') return <AdminManageGallery />;
    if (adminPage === 'manage-pricing') return <AdminManagePricing />;
    if (adminPage === 'manage-contact') return <AdminManageContact />;
    return null;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Mobile Admin Top Bar */}
      <div style={{ background: 'var(--charcoal)', color: 'white', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 20 }}>🌿</span>
          <span style={{ fontFamily: 'Playfair Display', fontSize: 16 }}>Admin Panel</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setPage('home')} style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, padding: '6px 12px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8 }}>Site</button>
          <button onClick={logout} style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, padding: '6px 12px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8 }}>Logout</button>
        </div>
      </div>

      {/* Mobile Nav Tabs */}
      <div style={{ background: '#2a2a28', overflowX: 'auto', display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.08)', flexShrink: 0 }}>
        {navItems.map(({ icon, label, p }) => (
          <button key={p} onClick={() => setAdminPage(p)}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
              padding: '10px 14px', fontSize: 10, fontWeight: 600,
              letterSpacing: 0.5, textTransform: 'uppercase', whiteSpace: 'nowrap',
              color: adminPage === p ? 'var(--sage-light)' : 'rgba(255,255,255,0.5)',
              borderBottom: adminPage === p ? '2px solid var(--sage)' : '2px solid transparent',
              transition: 'all 0.2s', minWidth: 64, background: 'none',
            }}>
            <I n={icon} s={15} />
            {label.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: 'clamp(20px, 4vw, 40px) clamp(16px, 4vw, 48px)', background: 'var(--cream)', overflowY: 'auto' }}>
        {renderPanel()}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
//  ADMIN: DASHBOARD PANEL
// ─────────────────────────────────────────────
function AdminDashboardPanel() {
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
              <button key={p} onClick={() => setAdminPage(p)} style={{ textAlign: 'left', padding: '14px 18px', background: 'var(--sand)', borderRadius: 12, fontSize: 14, fontWeight: 500, transition: 'all 0.2s' }}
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

// ─────────────────────────────────────────────
//  ADMIN: ADD ROOM
// ─────────────────────────────────────────────
function AdminAddRoom({ editRoom = null, onDone }) {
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
        {/* Left column - basic info */}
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

        {/* Right column - description, amenities, preview */}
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

// ─────────────────────────────────────────────
//  ADMIN: MANAGE ROOMS
// ─────────────────────────────────────────────
function AdminManageRooms() {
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
                    <button onClick={() => setEditingRoom(r)} style={{ padding: '7px 14px', background: 'rgba(77,113,82,0.1)', color: 'var(--sage-dark)', borderRadius: 8, fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}><I n="edit" s={14} />Edit</button>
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

// ─────────────────────────────────────────────
//  ADMIN: MANAGE GALLERY
// ─────────────────────────────────────────────
function AdminManageGallery() {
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
          <button className="btn-primary" onClick={addImg}><I n="plus" s={16} />Add</button>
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
            <button onClick={() => deleteImg(img.id)} style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(255,255,255,0.9)', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444' }}>
              <I n="x" s={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
//  ADMIN: MANAGE PRICING
// ─────────────────────────────────────────────
function AdminManagePricing() {
  const { pricing, savePricing, showToast } = useApp();
  const [form, setForm] = useState({
    shared: { ...pricing.shared, features: pricing.shared.features.join('\n') },
    private: { ...pricing.private, features: pricing.private.features.join('\n') },
    suite: { ...pricing.suite, features: pricing.suite.features.join('\n') },
  });

  const save = () => {
    savePricing({
      shared: { ...form.shared, price: +form.shared.price, features: form.shared.features.split('\n').filter(Boolean) },
      private: { ...form.private, price: +form.private.price, features: form.private.features.split('\n').filter(Boolean) },
      suite: { ...form.suite, price: +form.suite.price, features: form.suite.features.split('\n').filter(Boolean) },
    });
    showToast('Pricing updated!');
  };

  return (
    <div className="fade-in">
      <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 32 }}>Manage Pricing</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
        {['shared', 'private', 'suite'].map(key => (
          <div key={key} className="card" style={{ padding: 28 }}>
            <h3 style={{ fontFamily: 'Playfair Display', fontSize: 22, marginBottom: 20, textTransform: 'capitalize' }}>{key} Plan</h3>
            <div style={{ marginBottom: 16 }}>
              <label className="label">Monthly Price (₹)</label>
              <input className="input" type="number" value={form[key].price} onChange={e => setForm(f => ({ ...f, [key]: { ...f[key], price: e.target.value } }))} />
            </div>
            <div>
              <label className="label">Features (one per line)</label>
              <textarea className="input" rows={8} value={form[key].features} onChange={e => setForm(f => ({ ...f, [key]: { ...f[key], features: e.target.value } }))} style={{ resize: 'vertical' }} />
            </div>
          </div>
        ))}
      </div>
      <button className="btn-primary" style={{ marginTop: 24 }} onClick={save}>Save Pricing</button>
    </div>
  );
}

// ─────────────────────────────────────────────
//  ADMIN: MANAGE CONTACT
// ─────────────────────────────────────────────
function AdminManageContact() {
  const { contactInfo, saveContactInfo, showToast } = useApp();
  const [form, setForm] = useState({ ...contactInfo });

  const save = () => { saveContactInfo(form); showToast('Contact info updated!'); };

  return (
    <div className="fade-in" style={{ maxWidth: 600 }}>
      <h2 style={{ fontFamily: 'Playfair Display', fontSize: 36, marginBottom: 32 }}>Manage Contact Info</h2>
      <div className="card" style={{ padding: 36 }}>
        {[['phone', 'Phone Number'], ['email', 'Email Address'], ['address', 'Address'], ['hours', 'Office Hours']].map(([k, l]) => (
          <div key={k} style={{ marginBottom: 20 }}>
            <label className="label">{l}</label>
            <input className="input" value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
          </div>
        ))}
        <button className="btn-primary" onClick={save}>Save Changes</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
//  ROUTER
// ─────────────────────────────────────────────
function Router() {
  const { page, adminLoggedIn } = useApp();

  if (page === 'admin-login') return <AdminLogin />;
  if (page === 'admin') return adminLoggedIn ? <AdminDashboard /> : <AdminLogin />;

  const pages = {
    home: <HomePage />,
    about: <AboutPage />,
    rooms: <RoomsPage />,
    'room-details': <RoomDetailsPage />,
    amenities: <AmenitiesPage />,
    gallery: <GalleryPage />,
    pricing: <PricingPage />,
    contact: <ContactPage />,
    faq: <FAQPage />,
    testimonials: <TestimonialsPage />,
  };

  return pages[page] || <HomePage />;
}

// ─────────────────────────────────────────────
//  SCROLL TO TOP
// ─────────────────────────────────────────────
function ScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 300);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  if (!show) return null;
  return (
    <button className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <I n="up" s={20} />
    </button>
  );
}

// ─────────────────────────────────────────────
//  APP CONTENT
// ─────────────────────────────────────────────
function AppContent() {
  const { page, toast } = useApp();
  const isAdmin = page === 'admin' || page === 'admin-login';

  return (
    <>
      {!isAdmin && <Navbar />}
      <main>
        <Router />
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <ScrollTop />}
      {toast && <div className={`toast ${toast.type}`}>
        <span>{toast.type === 'success' ? '✅' : '❌'}</span>
        {toast.msg}
      </div>}
    </>
  );
}

// ─────────────────────────────────────────────
//  MAIN EXPORT
// ─────────────────────────────────────────────
export default function App() {
  return (
    <AppProvider>
      <GlobalStyle />
      <AppContent />
    </AppProvider>
  );
}