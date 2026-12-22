import Image from "next/image";
import photo from "@/assets/adham-hike.webp";
import { about, hero } from "@/content/site";
import { Stitch } from "./tatreez";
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
            <div key={stat.label} className="reveal grid grid-cols-[auto_1fr] items-end gap-x-6 border-t border-line py-7">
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

        <div className="reveal chamfer relative mt-3 flex aspect-[4/3] items-end overflow-hidden bg-maroon p-6">
          <Image
            src={photo}
            alt="Adham walking down a rocky forest trail in a red T-shirt, smiling."
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 860px) 46vw, 100vw"
            quality={90}
            placeholder="blur"
            className="object-cover object-[40%_35%]"
          />
          <span className="relative [text-shadow:0_1px_2px_rgb(0_0_0/0.9),0_2px_16px_rgb(0_0_0/0.8)]">
            <span className="wide block text-[1.8rem] font-bold uppercase">
              {hero.firstName}
              <sup className="text-[0.55em]">®</sup>
            </span>
            <span className="text-[0.95rem] font-medium text-white">{hero.role}, New York City</span>
          </span>
        </div>
      </div>
    </section>
  );
}
