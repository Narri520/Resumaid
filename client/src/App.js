import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Upload from "./pages/Upload";
import Dashboard from "./pages/Dashboard";
import Result from "./pages/Result";

const useAuthToken = () => {
  const token = localStorage.getItem("token");
  return !!token;
};

const PrivateRoute = ({ children }) => {
  return useAuthToken() ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <div style={{ padding: "10px", borderBottom: "1px solid #ddd", marginBottom: "20px" }}>
        <Link to="/login" style={{ marginRight: "10px" }}>Login</Link>
        <Link to="/register" style={{ marginRight: "10px" }}>Register</Link>
        <Link to="/upload" style={{ marginRight: "10px" }}>Upload</Link>
        <Link to="/dashboard" style={{ marginRight: "10px" }}>Dashboard</Link>
      </div>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/upload" element={<PrivateRoute><Upload /></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/result" element={<PrivateRoute><Result /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
