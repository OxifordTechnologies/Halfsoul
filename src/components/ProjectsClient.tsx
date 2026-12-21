"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import { ProjectItem } from "@/lib/sample-data";

const CATEGORIES = [
  "All Projects",
  "Residential",
  "Living Room",
  "Bedroom",
  "Kitchen",
  "Commercial",
];

export default function ProjectsClient({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const reducedMotion = useReducedMotion() ?? false;
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesCat =
        activeCategory === "All Projects" || p.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [projects, activeCategory, searchQuery]);

  return (
    <div className="space-y-9 sm:space-y-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={active}
                className={`relative isolate overflow-hidden rounded-full px-4 py-2.5 text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734E39] sm:text-xs ${
                  active
                    ? "text-[#F6F3EE]"
                    : "border border-[#D9C2AD]/80 bg-white/60 text-[#262626]/75 hover:border-[#734E39] hover:text-[#734E39]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-project-category"
                    className="absolute inset-0 -z-10 rounded-full bg-[#734E39]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#734E39]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="w-full rounded-full border border-[#D9C2AD]/80 bg-white/75 py-3 pl-10 pr-4 text-sm text-[#262626] placeholder:text-[#262626]/45 transition-colors focus:border-[#734E39] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#734E39]/20"
          />
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="rounded-3xl border border-[#D9C2AD]/60 bg-white/55 p-12 text-center">
          <p className="text-sm text-[#262626]/70">
            No projects match your current filter. Try another category or search
            term.
          </p>
        </div>
      ) : (
        <>
          <p
            aria-live="polite"
            className="-mt-3 text-[9px] font-semibold tracking-[0.18em] uppercase text-[#734E39]/75"
          >
            Showing {String(filteredProjects.length).padStart(2, "0")} of{" "}
            {String(projects.length).padStart(2, "0")} projects
          </p>
          <motion.div
            layout
            className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.article
                key={project.id}
                layout
                initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
                whileHover={reducedMotion ? undefined : { y: -7 }}
                whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.45,
                  delay: reducedMotion ? 0 : index * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
                >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-[#734E39]/10 bg-white shadow-[0_8px_28px_rgba(38,38,38,0.06)] transition-[border-color,box-shadow] duration-500 hover:border-[#734E39]/30 hover:shadow-[0_24px_60px_rgba(38,38,38,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#D9D9D9]">
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171411]/70 via-transparent to-[#171411]/15 transition-colors duration-500 group-hover:from-[#171411]/80" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/45 bg-[#262626]/45 px-3 py-2 text-[8px] font-semibold tracking-[0.16em] uppercase text-white backdrop-blur-md sm:text-[9px]">
                      {project.category}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/55 bg-[#262626]/25 text-white backdrop-blur-sm transition-[transform,background-color,color,border-color] duration-300 group-hover:rotate-45 group-hover:border-[#D9C2AD] group-hover:bg-[#D9C2AD] group-hover:text-[#262626] motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    <span className="absolute bottom-4 left-4 text-[8px] font-semibold tracking-[0.2em] uppercase text-white/85 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      View project
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
                    <div className="flex items-center justify-between gap-3 text-[8px] font-semibold tracking-[0.16em] uppercase text-[#734E39]/80 sm:text-[9px]">
                      <span className="truncate">{project.location}</span>
                      <span className="shrink-0">{project.year}</span>
                    </div>
                    <div className="mt-3 flex items-start justify-between gap-4">
                      <h3 className="text-lg font-semibold leading-snug tracking-[-0.025em] text-[#262626] transition-colors group-hover:text-[#734E39] sm:text-xl">
                        {project.title}
                      </h3>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#262626]/65 sm:text-sm">
                      {project.shortDescription}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#734E39]/15 pt-4">
                      <span className="text-[8px] font-semibold tracking-[0.16em] uppercase text-[#262626]/45">
                        HALF SOUL / {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px w-10 origin-right bg-[#734E39]/55 transition-transform duration-500 group-hover:scale-x-150" />
                    </div>
                  </div>
                </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </div>
  );
}
