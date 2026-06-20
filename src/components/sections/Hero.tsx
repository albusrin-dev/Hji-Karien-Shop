import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export function Hero() {
  const h = siteConfig.hero;
  return (
    <section className="relative overflow-hidden bg-secondary/30">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2 md:py-32">
        <div className="order-2 md:order-1">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-accent">{h.eyebrow}</p>
          <h1 className="text-4xl leading-[1.05] font-display sm:text-5xl md:text-6xl lg:text-7xl">
            {h.title}
          </h1>
          <p className="mt-6 max-w-md text-base text-muted-foreground sm:text-lg">
            {h.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full">
              <Link to={h.ctaPrimary.href}>
                {h.ctaPrimary.label} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full">
              <Link to={h.ctaSecondary.href}>{h.ctaSecondary.label}</Link>
            </Button>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted">
            <img
              src={h.image}
              alt="Featured hijab"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}