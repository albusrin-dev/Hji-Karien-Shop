import { Link } from "@tanstack/react-router";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

export function Story() {
  const s = siteConfig.story;
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
          <img src={s.image} alt="Our story" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">{s.eyebrow}</p>
          <h2 className="text-3xl font-display sm:text-4xl md:text-5xl">{s.title}</h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">{s.body}</p>
          <Button asChild className="mt-8 rounded-full" variant="outline">
            <Link to={s.cta.href}>{s.cta.label}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}