import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { Categories } from "@/components/sections/Categories";
import { Featured } from "@/components/sections/Featured";
import { Story } from "@/components/sections/Story";
import { Testimonials } from "@/components/sections/Testimonials";
import { EmailCapture } from "@/components/sections/EmailCapture";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}` },
      { name: "description", content: siteConfig.hero.subtitle },
      { property: "og:title", content: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}` },
      { property: "og:description", content: siteConfig.hero.subtitle },
      { property: "og:image", content: siteConfig.hero.image },
    ],
  }),
  component: Index,
});

function Index() {
  const s = siteConfig.homepage;
  return (
    <>
      {s.hero && <Hero />}
      {s.categories && <Categories />}
      {s.featured && <Featured />}
      {s.story && <Story />}
      {s.testimonials && <Testimonials />}
      {s.emailCapture && <EmailCapture />}
    </>
  );
}
