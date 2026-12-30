import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
import api from "../../services/api";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Statistics() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/stats");
      setStats(data);
    };
    load();
  }, []);

  if (!stats) return <p className="loading-state">Loading statistics...</p>;

  const makeChartData = (obj, label, color) => ({
    labels: Object.keys(obj),
    datasets: [{ label, data: Object.values(obj), backgroundColor: color, borderRadius: 6 }],
  });

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
  };

  return (
    <div className="page">
      <h2>Disaster Statistics</h2>

      <div className="card">
        <h3 style={{ fontSize: "1rem" }}>Reports by Type</h3>
        <Bar data={makeChartData(stats.reportsByType, "Reports", "#0f6e56")} options={chartOptions} />
      </div>

      <div className="card">
        <h3 style={{ fontSize: "1rem" }}>Zones by Severity</h3>
        <Bar data={makeChartData(stats.zonesBySeverity, "Zones", "#ef6c00")} options={chartOptions} />
      </div>

      <div className="card">
        <h3 style={{ fontSize: "1rem" }}>Alerts by Severity</h3>
        <Bar data={makeChartData(stats.alertsBySeverity, "Alerts", "#c62828")} options={chartOptions} />
      </div>
    </div>
  );
}