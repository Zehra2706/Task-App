import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import NoteForm from "./components/NoteForm";
import EditNote from "./pages/EditNote";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem("categories");
    return saved ? JSON.parse(saved) : ["Okul", "İş", "Kişisel"];
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Hepsi");
  const [sort, setSort] = useState("new");

  const [dark, setDark] = useState(() => {
    return localStorage.getItem("dark") === "true";
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem("dark", dark);
  }, [dark]);

  const addNote = (note) => {
    setNotes((prev) => [
      ...prev,
      { ...note, createdAt: new Date().toLocaleString() },
    ]);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const addCategory = (cat) => {
    if (!cat.trim()) return;
    if (categories.includes(cat)) return;

    setCategories((prev) => [...prev, cat]);
  };

  const deleteCategory = (cat) => {
    setCategories((prev) => {
      const updated = prev.filter((c) => c !== cat);

      if (!updated.includes("Diğer")) {
        updated.push("Diğer");
      }

      return updated;
    });

    setNotes((prev) =>
      prev.map((n) => (n.category === cat ? { ...n, category: "Diğer" } : n)),
    );
  };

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

            <div className="flex gap-2 mb-6">
              <input
                className="w-full p-3 border rounded-xl"
                placeholder="Not ara..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="mb-4 p-2 border rounded-lg"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="Hepsi">Hepsi</option>
              {categories.map((cat, i) => (
                <option key={i} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              className="mb-4 ml-2 p-2 border rounded-lg"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="new">En Yeni</option>
              <option value="old">En Eski</option>
            </select>

            <div className="mb-3">
              <p className="text-sm mb-2 text-gray-500">Kategoriler</p>

              <div className="flex flex-wrap gap-2">
                {categories.map((cat, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-2 px-3 py-1 rounded-full ${
                      dark
                        ? "bg-gray-700 text-white"
                        : "bg-gray-200 text-gray-800"
                    }`}
                  >
                    <span>{cat}</span>

                    <button
                      type="button"
                      onClick={() => deleteCategory(cat)}
                      className="text-red-500 hover:text-red-700 text-sm"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setDark(!dark)}
              className="mb-4 px-4 py-2 rounded-lg bg-gray-800 text-white"
            >
              {dark ? "Light Mode" : "Dark Mode"}
            </button>

            <NoteForm
              addNote={addNote}
              categories={categories}
              addCategory={addCategory}
              deleteCategory={deleteCategory}
            />

            {filteredNotes.length === 0 && (
              <p className="text-center mt-10">Not bulunamadı.</p>
            )}

            {filteredNotes.map((note) => (
              <div
                key={note.id}
                className={`p-4 rounded-2xl shadow mb-3 flex justify-between ${
                  dark ? "bg-gray-800 text-white" : "bg-white"
                }`}
              >
                <div>
                  <h3 className="font-semibold">{note.title}</h3>
                  <p>{note.content}</p>
                  <p className="text-xs text-gray-400">{note.createdAt}</p>

                  <span
                    className={
                      dark
                        ? "text-xs bg-gray-700 text-white px-2 py-1 rounded"
                        : "text-xs bg-gray-200 text-gray-800 px-2 py-1 rounded"
                    }
                  >
                    {note.category}
                  </span>
                </div>

                <div className="flex gap-3 items-center">
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="text-red-500"
                  >
                    Sil
                  </button>

                  <Link to={`/edit/${note.id}`}>Düzenle</Link>
                </div>
              </div>
            ))}
          </div>
        }
      />

      {/* 🔥 ASIL FIX BURADA */}
      <Route
        path="/edit/:id"
        element={
          <EditNote
            notes={notes}
            setNotes={setNotes}
            dark={dark}
            categories={categories}
          />
        }
      />
    </Routes>
  );
}

export default App;
