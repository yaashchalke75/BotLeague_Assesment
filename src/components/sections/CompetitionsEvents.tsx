import {
  HiOutlineCalendar,
  HiOutlineMapPin,
  HiOutlineTag,
} from "react-icons/hi2";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import BracketPreview from "./BracketPreview";
import { liveEvent, upcomingEvents, pastResults } from "../../data/events";

export default function CompetitionsEvents() {
  return (
    <section
      id="events"
      className="relative overflow-hidden border-b border-line bg-ink py-14 sm:py-20"
    >
      {/* Left Glow */}
      <div className="pointer-events-none absolute -left-64 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-[#ff4d4d]/15 blur-[180px]" />

      {/* Right Glow */}
      <div className="pointer-events-none absolute -right-64 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-[#ff4d4d]/15 blur-[180px]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Competitions & Events" className="mb-10" />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Live Now */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-display font-semibold uppercase tracking-[0.2em] text-brand">
              Live Now
            </h3>

            <div className="rounded-lg border border-line bg-surface p-5">
              <div className="mb-3 flex items-center justify-between">
                <h4 className="font-display text-lg font-semibold uppercase text-white">
                  {liveEvent.title}
                </h4>

                <span className="rounded-full bg-brand/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand">
                  Ongoing
                </span>
              </div>

              <p className="mb-4 text-sm text-ash">{liveEvent.description}</p>

              <BracketPreview />
            </div>
          </div>

          {/* Upcoming */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-display font-semibold uppercase tracking-[0.2em] text-ash">
              Upcoming
            </h3>

            <div className="flex flex-col gap-4">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="rounded-lg border border-line bg-surface p-5"
                >
                  <h4 className="mb-3 font-display text-base font-semibold uppercase text-white">
                    {event.title}
                  </h4>

                  <div className="mb-4 grid grid-cols-3 gap-2 text-xs text-ash">
                    <div className="flex flex-col gap-1">
                      <span className="flex items-center gap-1 text-ash-dim">
                        <HiOutlineCalendar className="h-3.5 w-3.5" />
                        Date
                      </span>

                      <span className="text-white/80">{event.date}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="flex items-center gap-1 text-ash-dim">
                        <HiOutlineMapPin className="h-3.5 w-3.5" />
                        Location
                      </span>

                      <span className="text-white/80">{event.location}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="flex items-center gap-1 text-ash-dim">
                        <HiOutlineTag className="h-3.5 w-3.5" />
                        Category
                      </span>

                      <span className="text-white/80">{event.category}</span>
                    </div>
                  </div>

                  <Button variant="primary" size="sm" fullWidth>
                    Register
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Past Results */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-display font-semibold uppercase tracking-[0.2em] text-ash">
              Past Results
            </h3>

            <div className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-5">
              {pastResults.map((event, index) => (
                <div
                  key={event.id}
                  className={`pb-3 ${
                    index !== pastResults.length - 1
                      ? "border-b border-line"
                      : ""
                  }`}
                >
                  <h4 className="font-display text-sm font-semibold uppercase text-white">
                    {event.title}
                  </h4>

                  <p className="text-xs text-ash-dim">{event.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
