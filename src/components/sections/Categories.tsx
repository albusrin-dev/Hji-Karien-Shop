import { Link } from "@tanstack/react-router";
import { siteConfig } from "@/config/site";
import { SectionHeading, SectionWrapper } from "@/components/SectionWrapper";

export function Categories() {
  return (
    <SectionWrapper>
      <SectionHeading eyebrow="Shop by fabric" title="Find your feel." />
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
        {siteConfig.categories.map((c) => (
          <Link
            key={c.slug}
            to="/shop"
            search={{ category: c.slug } as never}
            className="group rounded-2xl border border-border bg-card p-6 text-center transition hover:border-accent hover:shadow-sm"
          >
            <p className="font-display text-2xl">{c.name}</p>
            <p className="mt-1 text-xs text-muted-foreground">{c.description}</p>
          </Link>
        ))}
      </div>
    </SectionWrapper>
  );
}