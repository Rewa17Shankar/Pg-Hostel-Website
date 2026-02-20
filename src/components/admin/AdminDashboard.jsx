// import { useApp, setLS } from "../../context/AppContext";
// import { I } from "../ui/Icons";
// import AdminDashboardPanel from "./AdminDashboardPanel";
// import AdminAddRoom from "./AdminAddRoom";
// import AdminManageRooms from "./AdminManageRooms";
// import AdminManageGallery from "./AdminManageGallery";
// import AdminManagePricing from "./AdminManagePricing";
// import AdminManageContact from "./AdminManageContact";

// export default function AdminDashboard() {
//   const { setAdminLoggedIn, setPage, adminPage, setAdminPage, showToast } = useApp();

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
//     <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
//       {/* Top Bar */}
//       <div style={{ background: 'var(--charcoal)', color: 'white', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
//           <span style={{ fontSize: 20 }}>🌿</span>
//           <span style={{ fontFamily: 'Playfair Display', fontSize: 16 }}>Admin Panel</span>
//         </div>
//         <div style={{ display: 'flex', gap: 8 }}>
//           <button onClick={() => setPage('home')} style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, padding: '6px 12px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, background: 'none', cursor: 'pointer' }}>Site</button>
//           <button onClick={logout} style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, padding: '6px 12px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, background: 'none', cursor: 'pointer' }}>Logout</button>
//         </div>
//       </div>

//       {/* Nav Tabs */}
//       <div style={{ background: '#2a2a28', overflowX: 'auto', display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.08)', flexShrink: 0 }}>
//         {navItems.map(({ icon, label, p }) => (
//           <button key={p} onClick={() => setAdminPage(p)}
//             style={{
//               display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
//               padding: '10px 14px', fontSize: 10, fontWeight: 600,
//               letterSpacing: 0.5, textTransform: 'uppercase', whiteSpace: 'nowrap',
//               color: adminPage === p ? 'var(--sage-light)' : 'rgba(255,255,255,0.5)',
//               borderBottom: adminPage === p ? '2px solid var(--sage)' : '2px solid transparent',
//               transition: 'all 0.2s', minWidth: 64, background: 'none', border: 'none', cursor: 'pointer',
//               borderBottomStyle: 'solid',
//             }}>
//             <I n={icon} s={15} />
//             {label.split(' ')[0]}
//           </button>
//         ))}
//       </div>

//       {/* Content */}
//       <div style={{ flex: 1, padding: 'clamp(20px, 4vw, 40px) clamp(16px, 4vw, 48px)', background: 'var(--cream)', overflowY: 'auto' }}>
//         {renderPanel()}
//       </div>
//     </div>
//   );
// }











import { useApp, setLS } from "../../context/AppContext";
import { I } from "../ui/Icons";
import AdminDashboardPanel from "./AdminDashboardPanel";
import AdminAddRoom from "./AdminAddRoom";
import AdminManageRooms from "./AdminManageRooms";
import AdminManageGallery from "./AdminManageGallery";
import AdminManagePricing from "./AdminManagePricing";
import AdminManageContact from "./AdminManageContact";

export default function AdminDashboard() {
  const { setAdminLoggedIn, setPage, adminPage, setAdminPage, showToast } = useApp();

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
      {/* Top Bar */}
      <div style={{ background: 'var(--charcoal)', color: 'white', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 20 }}>🌿</span>
          <span style={{ fontFamily: 'Playfair Display', fontSize: 16 }}>Admin Panel</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setPage('home')} style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, padding: '6px 12px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, background: 'none', cursor: 'pointer' }}>Site</button>
          <button onClick={logout} style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, padding: '6px 12px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, background: 'none', cursor: 'pointer' }}>Logout</button>
        </div>
      </div>

      {/* Nav Tabs */}
      <div style={{ background: '#2a2a28', overflowX: 'auto', display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.08)', flexShrink: 0 }}>
        {navItems.map(({ icon, label, p }) => (
          <button key={p} onClick={() => setAdminPage(p)}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
              padding: '10px 14px', fontSize: 10, fontWeight: 600,
              letterSpacing: 0.5, textTransform: 'uppercase', whiteSpace: 'nowrap',
              color: adminPage === p ? 'var(--sage-light)' : 'rgba(255,255,255,0.5)',
              borderTop: 'none', borderLeft: 'none', borderRight: 'none',
              borderBottomWidth: 2, borderBottomStyle: 'solid',
              borderBottomColor: adminPage === p ? 'var(--sage)' : 'transparent',
              transition: 'all 0.2s', minWidth: 64, background: 'none', cursor: 'pointer',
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