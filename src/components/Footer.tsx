import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#262626] text-[#D9D9D9] border-t border-[#734E39]/30">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-flex items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-full border border-[#734E39]/40 bg-[#D9C2AD]">
                <Image
                  src="/brand/half soul circle logo.jpeg"
                  alt="HALF SOUL INTERIORS"
                  fill
                  sizes="56px"
                  className="object-cover scale-[1.05]"
                />
              </div>
              <div>
                <p className="text-base font-medium tracking-[0.22em] text-[#F6F3EE]">
                  HALF SOUL
                </p>
                <p className="text-[11px] tracking-[0.28em] text-[#BF9B7A] uppercase mt-0.5">
                  LIVE UNIQUE
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#D9D9D9]/75 max-w-sm">
              Every space has two halves — the physical structure and the emotional
              experience within it. We bring balance, purpose, and soul into the
              spaces you live in.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D9C2AD]">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Projects", href: "/projects" },
                { label: "Reviews", href: "/reviews" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#D9D9D9]/80 hover:text-[#D9C2AD] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D9C2AD]">
              Studio Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#D9D9D9]/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#BF9B7A] shrink-0 mt-0.5" />
                <span>Thodupuzha, Kerala</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#BF9B7A] shrink-0" />
                <a href="tel:+919114311411" className="hover:text-[#D9C2AD] transition-colors">
                  +91 9114 311 411
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#BF9B7A] shrink-0" />
                <a
                  href="mailto:halfsoul.interiors@gmail.com"
                  className="hover:text-[#D9C2AD] transition-colors"
                >
                  halfsoul.interiors@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D9C2AD]">
              Connect
            </h3>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#D9D9D9] hover:border-[#D9C2AD] hover:text-[#D9C2AD] transition-colors"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#D9D9D9] hover:border-[#D9C2AD] hover:text-[#D9C2AD] transition-colors"
              >
                <Share2 className="h-4 w-4" />
              </a>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#D9C2AD] hover:text-[#F6F3EE] transition-colors pt-2"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#D9D9D9]/60 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} HALF SOUL INTERIORS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#D9C2AD] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#D9C2AD] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
