import { clsx } from "clsx";
import Link from "next/link";
import { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
};

const styles = {
  primary: "bg-finjan-copper text-finjan-ink shadow-copper hover:bg-finjan-warm",
  secondary: "border border-finjan-copper/45 bg-finjan-cream/7 text-finjan-cream hover:bg-finjan-copper/15 hover:text-finjan-copper",
  ghost: "text-finjan-beige hover:text-finjan-cream hover:bg-finjan-cream/8"
};

export function Button({ href, variant = "primary", className, children, ...props }: Props) {
  const classes = clsx("focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition duration-200", styles[variant], className);
  if (href) return <Link className={classes} href={href}>{children}</Link>;
  return <button className={classes} {...props}>{children}</button>;
}
