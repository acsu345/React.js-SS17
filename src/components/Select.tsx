import React, { useState } from "react";

export default function Select() {
 const [city, setCity] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCity(e.target.value);
  };

  return (
    <div style={{ margin: "20px" }}>
      <select
        value={city}
        onChange={handleChange}
        style={{
          padding: "8px",
          borderRadius: "4px",
          border: "1px solid #ccc",
          fontSize: "16px",
        }}
      >
        <option value="">-- Chọn thành phố --</option>
        <option value="Hà Nội">Hà Nội</option>
        <option value="Hồ Chí Minh">Hồ Chí Minh</option>
        <option value="Đà Nẵng">Đà Nẵng</option>
        <option value="Cần Thơ">Cần Thơ</option>
      </select>

      {city && <h3 style={{ marginTop: "10px" }}>Thành phố: {city}</h3>}
    </div>
  );
}
