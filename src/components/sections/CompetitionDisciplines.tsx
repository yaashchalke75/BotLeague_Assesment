import SectionHeading from "../ui/SectionHeading";
import ImageWithFallback from "../ui/ImageWithFallback";
import { disciplines } from "../../data/disciplines";

export default function CompetitionDisciplines() {
  return (
    <section className="border-b border-line bg-black py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Sports"
          title="Competition Disciplines"
          className="mb-10"
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {disciplines.map((discipline) => {
            const Icon = discipline.icon;

            return (
              <div
                key={discipline.id}
                className={`group relative flex aspect-square flex-col justify-end overflow-hidden rounded-lg border border-line ${
                  discipline.lightCard
                    ? "bg-white"
                    : "bg-gradient-to-br from-surface-alt to-ink"
                }`}
              >
                <ImageWithFallback
                  src={discipline.image}
                  alt={discipline.title}
                  className={`absolute inset-0 h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                    discipline.lightCard ? "object-contain p-4" : "object-cover"
                  }`}
                  wrapperClassName="absolute inset-0"
                  fallback={
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20 transition-opacity group-hover:opacity-30">
                      <Icon
                        className={
                          discipline.lightCard
                            ? "h-20 w-20 text-ink"
                            : "h-20 w-20 text-white"
                        }
                      />
                    </div>
                  }
                />

                {!discipline.lightCard && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                )}

                <span
                  className={`relative p-4 font-display text-sm font-semibold uppercase tracking-wide sm:text-base ${
                    discipline.lightCard ? "text-ink" : "text-white"
                  }`}
                >
                  {discipline.title}
                </span>
              </div>
            );
          })}

          {/* Decorative Circuit Background */}
          <div className="relative col-span-2 hidden overflow-hidden rounded-lg bg-black lg:block">
            {/* Circuit Image */}
            <img
              src="/images/circuit-board.png"
              alt="Circuit Background"
              className="absolute inset-0 h-full w-full object-cover opacity-80"
            />

            {/* Left fade */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />

            {/* Bottom fade */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            {/* Overall dark tint */}
            <div className="absolute inset-0 bg-black/35" />
          </div>
        </div>
      </div>
    </section>
  );
}
