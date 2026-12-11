
import React, { createContext, useContext, useEffect, useState } from "react";
import type { Book } from "../types/Book";
import type { Category } from "../types/Category";
import { getBooks } from "../services/bookService";
import { getCategories } from "../services/categoryService";

type ShopContextType = {
  books: Book[];
  categories: Category[];
  favorites: number[];
  cart: number[];
  addFavorite: (id: number) => void;
  addToCart: (id: number) => void;
  refreshBooks: () => Promise<void>;
  refreshCategories: () => Promise<void>;
};

const ShopContext = createContext<ShopContextType | null>(null);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getBooks()
      .then((data) => {
        setBooks(data);
      })
      .catch((error) => {
        console.error("Hiba a könyvek betöltésekor:", error);
      });

    getCategories()
      .then((data) => {
        setCategories(data);
      })
      .catch((error) => {
        console.error("Hiba a kategóriák betöltésekor:", error);
      });
  }, []);

  const refreshBooks = async () => {
    try {
      const data = await getBooks();
      setBooks(data);
    } catch (error) {
      console.error("Hiba a könyvek frissítésekor:", error);
    }
  };

  const refreshCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error("Hiba a kategóriák frissítésekor:", error);
    }
  };

  const addToCart = (id: number) => {
    setCart((prev) => [...prev, id]);
  };

  const addFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <ShopContext.Provider
      value={{
        books,
        categories,
        favorites,
        cart,
        addToCart,
        addFavorite,
        refreshBooks,
        refreshCategories,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be used within a ShopProvider");
  }

  return context;
}
