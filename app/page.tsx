"use client";

import Image from "next/image";
import { ArrowRight, Award, Coffee, Gem, LucideIcon, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getProducts } from "@/lib/repositories/productRepository";
import { CatalogProduct } from "@/types";

export default function HomePage() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  useEffect(() => { getProducts().then(setProducts); }, []);
  const featured = products.filter((item) => item.kind === "coffee").slice(0, 3);
  const tools = products.filter((item) => item.kind === "tool").slice(0, 3);

  return (
    <>
      <section className="arabic-frame relative overflow-hidden border-b border-finjan-copper/25">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(184,115,51,.24),transparent_28rem)]" />
        <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_.9fr] lg:px-8">
          <div className="relative z-10">
            <h1 className="font-display text-5xl font-semibold leading-[1.02] text-finjan-cream md:text-7xl">Finjan Smart Coffee Beans & Brewing Tools</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-finjan-beige/78">A premium Egyptian coffee platform for discovering rare beans, building custom blends, earning loyalty points, and tracking every delivery from roast to doorstep.</p>
            <p className="mt-5 font-display text-3xl text-finjan-copper" dir="rtl">جان... كل Bean حكايته</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/products">Shop the Collection <ArrowRight className="h-4 w-4" /></Button>
              <Button href="/blend-builder" variant="secondary">Create a Blend</Button>
            </div>
          </div>
          <div className="relative z-10">
            <div className="luxury-card relative overflow-hidden rounded-lg p-3">
              <Image src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=80" alt="Premium coffee beans" width={900} height={900} className="aspect-square rounded-md object-cover" priority />
              <div className="absolute bottom-7 left-7 right-7 rounded-lg border border-finjan-copper/35 bg-finjan-ink/78 p-5 shadow-coffee backdrop-blur">
                <p className="text-sm uppercase tracking-[0.2em] text-finjan-copper">Smart Beans, Perfect Brew</p>
                <p className="mt-2 text-sm leading-6 text-finjan-beige/78">Recommendations, ratios, grind guidance, and Egyptian delivery in one polished ritual.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading title="Featured coffee beans" text="High-character lots selected for espresso, Arabic coffee, and slow filter brewing." />
        <div className="grid gap-6 md:grid-cols-3">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </Section>

      <Section className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div className="luxury-card rounded-lg p-6">
          <SectionHeading title="Tools for precise rituals" text="From copper pour-over sets to moka pots and scales, Finjan pairs beans with brewing hardware that fits Egyptian homes." />
          <Button href="/brew-calculator" variant="secondary">Open Brew Calculator</Button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">{tools.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {([
            [Gem, "Custom blend atelier", "Select two or more beans, tune exact ratios, validate 100%, and add the blend as its own cart item."],
            [Award, "Loyalty that compounds", "Earn points after successful checkout and redeem them for EGP discounts."],
            [Truck, "Fake delivery tracking", "Follow Pending, Preparing, Out for Delivery, and Delivered states from the orders page."]
          ] as [LucideIcon, string, string][]).map(([Icon, title, text]) => (
            <div key={String(title)} className="luxury-card rounded-lg p-6 transition duration-300 hover:-translate-y-1 hover:border-finjan-copper/70">
              <Icon className="mb-5 h-8 w-8 text-finjan-copper" />
              <h3 className="font-display text-2xl text-finjan-cream">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-finjan-beige/72">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="luxury-card grid gap-8 rounded-lg p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <Coffee className="mb-5 h-9 w-9 text-finjan-copper" />
            <h2 className="font-display text-4xl text-finjan-cream">Recommendations tuned to your taste</h2>
            <p className="mt-3 max-w-2xl text-finjan-beige/78">Rule-based recommendations combine preferences, previous purchases, roast levels, origins, and flavor notes.</p>
          </div>
          <Button href="/recommendations">View Recommendations</Button>
        </div>
      </Section>
    </>
  );
}
