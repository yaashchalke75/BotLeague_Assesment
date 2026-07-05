import ImageWithFallback from "../ui/ImageWithFallback";
import { sponsors } from "../../data/ecosystem";

export default function Sponsors() {
  return (
    <section id="sponsors" className="bg-black py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 font-display text-xl font-bold uppercase tracking-wide text-white">
          Sponsors
        </h2>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {sponsors.map((sponsor) => {
            const Icon = sponsor.icon;
            return (
              <div key={sponsor.id} className="flex items-center gap-4">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center">
                  {sponsor.image ? (
                    <ImageWithFallback
                      src={sponsor.image}
                      alt={`${sponsor.name} logo`}
                      className="h-full w-full object-contain"
                      fallback={<Icon className="h-10 w-10 text-white" />}
                    />
                  ) : (
                    <Icon className="h-10 w-10 text-white" />
                  )}
                </span>
                <span className="font-display text-base font-semibold uppercase tracking-wide text-white sm:text-lg">
                  {sponsor.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
