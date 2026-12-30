import { useEffect, useState } from "react";
import api from "../services/api";

export default function Shelters() {
  const [shelters, setShelters] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data: me } = await api.get("/users/me");
        const [lng, lat] = me.location?.coordinates || [0, 0];

        if (lng === 0 && lat === 0) {
          setError("Your location is not set yet. Please set it first.");
          return;
        }

        const { data } = await api.get("/shelters/near", {
          params: { latitude: lat, longitude: lng, maxDistance: 20000 },
        });
        setShelters(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load shelters");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p className="loading-state">Loading shelters...</p>;

  return (
    <div className="page">
      <h2>Nearby Shelters & Emergency Contacts</h2>

      {error && <p className="msg-error">{error}</p>}

      {!error && shelters.length === 0 && (
        <div className="card empty-state">No shelters found near your location.</div>
      )}

      {shelters.map((s) => (
        <div key={s._id} className="list-item">
          <b>{s.name}</b> <span className="badge badge-green" style={{ marginLeft: 6 }}>{s.type}</span>
          <p className="meta">{s.address}</p>
          {s.contact && <p className="meta">📞 {s.contact}</p>}
        </div>
      ))}
    </div>
  );
}