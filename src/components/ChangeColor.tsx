import React, { useState } from "react";


export default function ChangeColor() {
  const [color, setColor] = useState("black");

  const handleChangeColor = () => {
    setColor((prevColor) => (prevColor === "black" ? "red" : "black"));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2 style={{ color: color }}>Tiêu đề văn bản</h2>
      <button
        onClick={handleChangeColor}
        style={{
          padding: "8px 16px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          cursor: "pointer",
          backgroundColor: "white",
        }}
      >
        Thay đổi màu
      </button>
    </div>
  );
}
