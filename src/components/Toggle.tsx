import React, { useState } from "react";

export default function Toggle() {
  const [isVisible, setIsVisible] = useState(false);

  const handleToggle = () => {
    setIsVisible((prev) => !prev);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <button
        onClick={handleToggle}
        style={{
          padding: "8px 16px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          cursor: "pointer",
          backgroundColor: "white",
        }}
      >
        {isVisible ? "Ẩn" : "Hiện"}
      </button>

      {isVisible && <h2 style={{ marginTop: "10px" }}>Tiêu đề văn bản</h2>}
    </div>
  );
}
