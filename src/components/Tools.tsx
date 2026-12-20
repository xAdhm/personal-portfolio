import { projects } from "@/content/projects";
import { toolsLabel } from "@/content/site";

const tools = [...new Set(projects.flatMap((p) => p.stack ?? []))];

export default function Tools() {
  return (
    <section aria-label="Tools" className="border-b border-line">
      <div className="shell flex items-center gap-8 py-8">
        <p className="type-label shrink-0 leading-[1.5] text-muted">
          {toolsLabel[0]}
          <br />
          {toolsLabel[1]}
        </p>
        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="marquee flex w-max gap-12">
            {[...tools, ...tools].map((tool, i) => (
              <li
                key={i}
                aria-hidden={i >= tools.length || undefined}
                className="wide text-[1.3rem] font-bold whitespace-nowrap text-dim uppercase"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
