"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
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
    <div className="space-y-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-all ${
                  active
                    ? "bg-[#734E39] text-[#F6F3EE]"
                    : "border border-[#D9C2AD] bg-white/60 text-[#262626]/80 hover:border-[#734E39]"
                }`}
              >
                {cat}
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
            className="w-full rounded-full border border-[#D9C2AD] bg-white/75 py-2.5 pl-10 pr-4 text-sm text-[#262626] placeholder:text-[#262626]/45 focus:border-[#734E39] focus:outline-none"
          />
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-[#D9C2AD]/60 bg-white/50 p-12 text-center">
          <p className="text-sm text-[#262626]/70">
            No projects match your current filter. Try another category or search
            term.
          </p>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="h-full"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#734E39]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#D9D9D9]">
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#262626]/30 via-transparent to-[#262626]/10" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/50 bg-[#262626]/45 px-3 py-2 text-[9px] font-semibold tracking-[0.14em] uppercase text-white backdrop-blur-sm">
                      {project.category}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-[#262626]/35 text-white transition-colors group-hover:border-[#D9C2AD] group-hover:bg-[#D9C2AD] group-hover:text-[#262626]"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col border-b border-[#734E39]/20 py-5">
                    <div className="flex items-center justify-between gap-3 text-[9px] font-semibold tracking-[0.14em] uppercase text-[#734E39]">
                      <span className="truncate">{project.location}</span>
                      <span className="shrink-0">{project.year}</span>
                    </div>
                    <div className="mt-3 flex items-start justify-between gap-4">
                      <h2 className="text-xl font-semibold text-[#262626] transition-colors group-hover:text-[#734E39] sm:text-2xl">
                        {project.title}
                      </h2>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#262626]/70">
                      {project.shortDescription}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
