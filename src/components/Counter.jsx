import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={card}>

      <p style={sectionLabel}>Exercise 1 — Counter App</p>

      <p style={{ fontSize: "13px", color: "#555", marginBottom: "1.5rem" }}>
        Click the buttons to increase or decrease the count. It cannot go below 0.
      </p>

      {/* Count Display */}
      <div style={{
        background: "#0f0f0f",
        border: "1px solid #2a2a2a",
        borderRadius: "12px",
        padding: "2rem",
        marginBottom: "1.5rem",
        textAlign: "center",
      }}>
        <p style={{ fontSize: "13px", color: "#555", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Current count
        </p>
        <div style={{
          fontSize: "88px",
          fontWeight: "700",
          lineHeight: 1,
          color: count === 0 ? "#333" : "#a78bfa",
          transition: "color 0.2s",
        }}>
          {count}
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "12px" }}>
        <button
          onClick={() => setCount(count - 1)}
          disabled={count === 0}
          style={{
            flex: 1,
            padding: "14px",
            fontSize: "15px",
            fontWeight: "500",
            borderRadius: "10px",
            border: "1px solid #2a2a2a",
            background: count === 0 ? "#1a1a1a" : "#2a1a1a",
            color: count === 0 ? "#333" : "#f87171",
            cursor: count === 0 ? "not-allowed" : "pointer",
            transition: "all 0.15s",
          }}
        >
          − Decrease
        </button>
        <button
          onClick={() => setCount(count + 1)}
          style={{
            flex: 1,
            padding: "14px",
            fontSize: "15px",
            fontWeight: "500",
            borderRadius: "10px",
            border: "1px solid #3b2fa0",
            background: "#1e1b4b",
            color: "#a78bfa",
            cursor: "pointer",
            transition: "all 0.15s",
          }}
        >
          + Increase
        </button>
      </div>

    </div>
  );
}

const card = {
  background: "#1a1a1a",
  borderRadius: "16px",
  border: "1px solid #2a2a2a",
  padding: "1.5rem",
};

const sectionLabel = {
  fontSize: "11px",
  fontWeight: "600",
  color: "#a78bfa",
  textTransform: "uppercase",
  letterSpacing: "0.1em",
  marginBottom: "6px",
};