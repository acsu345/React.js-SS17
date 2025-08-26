import React from 'react'
import TodoItem from "./TodoItem";
import { Todo } from "./types";

interface Props {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (todo: Todo) => void;
}
export default function TodoList({ todos, onToggle, onDelete }: Props) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
