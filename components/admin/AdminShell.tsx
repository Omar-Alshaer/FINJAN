import { AdminNav } from "./AdminNav";
import { Logo } from "@/components/brand/Logo";
import { Section } from "@/components/ui/Section";

export function AdminShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Section>
      <div className="mb-8">
        <Logo variant="full" size="lg" className="mb-4" />
        <p className="arabic-signature text-3xl text-finjan-copper" dir="rtl">فنجان</p>
        <h1 className="font-display text-4xl text-finjan-cream">{title}</h1>
        <p className="mt-2 text-sm text-finjan-beige/72">Functional management surfaces backed by Firebase when configured, or local demo storage.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]"><AdminNav />{children}</div>
    </Section>
  );
}
