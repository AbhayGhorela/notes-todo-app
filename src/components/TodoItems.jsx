import { useTodo } from "../contexts"
import { MdDelete, MdEdit } from "react-icons/md";
import { useState } from "react";

const TodoItems = ({todo}) => {
  const { updateTodo, deleteTodo, completeToggle } = useTodo();
  const [todoTitle, setTodoTitle] = useState(todo.title);
  const [isEditing, setEditing] = useState(false);

  const handleEdit = () => {
    if (isEditing) {
      updateTodo(todo.id, {...todo, title: todoTitle });
    }
    setEditing(!isEditing);
  }

  const handleCheckbox = () => {
    completeToggle(todo.id);
  }
  return (
    <div className="bg-gray-700 py-4 lg:px-10 px-4 rounded-lg my-5 flex justify-center items-center gap-2 lg:w-2/4 md:w-2/4 shadow-lg text-white lg:text-2xl md:text-lg sm:text-sm transition-all ease-in-out duration-300">
      
        <input
          id="default-checkbox"
          type="checkbox"
          value=""
          checked={todo.completed}
          onChange={handleCheckbox}
          className={`w-6 h-6 accent-emerald-300 bg-gray-100 rounded-sm dark:focus:ring-emerald-300 dark:ring-offset-gray-800  dark:bg-gray-700 dark:border-gray-600`}
        />

        <input
          type="text"
          className={`w-full lg:mx-2 border-none rounded-md py-2 px-3 outline-none ${todo.completed ? 'line-through text-gray-400' : ''} ${isEditing ?'border-2 border-emerald-300 outline-2 outline-emerald-300 bg-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-300':''}`}
          value={todoTitle}
          onChange={(e)=>setTodoTitle(e.target.value)}
          readOnly={!isEditing}
        />
      

      <div className="flex gap-5 text-2xl">
        <button onClick={handleEdit} className={`${isEditing ?'text-emerald-300':'text-white'}`}>
          <MdEdit />
        </button>
        <button onClick={()=>deleteTodo(todo.id)}>
          <MdDelete className="text-white hover:text-red-500" />
        </button>
      </div>
    </div>
  );
};

export default TodoItems;
