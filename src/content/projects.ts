import type { StaticImageData } from "next/image";
import dawamShot from "@/assets/dawam.png";
import luqmahShot from "@/assets/luqmah.png";
import turaathShot from "@/assets/turaath-books.png";

export type ProjectLink = {
  label: string;
  href: string;
  variant: "primary" | "secondary";
};

export type Project = {
  slug: string;
  title: string;
  qualifier?: string; // "case study", "in progress"
  hook: string;
  stack?: string[];
  body: string;
  bullets?: string[];
  links?: ProjectLink[];
  screenshot?: {
    src: StaticImageData;
    alt: string;
    position?: "center" | "left top";
    /** Letterbox instead of crop, on this colour (the image's own background). */
    contain?: string;
  };
  footnote?: string;
};

export const projects: Project[] = [
  {
    slug: "turaath-books",
    title: "Turaath Books",
    hook: "An online Islamic bookstore for a New York bookseller.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Stripe", "Resend", "ShipStation API"],
    body: "An e-commerce site selling 395 Arabic and English Islamic books across 14 subjects. Customers browse, search, keep a cart and wishlist, and pay by card or Zelle. An admin dashboard manages books, sales, referral codes, orders and refunds, announcements and store settings, on 11 API routes and 12 Postgres tables.",
    bullets: [
      "Prices, stock and weights come from the database, never the browser. A signed Stripe webhook saves each card order exactly once and subtracts stock, and Zelle orders wait until an admin marks them paid.",
      "Referral codes give buyers a discount and earn the code owner store credit, kept in an append-only ledger with a per-user lock so a balance can't be spent twice. Refunds take the matching credit back automatically.",
      "Row-Level Security with admin and customer roles, admin API routes that verify the caller's token and role, and live UPS and FedEx shipping rates from ShipStation.",
    ],
    links: [
      { label: "Live site", href: "https://turaathbooks.com/", variant: "primary" },
    ],
    screenshot: {
      src: turaathShot,
      alt: "The Turaath Books Arabic books catalog in a browser, filtered to Aqidah, next to a phone showing the book page for Al-Itqan fi Ulum al-Quran with its price, stock and Add to cart button.",
      position: "center",
      contain: "#0b1230",
    },
  },
  {
    slug: "dawam",
    title: "Dawam",
    hook: "A task and habit tracker.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Spring Boot", "PostgreSQL", "Supabase", "Docker"],
    body: "A full-stack tracker for daily tasks and recurring habits, with a 13-endpoint Spring Boot API behind a Next.js frontend.",
    bullets: [
      "A calendar view with month and week navigation that highlights overdue tasks.",
      "Drag-and-drop reordering within a section and across sections.",
      "One login across two separately deployed services: the API validates Supabase tokens, and the backend runs in a container on Render.",
    ],
    links: [
      { label: "Live site", href: "https://dawam-tasks.vercel.app/", variant: "primary" },
      { label: "GitHub", href: "https://github.com/xAdhm/Dawam-Tasks-Web", variant: "secondary" },
    ],
    screenshot: {
      src: dawamShot,
      alt: "Dawam task view, with tasks grouped into General and Tech sections, an empty Tasks section, and a button to add a new section.",
    },
  },
  {
    slug: "rise-and-shine",
    title: "Rise and Shine HR Platform",
    qualifier: "case study",
    hook: "A secure internal HR system, designed for 100+ employees.",
    stack: ["Next.js", "TypeScript", "Prisma", "Zod", "Supabase Postgres", "Resend"],
    body: "I built the backend API for an HR platform that replaces spreadsheets and email for onboarding and compliance at an ABA therapy organization. It handles sensitive data like SSNs and pay rates, so security shaped the whole design.",
    bullets: [
      "Two layers of access control: role-based checks in the API, backed by Postgres Row-Level Security.",
      "Field-level encryption: AES-256-GCM on 5 sensitive fields.",
      "Tamper-evident audit log: 30 event types, each entry linked to the last with a SHA-256 hash so edits can’t go unnoticed.",
    ],
    // No links yet: add { label: "Architecture diagram", ... } here once a diagram exists.
    footnote: "Built on test data, not live employee records.",
  },
  {
    slug: "luqmah",
    title: "Luqmah",
    qualifier: "in progress",
    hook: "A halal food scanner for US shoppers.",
    stack: [
      "Java 17",
      "Spring Boot 4",
      "PostgreSQL (Supabase)",
      "Supabase Auth",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Python FastAPI",
      "Claude Haiku 5.5",
      "Docker",
      "Caddy",
      "GitHub Actions",
      "Resend",
      "Open Food Facts API",
    ],
    body: "A barcode scanner that tells Muslim shoppers in the US whether a food product is Halal, Doubtful or Haram, based on a scholar-curated table of ingredient rules. It includes a REST API with 26 endpoints and an admin console where scholars and admins review manufacturer replies and run outreach.",
    bullets: [
      "A scan looks up the barcode on Open Food Facts and matches its ingredients against 42 scholar-curated rules to return Halal, Doubtful or Haram, with no AI on the scan path.",
      "For Doubtful products, the backend drafts the exact question each flagged ingredient needs for the manufacturer, routes replies back through a signed Resend inbound webhook, and has Claude suggest a verdict that only applies after an admin or scholar approves it.",
      "Supabase JWTs are verified against JWKS with issuer and audience checks, with User, Admin and Scholar roles, Row-Level Security on every table, and rate limits of 10 scans a day per guest device and 30 requests a minute per IP.",
    ],
    links: [
      { label: "API", href: "https://github.com/luqmah-app/luqmah-backend", variant: "secondary" },
      { label: "AI service", href: "https://github.com/luqmah-app/luqmah-ai", variant: "secondary" },
      { label: "Website and admin", href: "https://github.com/luqmah-app/luqmah-web", variant: "secondary" },
    ],
    screenshot: {
      src: luqmahShot,
      alt: "The Luqmah app showing a Doubtful verdict for a granola bar, next to the admin review panel where a manufacturer’s reply, the AI’s suggested Halal verdict, and approve or reject buttons are shown.",
      position: "center",
      contain: "#0b1230",
    },
    footnote: "I built the backend, the AI service, the website and admin console, and the deployment. A teammate is building the Android app.",
  },
];
