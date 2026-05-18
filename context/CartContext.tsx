"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { cartSubtotal } from "@/lib/services/cartService";
import { CartItem, CatalogProduct, CustomBlend } from "@/types";

type CartContextValue = {
  items: CartItem[];
  subtotal: number;
  addProduct: (product: CatalogProduct, quantity?: number) => void;
  addBlend: (blend: CustomBlend) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const key = "finjan-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(key);
    if (stored) setItems(JSON.parse(stored) as CartItem[]);
  }, []);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      subtotal: cartSubtotal(items),
      addProduct: (product, quantity = 1) =>
        setItems((current) => {
          const existing = current.find((item) => item.type === "product" && item.product?.id === product.id);
          if (existing) return current.map((item) => (item.id === existing.id ? { ...item, quantity: item.quantity + quantity } : item));
          return [{ id: `cart-${product.id}-${Date.now()}`, type: "product", product, quantity }, ...current];
        }),
      addBlend: (blend) => setItems((current) => [{ id: `cart-${blend.id}`, type: "blend", blend, quantity: 1 }, ...current]),
      updateQuantity: (id, quantity) => setItems((current) => current.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item))),
      removeItem: (id) => setItems((current) => current.filter((item) => item.id !== id)),
      clearCart: () => setItems([])
    }),
    [items]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
