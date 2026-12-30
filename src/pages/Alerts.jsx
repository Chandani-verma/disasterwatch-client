import { useEffect, useState } from "react";
import socket from "../services/socket";

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    socket.connect();
    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));
    socket.on("alert", (data) => {
      setAlerts((prev) => [{ ...data, receivedAt: new Date().toLocaleTimeString() }, ...prev]);
    });

    return () => {
      socket.off("alert");
      socket.disconnect();
    };
  }, []);

  return (
    <div className="page">
      <h2>Live Alerts</h2>
      <div className="conn-status">
        <span className={`dot ${connected ? "on" : "off"}`}></span>
        {connected ? "Connected — listening for alerts" : "Disconnected"}
      </div>

      {alerts.length === 0 && (
        <div className="card empty-state">No alerts received yet. You'll see updates here in real time.</div>
      )}

      {alerts.map((alert, idx) => (
        <div key={idx} className={`alert-card ${alert.severity}`}>
          <div className="top-row">
            <b>{alert.zoneName}</b>
            <span className={`badge badge-${alert.severity}`}>{alert.severity}</span>
          </div>
          <p style={{ margin: "4px 0" }}>{alert.message}</p>
          <small>{alert.receivedAt}</small>
        </div>
      ))}
    </div>
  );
}