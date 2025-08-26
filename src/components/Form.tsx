import React, { useState } from "react";

export default function Form() {
const [text, setText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <input
        type="text"
        placeholder="Nhập nội dung"
        value={text}
        onChange={handleChange}
        style={{
          padding: "8px 16px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          width: "250px",
          fontSize: "16px",
        }}
      />
      <h2 style={{ marginTop: "10px" }}>{text}</h2>
    </div>
  );

}
