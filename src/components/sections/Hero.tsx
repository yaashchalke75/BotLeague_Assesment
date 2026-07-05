import { FaCirclePlay } from "react-icons/fa6";
import Button from "../ui/Button";
import ImageWithFallback from "../ui/ImageWithFallback";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[520px] overflow-hidden border-b border-line bg-surface sm:min-h-[580px] lg:min-h-[640px]"
    >
      {/* Full-bleed background image, falls back to a dark gradient if not provided yet */}
      <ImageWithFallback
        src="/images/hero-arena.jpg"
        alt="Two combat robots facing off in the BotLeague arena"
        className="absolute inset-0 h-full w-full object-cover object-center"
        wrapperClassName="absolute inset-0 bg-gradient-to-br from-navy via-surface-alt to-ink"
        fallback={
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(227,36,27,0.22),transparent_55%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />
          </>
        }
      />

      {/* Scrims: darken the image so overlaid text/buttons stay legible at any photo */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" />

      {/* LIVE badge — overlaid on the image, top-right, matching reference */}
      <div className="absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-ink/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider backdrop-blur sm:right-6 sm:top-6 sm:px-4 sm:text-xs">
        <span className="flex items-center gap-1.5 text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
          Live
          <span className="hidden text-white/60 sm:inline">: Episode 14 - Bengaluru Regionals</span>
        </span>
        <span className="flex items-center gap-1 border-l border-white/20 pl-2 text-brand">
          <FaCirclePlay className="h-3 w-3" />
          Watch Live
        </span>
      </div>

      {/* Content */}
      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center gap-6 px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="max-w-3xl font-display text-4xl font-bold uppercase leading-[1.1] text-white sm:text-5xl md:text-6xl">
          India's Ultimate Robotics Arena
        </h1>

        <p className="max-w-md text-sm text-ash sm:text-base">
          Build. Compete. Rank. The National Ecosystem for Robotics Arena
        </p>

        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Create Account</Button>
          <Button variant="outline">Explore Events</Button>
        </div>
      </div>
    </section>
  );
}
