import type { JourneyStep } from "@/lib/data/journey";

function StepNumber({ n, size = "lg" }: { n: number; size?: "lg" | "sm" }) {
  const dims = size === "lg" ? "size-16 text-3xl" : "size-12 text-2xl";
  return (
    <span
      aria-hidden="true"
      className={`flex ${dims} shrink-0 items-center justify-center rounded-full bg-brand font-display font-extrabold text-white`}
    >
      {n}
    </span>
  );
}

/** All five steps with their full description, for the Journey page. */
export function JourneyStepsFull({ steps }: { steps: JourneyStep[] }) {
  return (
    <ol className="flex flex-col gap-6">
      {steps.map((step) => (
        <li
          key={step.number}
          className="flex flex-col gap-5 rounded-2xl border-2 border-line bg-white p-6 sm:flex-row sm:gap-8 sm:p-8"
        >
          <StepNumber n={step.number} />
          <div className="max-w-reading">
            <h3 className="text-2xl">
              <span className="sr-only">Step {step.number}: </span>
              {step.title}
            </h3>
            <p className="mt-3">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Just the step names, for the home page. */
export function JourneyStepsCompact({ steps }: { steps: JourneyStep[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((step) => (
        <li key={step.number} className="flex items-center gap-4 rounded-xl bg-white p-5 lg:flex-col lg:items-start">
          <StepNumber n={step.number} size="sm" />
          <span className="text-lg leading-snug font-bold text-ink">
            <span className="sr-only">Step {step.number}: </span>
            {step.shortTitle}
          </span>
        </li>
      ))}
    </ol>
  );
}
