import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/data";

export function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:bg-green-600 hover:shadow-xl"
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <Link
        href="#contact"
        className="hidden rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-orange-600 sm:block"
      >
        Free Demo
      </Link>
    </div>
  );
}
