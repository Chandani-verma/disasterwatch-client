import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Polygon, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import api from "../services/api";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const severityColor = {
  green: "#2e7d32",
  yellow: "#f9a825",
  orange: "#ef6c00",
  red: "#c62828",
};

export default function MapView() {
  const [zones, setZones] = useState([]);
  const [shelters, setShelters] = useState([]);

  useEffect(() => {
    const load = async () => {
      const [zonesRes, sheltersRes] = await Promise.all([
        api.get("/zones"),
        api.get("/shelters"),
      ]);
      setZones(zonesRes.data);
      setShelters(sheltersRes.data);
    };
    load();
  }, []);

  const center = [25.3176, 82.9739];

  return (
    <div className="page-wide">
      <h2>Risk Map</h2>
      <p style={{ color: "var(--text-muted)", marginTop: -8, marginBottom: 16 }}>
        Colored zones show flood/landslide risk areas. Markers show nearby shelters.
      </p>
      <div className="map-wrap">
        <MapContainer center={center} zoom={11} style={{ height: "520px", width: "100%" }}>
          <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {zones.map((zone) => (
            <Polygon
              key={zone._id}
              positions={zone.area.coordinates[0].map(([lng, lat]) => [lat, lng])}
              pathOptions={{ color: severityColor[zone.currentSeverity] || "gray", fillOpacity: 0.25 }}
            >
              <Popup>
                <b>{zone.name}</b><br />
                Type: {zone.type}<br />
                Severity: {zone.currentSeverity}
              </Popup>
            </Polygon>
          ))}

          {shelters.map((shelter) => (
            <Marker key={shelter._id} position={[shelter.location.coordinates[1], shelter.location.coordinates[0]]}>
              <Popup>
                <b>{shelter.name}</b><br />
                {shelter.type}<br />
                {shelter.contact}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}