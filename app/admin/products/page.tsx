"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { AdminShell } from "@/components/admin/AdminShell";
import { deleteProduct, getProducts, saveProduct } from "@/lib/repositories/productRepository";
import { money } from "@/lib/services/cartService";
import { CatalogProduct } from "@/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [editing, setEditing] = useState<CatalogProduct | null>(null);
  useEffect(() => { getProducts({ fresh: true }).then(setProducts); }, []);
  async function save() { if (!editing) return; await saveProduct(editing); setProducts(await getProducts({ fresh: true })); setEditing(null); }
  function startNew() {
    const base = products[0];
    if (!base) return;
    setEditing({
      ...base,
      id: `product-${Date.now()}`,
      slug: `new-finjan-product-${Date.now()}`,
      name: "New Finjan Product",
      price: 250,
      inventory: { stock: 10, available: true, lowStockThreshold: 4 },
      newest: true,
      createdAt: new Date().toISOString()
    });
  }
  return (
    <AdminShell title="Product management">
      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <div className="luxury-card overflow-hidden rounded-lg"><table className="w-full text-left text-sm"><thead className="bg-finjan-cream/10 text-finjan-copper"><tr><th className="p-3">Product</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead><tbody>{products.map((product) => <tr key={product.id} className="border-t border-finjan-copper/15 text-finjan-beige/82 transition hover:bg-finjan-cream/5"><td className="p-3 text-finjan-cream">{product.name}</td><td>{money(product.price)}</td><td>{product.inventory.stock}</td><td className="space-x-2"><button className="text-finjan-copper" onClick={() => setEditing(product)}>Edit</button><button className="text-red-200" onClick={async () => { await deleteProduct(product.id); setProducts(await getProducts({ fresh: true })); }}>Delete</button></td></tr>)}</tbody></table></div>
        <div className="luxury-card rounded-lg p-5"><div className="flex items-center justify-between gap-3"><h2 className="font-display text-2xl text-finjan-cream">{editing ? "Edit product" : "Add product"}</h2><Button variant="secondary" onClick={startNew}>New</Button></div><ProductForm product={editing || products[0]} onChange={setEditing} /><Button className="mt-5 w-full" onClick={save} disabled={!editing}>Save Product</Button></div>
      </div>
    </AdminShell>
  );
}

function ProductForm({ product, onChange }: { product?: CatalogProduct; onChange: (product: CatalogProduct) => void }) {
  if (!product) return <p className="text-sm text-finjan-cream/60">Seed products first.</p>;
  return <div className="mt-4 grid gap-3">{(["name", "price", "category"] as const).map((field) => <input key={field} value={String(product[field])} onChange={(event) => onChange({ ...product, [field]: field === "price" ? Number(event.target.value) : event.target.value })} className="focus-ring rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream" />)}<input value={product.inventory.stock} onChange={(event) => onChange({ ...product, inventory: { ...product.inventory, stock: Number(event.target.value), available: Number(event.target.value) > 0 } })} className="focus-ring rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream" /><textarea value={product.description} onChange={(event) => onChange({ ...product, description: event.target.value })} className="focus-ring min-h-28 rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream" /></div>;
}
