import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const [wished, setWished] = useState(false);
  return (
    <Link
      to="/product/$slug"
      params={{ slug: product.slug }}
      className="group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.onSale && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-[10px] uppercase tracking-widest text-accent-foreground">
            Sale
          </span>
        )}
        {product.tags.includes("new") && !product.onSale && (
          <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[10px] uppercase tracking-widest text-foreground">
            New
          </span>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            setWished((w) => !w);
          }}
          aria-label="Add to wishlist"
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background/90 text-foreground transition hover:bg-background"
        >
          <Heart
            className={cn("h-4 w-4 transition", wished && "fill-accent text-accent")}
          />
        </button>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-medium text-foreground">{product.name}</h3>
          <div className="mt-1 flex items-center gap-1.5">
            {product.variants.slice(0, 4).map((v) => (
              <span
                key={v.name}
                title={v.name}
                className="h-3 w-3 rounded-full border border-border"
                style={{ background: v.hex }}
              />
            ))}
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium">{formatPrice(product.price)}</p>
          {product.compareAt && (
            <p className="text-xs text-muted-foreground line-through">
              {formatPrice(product.compareAt)}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}