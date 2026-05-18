"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { getPayments } from "@/lib/repositories/orderRepository";
import { money } from "@/lib/services/cartService";
import { Payment } from "@/types";

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  useEffect(() => { getPayments().then(setPayments); }, []);
  return <AdminShell title="Payments overview"><div className="grid gap-4">{payments.map((payment) => <div key={payment.id} className="luxury-card rounded-lg p-5"><div className="flex justify-between"><div><h3 className="font-display text-xl text-finjan-cream">{payment.reference}</h3><p className="text-sm text-finjan-beige/72">{payment.method} · {payment.status}</p></div><strong className="text-finjan-copper">{money(payment.amount)}</strong></div></div>)}</div></AdminShell>;
}
