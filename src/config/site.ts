import heroImg from "@/assets/hero.jpg";
import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";
import p5 from "@/assets/product-5.jpg";
import p6 from "@/assets/product-6.jpg";
import storyImg from "@/assets/story.jpg";

/**
 * Central site configuration.
 * Edit this file to rebrand the entire storefront — no component changes needed.
 */
export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAt?: number;
  images: string[];
  variants: { name: string; hex: string }[];
  description: string;
  category: string;
  tags: string[];
  rating: number;
  reviews: number;
  onSale?: boolean;
};

export const siteConfig = {
  brand: {
    name: "Noor",
    tagline: "Veils for the quietly confident.",
    logoMark: "◐", // simple typographic mark; swap for <img src=...> if you have a logo
  },

  navigation: [
    { label: "Shop", href: "/shop" },
    { label: "Collections", href: "/shop" },
    { label: "Our Story", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  homepage: {
    hero: true,
    categories: true,
    featured: true,
    story: true,
    testimonials: true,
    emailCapture: true,
  },

  hero: {
    eyebrow: "New · Spring Drop",
    title: "Soft veils, crafted with love.",
    subtitle:
      "Breathable, beautifully draped hijabs in modern shades — designed for every moment of your day.",
    ctaPrimary: { label: "Shop the collection", href: "/shop" },
    ctaSecondary: { label: "Our story", href: "/about" },
    image: heroImg,
  },

  categories: [
    { name: "Silk", slug: "silk", description: "Lustrous & elegant" },
    { name: "Chiffon", slug: "chiffon", description: "Light & breezy" },
    { name: "Modal", slug: "modal", description: "Soft everyday" },
    { name: "Satin", slug: "satin", description: "Refined sheen" },
  ],

  currency: { code: "USD", symbol: "$", locale: "en-US" },

  products: [
    {
      id: "1", slug: "dusty-rose-silk", name: "Dusty Rose Silk Hijab",
      price: 49, compareAt: 64, onSale: true,
      images: [p1],
      variants: [{ name: "Dusty Rose", hex: "#E8A0A8" }, { name: "Blush", hex: "#F6C1C7" }],
      description:
        "A whisper-soft pure silk hijab in our signature dusty rose. Smooth, lightweight, and beautifully draping — perfect for both special occasions and elevated everyday wear.",
      category: "silk", tags: ["new", "bestseller"], rating: 4.9, reviews: 214,
    },
    {
      id: "2", slug: "blush-chiffon", name: "Blush Chiffon Veil",
      price: 34,
      images: [p2],
      variants: [{ name: "Blush", hex: "#F6C1C7" }, { name: "Cream", hex: "#FFF6F7" }],
      description: "Airy chiffon with a delicate frayed edge. A romantic, breathable everyday hijab.",
      category: "chiffon", tags: ["new"], rating: 4.8, reviews: 132,
    },
    {
      id: "3", slug: "deep-rose-modal", name: "Deep Rose Modal",
      price: 39,
      images: [p3],
      variants: [{ name: "Deep Rose", hex: "#C06C84" }],
      description: "Buttery modal in a rich deep rose. Drapes beautifully and feels weightless.",
      category: "modal", tags: ["bestseller"], rating: 4.9, reviews: 301,
    },
    {
      id: "4", slug: "ivory-satin", name: "Ivory Satin Hijab",
      price: 54, compareAt: 68, onSale: true,
      images: [p4],
      variants: [{ name: "Ivory", hex: "#FFF1E0" }],
      description: "A luminous satin hijab with a refined sheen. Pair with anything.",
      category: "satin", tags: [], rating: 4.7, reviews: 88,
    },
    {
      id: "5", slug: "sage-chiffon", name: "Sage Crinkle Chiffon",
      price: 36,
      images: [p5],
      variants: [{ name: "Sage", hex: "#A8B98C" }],
      description: "Crinkled chiffon in a serene sage — texture you can feel.",
      category: "chiffon", tags: ["new"], rating: 4.8, reviews: 76,
    },
    {
      id: "6", slug: "lavender-silk", name: "Lavender Silk Hijab",
      price: 49,
      images: [p6],
      variants: [{ name: "Lavender", hex: "#C9A0DC" }],
      description: "A soft lavender silk that catches the light. A daily luxury.",
      category: "silk", tags: [], rating: 4.9, reviews: 154,
    },
  ] satisfies Product[],

  story: {
    eyebrow: "Our story",
    title: "Made with intention, worn with grace.",
    body:
      "Noor began as a love letter to the women in our family — to their quiet strength, their soft confidence, their grace. Every veil is designed in small batches with ethically-sourced fabric, considered details, and shades that feel like home.",
    image: storyImg,
    cta: { label: "Read more", href: "/about" },
  },

  testimonials: [
    { name: "Amina K.", quote: "The softest hijab I’ve ever owned. The colour is exactly as pictured — I’ve ordered three more.", location: "London" },
    { name: "Layla R.", quote: "Beautifully packaged and even more beautiful in person. Noor is now my go-to brand.", location: "Toronto" },
    { name: "Sara M.", quote: "Lightweight, breathable, and so elegant. Wore mine to a wedding and got so many compliments.", location: "Dubai" },
  ],

  emailCapture: {
    title: "Join the Noor circle",
    subtitle: "Be the first to know about new shades, restocks, and quiet sales. 10% off your first order.",
    placeholder: "your@email.com",
    cta: "Subscribe",
  },

  contact: {
    email: "hello@noorveils.com",
    phone: "+1 (555) 123-4567",
    address: "Studio 4 · 12 Linden Lane · London, UK",
    hours: "Mon–Fri · 9am – 6pm",
  },

  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "TikTok", href: "https://tiktok.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],

  footer: {
    columns: [
      { title: "Shop", links: [
        { label: "All veils", href: "/shop" },
        { label: "New arrivals", href: "/shop" },
        { label: "Bestsellers", href: "/shop" },
      ]},
      { title: "Brand", links: [
        { label: "Our story", href: "/about" },
        { label: "Contact", href: "/contact" },
      ]},
      { title: "Help", links: [
        { label: "Shipping", href: "/contact" },
        { label: "Returns", href: "/contact" },
      ]},
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;