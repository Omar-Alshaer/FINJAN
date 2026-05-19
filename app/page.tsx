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
      <section className="arabic-frame heritage-edge relative overflow-hidden border-b border-finjan-copper/30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(184,115,51,.24),transparent_28rem)]" />
        <div className="absolute left-8 top-20 hidden h-28 w-28 rotate-45 border-[18px] border-finjan-copper/25 lg:block" />
        <div className="absolute bottom-24 right-12 hidden font-arabic text-8xl font-black text-finjan-copper/10 lg:block" dir="rtl">فنجان</div>
        <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl min-w-0 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_.9fr] lg:px-8">
          <div className="relative z-10 min-w-0">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-finjan-copper/35 bg-finjan-cream/8 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-finjan-copper">
              <span className="finjan-arabic-mark text-base" dir="rtl">فنجان</span>
              <span>Egyptian Coffee Atelier</span>
            </div>
            <h1 className="max-w-full break-words font-display text-3xl font-semibold leading-[1.08] text-finjan-cream sm:max-w-3xl sm:text-5xl md:text-7xl">Finjan Smart Coffee Beans & Brewing Tools</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-finjan-beige/78">A premium Egyptian coffee platform for discovering rare beans, building custom blends, earning loyalty points, and tracking every delivery from roast to doorstep.</p>
            <div className="mt-6 max-w-full overflow-hidden rounded-lg border border-finjan-copper/35 bg-finjan-mahogany/72 p-5 shadow-coffee backdrop-blur sm:max-w-xl">
              <p className="arabic-signature text-2xl text-finjan-copper sm:text-3xl md:text-4xl" dir="rtl">كل رشفة قصة...</p>
              <p className="arabic-signature mt-1 text-xl text-finjan-cream sm:text-2xl md:text-3xl" dir="rtl">و كل <span dir="ltr">Bean</span> حكايتة</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/products">Shop the Collection <ArrowRight className="h-4 w-4" /></Button>
              <Button href="/blend-builder" variant="secondary">Create a Blend</Button>
            </div>
          </div>
          <div className="relative z-10 min-w-0">
            <div className="heritage-panel relative overflow-hidden rounded-xl p-4">
              <div className="absolute -right-8 -top-8 font-arabic text-8xl font-black text-finjan-dark/10" dir="rtl">فنجان</div>
              <div className="relative overflow-hidden rounded-lg border border-finjan-dark/20 bg-finjan-mahogany p-2">
                <Image src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=80" alt="Premium coffee beans" width={900} height={900} className="aspect-square rounded-md object-cover" priority />
                <div className="absolute inset-2 rounded-md bg-gradient-to-t from-finjan-mahogany/82 via-transparent to-transparent" />
              </div>
              <div className="relative mt-4 grid gap-3 rounded-lg border border-finjan-dark/15 bg-finjan-ivory/82 p-5 text-finjan-mahogany shadow-coffee backdrop-blur sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-finjan-bronze">Smart Beans, Perfect Brew</p>
                  <p className="mt-2 text-sm leading-6 text-finjan-dark/78">Recommendations, ratios, grind guidance, and Egyptian delivery in one polished ritual.</p>
                </div>
                <p className="arabic-signature text-2xl text-finjan-dark" dir="rtl">فنجان</p>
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
