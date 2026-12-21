import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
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
        <section className="relative isolate flex min-h-[620px] items-end overflow-hidden bg-[#262626] pb-10 pt-32 text-[#F6F3EE] sm:min-h-[700px] sm:pb-14 lg:min-h-[min(88svh,900px)] lg:pb-16">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=88"
              alt="Architectural interior project portfolio"
              fill
              priority
              sizes="100vw"
              className="portfolio-hero-image h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#171411]/90 via-[#262626]/48 to-[#262626]/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171411]/95 via-[#262626]/15 to-[#262626]/15" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_36%,transparent_0%,rgba(23,20,17,0.2)_72%)]" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-28 z-10 h-px bg-gradient-to-r from-transparent via-[#D9C2AD]/45 to-transparent lg:inset-x-12"
          />
          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-12">
            <div className="mb-8 flex items-center justify-between gap-6 sm:mb-10">
              <p className="portfolio-hero-kicker flex items-center gap-3 text-[9px] font-semibold tracking-[0.26em] uppercase text-[#E8D0BA] sm:text-[10px] sm:tracking-[0.32em]">
                <span aria-hidden="true" className="h-px w-8 bg-[#D9C2AD]" />
                Portfolio <span className="text-[#D9C2AD]/60">/</span> Selected work
              </p>
              <p className="hidden items-center gap-2 text-[9px] font-medium tracking-[0.2em] uppercase text-[#F6F3EE]/65 sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9C2AD]" />
                Kochi <span className="text-[#D9C2AD]/50">·</span> Bengaluru
              </p>
            </div>
            <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
              <div>
                <h1 className="max-w-5xl text-[clamp(3.5rem,10.5vw,9.5rem)] font-semibold leading-[0.78] tracking-[-0.075em]">
                  <span className="block overflow-hidden pb-[0.12em]">
                    <span className="portfolio-hero-title-line block">SPACES</span>
                  </span>
                  <span className="block overflow-hidden pb-[0.12em]">
                    <span className="portfolio-hero-title-line portfolio-hero-title-line--second block font-serif font-light italic tracking-[-0.055em] text-[#D9C2AD]">
                      shaped
                    </span>
                  </span>
                  <span className="portfolio-hero-title-line portfolio-hero-title-line--third mt-3 block text-[0.17em] font-medium leading-none tracking-[0.32em] text-[#F6F3EE]/85 sm:mt-5">
                    WITH SOUL. <span className="text-[#D9C2AD]">01 / 0{SAMPLE_PROJECTS.length}</span>
                  </span>
                </h1>
              </div>
              <div className="max-w-lg pb-1 lg:justify-self-end">
                <p className="max-w-md text-sm leading-7 text-[#F6F3EE]/78 sm:text-base sm:leading-8">
                  Considered homes and spaces, shaped by natural materials,
                  thoughtful planning, and the way you love to live.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <Link
                    href="#project-collection"
                    className="group inline-flex items-center gap-4 rounded-full bg-[#D9C2AD] px-6 py-3.5 text-[9px] font-semibold tracking-[0.17em] uppercase text-[#262626] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#F6F3EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9C2AD] sm:text-[10px]"
                  >
                    Explore the collection
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#262626]/10 transition-transform group-hover:translate-y-0.5">
                      <ArrowDown className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                  <span className="text-[9px] font-semibold tracking-[0.18em] uppercase text-[#F6F3EE]/65">
                    {String(SAMPLE_PROJECTS.length).padStart(2, "0")} unique spaces
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-10 flex items-center gap-3 text-[8px] font-medium tracking-[0.22em] uppercase text-[#F6F3EE]/45 sm:mt-14">
              <span className="h-px w-10 bg-[#D9C2AD]/60" />
              A study in considered living
            </div>
          </div>
        </section>
        <div
          id="project-collection"
          className="mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24"
        >
          <div className="mb-9 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-[9px] font-semibold tracking-[0.25em] uppercase text-[#734E39]">
                The collection
              </p>
              <h2 className="text-3xl font-medium tracking-[-0.045em] text-[#262626] sm:text-4xl">
                Places with a point of view.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#262626]/65 sm:text-right">
              Browse by space or search for a detail that feels like home.
            </p>
          </div>
          <ProjectsClient projects={SAMPLE_PROJECTS} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
