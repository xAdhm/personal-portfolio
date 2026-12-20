export type Experience = {
  role: string;
  organization: string;
  dates: string;
  description: string;
  bullets?: string[];
  stack?: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineer Intern",
    organization: "Rise and Shine ABA",
    dates: "Jun to Aug 2026",
    description:
      "Built the backend for an internal HR platform that replaces spreadsheets and email for onboarding, document compliance and HR work at an ABA therapy provider. It stores employee personal data, so security drove the design.",
    bullets: [
      "Wrote an AES-256-GCM field-level encryption library for the most sensitive employee fields.",
      "Built a SHA-256 hash-chained, append-only audit log with 30 action types, from sign-ins to document approvals.",
      "Wrote the Prisma schema and API routes for OTP sign-in, profiles, the hiring pipeline and documents, each with a role check for 3 roles and Zod validation.",
    ],
    stack: ["Next.js 14", "TypeScript", "Prisma", "Zod", "Supabase", "Resend"],
  },
  {
    role: "Computer Science Intern",
    organization: "Runwei",
    dates: "Mar to May 2026",
    description:
      "Research and analysis on Runwei's AI search visibility and its grant recommendation pipeline, delivered as a platform evaluation report and a retrieval proposal reviewed by engineering.",
    bullets: [
      "Scored 3 SEO, AEO and GEO platforms against 8 criteria and presented a recommendation.",
      "Mapped the 5-step grant recommendation pipeline and found gaps in profile weighting, feedback loops and match reasons.",
      "Proposed hybrid retrieval, field-weighted embeddings plus BM25, with a user feedback loop.",
    ],
  },
];
