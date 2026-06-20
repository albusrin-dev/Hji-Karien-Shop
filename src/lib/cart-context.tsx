import { createContext, useContext, useMemo, useReducer, useState, type ReactNode } from "react";
import { siteConfig, type Product } from "@/config/site";

export type CartItem = {
  productId: string;
  variant: string;
  quantity: number;
};

type CartState = { items: CartItem[] };
type Action =
  | { type: "add"; item: CartItem }
  | { type: "remove"; productId: string; variant: string }
  | { type: "update"; productId: string; variant: string; quantity: number }
  | { type: "clear" };

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "add": {
      const existing = state.items.find(
        (i) => i.productId === action.item.productId && i.variant === action.item.variant,
      );
      if (existing) {
        return {
          items: state.items.map((i) =>
            i === existing ? { ...i, quantity: i.quantity + action.item.quantity } : i,
          ),
        };
      }
      return { items: [...state.items, action.item] };
    }
    case "remove":
      return {
        items: state.items.filter(
          (i) => !(i.productId === action.productId && i.variant === action.variant),
        ),
      };
    case "update":
      return {
        items: state.items
          .map((i) =>
            i.productId === action.productId && i.variant === action.variant
              ? { ...i, quantity: Math.max(0, action.quantity) }
              : i,
          )
          .filter((i) => i.quantity > 0),
      };
    case "clear":
      return { items: [] };
  }
}

type CartContextValue = {
  items: CartItem[];
  detailedItems: Array<{ item: CartItem; product: Product; lineTotal: number }>;
  itemCount: number;
  subtotal: number;
  add: (item: CartItem) => void;
  remove: (productId: string, variant: string) => void;
  update: (productId: string, variant: string, quantity: number) => void;
  clear: () => void;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });
  const [isOpen, setOpen] = useState(false);

  const value = useMemo<CartContextValue>(() => {
    const detailedItems = state.items
      .map((item) => {
        const product = siteConfig.products.find((p) => p.id === item.productId);
        if (!product) return null;
        return { item, product, lineTotal: product.price * item.quantity };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
    const subtotal = detailedItems.reduce((s, d) => s + d.lineTotal, 0);
    const itemCount = state.items.reduce((s, i) => s + i.quantity, 0);
    return {
      items: state.items,
      detailedItems,
      itemCount,
      subtotal,
      add: (item) => {
        dispatch({ type: "add", item });
        setOpen(true);
      },
      remove: (productId, variant) => dispatch({ type: "remove", productId, variant }),
      update: (productId, variant, quantity) =>
        dispatch({ type: "update", productId, variant, quantity }),
      clear: () => dispatch({ type: "clear" }),
      isOpen,
      setOpen,
    };
  }, [state, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}