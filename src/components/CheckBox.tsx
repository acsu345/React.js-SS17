import React, { useState } from "react";

export default function CheckBox() {
const hobbies = ["Đi chơi", "Code", "Bơi lội", "Nhảy dây"];
  const [selected, setSelected] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSelected((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  return (
    <div style={{ margin: "20px" }}>
      <p>Sở thích: {JSON.stringify(selected)}</p>
      {hobbies.map((hobby) => (
        <div key={hobby}>
          <input
            type="checkbox"
            value={hobby}
            checked={selected.includes(hobby)}
            onChange={handleChange}
          />
          <label style={{ marginLeft: "8px" }}>{hobby}</label>
        </div>
      ))}
    </div>
  );
}
