"use client";

import Link from "next/link";
import { Calculator, ClipboardList, Home, LogOut, LucideIcon, Menu, PackageSearch, ShieldCheck, ShoppingBag, SlidersHorizontal, UserRound, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/brand/Logo";
import { useAuth } from "@/context/AuthContext";

const publicLinks: [string, string, LucideIcon][] = [
  ["Home", "/", Home],
  ["Products", "/products", PackageSearch],
  ["Blend Builder", "/blend-builder", SlidersHorizontal],
  ["Brew Calculator", "/brew-calculator", Calculator]
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { items } = useCart();
  const { appUser, isAdmin, logout } = useAuth();
  const links: [string, string, LucideIcon][] = [
    ...publicLinks,
    ...(appUser ? [["Orders", "/orders", ClipboardList] as [string, string, LucideIcon]] : []),
    ...(isAdmin ? [["Admin", "/admin", ShieldCheck] as [string, string, LucideIcon]] : [])
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-finjan-copper/30 bg-[linear-gradient(90deg,rgba(13,9,6,.96),rgba(42,18,8,.94),rgba(13,9,6,.96))] shadow-coffee backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Finjan home">
          <Logo variant="full" size="md" priority className="sm:h-16 sm:w-[190px]" />
          <span className="finjan-arabic-mark hidden text-2xl sm:inline" dir="rtl">فنجان</span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map(([label, href, Icon]) => (
            <Link key={href as string} href={href as string} className="group flex min-w-[78px] flex-col items-center gap-1 rounded-md border border-transparent px-2 py-1.5 text-[11px] text-finjan-beige/72 transition hover:border-finjan-copper/25 hover:bg-finjan-cream/8 hover:text-finjan-copper">
              <Icon className="h-4 w-4 transition group-hover:-translate-y-0.5" />
              <span>{label as string}</span>
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          {appUser ? <Link href="/profile" className="rounded-md border border-finjan-copper/20 bg-finjan-cream/5 p-2 text-finjan-beige hover:bg-finjan-cream/10 hover:text-finjan-cream" aria-label="Profile"><UserRound className="h-5 w-5" /></Link> : null}
          <Link href="/cart" className="relative rounded-md border border-finjan-copper/20 bg-finjan-cream/5 p-2 text-finjan-beige hover:bg-finjan-cream/10 hover:text-finjan-cream" aria-label="Cart">
            <ShoppingBag className="h-5 w-5" />
            {items.length ? <span className="absolute -right-1 -top-1 rounded-full bg-finjan-copper px-1.5 text-xs font-bold text-finjan-ink">{items.length}</span> : null}
          </Link>
          {appUser ? <Button variant="secondary" onClick={logout}><LogOut className="h-4 w-4" />Logout</Button> : <><Button href="/login">Login</Button><Button href="/register" variant="secondary">Register</Button></>}
        </div>
        <button className="rounded-md p-2 text-finjan-cream lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open ? (
        <div className="border-t border-finjan-copper/20 bg-finjan-mahogany/95 px-4 pb-4 lg:hidden">
          {links.map(([label, href, Icon]) => <Link key={href as string} className="flex items-center gap-2 rounded-md px-3 py-3 text-finjan-cream/80" href={href as string} onClick={() => setOpen(false)}><Icon className="h-4 w-4 text-finjan-copper" />{label as string}</Link>)}
          <div className="mt-3 flex items-center gap-3 rounded-md border border-finjan-copper/20 bg-finjan-cream/5 px-3 py-2">
            <Logo variant="full" size="md" />
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button href="/cart" variant="secondary">Cart ({items.length})</Button>
            {appUser ? <><Button href="/profile" variant="secondary">Profile</Button><Button variant="ghost" onClick={logout}>Logout</Button></> : <><Button href="/login">Login</Button><Button href="/register" variant="secondary">Register</Button></>}
          </div>
        </div>
      ) : null}
    </header>
  );
}
