import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./Navbar";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import CreatePost from "./CreatePost";
import PostDetail from "./PostDetail";
import DarkVeil from "./DarkVeil";


import "./App.css";

export default function App() {
const [user, setUser] = useState(null);

useEffect(() => {
const stored = localStorage.getItem("user");
if (stored) setUser(JSON.parse(stored));
}, []);

const logout = () => {
localStorage.removeItem("user");
localStorage.removeItem("token");
setUser(null);
};

return (



  <div style={{ position: "relative", minHeight: "100vh" }}>
    
    {/* 🔥 Background */}
    <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
      <DarkVeil />

      {/* GOLD FILTER */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(rgba(60, 40, 10, 0.5), rgba(20, 10, 0, 0.7))",
        }}
      />
    </div>

    {/* 🔥 Main App */}
    <div style={{ position: "relative", zIndex: 1 }}>
      <Router>
        <div className="app-root">
          <Navbar user={user} onLogout={logout} />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/post/:id" element={<PostDetail user={user} />} />

            <Route
              path="/create"
              element={
                user ? (
                  <CreatePost user={user} />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
          </Routes>
        </div>
      </Router>
    </div>
  </div>



);
}
