
import { useState } from "react";
import type { FormEvent } from "react";
import type { Book } from "../types/Book";
import {
  createBook,
  updateBook,
  deleteBook,
} from "../services/bookService";
import { createCategory } from "../services/categoryService";
import { useShop } from "../context/ShopContext";
import Navbar from "../components/Navbar";

function AdminPage() {
  const {
    books,
    categories,
    refreshBooks,
    refreshCategories,
  } = useShop();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [categoryName, setCategoryName] = useState("");

  const handleEdit = (book: Book) => {
    setEditingId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setPrice(String(book.price));
    setCategoryId(String(book.category_id));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const bookData = {
      title,
      author,
      price: Number(price),
      category_id: Number(categoryId),
    };

    try {
      if (editingId !== null) {
        await updateBook(editingId, bookData);
      } else {
        await createBook(bookData);
      }

      await refreshBooks();
      handleCancelEdit();
    } catch (error) {
      console.error("Hiba a könyv mentésekor:", error);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Biztosan törölni szeretnéd ezt a könyvet?"
    );

    if (!confirmed) return;

    try {
      await deleteBook(id);
      await refreshBooks();

      if (editingId === id) {
        handleCancelEdit();
      }
    } catch (error) {
      console.error("Hiba a könyv törlésekor:", error);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setAuthor("");
    setPrice("");
    setCategoryId("");
  };

  const handleCreateCategory = async (e: FormEvent) => {
    e.preventDefault();

    try {
      await createCategory(categoryName);
      await refreshCategories();
      setCategoryName("");
    } catch (error) {
      console.error("Hiba a kategória létrehozásakor:", error);
    }
  };

  return (
    <>
      <Navbar />

      <h1>Admin</h1>

      <h2>Új kategória hozzáadása</h2>

      <form onSubmit={handleCreateCategory}>
        <input
          type="text"
          placeholder="Kategória neve"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          required
        />

        <button type="submit">Kategória hozzáadása</button>
      </form>

      <h2>Meglévő kategóriák</h2>

      {categories.map((category) => (
        <div key={category.id}>
          <p>
            {category.name} (ID: {category.id})
          </p>
        </div>
      ))}

      <h2>
        {editingId !== null
          ? "Könyv módosítása"
          : "Új könyv hozzáadása"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Könyv címe"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Szerző"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Ár"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          min="1"
        />

        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          required
        >
          <option value="">Válassz kategóriát</option>

          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <button type="submit">
          {editingId !== null
            ? "Módosítás mentése"
            : "Könyv hozzáadása"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={handleCancelEdit}>
            Mégse
          </button>
        )}
      </form>

      <h2>Meglévő könyvek</h2>

      {books.map((book) => (
        <div key={book.id}>
          <h3>{book.title}</h3>
          <p>{book.author}</p>
          <p>{book.price} Ft</p>
          <p>Kategória ID: {book.category_id}</p>

          <button onClick={() => handleEdit(book)}>
            Módosítás
          </button>

          <button onClick={() => handleDelete(book.id)}>
            Törlés
          </button>
        </div>
      ))}
    </>
  );
}

export default AdminPage;
