"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section, SectionHeading } from "@/components/ui/Section";
import { useCart } from "@/context/CartContext";
import { itemPrice, money } from "@/lib/services/cartService";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  return (
    <Section>
      <SectionHeading title="Cart" text="Normal products and custom blends live together here before checkout." />
      {!items.length ? <EmptyState title="Your cart is still quiet" text="Add beans, tools, or a custom blend to begin checkout." actionHref="/products" actionLabel="Browse Products" /> : (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">{items.map((item) => <div key={item.id} className="luxury-card flex flex-col gap-4 rounded-lg p-5 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="font-display text-xl text-finjan-cream">{item.product?.name || item.blend?.name}</h3><p className="text-sm text-finjan-beige/72">{item.type === "blend" ? item.blend?.items.map((blend) => `${blend.beanName} ${blend.ratio}%`).join(" · ") : item.product?.category}</p></div><div className="flex items-center gap-3"><button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="rounded-md bg-finjan-cream/10 p-2"><Minus className="h-4 w-4" /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="rounded-md bg-finjan-cream/10 p-2"><Plus className="h-4 w-4" /></button><strong className="w-24 text-right text-finjan-copper">{money(itemPrice(item) * item.quantity)}</strong><button onClick={() => removeItem(item.id)} className="rounded-md bg-red-500/15 p-2 text-red-100"><Trash2 className="h-4 w-4" /></button></div></div>)}</div>
          <aside className="luxury-card h-fit rounded-lg p-6"><p className="text-sm text-finjan-beige/72">Subtotal</p><p className="mt-1 text-4xl font-bold text-finjan-copper">{money(subtotal)}</p><p className="mt-4 text-sm leading-6 text-finjan-beige/72">Loyalty redemption can be selected during checkout.</p><Button className="mt-6 w-full" href="/checkout">Proceed to Checkout</Button></aside>
        </div>
      )}
    </Section>
  );
}
