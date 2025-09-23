import { createContext,useContext } from "react";

export const NotesContext = createContext({
    notes: [
        {
            id: Date.now(),
            title: '',
            content: ''
        }
    ],
    addNote: () => {},
    deleteNote: () => {},
    editTitle: () => {},
    editContent: () => {}
});

export const NotesProvider = NotesContext.Provider;

export const useNotes = ()=> {
    return useContext(NotesContext);
}