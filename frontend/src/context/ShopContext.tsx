import React, { createContext, useContext, useState } from "react";

type ShopContextType = {
  favorites: number[];
  addFavorite: (id: number) => void;
};

const ShopContext = createContext<ShopContextType | null>(null);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorite] = useState<number[]>([]);
  const addFavorite = (id: number) => {
    setFavorite((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    return (
      <ShopContext.Provider value={{ favorites, addFavorite }}>
        {children}
      </ShopContext.Provider>
    );
  };
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be use within a ShopProvider");
  }
  return context;
}
