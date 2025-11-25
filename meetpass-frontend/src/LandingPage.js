import React from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/login");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #9061f9, #6a0dad)", // purple theme
        color: "#fff",
        textAlign: "center",
        padding: 20,
        transition: "background 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background =
          "linear-gradient(135deg, #a374ff, #7b1fa2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background =
          "linear-gradient(135deg, #9061f9, #6a0dad)";
      }}
    >
      {/* Logo */}
      <img
        src="/logo.jpeg"
        alt="Logo"
        style={{
          width: 300, // bigger
          height: 200,
          marginBottom: 30,
          borderRadius: 28,
          filter: "brightness(1.1)", // brighter
          animation: "float 3s ease-in-out infinite",
        }}
      />

      {/* App Name */}
      <h1
        style={{
          fontSize: 36,
          marginBottom: 40,
          fontWeight: 700,
          textShadow: "2px 2px 6px rgba(0,0,0,0.3)",
        }}
      >
    
      </h1>

      {/* Get Started Button */}
      <button
        onClick={handleGetStarted}
        style={{
          backgroundColor: "#fff",
          color: "#6a0dad",
          padding: "12px 36px",
          fontSize: 18,
          fontWeight: 600,
          border: "none",
          borderRadius: 12,
          cursor: "pointer",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow =
            "0 6px 16px rgba(0,0,0,0.25)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
        }}
      >
        Get Started
      </button>

      {/* Floating animation keyframes */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }

          @media (max-width: 480px) {
            img {
              width: 200px;
              height: 140px;
            }
            h1 {
              font-size: 28px;
            }
            button {
              padding: 10px 28px;
              font-size: 16px;
            }
          }
        `}
      </style>
    </div>
  );
}
