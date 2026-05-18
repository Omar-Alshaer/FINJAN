"use client";

import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { useCart } from "@/context/CartContext";
import { getProductById, getProducts } from "@/lib/repositories/productRepository";
import { money } from "@/lib/services/cartService";
import { CatalogProduct } from "@/types";

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { addProduct } = useCart();
  const [product, setProduct] = useState<CatalogProduct | null>(null);
  const [related, setRelated] = useState<CatalogProduct[]>([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    Promise.all([getProductById(id), getProducts()]).then(([found, all]) => {
      if (!found) return;
      setProduct(found);
      setRelated(all.filter((item) => item.id !== found.id && (item.kind === found.kind || item.category === found.category)).slice(0, 3));
    });
  }, [id]);

  if (product === undefined) notFound();
  if (!product) return <Section><p className="text-finjan-cream/70">Loading product...</p></Section>;

  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[1fr_.9fr]">
        <div className="luxury-card overflow-hidden rounded-lg p-4">
          <div className="relative aspect-square overflow-hidden rounded-md">
            <Image src={product.image} alt={product.name} fill className="object-cover" />
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-finjan-copper">{product.kind === "coffee" ? "Coffee Bean" : "Brewing Tool"}</p>
          <h1 className="font-display text-5xl text-finjan-cream">{product.name}</h1>
          <p className="mt-5 text-lg leading-8 text-finjan-beige/78">{product.description}</p>
          <p className="mt-6 text-3xl font-bold text-finjan-copper">{money(product.price)}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {(product.kind === "coffee"
              ? [["Origin", product.origin], ["Roast", product.roastLevel], ["Flavor", product.flavorProfiles.join(", ")], ["Grind", product.grindTypes.join(", ")]]
              : [["Tool Type", product.toolType], ["Material", product.material || "Premium"], ["Stock", `${product.inventory.stock} available`], ["Category", product.category]]
            ).map(([label, value]) => <div key={label} className="rounded-md border border-finjan-copper/25 bg-finjan-cream/7 p-4"><p className="text-xs uppercase tracking-[0.16em] text-finjan-copper">{label}</p><p className="mt-1 text-sm text-finjan-beige/80">{value}</p></div>)}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <input type="number" min={1} max={product.inventory.stock} value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} className="focus-ring h-11 w-24 rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 text-finjan-cream" />
            <Button onClick={() => addProduct(product, quantity)}>Add to Cart</Button>
            <Button href="/blend-builder" variant="secondary">Use in Blend</Button>
          </div>
        </div>
      </div>
      <div className="mt-16">
        <h2 className="mb-6 font-display text-3xl text-finjan-cream">Recommended with this</h2>
        <div className="grid gap-6 md:grid-cols-3">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div>
      </div>
    </Section>
  );
}
