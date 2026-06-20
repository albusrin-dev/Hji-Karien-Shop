import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact · ${siteConfig.brand.name}` },
      { name: "description", content: "Get in touch — we usually reply within 24 hours." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const c = siteConfig.contact;
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-accent">Contact</p>
        <h1 className="mt-3 text-4xl font-display sm:text-5xl">We'd love to hear from you.</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
          Questions about a veil, an order, or a wholesale inquiry? Send us a note.
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_320px]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Thanks — we'll be in touch soon ✿");
          }}
          className="space-y-4 rounded-2xl border border-border bg-card p-6 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label htmlFor="name">Name</Label><Input id="name" required /></div>
            <div><Label htmlFor="email">Email</Label><Input id="email" type="email" required /></div>
          </div>
          <div><Label htmlFor="msg">Message</Label><Textarea id="msg" rows={6} required /></div>
          <Button type="submit" size="lg" className="rounded-full">Send message</Button>
        </form>

        <aside className="space-y-5 text-sm">
          <div className="flex gap-3"><Mail className="h-4 w-4 text-accent shrink-0 mt-1" /><div><p className="text-muted-foreground">Email</p><p>{c.email}</p></div></div>
          <div className="flex gap-3"><Phone className="h-4 w-4 text-accent shrink-0 mt-1" /><div><p className="text-muted-foreground">Phone</p><p>{c.phone}</p></div></div>
          <div className="flex gap-3"><MapPin className="h-4 w-4 text-accent shrink-0 mt-1" /><div><p className="text-muted-foreground">Studio</p><p>{c.address}</p></div></div>
          <div className="flex gap-3"><Clock className="h-4 w-4 text-accent shrink-0 mt-1" /><div><p className="text-muted-foreground">Hours</p><p>{c.hours}</p></div></div>
        </aside>
      </div>
    </div>
  );
}