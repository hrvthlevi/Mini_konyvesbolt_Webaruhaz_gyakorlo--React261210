import type { Book } from "../types/Book";

type BookCardProps = {
  book: Book;
};

function BookCard({ book }: BookCardProps) {
  return (
    <div>
      <h3>{book.id}</h3>
      <h1>{book.title}</h1>
      <h2>{book.author}</h2>
      <p>{book.price}</p>
      <p>{book.category_id}</p>
    </div>
  );
}
export default BookCard;
