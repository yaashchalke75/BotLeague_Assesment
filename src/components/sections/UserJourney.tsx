import SectionHeading from "../ui/SectionHeading";
import { journeySteps } from "../../data/journey";

export default function UserJourney() {
  return (
    <section className="border-b border-line bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-line bg-ink px-6 py-12 sm:px-10 sm:py-14">
          <SectionHeading
            eyebrow="User Journey"
            title="Your Path to the League"
            subtitle="Lorem Ipsum Lorem Ipsum Lorem Ipsum"
            align="center"
            className="mx-auto mb-14"
          />

          <div className="relative flex flex-col items-center gap-12 sm:flex-row sm:items-start sm:justify-between">
            {/* connector line (desktop only) */}
            <div className="absolute left-0 right-0 top-9 hidden h-px bg-line sm:block" />

            {journeySteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.id}
                  className="relative z-10 flex flex-col items-center gap-3 text-center sm:w-1/4"
                >
                  <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-navy bg-surface-card shadow-[0_0_20px_rgba(28,43,82,0.5)]">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <span className="text-xs font-display font-semibold uppercase tracking-widest text-brand">
                    Step {step.step}
                  </span>
                  <p className="max-w-[9rem] text-xs font-display font-semibold uppercase tracking-wide text-white sm:text-sm">
                    {step.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
