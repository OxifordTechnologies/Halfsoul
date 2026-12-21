"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/", section: "home" },
  { label: "About", href: "/about", section: "about" },
  { label: "Services", href: "/services", section: "services" },
  { label: "Projects", href: "/projects", section: "projects" },
  { label: "Reviews", href: "/reviews", section: "reviews" },
  { label: "Contact", href: "/contact", section: "contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let frame = 0;
    let isActive = true;

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (!isActive) return;

        const nextScrolled = window.scrollY > 40;
        setScrolled((current) => (current === nextScrolled ? current : nextScrolled));

        if (isHome) {
          let currentSection = NAV_LINKS[0].section;
          for (const link of NAV_LINKS) {
            const section = document.getElementById(link.section);
            if (section && section.getBoundingClientRect().top <= 160) {
              currentSection = link.section;
            }
          }
          setActiveSection((current) =>
            current === currentSection ? current : currentSection
          );
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      isActive = false;
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [isHome]);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isTransparent
            ? "bg-transparent py-5"
            : "bg-[#F6F3EE]/92 backdrop-blur-md border-b border-[#D9C2AD]/40 py-3.5 shadow-[0_4px_24px_rgba(38,38,38,0.04)]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BF9B7A] rounded-md"
            aria-label="HALF SOUL INTERIORS Home"
          >
            <div className="relative h-9 w-9 overflow-hidden rounded-full bg-[#D9C2AD]">
              <Image
                src="/brand/half soul circle logo.jpeg"
                alt="HALF SOUL circle logo"
                fill
                sizes="36px"
                className="object-cover scale-[1.05]"
                priority
              />
            </div>
            <span
              className={`text-sm font-medium tracking-[0.22em] uppercase transition-colors duration-300 ${
                isTransparent ? "text-[#F6F3EE]" : "text-[#262626]"
              }`}
            >
              HALF SOUL
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const active =
                isHome
                  ? activeSection === link.section
                  : link.href === "/"
                    ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.section}
                  href={isHome ? `#${link.section}` : link.href}
                  className={`relative text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-300 py-1 ${
                    isTransparent
                      ? active
                        ? "text-[#D9C2AD]"
                        : "text-[#F6F3EE]/85 hover:text-[#D9C2AD]"
                      : active
                      ? "text-[#734E39]"
                      : "text-[#262626]/75 hover:text-[#734E39]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] ${
                        isTransparent ? "bg-[#D9C2AD]" : "bg-[#734E39]"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center">
            <Link
              href={isHome ? "#contact" : "/contact"}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-all duration-300 ${
                isTransparent
                  ? "bg-[#D9C2AD] text-[#262626] hover:bg-[#F6F3EE]"
                  : "bg-[#734E39] text-[#F6F3EE] hover:bg-[#262626]"
              }`}
            >
              <span>Let&apos;s Discuss Your Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center rounded-full p-2.5 transition-colors ${
              isTransparent
                ? "text-[#F6F3EE] hover:bg-white/10"
                : "text-[#262626] hover:bg-[#D9C2AD]/30"
            }`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#262626] px-8 pt-28 pb-12 text-[#F6F3EE] md:hidden"
          >
            <div className="flex flex-col gap-6">
              {NAV_LINKS.map((link, idx) => {
                const active =
                  isHome
                    ? activeSection === link.section
                    : link.href === "/"
                      ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <motion.div
                    key={link.section}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  >
                    <Link
                      href={isHome ? `#${link.section}` : link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`text-3xl font-medium tracking-tight transition-colors ${
                        active ? "text-[#D9C2AD]" : "text-[#F6F3EE]/85 hover:text-[#D9C2AD]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="space-y-6 border-t border-white/10 pt-8">
              <Link
                href={isHome ? "#contact" : "/contact"}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D9C2AD] px-6 py-4 text-xs font-semibold tracking-[0.15em] uppercase text-[#262626]"
              >
                <span>Let&apos;s Discuss Your Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="text-center text-xs tracking-[0.2em] uppercase text-[#BF9B7A]">
                LIVE UNIQUE
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
