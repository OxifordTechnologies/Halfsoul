"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { BRAND_DESIGN_VALUES } from "@/lib/brand";

export default function DesignValueCards() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const idPrefix = useId();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {BRAND_DESIGN_VALUES.map((value, index) => {
        const expanded = expandedIndex === index;
        const panelId = `${idPrefix}-design-value-${index}`;

        return (
          <motion.article
            key={value.title}
            layout
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            className={`rounded-2xl border p-7 transition-colors ${
              expanded
                ? "border-[#734E39]/55 bg-white shadow-[0_16px_40px_rgba(38,38,38,0.1)]"
                : "border-[#D9C2AD]/60 bg-white/65 hover:border-[#BF9B7A] hover:bg-white"
            }`}
          >
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setExpandedIndex(expanded ? null : index)}
              className="group w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39]"
            >
              <span className="flex items-start justify-between gap-4">
                <span className="text-lg font-semibold text-[#262626]">
                  {value.title}
                </span>
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: expanded ? 45 : 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#D9C2AD]/70 text-[#734E39] transition-colors group-hover:bg-[#D9C2AD]/25"
                >
                  <Plus className="h-4 w-4" />
                </motion.span>
              </span>
              <span className="mt-3 block text-sm leading-relaxed text-[#262626]/75">
                {value.description}
              </span>
              <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#734E39]">
                {expanded ? "Close details" : "Explore value"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <motion.div
              id={panelId}
              aria-hidden={!expanded}
              initial={false}
              animate={{
                height: expanded ? "auto" : 0,
                opacity: expanded ? 1 : 0,
              }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
              className="overflow-hidden"
            >
              <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-xl">
                <Image
                  src={value.image}
                  alt={value.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#262626]/55 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[10px] font-semibold tracking-[0.16em] uppercase text-white">
                  {value.title}
                </span>
              </div>
            </motion.div>
          </motion.article>
        );
      })}
    </div>
  );
}
