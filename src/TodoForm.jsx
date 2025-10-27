import React from "react";

const TodoForm = ({ handleSubmit, inputRef, edit }) => {
  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input ref={inputRef} type="text" placeholder="Vazifa yozing..." />
      <button type="submit">{edit ? "Saqlash " : "Qo‘shish "}</button>
    </form>
  );
};

export default TodoForm;
