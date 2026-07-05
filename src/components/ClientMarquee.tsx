import { clients } from "@/lib/data";

export function ClientMarquee() {
  const doubled = [...clients, ...clients];

  return (
    <section className="border-y border-border bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <p className="mb-6 text-center text-sm font-medium text-muted">
          Our graduates and clients work with leading organizations
        </p>
        <div className="relative overflow-hidden">
          <div className="flex animate-marquee gap-12">
            {doubled.map((client, i) => (
              <span
                key={`${client}-${i}`}
                className="shrink-0 font-display text-lg font-semibold text-slate-400"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
