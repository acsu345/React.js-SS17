import React from "react";
import { Todo } from "./types";

interface Props {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (todo: Todo) => void;
}
export default function TodoItem({ todo, onToggle, onDelete }: Props) {
return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span className={todo.completed ? "completed" : ""}>
        {todo.text}
      </span>
      <button className="delete-btn" onClick={() => onDelete(todo)}>🗑️</button>
    </li>
  );
}
