"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, Clock, Monitor, ArrowRight } from "lucide-react";
import {
  courses,
  courseCategories,
  type CourseCategory,
} from "@/lib/data";

export function Programs() {
  const [activeCategory, setActiveCategory] =
    useState<CourseCategory>("All Programs");

  const filtered =
    activeCategory === "All Programs"
      ? courses
      : courses.filter((c) => c.category === activeCategory);

  return (
    <section id="programs" className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            Training Programs
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Explore Our Professional Programs
          </h2>
          <p className="mt-4 text-muted">
            Live mentorship, hands-on projects, and career support—designed for
            real-world readiness, not just certificates.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {courseCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-md"
                  : "bg-white text-muted hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CourseCard({ course }: { course: (typeof courses)[0] }) {
  return (
    <article className="card-hover flex flex-col rounded-2xl border border-border bg-white p-6">
      <div className="flex items-start justify-between">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary">
          {course.category}
        </span>
        {course.trending && (
          <span className="rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-accent">
            Popular
          </span>
        )}
      </div>

      <h3 className="font-display mt-4 text-xl font-bold text-foreground">
        {course.title}
      </h3>

      <div className="mt-3 flex items-center gap-4 text-sm text-muted">
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {course.duration}
        </span>
        <span className="flex items-center gap-1">
          <Monitor className="h-3.5 w-3.5" />
          {course.format}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
        <span className="text-sm font-semibold">{course.rating}</span>
        <span className="text-sm text-muted">({course.reviews}+ reviews)</span>
      </div>

      <ul className="mt-5 flex-1 space-y-2">
        {course.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2 text-sm text-muted">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex gap-3">
        <Link
          href="#contact"
          className="flex-1 rounded-lg bg-primary py-2.5 text-center text-sm font-semibold text-white transition hover:bg-primary-dark"
        >
          Book Free Demo
        </Link>
        <Link
          href="#contact"
          className="flex items-center justify-center gap-1 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
        >
          Details
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
