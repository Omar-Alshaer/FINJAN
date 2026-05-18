"use client";

import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, setDoc, updateDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase/config";
import { queueFirebaseWrite, withFirebaseTimeout } from "@/lib/firebase/safeFirebase";
import { products as seedProducts } from "@/lib/seed/data";
import { CatalogProduct } from "@/types";

const key = "finjan-products";

function readLocal(): CatalogProduct[] {
  if (typeof window === "undefined") return seedProducts;
  const stored = localStorage.getItem(key);
  if (!stored) {
    localStorage.setItem(key, JSON.stringify(seedProducts));
    return seedProducts;
  }
  return JSON.parse(stored) as CatalogProduct[];
}

function writeLocal(items: CatalogProduct[]) {
  if (typeof window !== "undefined") localStorage.setItem(key, JSON.stringify(items));
}

export async function getProducts(options: { fresh?: boolean } = {}): Promise<CatalogProduct[]> {
  if (!db || !isFirebaseConfigured) return readLocal();
  if (!options.fresh) return readLocal();
  try {
    const snap = await withFirebaseTimeout(getDocs(query(collection(db, "products"), orderBy("createdAt", "desc"))), "Loading products");
    const products = snap.docs.map((item) => ({ id: item.id, ...item.data() }) as CatalogProduct);
    if (products.length) writeLocal(products);
    return products.length ? products : readLocal();
  } catch (error) {
    console.warn("Using local catalog because Firestore products were slow or unavailable.", error);
    return readLocal();
  }
}

export async function getProductById(id: string): Promise<CatalogProduct | undefined> {
  const all = await getProducts();
  return all.find((product) => product.id === id || product.slug === id);
}

export async function saveProduct(product: CatalogProduct) {
  if (!db || !isFirebaseConfigured) {
    const all = readLocal();
    const next = all.some((item) => item.id === product.id) ? all.map((item) => (item.id === product.id ? product : item)) : [product, ...all];
    writeLocal(next);
    return product;
  }
  await withFirebaseTimeout(setDoc(doc(db, "products", product.id), product), "Saving product", 5000);
  return product;
}

export async function createProduct(product: CatalogProduct) {
  if (!db || !isFirebaseConfigured) return saveProduct(product);
  const ref = await withFirebaseTimeout(addDoc(collection(db, "products"), product), "Creating product", 5000);
  return { ...product, id: ref.id };
}

export async function deleteProduct(id: string) {
  if (!db || !isFirebaseConfigured) {
    writeLocal(readLocal().filter((item) => item.id !== id));
    return;
  }
  await withFirebaseTimeout(deleteDoc(doc(db, "products", id)), "Deleting product", 5000);
}

export async function reduceStock(items: { productId: string; quantity: number }[]) {
  const all = await getProducts();
  const next = all.map((product) => {
    const match = items.find((item) => item.productId === product.id);
    if (!match) return product;
    const stock = Math.max(0, product.inventory.stock - match.quantity);
    return { ...product, inventory: { ...product.inventory, stock, available: stock > 0 } } as CatalogProduct;
  });
  writeLocal(next);
  if (!db || !isFirebaseConfigured) return;
  const firestore = db;
  next.forEach((product) => {
    queueFirebaseWrite(updateDoc(doc(firestore, "products", product.id), { inventory: product.inventory }), `Updating stock for ${product.name}`);
  });
}
