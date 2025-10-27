import React from "react";

const TodoItem = ({ todo, handleToggle, handleDelete, handleEdit }) => {
  return (
    <li className="todo-item">
      <span
        onClick={() => handleToggle(todo.id)}
        className={todo.isCompleted ? "completed" : ""}
      >
        {todo.text}
      </span>

      <div className="buttons">
        <button onClick={() => handleEdit(todo.id)}>
          {" "}
          <i className="fas fa-edit"></i>
        </button>
        <button onClick={() => handleDelete(todo.id)}>
          {" "}
          <i className="fas fa-trash"></i>{" "}
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
