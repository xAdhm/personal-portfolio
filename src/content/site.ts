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
  pitch: "Software engineer. I build things end to end, from the database to the screen.",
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
  heading: ["Whole systems,", "database to screen."],
  text: "I’m a Computer Science student at Queens College in New York City. I like building whole systems, from the database and API to the screen, and I care about getting the security details right. Outside of coursework I run the budget for Queens College’s Muslim Student Association.",
  stats: [
    { project: "Turaath Books", value: "395", label: "Arabic and English books in the catalog." },
    { project: "Dawam", value: "13", label: "Endpoints in the Spring Boot API." },
    { project: "Rise and Shine", value: "30", label: "Event types in the tamper-evident audit log." },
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
