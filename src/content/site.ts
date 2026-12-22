import type { ProjectLink } from "./projects";

const linkedin = "https://www.linkedin.com/in/adham-mustafa-/";
const github = "https://github.com/xAdhm";

export const hero: {
  firstName: string;
  lastName: string;
  role: string;
  pitch: string;
} = {
  firstName: "Adham",
  lastName: "Mustafa",
  role: "Software engineer",
  pitch: "Backend-focused software engineer. Building Luqmah, a food ingredient scanner.",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const toolsLabel = ["Tools I", "build with"];

export const tools = [
  "Java",
  "Spring Boot",
  "PostgreSQL",
  "Supabase",
  "TypeScript",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Docker",
];

export const about = {
  pill: "About me",
  heading: ["Backend first,", "building Luqmah."],
  text: "I’m a Computer Science student at Queens College, CUNY, in New York City, focused on backend engineering: APIs, databases and deployment. Right now I’m building Luqmah, a food ingredient scanner, where I built the Spring Boot API, the AI service, the website and the deployment. Before that I built Turaath Books, a live bookstore with Stripe and Zelle checkout, and the backend of an HR platform at Rise and Shine. I was also treasurer of a student organization on campus.",
  stats: [
    { project: "Luqmah", value: "26", label: "Endpoints in the Spring Boot API." },
    { project: "Luqmah", value: "42", label: "Curated ingredient rules behind every verdict." },
    { project: "Turaath Books", value: "395", label: "Arabic and English books in the catalog." },
  ],
};

// Projects shown on the page, in this order. Other entries in projects.ts stay hidden.
export const work = { pill: "Portfolio", heading: ["Selected", "projects."], slugs: ["luqmah", "turaath-books"] };

export const experienceHeading = { pill: "Career", heading: ["Where I’ve", "worked."] };

export const contact = {
  heading: "Contact me",
  pill: "Get in touch",
  subheading: ["Get in", "touch."],
  cta: { label: "Message me on LinkedIn", href: linkedin },
  facts: [
    { label: "Location", value: "New York City" },
    { label: "Studying", value: "Computer Science, Queens College" },
    { label: "LinkedIn", value: "Adham Mustafa", href: linkedin },
    { label: "GitHub", value: "@xAdhm", href: github },
  ],
};

export const social: ProjectLink[] = [
  { label: "GitHub", href: github, variant: "secondary" },
  { label: "LinkedIn", href: linkedin, variant: "secondary" },
];
