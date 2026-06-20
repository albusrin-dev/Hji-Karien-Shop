import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your bag · Noor" }] }),
  component: CartPage,
});

function CartPage() {
  const { detailedItems, subtotal, update, remove } = useCart();

  if (detailedItems.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-5 py-32 text-center">
        <h1 className="text-4xl font-display">Your bag is empty</h1>
        <p className="mt-3 text-muted-foreground">Discover something beautiful.</p>
        <Button asChild size="lg" className="mt-6 rounded-full">
          <Link to="/shop">Start shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-20">
      <h1 className="mb-10 text-4xl font-display sm:text-5xl">Your bag</h1>
      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-border">
          {detailedItems.map(({ item, product, lineTotal }) => (
            <li key={product.id + item.variant} className="flex gap-5 py-6">
              <img src={product.images[0]} alt={product.name} className="h-32 w-24 rounded-xl object-cover" />
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-3">
                  <div>
                    <Link to="/product/$slug" params={{ slug: product.slug }} className="font-medium hover:text-accent">
                      {product.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">{item.variant}</p>
                  </div>
                  <button onClick={() => remove(product.id, item.variant)} aria-label="Remove">
                    <X className="h-4 w-4 text-muted-foreground hover:text-accent" />
                  </button>
                </div>
                <div className="mt-auto flex items-end justify-between">
                  <div className="flex items-center rounded-full border border-border">
                    <button className="grid h-9 w-9 place-items-center" onClick={() => update(product.id, item.variant, item.quantity - 1)}>
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-6 text-center text-sm">{item.quantity}</span>
                    <button className="grid h-9 w-9 place-items-center" onClick={() => update(product.id, item.variant, item.quantity + 1)}>
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <p className="font-medium">{formatPrice(lineTotal)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-border bg-muted/40 p-6">
          <h2 className="font-display text-xl">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>Calculated at checkout</dd></div>
          </dl>
          <div className="my-4 h-px bg-border" />
          <div className="flex justify-between text-base font-medium">
            <span>Total</span><span>{formatPrice(subtotal)}</span>
          </div>
          <Button asChild size="lg" className="mt-6 w-full rounded-full"><Link to="/checkout">Checkout</Link></Button>
        </aside>
      </div>
    </div>
  );
}