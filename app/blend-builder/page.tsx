"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { useCart } from "@/context/CartContext";
import { getProducts } from "@/lib/repositories/productRepository";
import { buildBlend, validateBlend } from "@/lib/services/blendService";
import { money } from "@/lib/services/cartService";
import { grindTypes } from "@/lib/seed/data";
import { CoffeeBean } from "@/types";

export default function BlendBuilderPage() {
  const { addBlend } = useCart();
  const [beans, setBeans] = useState<CoffeeBean[]>([]);
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [grindType, setGrindType] = useState("Whole Bean");
  const [message, setMessage] = useState("");
  useEffect(() => { getProducts().then((items) => setBeans(items.filter((item): item is CoffeeBean => item.kind === "coffee"))); }, []);
  const blend = useMemo(() => buildBlend("Finjan Signature Blend", beans, selected, grindType), [beans, selected, grindType]);
  const error = validateBlend(blend.items);

  return (
    <Section>
      <SectionHeading title="Custom Blend Builder" text="Select two or more beans, set each ratio, validate the total at 100%, and add a special blend item to the cart." />
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-4 md:grid-cols-2">
          {beans.map((bean) => (
            <label key={bean.id} className="luxury-card rounded-lg p-5">
              <div className="flex items-start justify-between gap-4">
                <div><h3 className="font-display text-xl text-finjan-cream">{bean.name}</h3><p className="mt-1 text-sm text-finjan-beige/72">{bean.origin} · {bean.roastLevel} · {money(bean.price)}</p></div>
                <input type="checkbox" checked={selected[bean.id] !== undefined} onChange={(event) => setSelected((value) => event.target.checked ? { ...value, [bean.id]: 50 } : Object.fromEntries(Object.entries(value).filter(([id]) => id !== bean.id)))} className="mt-1 h-5 w-5 accent-finjan-copper" />
              </div>
              {selected[bean.id] !== undefined ? <input type="number" min={0} max={100} value={selected[bean.id]} onChange={(event) => setSelected((value) => ({ ...value, [bean.id]: Number(event.target.value) }))} className="focus-ring mt-4 w-full rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream" /> : null}
            </label>
          ))}
        </div>
        <aside className="luxury-card h-fit rounded-lg p-6">
          <h2 className="font-display text-3xl text-finjan-cream">Blend summary</h2>
          <select value={grindType} onChange={(event) => setGrindType(event.target.value)} className="focus-ring mt-5 w-full rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream">
            {grindTypes.map((item) => <option key={item}>{item}</option>)}
          </select>
          <div className="mt-5 space-y-3">{blend.items.map((item) => <div className="flex justify-between text-sm text-finjan-beige/78" key={item.beanId}><span>{item.beanName}</span><span>{item.ratio}%</span></div>)}</div>
          <div className="mt-6 border-t border-finjan-copper/25 pt-5"><p className="text-sm text-finjan-beige/72">Calculated price</p><p className="text-3xl font-bold text-finjan-copper">{money(blend.totalPrice)}</p></div>
          {error ? <p className="mt-4 rounded-md border border-red-300/20 bg-red-500/12 p-3 text-sm text-red-100">{error}</p> : <p className="mt-4 rounded-md border border-finjan-green/40 bg-finjan-green/20 p-3 text-sm text-finjan-cream">Ratio is perfect. This blend is ready.</p>}
          <Button className="mt-5 w-full" disabled={Boolean(error)} onClick={() => { addBlend(blend); setMessage("Custom blend added to cart."); }}>Add Blend to Cart</Button>
          {message ? <p className="mt-3 text-sm text-finjan-copper">{message}</p> : null}
        </aside>
      </div>
    </Section>
  );
}
