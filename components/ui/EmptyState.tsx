import { Logo } from "@/components/brand/Logo";
import { Button } from "./Button";

export function EmptyState({ title, text, actionHref, actionLabel }: { title: string; text: string; actionHref?: string; actionLabel?: string }) {
  return (
    <div className="luxury-card flex flex-col items-center justify-center rounded-xl px-6 py-14 text-center">
      <Logo variant="icon" size="lg" className="mb-4 opacity-90" />
      <p className="arabic-signature mb-2 text-2xl text-finjan-copper" dir="rtl">فنجان</p>
      <h3 className="font-display text-2xl text-finjan-cream">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-finjan-beige/76">{text}</p>
      {actionHref && actionLabel ? <Button className="mt-6" href={actionHref}>{actionLabel}</Button> : null}
    </div>
  );
}
