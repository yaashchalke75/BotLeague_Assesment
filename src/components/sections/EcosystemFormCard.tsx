import type { FormEvent } from "react";
import Button from "../ui/Button";
import type { EcosystemForm } from "../../types";

interface EcosystemFormCardProps {
  form: EcosystemForm;
}

export default function EcosystemFormCard({ form }: EcosystemFormCardProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Frontend-only demo: no backend wired up.
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-lg border border-line bg-surface-card p-6"
    >
      <h3 className="mb-1 font-display text-sm font-bold uppercase tracking-wider text-white">
        {form.title}
      </h3>

      <input
        type="text"
        placeholder="Name"
        className="rounded-md border border-line bg-surface px-4 py-2.5 text-sm text-white placeholder:text-ash-dim focus:border-brand focus:outline-none"
      />
      <input
        type="text"
        placeholder="Location"
        className="rounded-md border border-line bg-surface px-4 py-2.5 text-sm text-white placeholder:text-ash-dim focus:border-brand focus:outline-none"
      />
      <input
        type="text"
        placeholder="Enroll"
        className="rounded-md border border-line bg-surface px-4 py-2.5 text-sm text-white placeholder:text-ash-dim focus:border-brand focus:outline-none"
      />

      <Button type="submit" variant="primary" fullWidth className="mt-2">
        Sign Up
      </Button>
    </form>
  );
}
