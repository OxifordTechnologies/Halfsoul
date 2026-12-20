import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsClient from "@/components/ProjectsClient";
import { SAMPLE_PROJECTS } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore the HALF SOUL INTERIORS portfolio—residential, living rooms, bedrooms, kitchens, and commercial spaces.",
};

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-[#F6F3EE]">
        <section className="relative flex min-h-[440px] items-end overflow-hidden bg-[#262626] pb-16 pt-32 text-[#F6F3EE] sm:min-h-[500px] lg:min-h-[560px] lg:pb-20">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=88"
              alt="Architectural interior project portfolio"
              fill
              priority
              sizes="100vw"
              className="portfolio-hero-image h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#262626]/90 via-[#262626]/45 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#262626]/90 via-transparent to-[#262626]/20" />
          </div>
          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-12">
            <p className="portfolio-hero-kicker mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.28em] uppercase text-[#D9C2AD]">
              <span aria-hidden="true" className="h-px w-8 bg-[#D9C2AD]" />
              Portfolio · Selected Work
            </p>
            <h1 className="max-w-5xl text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[0.86] tracking-[-0.065em]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="portfolio-hero-title-line block">SPACES</span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="portfolio-hero-title-line portfolio-hero-title-line--second block font-serif font-light italic tracking-[-0.04em] text-[#D9C2AD]">
                  SHAPED
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="portfolio-hero-title-line portfolio-hero-title-line--third block text-[0.48em] font-medium tracking-[0.08em]">
                  WITH SOUL.
                </span>
              </span>
            </h1>
          </div>
        </section>
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-20">
          <div className="mb-10 flex flex-col gap-5 border-b border-[#734E39]/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-[#262626]/70 sm:text-base">
              A considered collection of homes and spaces, shaped by natural
              materials, thoughtful planning, and quiet warmth.
            </p>
            <p className="shrink-0 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#734E39]">
              {String(SAMPLE_PROJECTS.length).padStart(2, "0")} projects
            </p>
          </div>
          <ProjectsClient projects={SAMPLE_PROJECTS} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
