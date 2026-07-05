import SectionHeading from "../ui/SectionHeading";
import ImageWithFallback from "../ui/ImageWithFallback";
import { PiShieldStarFill } from "react-icons/pi";
import { FaUserCircle } from "react-icons/fa";
import { advantages, leaderboard } from "../../data/advantages";

const rowAccents = ["text-sky-400", "text-pink-400"];

export default function WhyRegister() {
  return (
    <section
      id="why-register"
      className="border-b border-line bg-black py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Register?"
          title="The League Advantage"
          className="mb-12"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Side */}
          <div className="lg:col-span-8">
            <div className="flex flex-col gap-8">
              {advantages.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.id} className="flex items-start gap-5">
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center text-brand">
                      <Icon className="h-9 w-9" />
                    </span>

                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-white">
                        {item.title}
                      </h3>

                      {item.description && (
                        <p className="mt-2 max-w-md text-sm leading-8 text-ash">
                          "{item.description}"
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side */}
          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="w-[260px] flex-shrink-0">
              <ImageWithFallback
                src="/images/leaderboard/leaderboard-card.png"
                alt="Leaderboard showing top ranked BotLeague players"
                className="w-full h-auto object-contain"
                fallback={
                  <div className="relative overflow-hidden rounded-xl border border-line bg-surface-card p-5 sm:p-6">
                    <h3 className="mb-6 text-center font-display text-lg font-bold uppercase tracking-widest text-white">
                      Leaderboard
                    </h3>

                    <div className="mb-5 flex flex-col items-center gap-2 text-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-gold text-ink">
                        <PiShieldStarFill className="h-8 w-8" />
                      </span>

                      <span className="text-sm font-semibold text-white">
                        #{leaderboard[0].rank} - {leaderboard[0].name}
                      </span>

                      <span className="font-display text-2xl font-bold text-gold">
                        {leaderboard[0].score}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2">
                      {leaderboard.slice(1).map((entry, i) => (
                        <div
                          key={entry.rank}
                          className="flex items-center justify-between rounded-md bg-surface px-3 py-2.5 text-sm"
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex h-6 w-7 items-center justify-center rounded bg-ink font-display text-xs font-semibold text-ash-dim">
                              {entry.rank}
                            </span>

                            <FaUserCircle
                              className={`h-6 w-6 ${rowAccents[i % 2]}`}
                            />

                            <span className="text-white/80">{entry.name}</span>
                          </div>

                          <span className="font-medium text-ash">
                            {entry.score}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
