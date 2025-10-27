import React, { useState, useRef, useEffect } from "react";

import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

const TodoApp = () => {
  const inputRef = useRef();
  const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];
  const [todos, setTodos] = useState(storedTodos);
  const [edit, setEdit] = useState(null);


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  const handleSubmit = (e) => {
    e.preventDefault();
    const value = inputRef.current.value.trim();
    if (!value) return;

    if (edit) {
      const updated = todos.map((todo) =>
        todo.id === edit ? { ...todo, text: value } : todo
      );
      setTodos(updated);
      setEdit(null);
    } else {
      const newTodo = {
        id: Date.now(),
        text: value,
        isCompleted: false,
      };
      setTodos((prev) => [...prev, newTodo]);
    }

    inputRef.current.value = "";
  };


  const handleToggle = (id) => {
    const updated = todos.map((todo) =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    );
    setTodos(updated);
  };


  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

 
  const handleEdit = (id) => {
    const current = todos.find((todo) => todo.id === id);
    inputRef.current.value = current.text;
    setEdit(id);
  };

  return (
    <div className="todo-app">
      <h1> ToDo List </h1>
      <TodoForm handleSubmit={handleSubmit} inputRef={inputRef} edit={edit} />
      <TodoList
        todos={todos}
        handleToggle={handleToggle}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />
    </div>
  );
};

export default TodoApp;
