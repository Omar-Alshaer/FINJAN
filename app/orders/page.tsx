"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { AuthGate } from "@/components/auth/AuthGate";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section, SectionHeading } from "@/components/ui/Section";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { getOrders } from "@/lib/repositories/orderRepository";
import { getProducts } from "@/lib/repositories/productRepository";
import { money } from "@/lib/services/cartService";
import { CatalogProduct, Order, OrderStatus } from "@/types";

const steps: OrderStatus[] = ["Pending", "Preparing", "Out for Delivery", "Delivered"];

export default function OrdersPage() {
  const { appUser } = useAuth();
  const { addProduct } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  useEffect(() => {
    if (!appUser) {
      setOrders([]);
      return;
    }
    getOrders(appUser.id).then(setOrders);
    getProducts().then(setProducts);
  }, [appUser]);

  function reorder(order: Order) {
    order.items.forEach((item) => {
      const product = products.find((candidate) => candidate.name === item.name);
      if (product) addProduct(product, item.quantity);
    });
  }

  return (
    <AuthGate>
    <Section>
      <SectionHeading title="Orders and delivery tracking" text="Track current and previous orders with a simulated delivery timeline." />
      {!orders.length ? <EmptyState title="No orders yet" text="Completed checkout orders will appear here." actionHref="/products" actionLabel="Start Shopping" /> : <div className="space-y-5">{orders.map((order) => <article key={order.id} className="luxury-card rounded-lg p-6"><div className="flex flex-col justify-between gap-4 md:flex-row"><div><h3 className="font-display text-2xl text-finjan-cream">{order.id}</h3><p className="text-sm text-finjan-beige/72">{new Date(order.createdAt).toLocaleDateString()} · {order.items.map((item) => item.name).join(", ")}</p></div><div className="text-left md:text-right"><p className="text-2xl font-bold text-finjan-copper">{money(order.total)}</p><p className="text-sm text-finjan-beige/72">Payment {order.paymentStatus}</p></div></div><div className="mt-6 grid gap-3 md:grid-cols-4">{steps.map((step) => { const done = steps.indexOf(step) <= steps.indexOf(order.deliveryStatus); return <div key={step} className={`rounded-md border p-3 text-sm ${done ? "border-finjan-copper bg-finjan-green/20 text-finjan-cream" : "border-finjan-cream/10 bg-finjan-cream/5 text-finjan-cream/48"}`}>{step}</div>; })}</div><Button className="mt-5" variant="secondary" onClick={() => reorder(order)}>Reorder</Button></article>)}</div>}
    </Section>
    </AuthGate>
  );
}
