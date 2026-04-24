// import { createContext, useContext, useState, useEffect } from "react";

// const NotesContext = createContext();

// export const useNotes = () => useContext(NotesContext);

// export function NotesProvider({ children }) {
//   const [notes, setNotes] = useState(() => {
//     const saved = localStorage.getItem("notes");
//     return saved ? JSON.parse(saved) : [];
//   });

//   const [dark, setDark] = useState(() => {
//     return localStorage.getItem("dark") === "true";
//   });

//   useEffect(() => {
//     localStorage.setItem("notes", JSON.stringify(notes));
//   }, [notes]);

//   useEffect(() => {
//     localStorage.setItem("dark", dark);
//   }, [dark]);

//   const addNote = (note) => {
//     setNotes((prev) => [...prev, note]);
//   };

//   const deleteNote = (id) => {
//     setNotes((prev) => prev.filter((n) => n.id !== id));
//   };

//   return (
//     <NotesContext.Provider
//       value={{ notes, setNotes, addNote, deleteNote, dark, setDark }}
//     >
//       {children}
//     </NotesContext.Provider>
//   );
// }
