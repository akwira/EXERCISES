import { useState } from "react";
import Counter from "./components/Counter";
import RealTimeInput from "./components/RealTimeInput";
import ListComponent from "./components/ListComponent";

const tabs = [
  { label: "Counter", emoji: "🔢" },
  { label: "Real-time Input", emoji: "⌨️" },
  { label: "List Component", emoji: "📋" },
];

export default function App() {
  const [active, setActive] = useState(0);

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f" }}>

      {/* Header */}
      <div style={{
        background: "#1a1a1a",
        borderBottom: "1px solid #2a2a2a",
        padding: "1.5rem 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div>
          <h1 style={{ fontSize: "18px", fontWeight: "600", color: "#f0f0f0" }}>
            React Exercises
          </h1>
          <p style={{ fontSize: "13px", color: "#555", marginTop: "3px" }}>
            3 to do apps — built with React
          </p>
        </div>
        <div style={{
          fontSize: "12px",
          padding: "4px 12px",
          borderRadius: "20px",
          background: "#2a2a2a",
          color: "#888",
          border: "1px solid #333",
        }}>
          React + Vite
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        background: "#1a1a1a",
        borderBottom: "1px solid #2a2a2a",
        padding: "0 2rem",
        display: "flex",
        gap: "4px",
      }}>
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              padding: "12px 18px",
              fontSize: "13px",
              fontWeight: active === i ? "600" : "400",
              color: active === i ? "#a78bfa" : "#555",
              background: "transparent",
              border: "none",
              borderBottom: active === i ? "2px solid #a78bfa" : "2px solid transparent",
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            {tab.emoji} {tab.label}
          </button>
        ))}
      </div>

      {/* Page Content */}
      <div style={{ maxWidth: "600px", margin: "2.5rem auto", padding: "0 1rem" }}>
        {active === 0 && <Counter />}
        {active === 1 && <RealTimeInput />}
        {active === 2 && <ListComponent />}
      </div>

      {/* Footer */}
      <p style={{ textAlign: "center", fontSize: "12px", color: "#333", padding: "2rem" }}>
        Built with React · Deployed on Netlify
      </p>

    </div>
  );
}