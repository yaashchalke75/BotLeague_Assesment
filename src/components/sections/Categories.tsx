import { HiArrowRight } from "react-icons/hi2";
import SectionHeading from "../ui/SectionHeading";
import ImageWithFallback from "../ui/ImageWithFallback";
import { categories } from "../../data/categories";

export default function Categories() {
  return (
    <section id="categories" className="border-b border-line bg-black py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Categories" className="mb-10" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                className={`group flex flex-col gap-4 rounded-lg border p-6 transition-colors ${
                  category.featured
                    ? "border-gold/50 bg-gradient-to-br from-gold/15 via-surface-card to-surface-card"
                    : "border-line bg-surface-card hover:border-white/30"
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50">
                  {category.image ? (
                    <ImageWithFallback
                      src={category.image}
                      alt={`${category.title} icon`}
                      className="h-7 w-7 object-contain"
                      fallback={<Icon className="h-7 w-7 text-gold" />}
                    />
                  ) : (
                    <Icon className="h-7 w-7 text-gold" />
                  )}
                </div>
                <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                  {category.title}
                </h3>
                <p className="text-sm text-ash">{category.description}</p>
                <a
                  href="#categories"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand"
                >
                  Learn More
                  <HiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
