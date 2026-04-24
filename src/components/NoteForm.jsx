import { useState, useEffect } from "react";

function NoteForm({ addNote, categories, addCategory }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [category, setCategory] = useState("");

  // ✅ categories değişince otomatik sync
  useEffect(() => {
    if (categories.length === 0) return;

    // ilk yükleme
    setCategory((prev) => {
      if (!prev) return categories[0];
      if (!categories.includes(prev)) return categories[0];
      return prev;
    });
  }, [categories]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !content || !category) return;

    addNote({
      id: Date.now(),
      title,
      content,
      category,
    });

    setTitle("");
    setContent("");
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

      {/* CATEGORY SELECT */}
      <select
        className="w-full p-3 border rounded-lg mb-3"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((cat, index) => (
          <option key={index} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* ADD NOTE */}
      <button className="bg-green-500 text-white px-4 py-2 rounded-lg mb-4">
        Ekle
      </button>

      {/* KATEGORİ EKLE */}
      <div className="border-t pt-4 mt-4">
        <p className="text-sm text-gray-500 mb-2">Yeni kategori ekle</p>

        <input
          className="w-full p-3 border rounded-lg mb-3"
          placeholder="Kategori adı..."
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        />

        <button
          type="button"
          onClick={() => {
            const trimmed = newCategory.trim();

            if (!trimmed) return;
            if (categories.includes(trimmed)) return;

            addCategory(trimmed);

            setNewCategory("");
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          Kategori Ekle
        </button>
      </div>
    </form>
  );
}

export default NoteForm;
