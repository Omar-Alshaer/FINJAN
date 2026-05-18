"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { Section, SectionHeading } from "@/components/ui/Section";
import { useAuth } from "@/context/AuthContext";
import { getOrders } from "@/lib/repositories/orderRepository";
import { getProducts } from "@/lib/repositories/productRepository";
import { getCustomerProfile } from "@/lib/repositories/userRepository";
import { recommendProducts } from "@/lib/services/recommendationService";
import { CatalogProduct } from "@/types";

export default function RecommendationsPage() {
  const { appUser } = useAuth();
  const [items, setItems] = useState<{ product: CatalogProduct; reason: string }[]>([]);
  useEffect(() => {
    async function load() {
      const [products, orders, profile] = await Promise.all([getProducts(), appUser ? getOrders(appUser.id) : [], appUser ? getCustomerProfile(appUser.id) : undefined]);
      setItems(recommendProducts(products, profile, orders));
    }
    load();
  }, [appUser]);
  return (
    <Section>
      <SectionHeading title="Personal recommendations" text="A rule-based recommendation layer scores products by your preferences, order history, roast level, flavor profile, and popularity." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((item) => <div key={item.product.id}><ProductCard product={item.product} /><p className="mt-3 text-sm text-finjan-beige/72">{item.reason}</p></div>)}</div>
    </Section>
  );
}
