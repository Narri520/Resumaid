import React, { useState } from "react";
import axios from "axios";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!file) {
      setError("Please select a PDF file.");
      return;
    }

    const token = localStorage.getItem("token");
    const data = new FormData();
    data.append("file", file);

    try {
      const res = await axios.post("http://localhost:5000/api/resume/upload", data, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
      });
      setResponse(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "auto" }}>
      <h2>Upload Resume</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0])} />
        <button type="submit">Upload</button>
      </form>
      {response && (
        <div style={{ marginTop: 10 }}>
          <p>Score: {response.score}</p>
          <p>Detected: {response.detectedSkills.join(", ")}</p>
        </div>
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
