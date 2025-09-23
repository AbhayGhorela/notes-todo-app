import { useEffect, useState } from "react";
import { NotesProvider } from "../contexts";
import Note from "./Note";

const Notes = () => {
  const [notes, setNotes] = useState([]);

  const addNote = (id, title, content) => {
    setNotes((prevNotes) => [...prevNotes, { id, title, content }]);
  };
  const deleteNote = (id) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };
  const editTitle = (id, title) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, title } : note
      )
    );
  };
  const editContent = (id, content) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, content } : note
      )
    );
  };

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem('notes'));
    if(savedNotes && savedNotes.length>0) {
      setNotes(savedNotes)
    }
  },[])

  useEffect(() => {
    localStorage.setItem('notes',JSON.stringify(notes));
  }, [notes]);

  return (
    <NotesProvider
      value={{ notes, addNote, deleteNote, editContent, editTitle }}
    >
      <div className="min-w-full h-full ">
        <div className="flex justify-between items-center px-4 border-b-2 border-emerald-500">
          <h1 className="text-4xl font-bold p-3 text-emerald-400 text-shadow-md dark:text-white">
            Notes
          </h1>
          <button
            onClick={() => addNote(Date.now(), 'Untitled', 'No content')}
            className="bg-emerald-400 text-gray-800 font-bold text-shadow-md py-2 px-3 rounded"
          >
            Add Note
          </button>
        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5 p-5">
          {notes.map((note) => (
            <Note key={note.id} note={note} />
          ))}
        </div>
      </div>
    </NotesProvider>
  );
};

export default Notes;
