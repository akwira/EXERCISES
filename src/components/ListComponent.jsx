import { useState } from "react";

const items = [
  "Learn about useState",
  "Understand props and components",
  "Practice with .map()",
  "Build a counter app",
  "Make a controlled input",
  "Create a list component",
];

function ListItem({ text, index, mode }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "12px 14px",
        borderRadius: "10px",
        background: hovered ? "#1e1b4b" : "transparent",
        border: `1px solid ${hovered ? "#3b2fa0" : "transparent"}`,
        transition: "all 0.15s",
        cursor: "default",
        marginBottom: "6px",
      }}
    >
      <span style={{
        fontSize: "13px",
        fontWeight: "600",
        color: hovered ? "#a78bfa" : "#333",
        minWidth: "24px",
        transition: "color 0.15s",
      }}>
        {mode === "numbered" ? `${index + 1}.` : "•"}
      </span>
      <span style={{
        fontSize: "15px",
        color: hovered ? "#c4b5fd" : "#aaa",
        transition: "color 0.15s",
      }}>
        {text}
      </span>
    </div>
  );
}

export default function ListComponent() {
  const [mode, setMode] = useState("numbered");

  return (
    <div style={card}>

      <p style={sectionLabel}>Exercise 3 — List Component</p>

      <p style={{ fontSize: "13px", color: "#555", marginBottom: "1.5rem" }}>
        Hover over items to highlight them. Toggle between numbered and bullet view.
      </p>

      {/* Toggle */}
      <div style={{
        display: "flex",
        gap: "8px",
        marginBottom: "1.5rem",
        background: "#0f0f0f",
        padding: "4px",
        borderRadius: "10px",
        border: "1px solid #2a2a2a",
        width: "fit-content",
      }}>
        {["numbered", "bullet"].map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            style={{
              padding: "8px 18px",
              fontSize: "13px",
              fontWeight: "500",
              borderRadius: "8px",
              cursor: "pointer",
              border: "none",
              background: mode === m ? "#1e1b4b" : "transparent",
              color: mode === m ? "#a78bfa" : "#555",
              transition: "all 0.15s",
            }}
          >
            {m === "numbered" ? "Numbered" : "Bullet"}
          </button>
        ))}
      </div>

      {/* List */}
      {items.map((item, index) => (
        <ListItem key={index} text={item} index={index} mode={mode} />
      ))}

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