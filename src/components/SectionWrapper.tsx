import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function SectionWrapper({
  children,
  className,
  id,
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "default" | "muted" | "accent";
}) {
  const toneClass =
    tone === "muted" ? "bg-muted" : tone === "accent" ? "bg-secondary/40" : "bg-background";
  return (
    <section id={id} className={cn("py-16 sm:py-24", toneClass)}>
      <div className={cn("mx-auto max-w-7xl px-5 sm:px-8", className)}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("mb-12", center && "text-center")}>
      {eyebrow && (
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-display">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-base text-muted-foreground max-w-xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}