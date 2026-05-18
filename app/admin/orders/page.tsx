"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { getOrders, updateOrderStatus } from "@/lib/repositories/orderRepository";
import { money } from "@/lib/services/cartService";
import { Order, OrderStatus } from "@/types";

const statuses: OrderStatus[] = ["Pending", "Preparing", "Out for Delivery", "Delivered", "Cancelled"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => { getOrders().then(setOrders); }, []);
  return <AdminShell title="Order management"><div className="space-y-4">{orders.map((order) => <div key={order.id} className="luxury-card rounded-lg p-5"><div className="flex flex-col justify-between gap-3 md:flex-row"><div><h3 className="font-display text-xl text-finjan-cream">{order.id}</h3><p className="text-sm text-finjan-beige/72">{order.items.map((item) => item.name).join(", ")}</p></div><strong className="text-finjan-copper">{money(order.total)}</strong></div><select value={order.status} onChange={async (event) => { await updateOrderStatus(order.id, event.target.value as OrderStatus); setOrders(await getOrders()); }} className="focus-ring mt-4 rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream">{statuses.map((status) => <option key={status}>{status}</option>)}</select></div>)}</div></AdminShell>;
}
