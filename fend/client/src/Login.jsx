import React, { useState } from "react";
import { api } from "./api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("Mohan@180223");
  const [password, setPassword] = useState("Mohan@180223");
  const navigate = useNavigate();

  const login = async () => {
    try {
      await api.post("/login", { username, password });
      navigate("/dashboard");
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>🔐 PassHub</h2>
        <p className="subtitle">Secure Credentials Vault</p>

        <input
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={login}>Login</button>

        <p className="hint">
          Credentials are prefilled for quick access
        </p>
      </div>
      
    </div>
  );
}
