import { useEffect, useState } from "react";
import api from "../../services/api";

export default function VerifyReports() {
  const [reports, setReports] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const { data } = await api.get("/reports");
      setReports(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load reports");
    }
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/reports/${id}/status`, { status });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update report");
    }
  };

  return (
    <div className="page">
      <h2>Verify Reports</h2>
      {error && <p className="msg-error">{error}</p>}

      {reports.length === 0 && <div className="card empty-state">No reports submitted yet.</div>}

      {reports.map((r) => (
        <div key={r._id} className="list-item">
          <div className="top-row" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <b style={{ textTransform: "capitalize" }}>{r.type}</b>
            <span className={`badge badge-${r.status}`}>{r.status}</span>
          </div>
          <p style={{ margin: "8px 0" }}>{r.description}</p>
          <p className="meta">
            Reported by {r.user?.name} ({r.user?.email})<br />
            Location: {r.location?.address || "—"}
          </p>

          {r.status === "pending" && (
            <div className="btn-row" style={{ marginTop: 10 }}>
              <button onClick={() => updateStatus(r._id, "verified")}>Verify</button>
              <button className="danger" onClick={() => updateStatus(r._id, "rejected")}>Reject</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}