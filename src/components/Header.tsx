"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, GraduationCap } from "lucide-react";
import { navLinks, courseCategories, courses } from "@/lib/data";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-foreground">
              SkillBridge
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-widest text-muted">
              Institute
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setCoursesOpen(true)}
            onMouseLeave={() => setCoursesOpen(false)}
          >
            <button className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium text-foreground transition hover:bg-surface">
              Programs
              <ChevronDown className="h-4 w-4" />
            </button>
            {coursesOpen && (
              <div className="absolute left-0 top-full w-80 rounded-xl border border-border bg-white p-4 shadow-xl">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                  Popular Programs
                </p>
                <div className="space-y-1">
                  {courses.slice(0, 5).map((course) => (
                    <Link
                      key={course.id}
                      href="#programs"
                      className="block rounded-lg px-3 py-2 text-sm transition hover:bg-surface"
                    >
                      <span className="font-medium">{course.title}</span>
                      <span className="mt-0.5 block text-xs text-muted">
                        {course.duration} · {course.category}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {navLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-4 py-2 text-sm font-medium text-foreground transition hover:bg-surface"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="#contact"
            className="rounded-lg px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-surface"
          >
            Login
          </Link>
          <Link
            href="#contact"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
          >
            Book Free Demo
          </Link>
        </div>

        <button
          className="rounded-lg p-2 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted">
              Programs
            </p>
            {courseCategories.slice(1).map((cat) => (
              <Link
                key={cat}
                href="#programs"
                className="rounded-lg px-3 py-2 text-sm font-medium"
                onClick={() => setMobileOpen(false)}
              >
                {cat}
              </Link>
            ))}
            <hr className="my-2 border-border" />
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="mt-2 rounded-lg bg-accent px-4 py-3 text-center text-sm font-semibold text-white"
              onClick={() => setMobileOpen(false)}
            >
              Book Free Demo
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
