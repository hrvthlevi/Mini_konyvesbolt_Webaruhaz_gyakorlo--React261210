import { useShop } from "../context/ShopContext";
import BookCard from "../components/BookCard";
import Navbar from "../components/Navbar";

function BooksPage() {
  const { books } = useShop();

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