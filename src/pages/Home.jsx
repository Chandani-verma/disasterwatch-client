import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Home() {
  const [profile, setProfile] = useState(null);
  const [riskData, setRiskData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data: me } = await api.get("/users/me");
        setProfile(me);

        const [lng, lat] = me.location?.coordinates || [0, 0];
        if (lng === 0 && lat === 0) {
          setError("no-location");
          return;
        }

        const { data: risk } = await api.get("/risk", {
          params: { latitude: lat, longitude: lng, zoneType: "flood-prone" },
        });
        setRiskData(risk);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p className="loading-state">Loading dashboard...</p>;

  if (error === "no-location") {
    return (
      <div className="page">
        <div className="card empty-state">
          <p>You haven't set your location yet.</p>
          <Link to="/location">Set your location →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Welcome, {profile?.name}</h2>
      <p style={{ color: "var(--text-muted)", marginTop: -8 }}>
        📍 {profile?.location?.address || "Location not set"}
      </p>

      {riskData && (
        <>
          <div className={`risk-banner sev-${riskData.risk.overallSeverity}`}>
            <h3>Overall Risk: {riskData.risk.overallSeverity.toUpperCase()}</h3>
            <p>Based on live weather data for your area</p>
          </div>

          <div className="stat-grid">
            <div className="stat-item">
              <div className="val">{riskData.weather.currentRainfall} mm</div>
              <div className="lbl">Current Rainfall</div>
            </div>
            <div className="stat-item">
              <div className="val">{riskData.weather.cumulative72h} mm</div>
              <div className="lbl">72h Cumulative</div>
            </div>
            <div className="stat-item">
              <div className="val">{riskData.weather.temperature}°C</div>
              <div className="lbl">Temperature</div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: "1rem" }}>Risk Breakdown</h3>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
              <span className={`badge badge-${riskData.risk.floodRisk}`}>Flood: {riskData.risk.floodRisk}</span>
              <span className={`badge badge-${riskData.risk.landslideRisk}`}>Landslide: {riskData.risk.landslideRisk}</span>
              <span className={`badge badge-${riskData.risk.heavyRainfallRisk}`}>Heavy Rainfall: {riskData.risk.heavyRainfallRisk}</span>
            </div>
          </div>
        </>
      )}

      {error && error !== "no-location" && <p className="msg-error">{error}</p>}
    </div>
  );
}