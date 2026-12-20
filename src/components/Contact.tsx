import { contact, hero } from "@/content/site";
import { Stitch, StitchBand } from "./tatreez";
import { Arrow, ArrowButton, Pill } from "./ui";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <StitchBand className="opacity-60" />
      <div className="shell section-y">
        <div className="reveal">
          <p className="wide flex items-center gap-2 text-[0.85rem] font-bold">
            <Stitch cell={1.4} className="text-maroon-hi" />
            {hero.firstName.toUpperCase()}
            <sup>®</sup>
          </p>
          <h2 id="contact-title" className="type-display mt-3 text-[clamp(3rem,11vw,9rem)]">
            {contact.heading}
          </h2>
        </div>

        <div className="mt-[clamp(48px,7vw,88px)] grid gap-12 md:grid-cols-[1fr_1.2fr]">
          <div className="reveal">
            <Pill>{contact.pill}</Pill>
            <p className="type-h2 mt-5">
              {contact.subheading[0]}
              <br />
              <span className="outline-text">{contact.subheading[1]}</span>
            </p>
            <div className="mt-8">
              <ArrowButton href={contact.cta.href}>{contact.cta.label}</ArrowButton>
            </div>
          </div>

          <dl className="reveal self-end">
            {contact.facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[110px_1fr] items-baseline gap-4 border-t border-line py-5 last:border-b">
                <dt className="text-[0.82rem] text-muted">{fact.label}</dt>
                <dd className="wide text-[0.95rem] font-bold uppercase">
                  {fact.href ? (
                    <a href={fact.href} className="group inline-flex items-center gap-2 hover:text-maroon-hi">
                      {fact.value}
                      <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <Arrow />
                      </span>
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
