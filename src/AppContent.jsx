import { useApp } from "./context/AppContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollTop from "./components/layout/ScrollTop";
import Toast from "./components/ui/Toast";
import Router from "./router/Router";

export default function AppContent() {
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
      <Toast toast={toast} />
    </>
  );
}