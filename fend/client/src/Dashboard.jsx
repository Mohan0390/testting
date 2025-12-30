import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import VaultCard from "./VaultCard";

export default function Dashboard() {
  const [activeCategory, setActiveCategory] = useState(null);
  const navigate = useNavigate();

  const toggleCategory = (category) => {
    setActiveCategory((prev) =>
      prev === category ? null : category
    );
  };

  /* ✅ LOGOUT (FINAL FIX) */
  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.clear();

    navigate("/", { replace: true });
  };

  return (
    <div className="dashboard">

      {/* LOGOUT BUTTON */}
<button
  onClick={handleLogout}
  style={{
    position: "fixed",
    top: "18px",
    right: "18px",
    zIndex: 10000,

    padding: "12px 22px",
    borderRadius: "18px",
    border: "none",

    background: "linear-gradient(135deg, #ef4444, #b91c1c)",
    color: "#ffffff",
    fontWeight: 800,
    fontSize: "0.95rem",
    letterSpacing: "0.4px",

    cursor: "pointer",
    backdropFilter: "blur(8px)",

    boxShadow:
      "0 12px 30px rgba(239,68,68,0.45), inset 0 0 0 1px rgba(255,255,255,0.25)",

    transition:
      "transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease",

    animation: "logoutPulse 2.5s infinite",
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-3px) scale(1.03)";
    e.currentTarget.style.boxShadow =
      "0 20px 50px rgba(239,68,68,0.75), inset 0 0 0 1px rgba(255,255,255,0.45)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translateY(0) scale(1)";
    e.currentTarget.style.boxShadow =
      "0 12px 30px rgba(239,68,68,0.45), inset 0 0 0 1px rgba(255,255,255,0.25)";
  }}
>
  Logout

  {/* INLINE KEYFRAMES */}
  <style>
    {`
      @keyframes logoutPulse {
        0% {
          box-shadow: 0 12px 30px rgba(239,68,68,0.45),
                      inset 0 0 0 1px rgba(255,255,255,0.25);
        }
        50% {
          box-shadow: 0 18px 45px rgba(239,68,68,0.75),
                      inset 0 0 0 1px rgba(255,255,255,0.35);
        }
        100% {
          box-shadow: 0 12px 30px rgba(239,68,68,0.45),
                      inset 0 0 0 1px rgba(255,255,255,0.25);
        }
      }
    `}
  </style>
</button>


      <h1 className="dashboard-title">🔐 PassHub Dashboard</h1>

      <div className="card-grid">
        {(activeCategory === null || activeCategory === "SAP") && (
          <VaultCard
            title="SAP Credentials"
            category="SAP"
            isOpen={activeCategory === "SAP"}
            onToggle={toggleCategory}
          />
        )}

        {(activeCategory === null || activeCategory === "BTP") && (
          <VaultCard
            title="BTP / App Credentials"
            category="BTP"
            isOpen={activeCategory === "BTP"}
            onToggle={toggleCategory}
          />
        )}

        {(activeCategory === null || activeCategory === "PERSONAL") && (
          <VaultCard
            title="Personal Passwords"
            category="PERSONAL"
            isOpen={activeCategory === "PERSONAL"}
            onToggle={toggleCategory}
          />
        )}

        {(activeCategory === null || activeCategory === "API") && (
          <VaultCard
            title="Payloads/API Links"
            category="API"
            isOpen={activeCategory === "API"}
            onToggle={toggleCategory}
          />
        )}
      </div>
    </div>
  );
}
