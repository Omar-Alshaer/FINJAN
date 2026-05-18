import { clsx } from "clsx";

export function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  return <section className={clsx("mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8", className)}>{children}</section>;
}

export function SectionHeading({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mb-8 max-w-3xl">
      <h2 className="font-display text-3xl font-semibold text-finjan-cream md:text-5xl">{title}</h2>
      {text ? <p className="mt-3 text-base leading-7 text-finjan-beige/78">{text}</p> : null}
    </div>
  );
}
