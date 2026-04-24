import { useState } from "react";

function NoteForm({ addNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Okul");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !content) return;

    addNote({
      id: Date.now(),
      title,
      content,
      category,
    });

    setTitle("");
    setContent("");
    setCategory("Okul");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white rounded-xl shadow mb-6"
    >
      {/* TITLE */}
      <input
        className="w-full p-3 border rounded-lg mb-3"
        placeholder="Başlık"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* CONTENT */}
      <textarea
        className="w-full p-3 border rounded-lg mb-3"
        placeholder="İçerik"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {/* CATEGORY */}
      <select
        className="w-full p-3 border rounded-lg mb-3"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Okul">Okul</option>
        <option value="İş">İş</option>
        <option value="Kişisel">Kişisel</option>
      </select>

      <button className="bg-green-500 text-white px-4 py-2 rounded-lg">
        Ekle
      </button>
    </form>
  );
}

export default NoteForm;
