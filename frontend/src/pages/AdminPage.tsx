
import { useState } from "react";
import type { FormEvent } from "react";
import { createBook } from "../services/bookService";
import { useShop } from "../context/ShopContext";
import Navbar from "../components/Navbar";

function AdminPage() {
  const { books, refreshBooks } = useShop();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const newBook = {
      title,
      author,
      price: Number(price),
      category_id: Number(categoryId),
    };

    try {
      await createBook(newBook);
      await refreshBooks();

      setTitle("");
      setAuthor("");
      setPrice("");
      setCategoryId("");

      console.log("A könyv sikeresen létrejött!");
    } catch (error) {
      console.error("Hiba a könyv létrehozásakor:", error);
    }
  };

  return (
    <>
      <Navbar />

      <h1>Admin</h1>

      <h2>Új könyv hozzáadása</h2>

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

        <input
          type="number"
          placeholder="Kategória ID"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          required
          min="1"
        />

        <button type="submit">Könyv hozzáadása</button>
      </form>

      <h2>Meglévő könyvek</h2>

      {books.map((book) => (
        <div key={book.id}>
          <h3>{book.title}</h3>
          <p>{book.author}</p>
          <p>{book.price} Ft</p>
        </div>
      ))}
    </>
  );
}

export default AdminPage;
