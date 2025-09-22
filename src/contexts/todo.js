import { createContext, useContext } from "react";

export const TodoContext = createContext({
  todos: [{ id: 1, title: "learn react", completed: false }],
  addTodo: (title) => {},
  updateTodo: (id, title) => {},
  deleteTodo: (id) => {},
  completeToggle: (id) => {},
});

export const TodoProvider = TodoContext.Provider;

export const useTodo = () => {
  return useContext(TodoContext);
};
