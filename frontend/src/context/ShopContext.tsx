import React, { createContext, useContext, useEffect, useState } from "react";
import type { Book } from "../types/Book";
import { getBooks } from "../services/bookService";

type ShopContextType = {
  books: Book[];
  favorites: number[];
  cart: number[];
  addFavorite: (id: number) => void;
  addToCart: (id: number) => void;
  refreshBooks: () => Promise<void>;
};

const ShopContext = createContext<ShopContextType | null>(null);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    getBooks()
      .then((data) => {
        setBooks(data);
      })
      .catch((error) => {
        console.error("Hiba a könyvek betöltésekor:", error);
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
  const addToCart = (id: number) => {
    setCart((prev) => [...prev, id]);
  };

  const addFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <ShopContext.Provider
      value={{ books, favorites, cart, addToCart, addFavorite, refreshBooks }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be use within a ShopProvider");
  }
  return context;
}
