import Link from "next/link";
import { ArrowRight, Play, Star } from "lucide-react";
import { siteConfig, stats } from "@/lib/data";

export function Hero() {
  return (
    <section className="gradient-hero relative overflow-hidden">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-medium text-primary">
              <Star className="h-4 w-4 fill-accent text-accent" />
              {siteConfig.founded} — Building Careers That Last
            </div>

            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-[3.25rem]">
              Professional Training &{" "}
              <span className="text-primary">Digital Marketing</span>{" "}
              Solutions
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Upskill with industry-led programs or scale your business with
              full-service digital marketing. Practical learning, transparent
              outcomes, and support at every step.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#programs"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-primary-dark"
              >
                Explore Programs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
              >
                <Play className="h-4 w-4" />
                Book Free Demo
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {["Digital Marketing", "Data Analytics", "SEO Services", "Brand Strategy"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white px-3 py-1 text-xs font-medium text-muted shadow-sm"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-2xl shadow-blue-900/10">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-surface p-5 text-center"
                  >
                    <p className="font-display text-3xl font-bold text-primary">
                      {stat.value}
                      {stat.suffix && (
                        <span className="text-accent">{stat.suffix}</span>
                      )}
                    </p>
                    <p className="mt-1 text-sm text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl bg-accent-light p-4">
                <p className="text-center text-sm font-medium text-foreground">
                  Join 1,200+ professionals currently learning with us
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:hidden">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-white p-4 text-center"
            >
              <p className="font-display text-2xl font-bold text-primary">
                {stat.value}
                {stat.suffix && <span className="text-accent">{stat.suffix}</span>}
              </p>
              <p className="mt-1 text-xs text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
