import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function EmailCapture() {
  const e = siteConfig.emailCapture;
  const [email, setEmail] = useState("");
  return (
    <section className="bg-foreground text-background">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 sm:py-20">
        <h2 className="text-3xl font-display sm:text-4xl">{e.title}</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-background/70">{e.subtitle}</p>
        <form
          onSubmit={(ev) => {
            ev.preventDefault();
            if (!email) return;
            toast.success("You're on the list ✿");
            setEmail("");
          }}
          className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row"
        >
          <Input
            type="email"
            required
            placeholder={e.placeholder}
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            className="rounded-full border-background/20 bg-background/10 text-background placeholder:text-background/50"
          />
          <Button type="submit" className="rounded-full bg-background text-foreground hover:bg-background/90">
            {e.cta}
          </Button>
        </form>
      </div>
    </section>
  );
}