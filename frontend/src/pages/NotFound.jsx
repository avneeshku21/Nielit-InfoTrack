import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#050508",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Open Sans', sans-serif",
        color: "#ffffff",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <style>{``}</style>
      <div
        style={{
          position: "fixed",
          top: "35%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.13) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <h1
        style={{
          fontFamily: "'Open Sans', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(5rem, 20vw, 10rem)",
          background: "linear-gradient(135deg, #6366f1, #818cf8)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          lineHeight: 1,
          marginBottom: "1rem",
        }}
      >
        404
      </h1>
      <p style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.6)", marginBottom: "0.5rem" }}>
        Page not found
      </p>
      <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.3)", marginBottom: "2.5rem" }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        style={{
          background: "linear-gradient(135deg, #6366f1 0%, #818cf8 100%)",
          border: "none",
          borderRadius: "10px",
          padding: "12px 32px",
          color: "#ffffff",
          fontFamily: "'Open Sans', sans-serif",
          fontWeight: 600,
          fontSize: "0.95rem",
          textDecoration: "none",
          display: "inline-block",
          transition: "opacity 0.2s",
        }}
      >
        â† Back to Home
      </Link>
    </div>
  );
}

export default NotFound;

