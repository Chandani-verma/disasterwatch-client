import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import api from "../../services/api";

export default function IncidentMap() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/reports/verified");
      setReports(data);
    };
    load();
  }, []);

  const center = [25.3176, 82.9739];

  return (
    <div className="page-wide">
      <h2>Incident Map</h2>
      <p style={{ color: "var(--text-muted)", marginTop: -8, marginBottom: 16 }}>
        Verified citizen reports plotted on the map
      </p>
      <div className="map-wrap">
        <MapContainer center={center} zoom={11} style={{ height: "520px", width: "100%" }}>
          <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {reports.map((r) => (
            <Marker key={r._id} position={[r.location.coordinates[1], r.location.coordinates[0]]}>
              <Popup>
                <b>{r.type}</b><br />
                {r.description}<br />
                {r.location.address}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}