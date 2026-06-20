import { Link } from "@tanstack/react-router";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="font-display text-2xl">
              <span className="mr-1 text-accent">{siteConfig.brand.logoMark}</span>
              {siteConfig.brand.name}
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              {siteConfig.brand.tagline}
            </p>
          </div>
          {siteConfig.footer.columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.href} className="text-sm hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteConfig.brand.name}. Made with love.</p>
          <div className="flex gap-4">
            {siteConfig.social.map((s) => (
              <a key={s.label} href={s.href} className="hover:text-accent">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}