export default function GlobalStyle() {
  return (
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

      h1,h2,h3,h4,h5 { font-family: 'Playfair Display', serif; line-height: 1.2; }

      a { text-decoration: none; color: inherit; }
      button { cursor: pointer; font-family: 'Outfit', sans-serif; border: none; background: none; }
      input, textarea, select { font-family: 'Outfit', sans-serif; }

      ::selection { background: var(--sage-light); color: white; }
      ::-webkit-scrollbar { width: 5px; }
      ::-webkit-scrollbar-track { background: var(--sand); }
      ::-webkit-scrollbar-thumb { background: var(--sage); border-radius: 10px; }

      @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
      @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
      @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
      @keyframes slideIn { from { transform:translateX(-100%); } to { transform:translateX(0); } }

      .fade-up { animation: fadeUp 0.6s ease both; }
      .fade-up-2 { animation: fadeUp 0.6s 0.15s ease both; }
      .fade-up-3 { animation: fadeUp 0.6s 0.3s ease both; }
      .fade-in { animation: fadeIn 0.4s ease; }

      .btn-primary {
        display: inline-flex; align-items: center; gap: 8px;
        background: var(--sage-dark); color: white;
        padding: 13px 30px; border-radius: 50px;
        font-size: 14px; font-weight: 500; letter-spacing: 0.5px;
        transition: all 0.3s; box-shadow: 0 4px 16px rgba(77,113,82,0.3);
        border: none; cursor: pointer;
      }
      .btn-primary:hover { background: var(--sage); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(77,113,82,0.35); }

      .btn-outline {
        display: inline-flex; align-items: center; gap: 8px;
        border: 1.5px solid var(--sage-dark); color: var(--sage-dark);
        padding: 12px 28px; border-radius: 50px;
        font-size: 14px; font-weight: 500; letter-spacing: 0.5px;
        transition: all 0.3s; cursor: pointer; background: none;
      }
      .btn-outline:hover { background: var(--sage-dark); color: white; transform: translateY(-2px); }

      .btn-danger {
        display: inline-flex; align-items: center; gap: 6px;
        background: #fee2e2; color: #991b1b;
        padding: 8px 16px; border-radius: 8px;
        font-size: 13px; font-weight: 500; transition: all 0.2s;
        border: none; cursor: pointer;
      }
      .btn-danger:hover { background: #fecaca; }

      .btn-sm { padding: 8px 20px; font-size: 13px; }

      .card {
        background: var(--card); border: 1px solid var(--border);
        border-radius: 20px; overflow: hidden;
        box-shadow: var(--shadow); transition: all 0.3s;
      }
      .card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }

      .input {
        width: 100%; padding: 13px 18px;
        border: 1.5px solid var(--border); border-radius: 12px;
        background: var(--warm-white); font-size: 14px;
        color: var(--charcoal); transition: border-color 0.2s, box-shadow 0.2s; outline: none;
      }
      .input:focus { border-color: var(--sage); box-shadow: 0 0 0 3px rgba(122,158,126,0.15); }

      .label {
        display: block; font-size: 12px; font-weight: 600;
        letter-spacing: 0.8px; text-transform: uppercase;
        color: var(--warm-gray); margin-bottom: 6px;
      }

      .section { padding: 96px 0; }
      .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }

      .section-tag {
        display: inline-flex; align-items: center; gap: 8px;
        font-size: 12px; font-weight: 600; letter-spacing: 2px;
        text-transform: uppercase; color: var(--sage-dark);
        background: rgba(122,158,126,0.1); padding: 6px 14px;
        border-radius: 50px; margin-bottom: 16px;
      }
      .section-title { font-size: clamp(30px, 4vw, 48px); margin-bottom: 16px; }
      .section-sub { font-size: 16px; color: var(--warm-gray); max-width: 520px; line-height: 1.7; }

      .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
      .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; }
      .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }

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

      .badge { display: inline-block; padding: 4px 12px; border-radius: 50px; font-size: 12px; font-weight: 600; }
      .badge-sage { background: rgba(122,158,126,0.15); color: var(--sage-dark); }
      .badge-terra { background: rgba(193,127,90,0.15); color: #9a5d38; }
      .badge-gray { background: var(--sand); color: var(--warm-gray); }

      .tag {
        display: inline-flex; align-items: center; gap: 6px;
        padding: 6px 14px; border-radius: 50px; font-size: 13px;
        border: 1.5px solid var(--border); cursor: pointer;
        transition: all 0.2s; color: var(--warm-gray); background: none;
      }
      .tag:hover, .tag.active { border-color: var(--sage-dark); background: var(--sage-dark); color: white; }

      .room-card { background: white; border-radius: 20px; overflow: hidden; box-shadow: var(--shadow); transition: all 0.3s; border: 1px solid var(--border); }
      .room-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
      .room-img { width: 100%; aspect-ratio: 4/3; object-fit: cover; }

      .chip { display: inline-flex; align-items: center; gap: 5px; background: var(--sand); padding: 5px 12px; border-radius: 50px; font-size: 12px; color: var(--warm-gray); }

      .faq-item { border: 1.5px solid var(--border); border-radius: 14px; overflow: hidden; margin-bottom: 12px; }
      .faq-q { padding: 20px 24px; font-weight: 500; cursor: pointer; display: flex; justify-content: space-between; align-items: center; transition: background 0.2s; }
      .faq-q:hover { background: var(--sand); }
      .faq-a { padding: 0 24px 20px; color: var(--warm-gray); font-size: 14px; line-height: 1.8; }

      .nav-link { font-size: 14px; font-weight: 500; color: var(--warm-gray); padding: 6px 2px; border-bottom: 2px solid transparent; cursor: pointer; transition: all 0.2s; letter-spacing: 0.3px; }
      .nav-link:hover, .nav-link.active { color: var(--sage-dark); border-bottom-color: var(--sage-dark); }

      .stars { color: #f59e0b; letter-spacing: 2px; }

      .hero-badge {
        display: inline-flex; align-items: center; gap: 8px;
        background: rgba(255,255,255,0.15); backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.25); border-radius: 50px;
        padding: 8px 18px; font-size: 13px; color: white; margin-bottom: 24px;
      }
      .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--sage-light); animation: float 2s ease-in-out infinite; }

      .gal-img { width: 100%; object-fit: cover; border-radius: 16px; cursor: pointer; transition: all 0.3s; }
      .gal-img:hover { transform: scale(1.03); box-shadow: var(--shadow-lg); }

      .scroll-top {
        position: fixed; bottom: 28px; left: 28px; z-index: 900;
        width: 44px; height: 44px; border-radius: 50%;
        background: var(--sage-dark); color: white;
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 4px 16px rgba(77,113,82,0.4);
        cursor: pointer; transition: all 0.3s; border: none;
      }
      .scroll-top:hover { background: var(--sage); transform: translateY(-3px); }

      .price-card {
        background: white; border-radius: 24px; padding: 36px;
        border: 2px solid var(--border); text-align: center;
        transition: all 0.3s; position: relative; overflow: hidden;
      }
      .price-card:hover, .price-card.featured { border-color: var(--sage); transform: scale(1.03); box-shadow: 0 20px 60px rgba(77,113,82,0.15); }
      .price-card.featured::before { content: 'Most Popular'; position: absolute; top: 20px; right: -28px; background: var(--sage-dark); color: white; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 6px 40px; transform: rotate(45deg); }

      @media (max-width: 900px) {
        .grid-3 { grid-template-columns: repeat(2, 1fr); gap: 20px; }
        .grid-4 { grid-template-columns: repeat(2, 1fr); gap: 16px; }
        .grid-2 { grid-template-columns: 1fr; gap: 24px; }
      }

      @media (max-width: 768px) {
        .section { padding: 60px 0; }
        .hide-mobile { display: none !important; }
        .grid-3 { grid-template-columns: repeat(2, 1fr); gap: 16px; }
        .gallery-masonry { columns: 2 160px !important; gap: 12px !important; }
        .scroll-top { bottom: 20px; left: 20px; width: 40px; height: 40px; }
        .toast { bottom: 16px; right: 16px; left: 16px; font-size: 13px; }
        .rooms-filter { flex-direction: column !important; align-items: stretch !important; }
        .rooms-filter input { width: 100% !important; }
      }

      @media (max-width: 640px) {
        .section { padding: 48px 0; }
        .grid-3, .grid-4 { grid-template-columns: 1fr; gap: 16px; }
        .grid-2 { grid-template-columns: 1fr; }
        .section-title { font-size: 28px !important; }
        .price-card.featured { transform: none; }
        .price-card.featured::before { display: none; }
        .hero-btns { flex-direction: column !important; }
        .hero-btns button { width: 100%; max-width: 280px; justify-content: center; }
        .cta-btns { flex-direction: column !important; align-items: center; }
        .cta-btns button { width: 100%; max-width: 280px; justify-content: center; }
      }

      @media (max-width: 480px) {
        .container { padding: 0 16px; }
        .section { padding: 40px 0; }
        .gallery-masonry { columns: 1 !important; }
      }

      @media (hover: none) {
        .room-card:hover, .card:hover { transform: none; box-shadow: var(--shadow); }
        .btn-primary:hover, .btn-outline:hover { transform: none; }
      }

      table { width: 100%; border-collapse: collapse; }
      th { text-align: left; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: var(--warm-gray); padding: 12px 16px; background: var(--sand); border-bottom: 1px solid var(--border); }
      td { padding: 14px 16px; border-bottom: 1px solid var(--border); font-size: 14px; vertical-align: middle; }
      tr:last-child td { border-bottom: none; }
      tr:hover td { background: var(--warm-white); }

      @media (max-width: 640px) {
        table { display: block; overflow-x: auto; white-space: nowrap; }
        .price-card { padding: 24px !important; }
      }
    `}</style>
  );
}