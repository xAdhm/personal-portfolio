import { hero, nav, social } from "@/content/site";
import { StitchBand, thread } from "./tatreez";
import { Arrow } from "./ui";

export default function Footer() {
  return (
    <footer className="bg-black">
      <StitchBand color={thread.dim} />
      <div className="shell grid gap-12 py-[clamp(48px,7vw,88px)] md:grid-cols-[1fr_auto]">
        <div className="grid grid-cols-2 gap-10 text-[0.9rem] sm:max-w-[360px]">
          <div>
            <p className="text-muted">Navigation</p>
            <ul className="mt-4 space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="underline-offset-4 hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-muted">Social</p>
            <ul className="mt-4 space-y-2">
              {social.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="group inline-flex items-center gap-2 underline-offset-4 hover:underline">
                    {link.label}
                    <span className="text-maroon-hi transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <Arrow />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p aria-hidden className="type-display self-end text-[clamp(3.6rem,13vw,10rem)] md:text-right">
          {hero.firstName}
          <sup className="align-super text-[0.3em]">®</sup>
        </p>
      </div>
      <div className="shell border-t border-line py-5 text-[0.8rem] text-muted">
        ©{new Date().getFullYear()} {hero.firstName} {hero.lastName}
      </div>
    </footer>
  );
}
