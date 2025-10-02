// src/components/RiskBadge.js
import React from "react";

const colors = {
  LOW: "#4CAF50",
  MEDIUM: "#FF9800",
  HIGH: "#F44336",
  UNKNOWN: "#9E9E9E"
};

const labels = {
  LOW: "Thấp",
  MEDIUM: "Trung bình",
  HIGH: "Cao",
  UNKNOWN: "Không xác định"
};

export default function RiskBadge({ level }) {
  return (
    <span className="risk-badge-container" style={{
      display: "inline-flex",
      alignItems: "center",
      padding: "4px 12px",
      borderRadius: "16px",
      backgroundColor: colors[level] + "15", // Thêm độ trong suốt
      color: colors[level],
      fontWeight: "600",
      fontSize: "0.85rem",
      border: `1px solid ${colors[level]}`,
      boxShadow: `0 1px 2px ${colors[level]}20`
    }}>
      <span className="risk-dot" style={{
        width: "8px",
        height: "8px",
        borderRadius: "50%",
        backgroundColor: colors[level],
        marginRight: "6px"
      }}></span>
      {labels[level] || level}
    </span>
  );
}
