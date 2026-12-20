import { experience } from "@/content/experience";
import { experienceHeading } from "@/content/site";
import { Stitch } from "./tatreez";
import { Pill, SplitHeading } from "./ui";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-midnight">
      <div className="shell section-y">
        <div className="reveal">
          <Pill>{experienceHeading.pill}</Pill>
          <SplitHeading id="experience-title" parts={experienceHeading.heading} />
        </div>

        <ol className="mt-[clamp(40px,6vw,72px)]">
          {experience.map((item) => (
            <li
              key={item.role}
              className="reveal grid items-start gap-3 border-t border-line py-8 md:grid-cols-[220px_1fr_1.2fr] md:gap-10"
            >
              <p className="flex items-center gap-3 text-[0.85rem] text-muted">
                <Stitch cell={2} className="text-maroon-hi" />
                {item.dates}
              </p>
              <div>
                <h3 className="type-h3 text-[1.25rem]">{item.role}</h3>
                <p className="mt-1 text-[0.9rem] text-muted">{item.organization}</p>
              </div>
              <div className="max-w-[56ch]">
                <p className="text-[0.95rem] text-white/85">{item.description}</p>
                {item.bullets && (
                  <ul className="bullets mt-4 space-y-2 text-[0.9rem] text-white/75">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {item.stack && <p className="mt-4 text-[0.8rem] text-dim">{item.stack.join(" / ")}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
