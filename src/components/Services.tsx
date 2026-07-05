import {
  Search,
  Megaphone,
  Share2,
  PenLine,
  BarChart3,
  Lightbulb,
} from "lucide-react";
import Link from "next/link";
import { services } from "@/lib/data";

const iconMap = {
  search: Search,
  megaphone: Megaphone,
  share: Share2,
  pen: PenLine,
  chart: BarChart3,
  lightbulb: Lightbulb,
};

export function Services() {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">
              Agency Services
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Full-Service Digital Marketing for Growing Businesses
            </h2>
          </div>
          <p className="text-lg text-muted">
            Beyond training, we partner with brands to drive measurable growth
            through strategy, execution, and continuous optimization.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.title}
                className="card-hover group rounded-2xl border border-border bg-white p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-primary transition group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display mt-5 text-lg font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl gradient-cta p-8 text-center md:p-12">
          <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
            Ready to scale your brand online?
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-blue-100">
            Get a free audit of your current digital presence and a customized
            growth roadmap from our strategy team.
          </p>
          <Link
            href="#contact"
            className="mt-6 inline-block rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-primary transition hover:bg-blue-50"
          >
            Request Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
