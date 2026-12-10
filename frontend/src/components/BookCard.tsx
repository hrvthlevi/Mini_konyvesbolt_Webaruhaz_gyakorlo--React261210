import type { Book } from "../types/Book";
import { useShop } from "../context/ShopContext";

type BookCardProps = {
  book: Book;
};

function BookCard({ book }: BookCardProps) {
  const { favorites, addFavorite, addToCart } = useShop();

  return (
    <div>
      <h2>{book.title}</h2>
      <h3>{book.author}</h3>
      <p>{book.price} Ft</p>

      <button onClick={() => addFavorite(book.id)}>
        {favorites.includes(book.id)
          ? "Eltávolítás a kedvencekből"
          : "Kedvencekhez adás"}
      </button>
      <button onClick={() => addToCart(book.id)}>Kosárba</button>
    </div>
  );
}
export default BookCard;
