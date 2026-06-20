import { Link } from "@tanstack/react-router";
import { siteConfig } from "@/config/site";
import { ProductGrid } from "@/components/ProductGrid";
import { SectionHeading, SectionWrapper } from "@/components/SectionWrapper";
import { Button } from "@/components/ui/button";

export function Featured() {
  const products = siteConfig.products.slice(0, 4);
  return (
    <SectionWrapper tone="muted">
      <SectionHeading
        eyebrow="This season"
        title="Loved by our community."
        subtitle="A curated edit of our most-worn shades, restocked just for you."
      />
      <ProductGrid products={products} />
      <div className="mt-12 text-center">
        <Button asChild variant="outline" size="lg" className="rounded-full">
          <Link to="/shop">View all veils</Link>
        </Button>
      </div>
    </SectionWrapper>
  );
}