import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { siteConfig } from "@/config/site";
import { ProductGrid } from "@/components/ProductGrid";
import { cn } from "@/lib/utils";

type Search = { category?: string };

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: `Shop · ${siteConfig.brand.name}` },
      { name: "description", content: "Browse our full collection of premium hijabs in silk, chiffon, modal and satin." },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): Search => ({
    category: typeof search.category === "string" ? search.category : undefined,
  }),
  component: Shop,
});

function Shop() {
  const { category } = Route.useSearch();
  const products = useMemo(
    () =>
      category
        ? siteConfig.products.filter((p) => p.category === category)
        : siteConfig.products,
    [category],
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-20">
      <div className="mb-10 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">The collection</p>
        <h1 className="text-4xl font-display sm:text-5xl">All veils</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {products.length} {products.length === 1 ? "piece" : "pieces"}
        </p>
      </div>

      <div className="mb-10 flex flex-wrap justify-center gap-2">
        <Link
          to="/shop"
          className={cn(
            "rounded-full border border-border px-4 py-2 text-xs uppercase tracking-widest transition",
            !category ? "border-accent bg-accent text-accent-foreground" : "hover:border-accent",
          )}
        >
          All
        </Link>
        {siteConfig.categories.map((c) => (
          <Link
            key={c.slug}
            to="/shop"
            search={{ category: c.slug }}
            className={cn(
              "rounded-full border border-border px-4 py-2 text-xs uppercase tracking-widest transition",
              category === c.slug
                ? "border-accent bg-accent text-accent-foreground"
                : "hover:border-accent",
            )}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <ProductGrid products={products} />
    </div>
  );
}