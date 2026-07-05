import {
  BookOpen,
  Briefcase,
  Users,
  Infinity,
  CreditCard,
  ShieldCheck,
} from "lucide-react";
import { features } from "@/lib/data";

const icons = [BookOpen, Briefcase, Users, Infinity, CreditCard, ShieldCheck];

export function WhyUs() {
  return (
    <section id="why-us" className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            Why SkillBridge
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            A Learning Experience Built for Real Careers
          </h2>
          <p className="mt-4 text-muted">
            We focus on what actually matters—practical skills, honest guidance,
            and long-term support—not hype.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = icons[i];
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-border bg-white p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-light text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-4 text-lg font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
