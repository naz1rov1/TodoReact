import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ todos, handleToggle, handleDelete, handleEdit }) => {
  return (
    <ul className="todo-list">
      {todos.length === 0 ? (
        <p>Hozircha hech narsa yoq </p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            handleToggle={handleToggle}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
          />
        ))
      )}
    </ul>
  );
};

export default TodoList;
