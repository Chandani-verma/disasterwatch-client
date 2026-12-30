import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/stats");
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load stats");
      }
    };
    load();
  }, []);

  if (error) return <p className="msg-error" style={{ maxWidth: 400, margin: "40px auto" }}>{error}</p>;
  if (!stats) return <p className="loading-state">Loading dashboard...</p>;

  return (
    <div className="page">
      <h2>Admin Dashboard</h2>
      <p style={{ color: "var(--text-muted)", marginTop: -8 }}>Overview of the DisasterWatch system</p>

      <div className="stat-grid">
        <div className="stat-item">
          <div className="val">{stats.totals.users}</div>
          <div className="lbl">Registered Users</div>
        </div>
        <div className="stat-item">
          <div className="val">{stats.totals.zones}</div>
          <div className="lbl">Risk Zones</div>
        </div>
        <div className="stat-item">
          <div className="val">{stats.totals.reports}</div>
          <div className="lbl">Citizen Reports</div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: "1rem" }}>Quick Actions</h3>
        <div className="quick-links">
          <Link to="/admin/incidents">🗺️ Incident Map</Link>
          <Link to="/admin/reports">✅ Verify Reports</Link>
          <Link to="/admin/alerts">🚨 Create Alert</Link>
          <Link to="/admin/stats">📈 Statistics</Link>
        </div>
      </div>
    </div>
  );
}