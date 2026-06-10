import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Dashboard() {
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/resume/history", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setHistory(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Could not fetch history");
      }
    };

    fetchHistory();
  }, []);

  const latest = history[0] || {
    analysis: { score: 0, detectedSkills: [], missingSkills: [], suggestions: [] },
  };

  const chartData = {
    labels: ["Score", "Missing"],
    datasets: [{ data: [latest.analysis.score, 100 - latest.analysis.score], backgroundColor: ["#36A2EB", "#FF6384"] }],
  };

  return (
    <div style={{ maxWidth: 700, margin: "auto" }}>
      <h2>Dashboard</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div style={{ marginTop: 10 }}>
        <strong>Latest ATS Score:</strong> {latest.analysis.score || 0}
      </div>
      <div style={{ width: 300, margin: "20px auto" }}>
        <Pie data={chartData} />
      </div>
      <div><strong>Detected Skills:</strong> {latest.analysis.detectedSkills?.join(", ")}</div>
      <div><strong>Missing Skills:</strong> {latest.analysis.missingSkills?.join(", ")}</div>
      <div><strong>Suggestions:</strong>
        <ul>{(latest.analysis.suggestions || []).map((s, idx) => <li key={idx}>{s}</li>)}</ul>
      </div>
    </div>
  );
}
