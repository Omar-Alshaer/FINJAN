"use client";

import { useEffect, useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProductCard } from "@/components/product/ProductCard";
import { Filters, ProductFilters } from "@/components/product/ProductFilters";
import { getProducts } from "@/lib/repositories/productRepository";
import { CatalogProduct } from "@/types";

const initialFilters: Filters = { q: "", category: "", origin: "", roast: "", flavor: "", toolType: "", sort: "popular", maxPrice: 3500 };

export function ProductsClient() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(initialFilters);

  useEffect(() => {
    getProducts().then(setProducts).finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = filters.q.toLowerCase();
    return products
      .filter((product) => !q || `${product.name} ${product.description} ${product.tags.join(" ")}`.toLowerCase().includes(q))
      .filter((product) => !filters.category || product.kind === filters.category)
      .filter((product) => !filters.origin || (product.kind === "coffee" && product.origin === filters.origin))
      .filter((product) => !filters.roast || (product.kind === "coffee" && product.roastLevel === filters.roast))
      .filter((product) => !filters.flavor || (product.kind === "coffee" && product.flavorProfiles.includes(filters.flavor)))
      .filter((product) => !filters.toolType || (product.kind === "tool" && product.toolType === filters.toolType))
      .filter((product) => product.price <= filters.maxPrice)
      .sort((a, b) => filters.sort === "price-asc" ? a.price - b.price : filters.sort === "price-desc" ? b.price - a.price : filters.sort === "newest" ? Number(b.newest) - Number(a.newest) : b.popularity - a.popularity);
  }, [products, filters]);

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <ProductFilters filters={filters} setFilters={setFilters} />
      <div>
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="text-sm text-finjan-beige/70">{loading ? "Loading catalog..." : `${filtered.length} curated products`}</p>
        </div>
        {filtered.length ? <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <EmptyState title="No matching ritual yet" text="Adjust the filters to reveal more beans, tools, and brewing possibilities." />}
      </div>
    </div>
  );
}
