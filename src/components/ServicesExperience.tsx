"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import InteractiveRoom3D from "@/components/InteractiveRoom3D";
import type { ServiceItem } from "@/lib/sample-data";

export default function ServicesExperience({
  services,
  journeyId = "services-experience",
  serviceListId = "service-list",
  headingAs = "h1",
}: {
  services: ServiceItem[];
  journeyId?: string;
  serviceListId?: string;
  headingAs?: "h1" | "h2";
}) {
  const journeyRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const HeroHeading = headingAs;
  const reducedMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });
  const roomScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const introOpacity = useTransform(
    scrollYProgress,
    [0, 0.58, 0.88],
    [1, 1, 0]
  );

  function exploreServices() {
    servicesRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <>
      <section
        ref={journeyRef}
        id={journeyId}
        aria-label="Enter the HALF SOUL design experience"
        className={`relative scroll-mt-24 bg-[#262626] ${
          reducedMotion ? "h-[calc(100svh-7rem)]" : "h-[165svh]"
        }`}
      >
        <div
          className={`${
            reducedMotion ? "relative" : "sticky top-28"
          } h-[calc(100svh-7rem)] overflow-hidden bg-[#262626]`}
        >
          <motion.div
            className="absolute inset-0"
            style={reducedMotion ? undefined : { scale: roomScale }}
          >
            <InteractiveRoom3D
              className="h-full rounded-none"
              entranceAnimation={!reducedMotion}
              showControls={false}
            />
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#262626]/95 via-[#262626]/70 to-[#262626]/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#262626]/45 via-transparent to-[#262626]/15"
          />

          <motion.div
            style={reducedMotion ? undefined : { opacity: introOpacity }}
            className="pointer-events-none absolute inset-0 z-20 flex items-start pt-8 2xl:items-center 2xl:pt-0"
          >
            <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
              <div className="max-w-2xl">
                <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold tracking-[0.3em] uppercase text-[#D9C2AD] sm:text-xs">
                  <span className="h-px w-9 bg-[#BF9B7A]" />
                  Step inside HALF SOUL
                </p>
                <HeroHeading className="text-4xl font-medium leading-[1.05] tracking-tight text-[#F6F3EE] sm:text-5xl lg:text-6xl">
                  A home, made
                  <br />
                  <span className="block font-light italic text-[#D9C2AD]">
                    to feel like you.
                  </span>
                </HeroHeading>
                <p className="mt-5 max-w-lg text-sm leading-6 text-[#F6F3EE]/75 sm:text-base sm:leading-7">
                  Explore the design services that bring your space to life.
                </p>
                <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={exploreServices}
                    className="group inline-flex items-center gap-3 rounded-full bg-[#D9C2AD] px-6 py-3.5 text-[10px] font-semibold tracking-[0.15em] uppercase text-[#262626] transition-colors hover:bg-[#F6F3EE] sm:text-xs"
                  >
                    Explore our services
                    <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
                  </button>
                  <span className="text-[9px] tracking-[0.12em] uppercase text-[#F6F3EE]/60 sm:text-[10px]">
                    Move your cursor to look around
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      <section
        ref={servicesRef}
        id={serviceListId}
        className="scroll-mt-24 bg-[#F6F3EE] py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-3xl">
              <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold tracking-[0.28em] uppercase text-[#734E39] sm:text-xs">
                <span className="h-px w-8 bg-[#BF9B7A]" />
                The spaces we shape
              </p>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#262626] sm:text-5xl lg:text-6xl">
                Thoughtful design,
                <span className="block font-light italic text-[#734E39]">
                  from room to room.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#262626]/70 sm:text-base">
              From the first sketch to the final detail, discover a considered
              approach to making every part of your space feel like you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {services.map((service, index) => (
              <motion.article
                key={service.id}
                initial={reducedMotion ? false : { opacity: 0, y: 36 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.65,
                  delay: reducedMotion ? 0 : (index % 3) * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-[#D9C2AD]/70 bg-white/70 transition-shadow duration-500 hover:shadow-[0_24px_70px_rgba(38,38,38,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#D9C2AD]/30">
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#262626]/85 via-[#262626]/10 to-[#262626]/10 transition-opacity duration-500 group-hover:opacity-90"
                    />
                    <span className="absolute left-5 top-5 rounded-full border border-white/35 bg-[#262626]/20 px-3 py-1.5 text-[9px] font-medium tracking-[0.2em] text-white backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {String(services.length).padStart(2, "0")}
                    </span>
                    <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#D9C2AD] group-hover:text-[#262626]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <h3 className="text-xl font-semibold leading-snug text-white sm:text-2xl">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex min-h-32 flex-col justify-between gap-5 p-5 sm:p-6">
                    <p className="text-sm leading-6 text-[#262626]/70">
                      {service.shortDescription}
                    </p>
                    <span className="flex items-center justify-between border-t border-[#D9C2AD]/60 pt-4 text-[9px] font-semibold tracking-[0.17em] uppercase text-[#734E39]">
                      Explore service
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#262626] p-7 text-[#F6F3EE] sm:p-10 lg:mt-24 lg:flex-row lg:items-center lg:p-12"
          >
            <div>
              <p className="mb-3 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#D9C2AD]">
                Your space, your story
              </p>
              <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
                Ready to feel at home?
              </h2>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#D9C2AD] px-6 py-3.5 text-[10px] font-semibold tracking-[0.15em] uppercase text-[#262626] transition-colors hover:bg-[#F6F3EE] sm:text-xs"
            >
              Begin your project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
