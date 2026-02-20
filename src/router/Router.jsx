import { useApp } from "../context/AppContext";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import RoomsPage from "../pages/RoomsPage";
import RoomDetailsPage from "../pages/RoomDetailsPage";
import AmenitiesPage from "../pages/AmenitiesPage";
import GalleryPage from "../pages/GalleryPage";
import PricingPage from "../pages/PricingPage";
import ContactPage from "../pages/ContactPage";
import FAQPage from "../pages/FAQPage";
import TestimonialsPage from "../pages/TestimonialsPage";
import AdminLogin from "../components/admin/AdminLogin";
import AdminDashboard from "../components/admin/AdminDashboard";

export default function Router() {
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