import React, { useState } from "react";

export default function CountText() {
  const [text, setText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  return (
    <div style={{ margin: "20px" }}>
      <textarea
        rows={4}
        cols={50}
        placeholder="Nhập nội dung..."
        value={text}
        onChange={handleChange}
        style={{
          padding: "8px",
          borderRadius: "4px",
          border: "1px solid #ccc",
          fontSize: "16px",
        }}
      />
      <p>Số ký tự: {text.length}</p>
    </div>
  );
}
