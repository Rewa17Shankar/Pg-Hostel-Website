import { AppProvider } from "./context/AppContext";
import GlobalStyle from "./styles/GlobalStyle";
import AppContent from "./AppContent";

export default function App() {
  return (
    <AppProvider>
      <GlobalStyle />
      <AppContent />
    </AppProvider>
  );
}