import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { itemCount, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border"
          : "bg-background/0",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <nav className="hidden gap-8 md:flex">
          {siteConfig.navigation.map((n) => (
            <Link
              key={n.href + n.label}
              to={n.href}
              className="text-sm text-foreground/80 transition hover:text-accent"
              activeProps={{ className: "text-accent" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <Link to="/" className="font-display text-2xl tracking-tight">
          <span className="mr-1 text-accent">{siteConfig.brand.logoMark}</span>
          {siteConfig.brand.name}
        </Link>

        <div className="flex items-center gap-3">
          <button aria-label="Search" className="hidden sm:inline-flex">
            <Search className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open cart"
            className="relative"
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-accent text-[10px] font-medium text-accent-foreground">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-background md:hidden">
          <div className="flex h-16 items-center justify-between px-5">
            <span className="font-display text-2xl">
              <span className="mr-1 text-accent">{siteConfig.brand.logoMark}</span>
              {siteConfig.brand.name}
            </span>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 px-5 pt-8">
            {siteConfig.navigation.map((n) => (
              <Link
                key={n.href + n.label}
                to={n.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-border py-4 font-display text-2xl"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}