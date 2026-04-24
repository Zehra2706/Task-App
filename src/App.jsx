import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import NoteForm from "./components/NoteForm";
import EditNote from "./pages/EditNote";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");

  const [dark, setDark] = useState(() => {
    return localStorage.getItem("dark") === "true";
  });

  useEffect(() => {
    localStorage.setItem("dark", dark);
  }, [dark]);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (note) => {
    setNotes((prev) => [
      ...prev,
      { ...note, createdAt: new Date().toLocaleString() },
    ]);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const [filter, setFilter] = useState("Hepsi");
  const [sort, setSort] = useState("new");

  const filteredNotes = notes
    .filter(
      (note) =>
        note.title.toLowerCase().includes(search.toLowerCase()) &&
        (filter === "Hepsi" || note.category === filter),
    )
    .sort((a, b) => (sort === "new" ? b.id - a.id : a.id - b.id));

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div
            className={
              dark
                ? "bg-gray-900 text-white min-h-screen p-6"
                : "bg-gray-100 min-h-screen p-6"
            }
          >
            <h1
              className={
                dark
                  ? "text-3xl font-bold mb-6 text-white"
                  : "text-3xl font-bold mb-6 text-gray-800"
              }
            >
              Not Dashboard
            </h1>

            {/* SEARCH */}
            <div className="flex gap-2 mb-6">
              <input
                className="w-full p-3 border border-gray-300 rounded-xl 
                focus:outline-none focus:ring-2 focus:ring-indigo-400 
                text-gray-800 bg-gray-50"
                placeholder="Not ara..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <button className="bg-blue-500 text-white px-4 rounded-lg hover:bg-blue-600">
                Ara
              </button>
            </div>

            {/* FILTER */}
            <select
              className="mb-4 p-2 border rounded-lg shadow-sm"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="Hepsi">Hepsi</option>
              <option value="Okul">Okul</option>
              <option value="İş">İş</option>
              <option value="Kişisel">Kişisel</option>
            </select>

            {/* SORT */}
            <select
              className="mb-4 ml-2 p-2 border rounded-lg"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="new">En Yeni</option>
              <option value="old">En Eski</option>
            </select>

            {/* DARK MODE */}
            <button
              onClick={() => setDark(!dark)}
              className="mb-4 px-4 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700"
            >
              {dark ? "Light Mode" : "Dark Mode"}
            </button>

            <NoteForm addNote={addNote} />

            {/* NOTES */}
            {filteredNotes.length === 0 && (
              <p className="text-gray-500 text-center mt-10">Not bulunamadı.</p>
            )}

            {filteredNotes.map((note) => (
              <div
                key={note.id}
                className={`transition-all duration-300 hover:scale-105 ${
                  dark
                    ? "bg-gray-800 p-4 rounded-2xl shadow-md mb-3 flex justify-between items-center"
                    : "bg-white p-4 rounded-2xl shadow-md mb-3 flex justify-between items-center"
                }`}
              >
                <div className="flex flex-col gap-1">
                  <h3
                    className={
                      dark
                        ? "font-semibold text-white"
                        : "font-semibold text-gray-800"
                    }
                  >
                    {note.title}
                  </h3>

                  <p className={dark ? "text-gray-300" : "text-gray-600"}>
                    {note.content}
                  </p>

                  {/* TARİH */}
                  <p className="text-xs text-gray-400">{note.createdAt}</p>

                  {/* KATEGORİ */}
                  <span
                    className={
                      note.category === "Okul"
                        ? "text-xs px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full w-fit"
                        : note.category === "İş"
                          ? "text-xs px-3 py-1 bg-green-500/20 text-green-400 rounded-full w-fit"
                          : "text-xs px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full w-fit"
                    }
                  >
                    {note.category}
                  </span>
                </div>

                <div className="flex gap-3 items-center">
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Sil
                  </button>

                  <Link
                    className="text-indigo-500 hover:text-indigo-700"
                    to={`/edit/${note.id}`}
                  >
                    Düzenle
                  </Link>
                </div>
              </div>
            ))}
          </div>
        }
      />

      <Route
        path="/edit/:id"
        element={<EditNote notes={notes} setNotes={setNotes} dark={dark} />}
      />
    </Routes>
  );
}

export default App;
