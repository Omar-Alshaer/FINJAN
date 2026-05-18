"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { useAuth } from "@/context/AuthContext";

export function Footer() {
  const { isAdmin } = useAuth();
  return (
    <footer className="border-t border-finjan-copper/25 bg-finjan-ink/85">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr] lg:px-8">
        <div>
          <Logo variant="full" size="lg" className="mb-4 opacity-90" />
          <p className="max-w-md text-sm leading-6 text-finjan-beige/76">Smart Beans, Perfect Brew. Premium coffee beans and brewing tools for Egypt's home baristas and coffee lovers.</p>
          <p className="mt-4 font-display text-xl text-finjan-copper" dir="rtl">كل رشفة قصة</p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-finjan-copper">Explore</h3>
          {["Products", "Blend Builder", "Brew Calculator", "Recommendations"].map((item) => <Link className="block py-1.5 text-sm text-finjan-cream/70 hover:text-finjan-cream" key={item} href={`/${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</Link>)}
        </div>
        {isAdmin ? (
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-finjan-copper">Admin</h3>
            {["Dashboard", "Products", "Orders", "Payments"].map((item) => <Link className="block py-1.5 text-sm text-finjan-cream/70 hover:text-finjan-cream" key={item} href={item === "Dashboard" ? "/admin" : `/admin/${item.toLowerCase()}`}>{item}</Link>)}
          </div>
        ) : null}
      </div>
    </footer>
  );
}
