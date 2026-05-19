"use client";

import { Search } from "lucide-react";
import { flavorProfiles, origins, roastLevels } from "@/lib/seed/data";

export type Filters = {
  q: string;
  category: string;
  origin: string;
  roast: string;
  flavor: string;
  toolType: string;
  sort: string;
  maxPrice: number;
};

export function ProductFilters({ filters, setFilters }: { filters: Filters; setFilters: (filters: Filters) => void }) {
  const update = (key: keyof Filters, value: string | number) => setFilters({ ...filters, [key]: value });
  const selectClass = "focus-ring rounded-md border border-finjan-copper/35 bg-finjan-ink/80 px-3 py-3 text-sm font-medium text-finjan-cream";
  return (
    <aside className="luxury-card rounded-xl p-5 lg:sticky lg:top-24">
      <p className="arabic-signature mb-1 text-xl text-finjan-copper" dir="rtl">فنجان</p>
      <h3 className="mb-4 font-display text-2xl text-finjan-cream">Refine your ritual</h3>
      <div className="relative">
        <Search className="absolute left-3 top-3.5 h-4 w-4 text-finjan-copper" />
        <input value={filters.q} onChange={(event) => update("q", event.target.value)} placeholder="Search beans or tools" className="focus-ring w-full rounded-md border border-finjan-copper/25 bg-finjan-ink/80 py-3 pl-10 pr-3 text-sm text-finjan-cream placeholder:text-finjan-cream/38" />
      </div>
      <div className="mt-4 grid gap-3">
        <select className={selectClass} value={filters.category} onChange={(event) => update("category", event.target.value)}>
          <option value="">All categories</option><option value="coffee">Coffee beans</option><option value="tool">Brewing tools</option>
        </select>
        <select className={selectClass} value={filters.origin} onChange={(event) => update("origin", event.target.value)}>
          <option value="">Any origin</option>{origins.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select className={selectClass} value={filters.roast} onChange={(event) => update("roast", event.target.value)}>
          <option value="">Any roast</option>{roastLevels.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select className={selectClass} value={filters.flavor} onChange={(event) => update("flavor", event.target.value)}>
          <option value="">Any flavor</option>{flavorProfiles.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select className={selectClass} value={filters.toolType} onChange={(event) => update("toolType", event.target.value)}>
          <option value="">Any tool type</option>{["Pour Over", "Grinder", "Moka Pot", "Scale", "French Press"].map((item) => <option key={item}>{item}</option>)}
        </select>
        <select className={selectClass} value={filters.sort} onChange={(event) => update("sort", event.target.value)}>
          <option value="popular">Most popular</option><option value="newest">Newest</option><option value="price-asc">Price low to high</option><option value="price-desc">Price high to low</option>
        </select>
        <label className="text-sm text-finjan-cream/72">
          Max price: {filters.maxPrice} EGP
          <input type="range" min="250" max="3500" step="50" value={filters.maxPrice} onChange={(event) => update("maxPrice", Number(event.target.value))} className="mt-3 w-full accent-finjan-copper" />
        </label>
      </div>
    </aside>
  );
}
