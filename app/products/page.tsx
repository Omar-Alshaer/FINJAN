import { ProductsClient } from "./ProductsClient";
import { Section, SectionHeading } from "@/components/ui/Section";

export default function ProductsPage() {
  return (
    <Section>
      <SectionHeading title="Curated beans and brewing tools" text="Search by origin, roast, flavor, tool type, price, and popularity. Everything is priced for the Egyptian market in EGP." />
      <ProductsClient />
    </Section>
  );
}
