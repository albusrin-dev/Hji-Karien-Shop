import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `Our story · ${siteConfig.brand.name}` },
      { name: "description", content: siteConfig.story.body.slice(0, 160) },
      { property: "og:title", content: `Our story · ${siteConfig.brand.name}` },
      { property: "og:description", content: siteConfig.story.body.slice(0, 160) },
      { property: "og:image", content: siteConfig.story.image },
    ],
  }),
  component: About,
});

function About() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <p className="text-center text-xs uppercase tracking-[0.3em] text-accent">{siteConfig.story.eyebrow}</p>
      <h1 className="mt-4 text-center text-4xl font-display sm:text-5xl md:text-6xl">{siteConfig.story.title}</h1>
      <div className="mt-12 overflow-hidden rounded-3xl">
        <img src={siteConfig.story.image} alt="Our story" className="w-full" />
      </div>
      <div className="prose prose-neutral mt-12 max-w-none text-base leading-relaxed text-foreground/80">
        <p>{siteConfig.story.body}</p>
        <p>
          From the first prototype on our studio table to the soft tissue paper your veil arrives in,
          every step is considered. We work with a small atelier we trust, in fabrics we love, and we
          launch only when something is truly ready.
        </p>
        <p>
          Thank you for being part of this — for choosing slow over fast, soft over loud, and
          intentional over impulsive.
        </p>
      </div>
      <div className="mt-12 text-center">
        <Button asChild size="lg" className="rounded-full"><Link to="/shop">Shop the collection</Link></Button>
      </div>
    </article>
  );
}