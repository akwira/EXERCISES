import { useState } from "react";

export default function RealTimeInput() {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

  return (
    <div style={card}>

      <p style={sectionLabel}>Exercise 2 — Real-time Input</p>

      <p style={{ fontSize: "13px", color: "#555", marginBottom: "1.5rem" }}>
        Type anything below and watch it appear instantly in the preview.
      </p>

      {/* Input */}
      <input
        type="text"
        placeholder="Start typing..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          padding: "12px 14px",
          fontSize: "15px",
          borderRadius: "10px",
          border: `1px solid ${focused ? "#a78bfa" : "#2a2a2a"}`,
          background: "#0f0f0f",
          color: "#f0f0f0",
          outline: "none",
          boxSizing: "border-box",
          transition: "border 0.15s",
        }}
      />

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "6px" }}>
        <p style={{ fontSize: "12px", color: "#555" }}>
          {value.length > 0 ? `${value.length} characters` : "Start typing above"}
        </p>
        {value.length > 0 && (
          <button
            onClick={() => setValue("")}
            style={{ fontSize: "12px", color: "#555", background: "none", border: "none", cursor: "pointer" }}
          >
            Clear
          </button>
        )}
      </div>

      {/* Preview Box */}
      <div style={{
        marginTop: "1rem",
        padding: "16px",
        borderRadius: "10px",
        border: "1px solid #2a2a2a",
        background: "#0f0f0f",
        minHeight: "70px",
        display: "flex",
        alignItems: "center",
      }}>
        {value ? (
          <p style={{ fontSize: "18px", fontWeight: "500", color: "#f0f0f0", margin: 0 }}>
            {value}
          </p>
        ) : (
          <p style={{ fontSize: "14px", color: "#333", fontStyle: "italic", margin: 0 }}>
            Your text will appear here...
          </p>
        )}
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