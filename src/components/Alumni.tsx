import { alumni } from "@/lib/data";

export function Alumni() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            Alumni Network
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Where Our Graduates Work
          </h2>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {alumni.map((person) => (
            <div
              key={person.name}
              className="flex items-center gap-4 rounded-xl border border-border bg-white p-5 transition hover:border-primary/30 hover:shadow-md"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-surface font-display text-lg font-bold text-primary">
                {person.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <p className="font-semibold text-foreground">{person.name}</p>
                <p className="text-sm text-muted">{person.role}</p>
                <p className="text-sm font-medium text-primary">
                  @ {person.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
