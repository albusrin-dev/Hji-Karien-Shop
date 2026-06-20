import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout · Noor" }] }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { detailedItems, subtotal, clear } = useCart();

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-20">
      <h1 className="mb-10 text-4xl font-display sm:text-5xl">Checkout</h1>
      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Order placed — this is a UI demo.");
            clear();
          }}
          className="space-y-8"
        >
          <section>
            <h2 className="mb-4 font-display text-xl">Contact</h2>
            <div className="space-y-3">
              <div><Label htmlFor="email">Email</Label><Input id="email" type="email" required /></div>
            </div>
          </section>
          <section>
            <h2 className="mb-4 font-display text-xl">Shipping</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><Label htmlFor="fn">First name</Label><Input id="fn" required /></div>
              <div><Label htmlFor="ln">Last name</Label><Input id="ln" required /></div>
              <div className="sm:col-span-2"><Label htmlFor="addr">Address</Label><Input id="addr" required /></div>
              <div><Label htmlFor="city">City</Label><Input id="city" required /></div>
              <div><Label htmlFor="zip">Postcode</Label><Input id="zip" required /></div>
            </div>
          </section>
          <section>
            <h2 className="mb-4 font-display text-xl">Payment</h2>
            <div className="grid gap-3">
              <div><Label htmlFor="card">Card number</Label><Input id="card" placeholder="0000 0000 0000 0000" required /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label htmlFor="exp">Expiry</Label><Input id="exp" placeholder="MM/YY" required /></div>
                <div><Label htmlFor="cvc">CVC</Label><Input id="cvc" placeholder="123" required /></div>
              </div>
            </div>
          </section>
          <Button type="submit" size="lg" className="w-full rounded-full" disabled={detailedItems.length === 0}>
            Place order · {formatPrice(subtotal)}
          </Button>
        </form>

        <aside className="h-fit rounded-2xl border border-border bg-muted/40 p-6">
          <h2 className="font-display text-xl">Your order</h2>
          {detailedItems.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">Your bag is empty. <Link to="/shop" className="underline">Shop</Link>.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {detailedItems.map(({ item, product, lineTotal }) => (
                <li key={product.id + item.variant} className="flex justify-between gap-3 text-sm">
                  <span className="text-foreground">{product.name} <span className="text-muted-foreground">× {item.quantity}</span></span>
                  <span>{formatPrice(lineTotal)}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="my-4 h-px bg-border" />
          <div className="flex justify-between font-medium"><span>Total</span><span>{formatPrice(subtotal)}</span></div>
        </aside>
      </div>
    </div>
  );
}