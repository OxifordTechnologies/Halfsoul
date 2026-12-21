"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import {
  motion,
  useReducedMotion,
} from "framer-motion";
import { BRAND_DESIGN_VALUES } from "@/lib/brand";

export default function DesignValueCards() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [columnCount, setColumnCount] = useState(1);
  const [layoutReady, setLayoutReady] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const idPrefix = useId();
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateLayout = () => {
      setColumnCount(
        window.innerWidth >= 1024 ? 4 : window.innerWidth >= 768 ? 2 : 1
      );
      setLayoutReady(true);
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);

    const grid = gridRef.current;
    if (!grid) return () => window.removeEventListener("resize", updateLayout);

    const revealCards = () => {
      const bounds = grid.getBoundingClientRect();
      if (bounds.top < window.innerHeight * 0.85 && bounds.bottom > 0) {
        setIsInView(true);
        observer.disconnect();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) revealCards();
      },
      { threshold: 0.1 }
    );
    observer.observe(grid);
    window.addEventListener("scroll", revealCards, { passive: true });
    window.addEventListener("resize", revealCards);
    revealCards();

    return () => {
      window.removeEventListener("resize", updateLayout);
      window.removeEventListener("scroll", revealCards);
      window.removeEventListener("resize", revealCards);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
      style={{ perspective: "1400px" }}
    >
      {BRAND_DESIGN_VALUES.map((value, index) => {
        const expanded = expandedIndex === index;
        const panelId = `${idPrefix}-design-value-${index}`;
        const column = index % columnCount;
        const row = Math.floor(index / columnCount);
        const sourceIndex = BRAND_DESIGN_VALUES.length - 1;
        const sourceColumn = sourceIndex % columnCount;
        const sourceRow = Math.floor(sourceIndex / columnCount);
        const deckX = `${(sourceColumn - column) * 100}%`;
        const deckY = `${(sourceRow - row) * 100}%`;
        const deckRotation =
          (sourceColumn - column) * 10 + (sourceRow - row) * -4;
        const animateTo =
          prefersReducedMotion || isInView
            ? {
                opacity: 1,
                x: 0,
                y: 0,
                rotate: 0,
                rotateY: 0,
                scale: 1,
                filter: "blur(0px)",
              }
            : {
                opacity: 0,
                x: layoutReady ? deckX : 0,
                y: layoutReady ? deckY : 0,
                rotate: deckRotation,
                rotateY: column - (columnCount - 1) / 2,
                scale: 0.82,
                filter: "blur(5px)",
              };

        return (
          <motion.article
            key={value.title}
            layout
            initial={false}
            animate={animateTo}
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.46,
              delay: prefersReducedMotion
                ? 0
                : (BRAND_DESIGN_VALUES.length - 1 - index) * 0.075,
              ease: [0.16, 1, 0.3, 1],
            }}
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
