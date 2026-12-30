import { useEffect, useState } from "react";
import api from "../../services/api";

export default function CreateAlert() {
  const [zones, setZones] = useState([]);
  const [zoneId, setZoneId] = useState("");
  const [severity, setSeverity] = useState("yellow");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/zones");
      setZones(data);
      if (data.length > 0) setZoneId(data[0]._id);
    };
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setStatus("");
    setLoading(true);
    try {
      const { data } = await api.post("/alerts/trigger", { zoneId, severity, message });
      setStatus(`Alert sent successfully to ${data.usersNotified} user(s).`);
      setMessage("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send alert");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="center-page">
      <div className="auth-card">
        <h2>Create / Update Alert</h2>
        <p className="auth-sub">Manually trigger an alert for a specific zone</p>

        <form onSubmit={handleSubmit}>
          <label>Zone</label>
          <select value={zoneId} onChange={(e) => setZoneId(e.target.value)}>
            {zones.map((z) => (
              <option key={z._id} value={z._id}>{z.name} — currently {z.currentSeverity}</option>
            ))}
          </select>

          <label>Severity</label>
          <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
            <option value="yellow">Yellow — Watch</option>
            <option value="orange">Orange — Warning</option>
            <option value="red">Red — Danger</option>
          </select>

          <label>Alert message</label>
          <textarea
            placeholder="Write the alert message citizens will receive"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            style={{ minHeight: 90 }}
          />

          <button type="submit" disabled={loading}>{loading ? "Sending..." : "Send Alert"}</button>
        </form>

        {status && <p className="msg-success">{status}</p>}
        {error && <p className="msg-error">{error}</p>}
      </div>
    </div>
  );
}