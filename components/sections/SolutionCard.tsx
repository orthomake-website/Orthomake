import type { Solution } from "@/lib/data/solutions";

import { LimbLevelDiagram } from "./LimbLevelDiagram";

export function SolutionCard({ solution }: { solution: Solution }) {
  const headingId = `solution-${solution.slug}`;
  return (
    <article
      aria-labelledby={headingId}
      className="flex flex-col gap-6 rounded-2xl border-2 border-line bg-white p-6 sm:flex-row sm:p-8"
    >
      <div className="flex justify-center rounded-xl bg-mist px-6 py-4 sm:block">
        <LimbLevelDiagram level={solution.level} id={headingId} />
      </div>
      <div>
        <h3 id={headingId} className="text-2xl">
          {solution.title}
        </h3>
        {solution.plainName ? (
          <p className="mt-1 font-bold text-muted">{solution.plainName}</p>
        ) : null}
        <p className="mt-3">{solution.body}</p>
      </div>
    </article>
  );
}

/** A smaller version for the home page grid. */
export function SolutionTile({ solution }: { solution: Solution }) {
  return (
    <li className="flex items-center gap-4 rounded-xl border-2 border-line bg-white p-4">
      <div className="rounded-lg bg-mist px-2 py-1">
        <div className="[&_svg]:h-28">
          <LimbLevelDiagram level={solution.level} id={`tile-${solution.slug}`} />
        </div>
      </div>
      <div>
        <p className="leading-snug font-bold text-ink">{solution.plainName ?? "Part of the foot"}</p>
        <p className="mt-1 text-base text-muted">{solution.title}</p>
      </div>
    </li>
  );
}
