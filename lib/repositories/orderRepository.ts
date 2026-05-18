"use client";

import { collection, doc, getDocs, orderBy, query, setDoc, updateDoc, where } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase/config";
import { queueFirebaseWrite, withFirebaseTimeout } from "@/lib/firebase/safeFirebase";
import { sampleOrders, samplePayments, sampleRewards } from "@/lib/seed/data";
import { Order, OrderStatus, Payment, RewardTransaction } from "@/types";

const ordersKey = "finjan-orders";
const paymentsKey = "finjan-payments";
const rewardsKey = "finjan-rewards";

const read = <T,>(key: string, fallback: T[]) => {
  if (typeof window === "undefined") return fallback;
  const stored = localStorage.getItem(key);
  if (!stored) {
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
  return JSON.parse(stored) as T[];
};

const write = <T,>(key: string, value: T[]) => localStorage.setItem(key, JSON.stringify(value));

export async function getOrders(userId?: string): Promise<Order[]> {
  if (!db || !isFirebaseConfigured) {
    const all = read<Order>(ordersKey, sampleOrders);
    return userId ? all.filter((order) => order.userId === userId) : all;
  }
  const ordersQuery = userId
    ? query(collection(db, "orders"), where("userId", "==", userId), orderBy("createdAt", "desc"))
    : query(collection(db, "orders"), orderBy("createdAt", "desc"));
  try {
    const snap = await withFirebaseTimeout(getDocs(ordersQuery), "Loading orders");
    return snap.docs.map((item) => item.data() as Order);
  } catch (error) {
    console.warn("Using local orders because Firestore orders were slow or unavailable.", error);
    const all = read<Order>(ordersKey, sampleOrders);
    return userId ? all.filter((order) => order.userId === userId) : all;
  }
}

export async function saveOrder(order: Order) {
  if (!db || !isFirebaseConfigured) {
    write(ordersKey, [order, ...read<Order>(ordersKey, sampleOrders)]);
    return order;
  }
  queueFirebaseWrite(setDoc(doc(db, "orders", order.id), order), "Saving order");
  return order;
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  if (!db || !isFirebaseConfigured) {
    write(ordersKey, read<Order>(ordersKey, sampleOrders).map((order) => (order.id === id ? { ...order, status, deliveryStatus: status } : order)));
    return;
  }
  await withFirebaseTimeout(updateDoc(doc(db, "orders", id), { status, deliveryStatus: status }), "Updating order status");
}

export async function getPayments(userId?: string): Promise<Payment[]> {
  if (!db || !isFirebaseConfigured) {
    const all = read<Payment>(paymentsKey, samplePayments);
    return userId ? all.filter((item) => item.userId === userId) : all;
  }
  const paymentsQuery = userId ? query(collection(db, "payments"), where("userId", "==", userId)) : query(collection(db, "payments"));
  try {
    const snap = await withFirebaseTimeout(getDocs(paymentsQuery), "Loading payments");
    return snap.docs.map((item) => item.data() as Payment);
  } catch (error) {
    console.warn("Using local payments because Firestore payments were slow or unavailable.", error);
    const all = read<Payment>(paymentsKey, samplePayments);
    return userId ? all.filter((item) => item.userId === userId) : all;
  }
}

export async function savePayment(payment: Payment) {
  if (!db || !isFirebaseConfigured) {
    write(paymentsKey, [payment, ...read<Payment>(paymentsKey, samplePayments)]);
    return payment;
  }
  queueFirebaseWrite(setDoc(doc(db, "payments", payment.id), payment), "Saving payment");
  return payment;
}

export async function getRewardTransactions(userId?: string): Promise<RewardTransaction[]> {
  if (!db || !isFirebaseConfigured) {
    const all = read<RewardTransaction>(rewardsKey, sampleRewards);
    return userId ? all.filter((item) => item.userId === userId) : all;
  }
  const rewardsQuery = userId ? query(collection(db, "rewardTransactions"), where("userId", "==", userId)) : query(collection(db, "rewardTransactions"));
  try {
    const snap = await withFirebaseTimeout(getDocs(rewardsQuery), "Loading rewards");
    return snap.docs.map((item) => item.data() as RewardTransaction);
  } catch (error) {
    console.warn("Using local rewards because Firestore rewards were slow or unavailable.", error);
    const all = read<RewardTransaction>(rewardsKey, sampleRewards);
    return userId ? all.filter((item) => item.userId === userId) : all;
  }
}

export async function saveRewardTransaction(reward: RewardTransaction) {
  if (!db || !isFirebaseConfigured) {
    write(rewardsKey, [reward, ...read<RewardTransaction>(rewardsKey, sampleRewards)]);
    return reward;
  }
  queueFirebaseWrite(setDoc(doc(db, "rewardTransactions", reward.id), reward), "Saving reward transaction");
  return reward;
}
