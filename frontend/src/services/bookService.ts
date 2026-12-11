import type { Book } from "../types/Book";

const GRAPHQL_URL = "http://localhost:8000/graphql";
export async function getBooks(): Promise<Book[]> {
  const query = `
    query GetBooks {
      books {
        id
        title
        author
        price
        category_id
      }
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    throw new Error("Nem sikerült lekérni az adatokat.");
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.books;
}

export async function createBook(book: Omit<Book, "id">): Promise<Book> {
  const mutation = `
    mutation CreateBook($input: BookInput!) {
      createBook(input: $input) {
        id
        title
        author
        price
        category_id
      }
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query: mutation,
      variables: { input: book },
    }),
  });

  if (!response.ok) {
    throw new Error("Nem sikerült létrehozni a könyvet.");
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.createBook;
}
export async function updateBook(
  id: number,
  book: Omit<Book, "id">,
): Promise<Book> {
  const mutation = `
    mutation UpdateBook($id: ID!, $input: BookInput!) {
      updateBook(id: $id, input: $input) {
        id
        title
        author
        price
        category_id
      }
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query: mutation,
      variables: {
        id,
        input: book,
      },
    }),
  });

  if (!response.ok) {
    throw new Error("Nem sikerült módosítani a könyvet.");
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.updateBook;
}
export async function deleteBook(id: number): Promise<Book> {
  const mutation = `
    mutation DeleteBook($id: ID!) {
      deleteBook(id: $id) {
        id
        title
        author
        price
        category_id
      }
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query: mutation,
      variables: { id },
    }),
  });

  if (!response.ok) {
    throw new Error("Nem sikerült törölni a könyvet.");
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.deleteBook;
}
