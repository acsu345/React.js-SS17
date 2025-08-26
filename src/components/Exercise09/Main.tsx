import React, { useEffect, useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import ModalConfirm from "./ModalConfirm";
import { Todo } from "./types";
import "./List.css"

export default function Main() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState<Todo | null>(null);
  useEffect(() => {
    const stored = localStorage.getItem("todos");
    if (stored) setTodos(JSON.parse(stored));
  }, []);
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo(text: string) {
    if (!text.trim()) {
      alert("Tên công việc không được để trống!");
      return;
    }
    if (todos.some((t) => t.text.toLowerCase() === text.toLowerCase())) {
      alert("Tên công việc không được trùng!");
      return;
    }

    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  }

  function toggleTodo(id: number) {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  function confirmDelete(todo: Todo) {
    setShowModal(true);
    setTodoToDelete(todo);
  }

  function deleteTodo() {
    if (todoToDelete) {
      setTodos(todos.filter((t) => t.id !== todoToDelete.id));
      setTodoToDelete(null);
      setShowModal(false);
    }
  }

  return (
    <div className="container">
      <h2>Danh sách công việc</h2>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={confirmDelete} />
      <p className="summary">
        Công việc đã hoàn thành:{" "}
        <b>{todos.filter((t) => t.completed).length}</b> / {todos.length}
      </p>

      {showModal && todoToDelete && (
        <ModalConfirm
          todo={todoToDelete}
          onCancel={() => setShowModal(false)}
          onConfirm={deleteTodo}
        />
      )}
    </div>
  );
}
