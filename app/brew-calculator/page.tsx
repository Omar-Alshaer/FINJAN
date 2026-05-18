"use client";

import { useMemo, useState } from "react";
import { Section, SectionHeading } from "@/components/ui/Section";

const methods = { "V60 Pour Over": 16, "French Press": 15, "Moka Pot": 10, "Espresso": 2, "Turkish Coffee": 9 };

export default function BrewCalculatorPage() {
  const [method, setMethod] = useState<keyof typeof methods>("V60 Pour Over");
  const [coffee, setCoffee] = useState(18);
  const [ratio, setRatio] = useState(methods[method]);
  const water = useMemo(() => coffee * ratio, [coffee, ratio]);
  return (
    <Section>
      <SectionHeading title="Brew Calculator" text="Calculate a clean coffee-to-water recipe for your preferred method." />
      <div className="luxury-card grid gap-8 rounded-lg p-6 lg:grid-cols-2">
        <div className="grid gap-4">
          <select value={method} onChange={(event) => { const next = event.target.value as keyof typeof methods; setMethod(next); setRatio(methods[next]); }} className="focus-ring rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream">{Object.keys(methods).map((item) => <option key={item}>{item}</option>)}</select>
          <label className="text-sm text-finjan-cream/70">Coffee amount (g)<input type="number" value={coffee} onChange={(event) => setCoffee(Number(event.target.value))} className="focus-ring mt-2 w-full rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream" /></label>
          <label className="text-sm text-finjan-cream/70">Water ratio<input type="number" value={ratio} onChange={(event) => setRatio(Number(event.target.value))} className="focus-ring mt-2 w-full rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream" /></label>
        </div>
        <div className="rounded-lg border border-finjan-copper/35 bg-finjan-cream p-6 text-finjan-ink shadow-copper">
          <p className="text-sm uppercase tracking-[0.18em] text-finjan-coffee">Recommended water</p>
          <p className="mt-2 font-display text-6xl">{water}g</p>
          <p className="mt-5 text-lg font-semibold">Coffee-to-water ratio 1:{ratio}</p>
          <p className="mt-3 leading-7 text-finjan-dark/76">For {method}, start with {coffee}g coffee and {water}g water. Adjust grind finer for sour cups and coarser for bitterness.</p>
        </div>
      </div>
    </Section>
  );
}
