import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function LocationSelect() {
  const navigate = useNavigate();
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude.toString());
        setLongitude(pos.coords.longitude.toString());
      },
      () => setError("Could not get your current location")
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.put("/users/location", {
        latitude: Number(latitude),
        longitude: Number(longitude),
        address,
      });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save location");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="center-page">
      <div className="auth-card">
        <h2>Set Your Location</h2>
        <p className="auth-sub">Used to show weather, risk and alerts for your area</p>

        <button type="button" className="secondary" onClick={useCurrentLocation} style={{ marginBottom: 20 }}>
          📍 Use my current location
        </button>

        <form onSubmit={handleSubmit}>
          <label>Latitude</label>
          <input placeholder="e.g. 25.3176" value={latitude} onChange={(e) => setLatitude(e.target.value)} required />

          <label>Longitude</label>
          <input placeholder="e.g. 82.9739" value={longitude} onChange={(e) => setLongitude(e.target.value)} required />

          <label>Address (optional)</label>
          <input placeholder="e.g. Varanasi, UP" value={address} onChange={(e) => setAddress(e.target.value)} />

          <button type="submit" disabled={loading}>{loading ? "Saving..." : "Save Location"}</button>
        </form>
        {error && <p className="msg-error">{error}</p>}
      </div>
    </div>
  );
}