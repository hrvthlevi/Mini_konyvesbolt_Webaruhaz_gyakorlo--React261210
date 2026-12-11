
import type { Category } from "../types/Category";

const GRAPHQL_URL = "http://localhost:8000/graphql";

export async function getCategories(): Promise<Category[]> {
  const query = `
    query GetCategories {
      categories {
        id
        name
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
    throw new Error("Nem sikerült lekérni a kategóriákat.");
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.categories;
}

export async function createCategory(
  name: string
): Promise<Category> {
  const mutation = `
    mutation CreateCategory($input: CategoryInput!) {
      createCategory(input: $input) {
        id
        name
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
        input: { name },
      },
    }),
  });

  if (!response.ok) {
    throw new Error("Nem sikerült létrehozni a kategóriát.");
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.createCategory;
}

export async function updateCategory(
  id: number,
  name: string
): Promise<Category> {
  const mutation = `
    mutation UpdateCategory($id: ID!, $input: CategoryInput!) {
      updateCategory(id: $id, input: $input) {
        id
        name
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
        input: { name },
      },
    }),
  });

  if (!response.ok) {
    throw new Error("Nem sikerült módosítani a kategóriát.");
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.updateCategory;
}

export async function deleteCategory(id: number): Promise<Category> {
  const mutation = `
    mutation DeleteCategory($id: ID!) {
      deleteCategory(id: $id) {
        id
        name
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
    throw new Error("Nem sikerült törölni a kategóriát.");
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.deleteCategory;
}
