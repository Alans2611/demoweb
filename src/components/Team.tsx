import Link from "next/link";
import { team, siteConfig } from "@/lib/data";

export function Founder() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 rounded-3xl border border-border bg-white p-8 md:p-12 lg:grid-cols-2">
          <div className="flex justify-center">
            <div className="relative">
              <div className="flex h-64 w-64 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-blue-600 text-white md:h-80 md:w-80">
                <div className="text-center">
                  <p className="font-display text-6xl font-bold">AM</p>
                  <p className="mt-2 text-sm text-blue-200">Founder & CEO</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white shadow-lg">
                Since {siteConfig.founded}
              </div>
            </div>
          </div>

          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">
              Our Philosophy
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight text-foreground md:text-4xl">
              &ldquo;Skills matter only when they translate into real
              outcomes.&rdquo;
            </h2>
            <p className="mt-6 leading-relaxed text-muted">
              We built SkillBridge because too many programs teach theory without
              application. Our approach combines live mentorship, project-based
              learning, and honest career guidance—whether you are switching
              careers or scaling a business.
            </p>
            <div className="mt-6">
              <p className="font-display text-lg font-bold text-foreground">
                Arjun Malhotra
              </p>
              <p className="text-sm text-muted">Founder & CEO, SkillBridge Institute</p>
            </div>
            <Link
              href="#contact"
              className="mt-8 inline-block rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            Our Experts
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Learn From Practitioners, Not Just Instructors
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <div
              key={member.name}
              className="card-hover rounded-2xl border border-border bg-white p-6 text-center"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-blue-50 font-display text-2xl font-bold text-primary">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-foreground">
                {member.name}
              </h3>
              <p className="text-sm font-medium text-primary">{member.role}</p>
              <p className="mt-1 text-sm text-muted">{member.expertise}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
