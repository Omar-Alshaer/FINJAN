"use client";

import { CartItem } from "@/types";

export const money = (amount: number) => new Intl.NumberFormat("en-EG", { style: "currency", currency: "EGP", maximumFractionDigits: 0 }).format(amount);

export function itemPrice(item: CartItem) {
  return item.type === "blend" ? item.blend?.totalPrice ?? 0 : item.product?.price ?? 0;
}

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((total, item) => total + itemPrice(item) * item.quantity, 0);
}

export function loyaltyDiscount(points: number, subtotal: number) {
  return Math.min(Math.floor(points / 100) * 25, Math.floor(subtotal * 0.25));
}
