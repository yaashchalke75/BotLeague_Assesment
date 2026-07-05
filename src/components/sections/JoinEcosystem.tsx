import SectionHeading from "../ui/SectionHeading";
import EcosystemFormCard from "./EcosystemFormCard";
import { ecosystemForms } from "../../data/ecosystem";

export default function JoinEcosystem() {
  return (
    <section id="ecosystem" className="border-b border-line bg-graphite py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Join the Ecosystem" className="mb-10" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ecosystemForms.map((form) => (
            <EcosystemFormCard key={form.id} form={form} />
          ))}
        </div>
      </div>
    </section>
  );
}
