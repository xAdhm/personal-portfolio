import type { ReactNode } from "react";
import { Stitch } from "./tatreez";

/** A tapered stroke, thin to thick, cut like the portrait's lines. */
export function Wedge({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 100 6" preserveAspectRatio="none" className={`block ${className}`} fill="currentColor">
      <polygon points={flip ? "0,0 100,3 0,6" : "0,3 100,0 100,6"} />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 11 11 3M4.5 3H11v6.5" />
    </svg>
  );
}

/** Square with two arrows: the first leaves up-right on hover, the second arrives. */
export function ArrowSquare({ light = false }: { light?: boolean }) {
  return (
    <span className={`arrow-sq ${light ? "light" : ""}`}>
      <Arrow />
      <Arrow />
    </span>
  );
}

export function ArrowButton({ href, children, ariaLabel }: { href: string; children: ReactNode; ariaLabel?: string }) {
  return (
    <a className="arrow-btn" href={href} aria-label={ariaLabel}>
      <span className="label">{children}</span>
      <ArrowSquare />
    </a>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="type-label inline-flex items-center gap-2 text-muted">
      <Stitch cell={1.4} className="text-maroon-hi" />
      {children}
      <Wedge className="h-[3px] w-6 text-white/40" />
    </span>
  );
}

/** Two-tone heading: first part solid, second part outlined like the header ghost name. */
export function SplitHeading({ id, parts }: { id: string; parts: string[] }) {
  const [lead, rest] = parts;
  return (
    <h2 id={id} className="type-h2 mt-5">
      {lead} <span className="outline-text">{rest}</span>
    </h2>
  );
}
