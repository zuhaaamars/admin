import "./App.css";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import UserTenagaMedis from "./pages/usertenagamedis";
import Sidebar from "./components/sidebar";
import LoginAdmin from "./pages/loginadmin";
import Manajemen from "./pages/manajemen";
import Manajementenagamedis from "./pages/manajementenagamedis";
import Manajemenfaskes from "./pages/manajemenfaskes";
import Manajemenberita from "./pages/manajemenberita";
import Manajemenscreening from "./pages/manajemenscreening";

// Komponen layout utama
function AppLayout() {
  const location = useLocation();

  // daftar path yang tidak ingin menampilkan sidebar
  const hideSidebarPaths = ["/loginadmin"];

  return (
    <div className="app-container">
      {/* Sidebar hanya muncul jika bukan halaman login */}
      {!hideSidebarPaths.includes(location.pathname) && <Sidebar />}

      {/* Konten utama di kanan */}
      <div className="page-content">
        <Routes>
          <Route path="/loginadmin" element={<LoginAdmin />} />
          <Route path="/usertenagamedis" element={<UserTenagaMedis />} />
          <Route path="/manajemen" element={<Manajemen />} />
          <Route path="/manajementenagamedis" element={<Manajementenagamedis />} />
          <Route path="/manajemenfaskes" element={<Manajemenfaskes />} />
          <Route path="/manajemenberita" element={<Manajemenberita />} />
          <Route path="/manajemenscreening" element={<Manajemenscreening />} />

        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
