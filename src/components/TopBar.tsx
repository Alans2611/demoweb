import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/lib/data";

export function TopBar() {
  return (
    <div className="hidden border-b border-border bg-surface-dark text-white md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-sm lg:px-8">
        <p className="text-slate-300">
          Trusted training & digital marketing partner since {siteConfig.founded}
        </p>
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-2 text-slate-300 transition hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" />
            {siteConfig.email}
          </a>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 text-slate-300 transition hover:text-white"
          >
            <Phone className="h-3.5 w-3.5" />
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
