
import { useEffect, useState } from "react";
import type { Book } from "../types/Book";
import { getBooks } from "../services/bookService";
import BookCard from "../components/BookCard";
import Navbar from "../components/Navbar";

function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    getBooks().then((data) => {
      setBooks(data);
    });
  }, []);

  return (
    <>
      <Navbar />
      <h1>Könyvek</h1>

      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </>
  );
}

export default BooksPage;
