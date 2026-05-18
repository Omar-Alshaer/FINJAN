"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { AuthGate } from "@/components/auth/AuthGate";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section, SectionHeading } from "@/components/ui/Section";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { saveOrder, savePayment, saveRewardTransaction } from "@/lib/repositories/orderRepository";
import { reduceStock } from "@/lib/repositories/productRepository";
import { adjustLoyaltyPoints } from "@/lib/repositories/userRepository";
import { itemPrice, loyaltyDiscount, money } from "@/lib/services/cartService";
import { processFakePayment } from "@/lib/services/paymentService";
import { Address, Order } from "@/types";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { appUser } = useAuth();
  const [address, setAddress] = useState<Address>({ city: "Cairo", area: "Zamalek", street: "", building: "" });
  const [redeem, setRedeem] = useState(false);
  const [method, setMethod] = useState("Fake Card");
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<"success" | "failed" | "">("");
  const availablePoints = appUser?.loyaltyPoints ?? 0;
  const discount = useMemo(() => redeem ? loyaltyDiscount(availablePoints, subtotal) : 0, [redeem, availablePoints, subtotal]);
  const total = subtotal - discount;

  async function pay() {
    if (!appUser) return;
    setProcessing(true);
    setResult("");
    const payment = await processFakePayment(appUser.id, total, method);
    await savePayment(payment);
    if (payment.status === "success") {
      const order: Order = {
        id: `order-${Date.now()}`,
        userId: appUser.id,
        items: items.map((item) => ({ id: item.id, name: item.product?.name || item.blend?.name || "Blend", type: item.type, quantity: item.quantity, price: itemPrice(item), details: item.blend?.items.map((blend) => `${blend.beanName} ${blend.ratio}%`).join(", ") })),
        subtotal,
        discount,
        total,
        status: "Pending",
        deliveryStatus: "Pending",
        paymentStatus: "success",
        paymentId: payment.id,
        createdAt: new Date().toISOString()
      };
      await saveOrder(order);
      await reduceStock(items.filter((item) => item.product).map((item) => ({ productId: item.product!.id, quantity: item.quantity }))).catch((error) => {
        console.warn("Order was created, but stock reduction needs admin/server permission in Firestore.", error);
      });
      const earnedPoints = Math.floor(total / 10);
      if (discount > 0) await saveRewardTransaction({ id: `reward-redeem-${Date.now()}`, userId: appUser.id, type: "redeem", points: Math.floor(discount / 25) * 100, amount: discount, createdAt: new Date().toISOString(), note: `Redeemed on ${order.id}` });
      await saveRewardTransaction({ id: `reward-${Date.now()}`, userId: appUser.id, type: "earn", points: earnedPoints, amount: total, createdAt: new Date().toISOString(), note: `Earned from ${order.id}` });
      await adjustLoyaltyPoints(appUser.id, earnedPoints - (discount > 0 ? Math.floor(discount / 25) * 100 : 0));
      clearCart();
      setResult("success");
    } else {
      setResult("failed");
    }
    setProcessing(false);
  }

  return (
    <AuthGate>
    <Section>
      <SectionHeading title="Checkout" text="Confirm delivery details, redeem loyalty, and run a simulated payment flow." />
      {!items.length && result !== "success" ? <EmptyState title="Checkout needs a cart" text="Add at least one product or blend before payment." actionHref="/products" actionLabel="Browse Products" /> : (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="luxury-card rounded-lg p-6">
            <h2 className="font-display text-3xl text-finjan-cream">Delivery details</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">{(["city", "area", "street", "building"] as const).map((field) => <input key={field} value={address[field] || ""} onChange={(event) => setAddress({ ...address, [field]: event.target.value })} placeholder={field} className="focus-ring rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream placeholder:text-finjan-cream/36" />)}</div>
            <h2 className="mt-8 font-display text-3xl text-finjan-cream">Payment</h2>
            <select value={method} onChange={(event) => setMethod(event.target.value)} className="focus-ring mt-5 w-full rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream"><option>Fake Card</option><option>Cash on Delivery Simulation</option><option>Wallet Simulation</option></select>
            <label className="mt-5 flex items-center gap-3 text-sm text-finjan-beige/76"><input type="checkbox" checked={redeem} onChange={(event) => setRedeem(event.target.checked)} className="h-5 w-5 accent-finjan-copper" /> Redeem available loyalty points</label>
            {result === "success" ? <p className="mt-6 flex items-center gap-2 rounded-md bg-finjan-green/25 p-4 text-finjan-cream"><CheckCircle2 /> Payment successful. Order created and cart cleared.</p> : null}
            {result === "failed" ? <p className="mt-6 flex items-center gap-2 rounded-md bg-red-500/15 p-4 text-red-100"><XCircle /> Payment failed. No order was created.</p> : null}
          </div>
          <aside className="luxury-card h-fit rounded-lg p-6">
            <h3 className="font-display text-2xl text-finjan-cream">Order summary</h3>
            <div className="mt-5 space-y-3">{items.map((item) => <div key={item.id} className="flex justify-between gap-3 text-sm text-finjan-beige/76"><span>{item.product?.name || item.blend?.name} x{item.quantity}</span><span>{money(itemPrice(item) * item.quantity)}</span></div>)}</div>
            <div className="mt-5 space-y-2 border-t border-finjan-copper/20 pt-5 text-sm"><p className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></p><p className="flex justify-between"><span>Loyalty discount</span><span>-{money(discount)}</span></p><p className="flex justify-between text-xl font-bold text-finjan-copper"><span>Total</span><span>{money(total)}</span></p></div>
            <Button className="mt-6 w-full" disabled={processing || !items.length} onClick={pay}>{processing ? "Processing..." : "Pay Now"}</Button>
          </aside>
        </div>
      )}
    </Section>
    </AuthGate>
  );
}
