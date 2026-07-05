"use client";

import { useState } from "react";
import { ChevronDown, Mail, Phone, MessageCircle } from "lucide-react";
import { faqs, siteConfig } from "@/lib/data";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-surface py-20">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            FAQs
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Common Questions
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-xl border border-border bg-white"
            >
              <button
                className="flex w-full items-center justify-between px-6 py-4 text-left"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              >
                <span className="font-semibold text-foreground">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-muted transition ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="border-t border-border px-6 py-4">
                  <p className="text-sm leading-relaxed text-muted">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">
              Get Started
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Book Your Free Consultation
            </h2>
            <p className="mt-4 text-muted">
              Whether you want to enroll in a program or explore our digital
              marketing services, our advisors will help you find the right fit.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-4 rounded-xl border border-border bg-white p-4 transition hover:border-primary"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted">Call us</p>
                  <p className="font-semibold">{siteConfig.phone}</p>
                </div>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-4 rounded-xl border border-border bg-white p-4 transition hover:border-primary"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted">Email us</p>
                  <p className="font-semibold">{siteConfig.email}</p>
                </div>
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-border bg-white p-4 transition hover:border-primary"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted">WhatsApp</p>
                  <p className="font-semibold">Chat with us instantly</p>
                </div>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-8 shadow-lg">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <Mail className="h-8 w-8" />
                </div>
                <h3 className="font-display mt-4 text-xl font-bold">
                  Thank you!
                </h3>
                <p className="mt-2 text-muted">
                  We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display text-xl font-bold text-foreground">
                  Request a Free Demo
                </h3>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full rounded-lg border border-border px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    className="w-full rounded-lg border border-border px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="you@email.com"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Phone Number
                  </label>
                  <input
                    required
                    type="tel"
                    className="w-full rounded-lg border border-border px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    I&apos;m interested in
                  </label>
                  <select className="w-full rounded-lg border border-border px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                    <option>Training Programs</option>
                    <option>Digital Marketing Services</option>
                    <option>Corporate Training</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
                <label className="flex items-start gap-2 text-sm text-muted">
                  <input type="checkbox" required className="mt-1" />
                  I agree to the Terms & Privacy Policy and consent to be
                  contacted.
                </label>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-accent py-3.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  Submit Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
