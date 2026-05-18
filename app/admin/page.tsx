"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { AdminShell } from "@/components/admin/AdminShell";
import { getOrders } from "@/lib/repositories/orderRepository";
import { getProducts } from "@/lib/repositories/productRepository";
import { getUsers } from "@/lib/repositories/userRepository";
import { money } from "@/lib/services/cartService";
import { seedFirestore } from "@/lib/seed/seedFirestore";
import { CatalogProduct, Order, User } from "@/types";

export default function AdminPage() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [seedMessage, setSeedMessage] = useState("");
  useEffect(() => { getProducts({ fresh: true }).then(setProducts); getOrders().then(setOrders); getUsers().then(setUsers); }, []);
  const revenue = useMemo(() => orders.reduce((sum, order) => sum + order.total, 0), [orders]);
  const lowStock = products.filter((product) => product.inventory.stock <= product.inventory.lowStockThreshold);
  return (
    <AdminShell title="Admin overview">
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-4">{[["Total revenue", money(revenue)], ["Total orders", orders.length], ["Active users", users.length], ["Low stock", lowStock.length]].map(([label, value]) => <div key={label} className="luxury-card rounded-lg p-5 transition hover:-translate-y-1 hover:border-finjan-copper/70"><p className="text-sm text-finjan-beige/72">{label}</p><p className="mt-2 text-3xl font-bold text-finjan-copper">{value}</p></div>)}</div>
        <div className="luxury-card rounded-lg p-6"><h2 className="font-display text-2xl text-finjan-cream">Seed data</h2><p className="mt-2 text-sm text-finjan-beige/72">Seeds products, categories, sample users, orders, payments, loyalty transactions, and recommendations.</p><Button className="mt-5" onClick={() => seedFirestore().then(setSeedMessage)}>Run Seed Action</Button>{seedMessage ? <p className="mt-3 text-sm text-finjan-copper">{seedMessage}</p> : null}</div>
      </div>
    </AdminShell>
  );
}
