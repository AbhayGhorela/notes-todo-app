import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useNotes } from "../contexts";
import { useEffect, useState } from "react";

const Note = ({note}) => {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const {editTitle,editContent,deleteNote} = useNotes();
  const [isEditing, setEditing] = useState(false);

  const handleEdit = () => {
    editContent(note.id, content);
    editTitle(note.id, title);
    setEditing(!isEditing);
  }

  useEffect(()=>{
    setTitle(note.title);
    setContent(note.content);
    
  },[note.title,note.content])

    return (
    <div className="bg-red-300 w-full rounded-lg p-2">
      <div className="flex justify-center items-center gap-2 px-2 my-1">
        <input className={`w-full lg:text-xl md:text-lg font-bold p-3 text-black text-shadow-md text-sm outline-0 ${isEditing ? 'border-none outline-2 outline-emerald-500 bg-gray-800 rounded-lg text-white':''}`} placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} readOnly={!isEditing} autoFocus/>
        <div className="flex gap-2">
          <button onClick={handleEdit} className="bg-red-400 text-gray-800 font-bold text-shadow-md py-2 px-3 rounded">
            <FaEdit className={`${isEditing ? 'text-emerald-500' : ''}`} />
          </button>
          <button onClick={()=>deleteNote(note.id)} className="bg-red-400 text-gray-800 font-bold text-shadow-md py-2 px-3 rounded">
            <MdDelete className="hover:text-red-700" />
          </button>
        </div>
      </div>
      <textarea name="note" id="" className={`w-full h-32 border-t-2 p-2 my-2 outline-0 ${isEditing ? 'border-none outline-2 outline-emerald-500 bg-gray-800 rounded-lg text-white' : ''}`} value={content} onChange={(e)=>setContent(e.target.value)}
      readOnly={!isEditing}></textarea>
    </div>
  );
};

export default Note;
