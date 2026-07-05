import { GiCircuitry } from "react-icons/gi";
import SectionHeading from "../ui/SectionHeading";
import ImageWithFallback from "../ui/ImageWithFallback";
import { features } from "../../data/features";

export default function WhatIsBotLeague() {
  return (
    <section className="border-b border-line bg-graphite py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="What is BotLeague?" className="mb-12" />

        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature.id} className="flex flex-col gap-2">
                <span className="text-brand font-display text-sm font-bold">
                  {feature.number}
                </span>
                <h3 className="font-display text-base font-bold uppercase tracking-wide text-white sm:text-lg">
                  {feature.title}
                </h3>
                <p className="text-sm text-ash">"{feature.description}"</p>
              </div>
            ))}
          </div>

          <div className="hidden items-center justify-center lg:flex">
            <ImageWithFallback
              src="/images/what-is-botleague.png"
              alt="Diagram of the BotLeague digital identity system"
              className="h-auto w-full max-w-xs object-contain opacity-90"
              fallback={<GiCircuitry className="h-40 w-40 text-navy" />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
