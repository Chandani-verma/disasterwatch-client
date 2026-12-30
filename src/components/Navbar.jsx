import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  const linkClass = ({ isActive }) => (isActive ? "active" : "");

  return (
    <nav className="navbar">
      <span className="brand">DisasterWatch</span>
      <NavLink to="/" end className={linkClass}>Home</NavLink>
      <NavLink to="/location" className={linkClass}>Location</NavLink>
      <NavLink to="/map" className={linkClass}>Map</NavLink>
      <NavLink to="/alerts" className={linkClass}>Alerts</NavLink>
      <NavLink to="/safety" className={linkClass}>Safety</NavLink>
      <NavLink to="/shelters" className={linkClass}>Shelters</NavLink>
      <NavLink to="/report" className={linkClass}>Report</NavLink>
      {user.role === "admin" && <NavLink to="/admin" className={linkClass}>Admin</NavLink>}

      <div className="spacer">
        <span className="user-tag">{user.name} ({user.role})</span>
        <button className="outline" style={{ width: "auto", padding: "6px 14px" }} onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}