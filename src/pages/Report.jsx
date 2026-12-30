import { useState } from "react";
import api from "../services/api";

export default function Report() {
  const [type, setType] = useState("flood");
  const [description, setDescription] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getCurrentLocation = () => {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve([pos.coords.longitude, pos.coords.latitude]),
        () => reject(new Error("Could not get your location"))
      );
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const [longitude, latitude] = await getCurrentLocation();
      await api.post("/reports", { type, description, photoUrl, longitude, latitude, address });
      setMessage("Report submitted successfully. An admin will verify it shortly.");
      setDescription("");
      setPhotoUrl("");
      setAddress("");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to submit report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="center-page">
      <div className="auth-card">
        <h2>Report an Incident</h2>
        <p className="auth-sub">Help others by reporting flooding, landslides or heavy rainfall near you</p>

        <form onSubmit={handleSubmit}>
          <label>Incident type</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="flood">Flood</option>
            <option value="landslide">Landslide</option>
            <option value="heavy-rainfall">Heavy Rainfall</option>
            <option value="other">Other</option>
          </select>

          <label>Description</label>
          <textarea
            placeholder="Describe what you saw"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{ minHeight: 90 }}
          />

          <label>Photo URL (optional)</label>
          <input placeholder="https://..." value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} />

          <label>Address / landmark</label>
          <input placeholder="e.g. Near Ganga Ghat" value={address} onChange={(e) => setAddress(e.target.value)} />

          <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: -8 }}>
            Your current location will be attached automatically when you submit.
          </p>

          <button type="submit" disabled={loading}>{loading ? "Submitting..." : "Submit Report"}</button>
        </form>

        {message && <p className="msg-success">{message}</p>}
        {error && <p className="msg-error">{error}</p>}
      </div>
    </div>
  );
}