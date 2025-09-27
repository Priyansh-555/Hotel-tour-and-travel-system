// src/components/ErrorDisplay.jsx
import React from "react";

const ErrorDisplay = ({ error }) => {
  if (!error) return null;

  // If error is an array, join messages with <br>
  if (Array.isArray(error)) {
    return (
      <div style={{ color: "red", fontSize: "0.85rem", marginTop: "4px" }}>
        {error.map((msg, idx) => (
          <div key={idx}>{msg}</div>
        ))}
      </div>
    );
  }

  // Single error string
  return (
    <div style={{ color: "red", fontSize: "0.85rem", marginTop: "4px" }}>
      {error}
    </div>
  );
};

export default ErrorDisplay;
