import { useState, createContext, useContext, useCallback } from "react";
import { DEFAULT_ROOMS } from "../data/rooms";
import { DEFAULT_GALLERY } from "../data/gallery";

export const AppContext = createContext();

function getLS(key, def) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; }
  catch { return def; }
}
export function setLS(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }

export function AppProvider({ children }) {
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
    <AppContext.Provider value={{
      page, setPage: nav, selectedRoom, setSelectedRoom,
      rooms, saveRooms, gallery, saveGallery,
      contactInfo, saveContactInfo, pricing, savePricing,
      adminLoggedIn, setAdminLoggedIn, toast, showToast,
      mobileMenu, setMobileMenu, adminPage, setAdminPage
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);