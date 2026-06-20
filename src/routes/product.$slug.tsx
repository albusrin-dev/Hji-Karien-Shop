import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Heart, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig, type Product } from "@/config/site";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = siteConfig.products.find((p) => p.slug === params.slug) as
      | Product
      | undefined;
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.product.name} · ${siteConfig.brand.name}` },
            { name: "description", content: loaderData.product.description },
            { property: "og:title", content: loaderData.product.name },
            { property: "og:description", content: loaderData.product.description },
            { property: "og:image", content: loaderData.product.images[0] },
          ],
        }
      : {},
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <h1 className="text-3xl font-display">Veil not found</h1>
      <p className="mt-2 text-muted-foreground">This piece may have sold out.</p>
      <Button asChild className="mt-6"><Link to="/shop">Back to shop</Link></Button>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <p className="text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const [variant, setVariant] = useState(product.variants[0].name);
  const [qty, setQty] = useState(1);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16">
      <Link to="/shop" className="mb-6 inline-block text-xs uppercase tracking-widest text-muted-foreground hover:text-accent">
        ← Back to shop
      </Link>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-muted">
          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-accent">{product.category}</p>
          <h1 className="mt-3 text-3xl font-display sm:text-4xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3 text-sm">
            <span className="text-yellow-600">{"★".repeat(Math.round(product.rating))}</span>
            <span className="text-muted-foreground">{product.rating} ({product.reviews} reviews)</span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-2xl font-medium">{formatPrice(product.price)}</span>
            {product.compareAt && (
              <span className="text-base text-muted-foreground line-through">
                {formatPrice(product.compareAt)}
              </span>
            )}
          </div>

          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <div className="mt-8">
            <p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Colour · <span className="text-foreground">{variant}</span>
            </p>
            <div className="flex gap-3">
              {product.variants.map((v: { name: string; hex: string }) => (
                <button
                  key={v.name}
                  onClick={() => setVariant(v.name)}
                  aria-label={v.name}
                  className={cn(
                    "h-10 w-10 rounded-full border-2 transition",
                    variant === v.name ? "border-accent" : "border-border",
                  )}
                  style={{ background: v.hex }}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-border">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-11 w-11 place-items-center" aria-label="Decrease">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="grid h-11 w-11 place-items-center" aria-label="Increase">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <Button
              size="lg"
              className="flex-1 rounded-full"
              onClick={() => add({ productId: product.id, variant, quantity: qty })}
            >
              Add to bag · {formatPrice(product.price * qty)}
            </Button>
            <Button size="lg" variant="outline" className="rounded-full" aria-label="Wishlist">
              <Heart className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-2"><Truck className="h-4 w-4" /> Free shipping over $75</div>
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> 30-day easy returns</div>
          </div>
        </div>
      </div>
    </div>
  );
}