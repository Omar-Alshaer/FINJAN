"use client";

import { doc, setDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase/config";
import { categories, products, recommendationSamples, sampleOrders, samplePayments, sampleRewards, sampleUsers } from "./data";

export async function seedFirestore() {
  if (!db || !isFirebaseConfigured) {
    localStorage.setItem("finjan-products", JSON.stringify(products));
    localStorage.setItem("finjan-users", JSON.stringify(sampleUsers));
    localStorage.setItem("finjan-orders", JSON.stringify(sampleOrders));
    localStorage.setItem("finjan-payments", JSON.stringify(samplePayments));
    localStorage.setItem("finjan-rewards", JSON.stringify(sampleRewards));
    return "Seeded local demo storage. Add Firebase env vars to seed Firestore.";
  }
  const firestore = db;

  await Promise.all([
    ...products.map((item) => setDoc(doc(firestore, "products", item.id), item)),
    ...categories.map((item) => setDoc(doc(firestore, "categories", item.id), item)),
    ...sampleUsers.map((item) => setDoc(doc(firestore, "users", item.id), item)),
    ...sampleOrders.map((item) => setDoc(doc(firestore, "orders", item.id), item)),
    ...samplePayments.map((item) => setDoc(doc(firestore, "payments", item.id), item)),
    ...sampleRewards.map((item) => setDoc(doc(firestore, "rewardTransactions", item.id), item)),
    ...recommendationSamples.map((item) => setDoc(doc(firestore, "recommendations", item.id), item))
  ]);

  return "Seeded Firestore with Finjan catalog, users, orders, payments, loyalty and recommendations.";
}
