import { useEffect, useState } from "react";
import { TodoProvider } from "../contexts";
import { IoIosAddCircle } from "react-icons/io";
import TodoItems from "./TodoItems";

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');

  const addTodo = (title) => {
    setTodos((prev) => [...prev, { id: Date.now(), ...title, completed: false }]);
  };
  const updateTodo = (id, title) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, title } : todo))
    );
  };
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => id !== todo.id));
  };
  const completeToggle = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo
      )
    );
  };

  const add = (e) => {
    e.preventDefault();
    if (!title) return;
    addTodo({ title, completed: false });
    setTitle("");
  };

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem('todos'));
    if (todos && todos.length>0) {
      setTodos(todos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <TodoProvider
      value={{ todos, addTodo, updateTodo, deleteTodo, completeToggle }}
    >
      <div className=" max-w-full h-full my-10 mx-5  flex flex-col justify-center items-center">
        <h1 className="text-shadow-gray-800 text-4xl font-bold p-5 dark:text-white">
          Todo-List
        </h1>
        <form onSubmit={add} className="flex justify-center gap-5 mt-2 mb-5">
          <input
            type="text"
            className="lg:w-2xl md:w-xl sm:lg bg-gray-700 text-white font-bold text-lg border-none outline-none rounded-xl p-4 shadow-2xl cursor-pointer"
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">
            <IoIosAddCircle
              className="text-5xl text-emerald-300 drop-shadow-xl cursor-pointer"
              
            />
          </button>
        </form>
        {
            todos.map((todo) => (
                <TodoItems key={todo.id} todo={todo} />
            ))
        }
        
      </div>
    </TodoProvider>
  );
};
export default Todo;
