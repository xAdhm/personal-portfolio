import { about, hero } from "@/content/site";
import { Stitch, StitchField, thread } from "./tatreez";
import { Pill, SplitHeading } from "./ui";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="shell section-y grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
      <div className="reveal md:sticky md:top-12 md:self-start">
        <Pill>{about.pill}</Pill>
        <SplitHeading id="about-title" parts={about.heading} />
        <p className="mt-8 max-w-[52ch] text-[1.1rem] leading-[1.6] text-white/85">{about.text}</p>
      </div>

      <div>
        <dl>
          {about.stats.map((stat) => (
            <div key={stat.project} className="reveal grid grid-cols-[auto_1fr] items-end gap-x-6 border-t border-line py-7">
              <dt className="type-label col-start-2 row-start-1 flex items-center gap-2 text-muted">
                <Stitch cell={1.4} className="text-maroon-hi" />
                {stat.project}
              </dt>
              <dd className="col-start-1 row-span-2 row-start-1 wide text-[clamp(3rem,6vw,4.6rem)] leading-[0.85] font-bold tracking-[-0.01em]">
                {stat.value}
              </dd>
              <dd className="col-start-2 row-start-2 mt-2 max-w-[30ch] text-[0.9rem] text-white/80">{stat.label}</dd>
            </div>
          ))}
        </dl>

        <div className="reveal chamfer relative mt-3 flex min-h-[240px] items-end overflow-hidden bg-maroon p-6">
          <StitchField color={thread.white} cell={3} className="opacity-60" />
          <span className="relative bg-maroon pr-3">
            <span className="wide block text-[1.4rem] font-bold uppercase">
              {hero.firstName}
              <sup className="text-[0.55em]">®</sup>
            </span>
            <span className="text-[0.8rem] text-white/75">{hero.role}, New York City</span>
          </span>
        </div>
      </div>
    </section>
  );
}
