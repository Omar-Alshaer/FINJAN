import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

const links = [
  ["Overview", "/admin"],
  ["Products", "/admin/products"],
  ["Orders", "/admin/orders"],
  ["Users", "/admin/users"],
  ["Payments", "/admin/payments"],
  ["Loyalty", "/admin/loyalty"]
];

export function AdminNav() {
  return (
    <aside className="luxury-card h-fit rounded-xl p-4">
      <div className="mb-4 flex items-center gap-3 px-2">
        <Logo variant="icon" size="sm" />
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-finjan-copper">Admin</p>
          <p className="arabic-signature text-lg text-finjan-cream" dir="rtl">فنجان</p>
        </div>
      </div>
      {links.map(([label, href]) => <Link key={href} href={href} className="block rounded-md border border-transparent px-3 py-2 text-sm text-finjan-beige/75 transition hover:border-finjan-copper/25 hover:bg-finjan-copper/12 hover:text-finjan-copper">{label}</Link>)}
    </aside>
  );
}
