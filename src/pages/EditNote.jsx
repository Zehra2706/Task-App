import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function EditNote({ notes, setNotes, dark }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const note = notes.find((n) => String(n.id) === id);
  if (!note) return <div className="p-6">Not bulunamadı</div>;

  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");

  const [category, setCategory] = useState(note?.category || "Okul");
  const handleUpdate = () => {
    const updated = {
      ...note,
      title,
      content,
      category,
    };

    setNotes((prev) => prev.map((n) => (n.id === note.id ? updated : n)));

    navigate("/");
  };

  return (
    <div
      className={
        dark
          ? "min-h-screen flex items-center justify-center bg-gray-900 px-4"
          : "min-h-screen flex items-center justify-center bg-gray-100 px-4"
      }
    >
      {" "}
      <div
        className={
          dark
            ? "w-full max-w-xl bg-gray-800 border border-gray-700 p-6 rounded-2xl shadow-lg"
            : "w-full max-w-xl bg-white border border-gray-200 p-6 rounded-2xl shadow-lg"
        }
      >
        {" "}
        <h2
          className={
            dark
              ? "text-white text-2xl font-semibold mb-6"
              : "text-gray-800 text-2xl font-semibold mb-6"
          }
        >
          Not Düzenle
        </h2>
        {/* TITLE */}
        <input
          className={
            dark
              ? "w-full p-3 mb-4 rounded-xl bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-400"
              : "w-full p-3 mb-4 rounded-xl bg-gray-50 text-gray-800 border border-gray-300 focus:ring-2 focus:ring-indigo-400"
          }
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {/* CONTENT */}
        <textarea
          className={
            dark
              ? "w-full p-3 mb-5 rounded-xl bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-400"
              : "w-full p-3 mb-5 rounded-xl bg-gray-50 text-gray-800 border border-gray-300 focus:ring-2 focus:ring-indigo-400"
          }
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        {/* CATEGORY */}
        <p className={dark ? "text-gray-300 mb-1" : "text-gray-600 mb-1"}>
          Kategori
        </p>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={
            dark
              ? "w-full p-3 mb-5 rounded-xl bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-400"
              : "w-full p-3 mb-5 rounded-xl bg-gray-50 text-gray-800 border border-gray-300 focus:ring-2 focus:ring-indigo-400"
          }
        >
          <option value="Okul">Okul</option>
          <option value="İş">İş</option>
          <option value="Kişisel">Kişisel</option>
        </select>
        {/* BUTTON */}
        <button
          onClick={handleUpdate}
          className="w-full bg-indigo-500 text-white py-3 rounded-xl hover:bg-indigo-600 transition"
        >
          Güncelle
        </button>
        {/* BACK BUTTON (BONUS UX) */}
        <button
          onClick={() => navigate("/")}
          className="w-full mt-3 text-gray-500 hover:text-gray-700 text-sm"
        >
          ← Geri dön
        </button>
      </div>
    </div>
  );
}

export default EditNote;
