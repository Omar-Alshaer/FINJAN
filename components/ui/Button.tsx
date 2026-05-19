import { clsx } from "clsx";
import Link from "next/link";
import { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
};

const styles = {
  primary: "bg-gradient-to-r from-finjan-copper to-finjan-warm text-finjan-mahogany shadow-copper hover:brightness-110",
  secondary: "border border-finjan-copper/50 bg-finjan-cream/9 text-finjan-cream shadow-[inset_0_1px_0_rgba(245,240,225,0.08)] hover:bg-finjan-copper/16 hover:text-finjan-copper",
  ghost: "text-finjan-beige hover:text-finjan-cream hover:bg-finjan-cream/8"
};

export function Button({ href, variant = "primary", className, children, ...props }: Props) {
  const classes = clsx("focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-xs font-black uppercase tracking-[0.1em] transition duration-200", styles[variant], className);
  if (href) return <Link className={classes} href={href}>{children}</Link>;
  return <button className={classes} {...props}>{children}</button>;
}
