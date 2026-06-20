import { Quote } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading, SectionWrapper } from "@/components/SectionWrapper";

export function Testimonials() {
  return (
    <SectionWrapper tone="accent">
      <SectionHeading eyebrow="Kind words" title="From the women who wear us." />
      <div className="grid gap-6 md:grid-cols-3">
        {siteConfig.testimonials.map((t) => (
          <figure
            key={t.name}
            className="rounded-2xl bg-background p-7 shadow-sm"
          >
            <Quote className="h-5 w-5 text-accent" />
            <blockquote className="mt-4 text-sm leading-relaxed text-foreground">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-5 text-xs text-muted-foreground">
              <span className="font-medium text-foreground">{t.name}</span> · {t.location}
            </figcaption>
          </figure>
        ))}
      </div>
    </SectionWrapper>
  );
}