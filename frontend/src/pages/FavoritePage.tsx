import { useEffect, useState } from "react";
import { useShop } from "../context/ShopContext";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";
import type { Book } from "../types/Book";
import { getBooks } from "../services/bookService";

function FavoritesPage() {
  const { favorites } = useShop();
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    getBooks().then((data) => {
      setBooks(data);
    });
  }, []);

  const favoriteBooks = books.filter((book) => favorites.includes(book.id));

  return (
    <>
      <Navbar />

      <h1>Kedvenc könyveim</h1>

      {favoriteBooks.length === 0 ? (
        <p>Még nincsenek kedvenc könyveid.</p>
      ) : (
        favoriteBooks.map((book) => <BookCard key={book.id} book={book} />)
      )}
    </>
  );
}

export default FavoritesPage;
