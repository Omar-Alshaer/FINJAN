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
    <aside className="luxury-card h-fit rounded-lg p-4">
      <div className="mb-4 flex items-center gap-3 px-2">
        <Logo variant="icon" size="sm" />
        <p className="text-xs uppercase tracking-[0.18em] text-finjan-copper">Admin</p>
      </div>
      {links.map(([label, href]) => <Link key={href} href={href} className="block rounded-md px-3 py-2 text-sm text-finjan-beige/75 transition hover:bg-finjan-copper/12 hover:text-finjan-copper">{label}</Link>)}
    </aside>
  );
}
