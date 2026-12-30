import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import LocationSelect from "./pages/LocationSelect";
import MapView from "./pages/MapView";
import Alerts from "./pages/Alerts";
import Safety from "./pages/Safety";
import Shelters from "./pages/Shelters";
import Report from "./pages/Report";
import AdminDashboard from "./pages/admin/AdminDashboard";
import IncidentMap from "./pages/admin/IncidentMap";
import VerifyReports from "./pages/admin/VerifyReports";
import CreateAlert from "./pages/admin/CreateAlert";
import Statistics from "./pages/admin/Statistics";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/location" element={<ProtectedRoute><LocationSelect /></ProtectedRoute>} />
        <Route path="/map" element={<ProtectedRoute><MapView /></ProtectedRoute>} />
        <Route path="/alerts" element={<ProtectedRoute><Alerts /></ProtectedRoute>} />
        <Route path="/safety" element={<ProtectedRoute><Safety /></ProtectedRoute>} />
        <Route path="/shelters" element={<ProtectedRoute><Shelters /></ProtectedRoute>} />
        <Route path="/report" element={<ProtectedRoute><Report /></ProtectedRoute>} />

        <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/incidents" element={<ProtectedRoute adminOnly><IncidentMap /></ProtectedRoute>} />
        <Route path="/admin/reports" element={<ProtectedRoute adminOnly><VerifyReports /></ProtectedRoute>} />
        <Route path="/admin/alerts" element={<ProtectedRoute adminOnly><CreateAlert /></ProtectedRoute>} />
        <Route path="/admin/stats" element={<ProtectedRoute adminOnly><Statistics /></ProtectedRoute>} />
      </Routes>
    </>
  );
}