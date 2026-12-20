import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HouseDiveVisual from "@/components/HouseDiveVisual";
import { BRAND_DESIGN_VALUES } from "@/lib/brand";
import { APPROACH_STEPS } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover HALF SOUL INTERIORS—our brand philosophy, design values, and architectural approach.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 pt-28">
        {/* 1. About HALF SOUL */}
        <section className="py-16 lg:py-24 bg-[#F6F3EE]">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-6">
                <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#734E39]">
                  About HALF SOUL
                </p>
                <h1 className="text-4xl font-semibold leading-tight tracking-tight text-[#262626] sm:text-5xl lg:text-6xl">
                  The Other Half of Every Home.
                </h1>
                <p className="text-base leading-relaxed text-[#262626]/80">
                  HALF SOUL INTERIORS is a luxury interior design studio dedicated
                  to crafting refined, timeless spaces for discerning clients. We
                  stand at the intersection of aesthetic precision and emotional
                  comfort.
                </p>
                <p className="text-base leading-relaxed text-[#262626]/80">
                  With a strong focus on minimalism, balance, and spatial harmony,
                  we transform environments into sophisticated living experiences.
                </p>
              </div>
              <div className="lg:col-span-6">
                <HouseDiveVisual />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Brand Philosophy & 3. What Makes Our Approach Different */}
        <section className="py-20 lg:py-28 bg-[#D9C2AD]/25 border-y border-[#D9C2AD]/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#D9D9D9]">
                  <Image
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
                    alt="Natural light and architectural timber"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
                <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#734E39]">
                  Our Philosophy
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-[#262626] sm:text-4xl">
                  Structure Meets Emotion.
                </h2>
                <p className="text-base leading-relaxed text-[#262626]/80">
                  Every space has two halves — the physical structure and the
                  emotional experience within it. While architecture builds the
                  outer shell, interior design completes the space by shaping how
                  it feels, functions, and lives.
                </p>
                <p className="text-base leading-relaxed text-[#262626]/80">
                  Unlike template-driven studios, we begin every commission with
                  light, proportion, and your daily rituals—never forcing a trend
                  onto a space that deserves permanence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Design Values */}
        <section className="py-20 lg:py-28 bg-[#F6F3EE]">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-2xl space-y-3 mb-14">
              <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#734E39]">
                Design Values
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#262626] sm:text-4xl">
                Principles That Guide Every Line
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {BRAND_DESIGN_VALUES.map((val) => (
                <div
                  key={val.title}
                  className="rounded-2xl border border-[#D9C2AD]/60 bg-white/65 p-7 space-y-3"
                >
                  <h3 className="text-lg font-semibold text-[#262626]">
                    {val.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#262626]/75">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Our Creative Process */}
        <section className="py-20 lg:py-28 bg-[#262626] text-[#F6F3EE]">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-2xl space-y-3 mb-14">
              <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#BF9B7A]">
                Creative Process
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Five Disciplined Stages
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
              {APPROACH_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-3"
                >
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#D9C2AD]">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-medium">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-[#D9D9D9]/75">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CTA */}
        <section className="py-20 lg:py-28 bg-[#D9C2AD]/30">
          <div className="mx-auto max-w-4xl px-6 text-center space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-[#262626] sm:text-4xl">
              Ready to Begin Your Space?
            </h2>
            <p className="text-base text-[#262626]/75 max-w-xl mx-auto">
              Tell us about your residence or commercial space and let&apos;s
              explore what&apos;s possible together.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#734E39] px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#F6F3EE] hover:bg-[#262626] transition-colors"
            >
              <span>Let&apos;s Discuss Your Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
