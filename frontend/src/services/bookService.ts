import type { Book } from "../types/Book";

export async function getBooks() {
    const response = await fetch("http://localhost:8000/api/books")

    if (!response.ok){
        throw new Error("Nem sikerült lekérni az adatokat.")
    }
    return response.json()
}
export async function createBook(book: Omit<Book, "id">) {
  const response = await fetch("http://localhost:8000/api/books", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(book),
  });

  if (!response.ok) {
    throw new Error("Nem sikerült létrehozni a könyvet.");
  }

  return response.json();
}