import { hero } from "@/content/site";
import Portrait from "./Portrait";
import { StitchBand, thread } from "./tatreez";
import { Wedge } from "./ui";

const tickX = [0, 25, 50, 75, 100];

/** A bevelled chevron, standing in for grid crosshairs. */
function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 12 10" className={`h-[10px] w-[12px] ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="bevel">
      <path d="M1 9 6 2l5 7" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero-panel relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden text-white/45 md:block">
        {tickX.map((x) => (
          <span key={x} className="absolute inset-y-0" style={{ left: `${x}%` }}>
            <Chevron className="absolute top-2 -translate-x-1/2" />
            <Chevron className="absolute bottom-6 -translate-x-1/2 rotate-180" />
          </span>
        ))}
      </div>

      <div className="shell relative flex min-h-[100svh] flex-col pt-16 pb-8 md:pt-[72px] md:min-h-[min(100svh,900px)] md:pb-10">

        {/* Ghost surname, drawn as an outline like the portrait's lines. */}
        <p
          aria-hidden
          className="type-name ghost-stroke ghost-in pointer-events-none absolute top-[11%] left-[clamp(18px,4vw,48px)] -z-10 whitespace-nowrap select-none"
        >
          {hero.lastName}
        </p>

        <Portrait className="pointer-events-none absolute top-[37%] right-[2%] z-0 h-[42%] w-auto text-white md:top-auto md:right-[6%] md:bottom-[22%] md:h-[68%]" />

        <div className="rise relative z-20 mt-[18vh] max-w-[30ch] [--d:500ms] md:mt-[30vh] md:max-w-[26ch]">
          <Wedge className="mb-4 h-[5px] w-16 text-white" />
          <p className="type-cut text-[clamp(0.95rem,1.4vw,1.15rem)] leading-[1.35]">{hero.pitch}</p>
        </div>

        <div className="relative z-20 mt-auto pt-10">
          <p className="type-cut rise mb-4 flex items-center gap-3 text-[0.95rem] [--d:300ms]">
            ©{new Date().getFullYear()}
            <Wedge flip className="h-[4px] w-10 text-white/70" />
          </p>
          <h1
            className="type-name name-stroke overflow-hidden pb-[0.04em] whitespace-nowrap"
            aria-label={`${hero.firstName} ${hero.lastName}`}
          >
            {[...hero.firstName].map((ch, i) => (
              <span key={i} aria-hidden className="letter" style={{ ["--i" as string]: i }}>
                {ch}
              </span>
            ))}
          </h1>
        </div>
      </div>
      <StitchBand color={thread.white} className="opacity-70" />
    </section>
  );
}
