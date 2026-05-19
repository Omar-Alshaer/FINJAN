"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Sparkles, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { money } from "@/lib/services/cartService";
import { CatalogProduct } from "@/types";

export function ProductCard({ product }: { product: CatalogProduct }) {
  const { addProduct } = useCart();
  return (
    <article className="group luxury-card overflow-hidden rounded-xl transition duration-300 hover:-translate-y-1 hover:border-finjan-copper/70 hover:shadow-copper">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_50%_0%,rgba(184,115,51,.18),transparent_42%),linear-gradient(135deg,#24170f,#0d0906)]">
          <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-finjan-ink/88 via-finjan-ink/8 to-transparent" />
          <span className="absolute left-4 top-4 rounded-md border border-finjan-copper/50 bg-finjan-ivory/92 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-finjan-mahogany shadow-coffee">
            {product.newest ? "New" : product.kind === "coffee" ? product.roastLevel : product.toolType}
          </span>
          <span className="arabic-signature absolute bottom-4 right-4 text-xl text-finjan-cream drop-shadow" dir="rtl">فنجان</span>
        </div>
      </Link>
      <div className="p-4">
        <div className="mb-2 flex items-start justify-between gap-4">
          <Link href={`/products/${product.id}`} className="font-display text-xl font-semibold leading-tight text-finjan-cream transition hover:text-finjan-copper">{product.name}</Link>
          <span className="shrink-0 text-sm font-bold text-finjan-copper">{money(product.price)}</span>
        </div>
        <p className="line-clamp-2 text-sm leading-6 text-finjan-beige/68">{product.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {(product.kind === "coffee" ? [product.origin, ...product.flavorProfiles.slice(0, 2)] : [product.toolType, product.material || "Barista"]).map((tag) => (
            <span key={tag} className="rounded-sm border border-finjan-copper/20 bg-finjan-ivory/8 px-2.5 py-1 text-xs text-finjan-beige/78">{tag}</span>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-finjan-copper"><Star className="h-3.5 w-3.5 fill-current" /> {(product.popularity / 20).toFixed(1)}</span>
          <button onClick={() => addProduct(product)} className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-finjan-ivory to-finjan-parchment px-4 py-2.5 text-sm font-black text-finjan-mahogany shadow-copper transition hover:brightness-110">
            {product.inventory.available ? <ShoppingBag className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
            {product.inventory.available ? "Add to Cart" : "Join Waitlist"}
          </button>
        </div>
      </div>
    </article>
  );
}
