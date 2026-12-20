import Image from "next/image";
import type { Project } from "@/content/projects";
import { projects } from "@/content/projects";
import { work } from "@/content/site";
import { Stitch, StitchField, thread } from "./tatreez";
import { ArrowButton, Pill, SplitHeading } from "./ui";

function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  const { slug, title, qualifier, hook, stack, body, bullets, links, screenshot, footnote } = project;
  const caseStudy = qualifier === "case study";

  return (
    <article
      aria-labelledby={`${slug}-title`}
      className="reveal group grid gap-8 border-t border-line py-[clamp(40px,6vw,72px)] md:grid-cols-[1.15fr_1fr] md:gap-14"
    >
      <div
        className={`chamfer relative overflow-hidden md:min-h-[380px] ${flip ? "md:order-2" : ""}`}
        style={screenshot?.contain ? { backgroundColor: screenshot.contain } : undefined}
      >
        {screenshot ? (
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            sizes="(min-width: 1280px) 640px, (min-width: 860px) 52vw, 100vw"
            quality={95}
            style={{ objectPosition: screenshot.position ?? "left top" }}
            className={`block aspect-[16/10] h-auto w-full md:absolute md:inset-0 md:aspect-auto md:h-full ${screenshot.contain ? "object-contain" : "object-cover"} transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]`}
          />
        ) : (
          <div className={`relative grid aspect-[16/10] place-items-center ${caseStudy ? "bg-maroon" : "bg-midnight"}`}>
            <StitchField color={caseStudy ? thread.white : thread.dim} />
            <Stitch
              cell={9}
              className={`relative transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:rotate-45 ${
                caseStudy ? "text-white/70" : "text-maroon-hi"
              }`}
            />
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <div className="flex flex-wrap items-center gap-3">
          <h3 id={`${slug}-title`} className="type-h3">
            {title}
          </h3>
          {qualifier && <span className="type-label chamfer-sm bg-white/[0.08] px-2.5 py-1.5 text-white/80">{qualifier}</span>}
        </div>
        <p className="mt-2 text-[1.05rem] text-muted">{hook}</p>

        <p className="mt-6 max-w-[60ch] text-[0.95rem]">{body}</p>

        {bullets && bullets.length > 0 && (
          <ul className="bullets mt-4 max-w-[60ch] space-y-2.5 text-[0.95rem] text-white/85">
            {bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}

        {footnote && <p className="mt-5 text-[0.85rem] text-muted">{footnote}</p>}

        {stack && stack.length > 0 && (
          <p aria-label={`${title} stack`} className="mt-6 text-[0.8rem] leading-[1.8] text-muted">
            {stack.join(" / ")}
          </p>
        )}

        {links && links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2.5 pt-8">
            {links.map((link) => (
              <ArrowButton key={link.label} href={link.href} ariaLabel={`${link.label}, ${title}`}>
                {link.label}
              </ArrowButton>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

const shown = work.slugs.flatMap((slug) => projects.filter((p) => p.slug === slug));

export default function Work() {
  return (
    <section id="projects" aria-labelledby="work-title" className="shell section-y pt-0">
      <div className="reveal flex flex-wrap items-end justify-between gap-6 pb-[clamp(32px,5vw,56px)]">
        <div>
          <Pill>{work.pill}</Pill>
          <SplitHeading id="work-title" parts={work.heading} />
        </div>
        <p className="text-[0.85rem] text-muted">({String(shown.length).padStart(2, "0")})</p>
      </div>
      {shown.map((project, i) => (
        <ProjectRow key={project.slug} project={project} flip={i % 2 === 1} />
      ))}
    </section>
  );
}
