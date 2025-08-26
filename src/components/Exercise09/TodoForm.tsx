import React, { useState } from "react";

interface Props {
  onAdd: (text: string) => void;
}

export default function TodoForm({ onAdd }: Props) {
   const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onAdd(value);
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder="Nhập tên công việc"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">Thêm</button>
    </form>
  );
}
