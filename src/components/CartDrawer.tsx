import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const { isOpen, setOpen, detailedItems, subtotal, update, remove } = useCart();

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-foreground/40 transition-opacity ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-background shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h3 className="font-display text-xl">Your bag</h3>
          <button onClick={() => setOpen(false)} aria-label="Close cart">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {detailedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-muted-foreground">Your bag is empty.</p>
              <Button asChild variant="default" className="mt-4">
                <Link to="/shop" onClick={() => setOpen(false)}>
                  Start shopping
                </Link>
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {detailedItems.map(({ item, product, lineTotal }) => (
                <li key={product.id + item.variant} className="flex gap-4 py-4">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-24 w-20 rounded-md object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-sm font-medium">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{item.variant}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-full border border-border">
                        <button
                          aria-label="Decrease"
                          className="grid h-7 w-7 place-items-center"
                          onClick={() =>
                            update(product.id, item.variant, item.quantity - 1)
                          }
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center text-sm">{item.quantity}</span>
                        <button
                          aria-label="Increase"
                          className="grid h-7 w-7 place-items-center"
                          onClick={() =>
                            update(product.id, item.variant, item.quantity + 1)
                          }
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm">{formatPrice(lineTotal)}</p>
                    </div>
                    <button
                      onClick={() => remove(product.id, item.variant)}
                      className="mt-1 text-left text-xs text-muted-foreground underline-offset-2 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {detailedItems.length > 0 && (
          <div className="border-t border-border px-6 py-5">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <p className="mb-4 text-xs text-muted-foreground">
              Shipping & taxes calculated at checkout.
            </p>
            <Button asChild className="w-full" size="lg">
              <Link to="/checkout" onClick={() => setOpen(false)}>
                Checkout · {formatPrice(subtotal)}
              </Link>
            </Button>
          </div>
        )}
      </aside>
    </>
  );
}