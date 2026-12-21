"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChevronUp } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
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
  const HeroHeading = headingAs;
  const reducedMotion = useReducedMotion() ?? false;
  const entranceImage = "/services/warm-modern-kitchen-half-soul-palette.png";
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });
  const colorTransitionEnd = 0.8;
  const zoomComplete = 0.92;
  const cardsComplete = 0.99;
  const roomScale = useTransform(
    scrollYProgress,
    [0, colorTransitionEnd, zoomComplete, 1],
    [1, 1, 1.25, 1.25]
  );
  const introOpacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.45, 0.62],
    [1, 1, 0, 0]
  );
  const sceneShadeOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, colorTransitionEnd, 1],
    [0.62, 0.62, 0.24, 0.24]
  );
  const cardsOpacity = useTransform(
    scrollYProgress,
    [zoomComplete, cardsComplete],
    [0, 1]
  );
  const cardsY = useTransform(
    scrollYProgress,
    [zoomComplete, cardsComplete],
    [36, 0]
  );
  const scrollHintOpacity = useTransform(scrollYProgress, [0.12, 0.42], [1, 0]);
  const [cardsReady, setCardsReady] = useState(reducedMotion);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (reducedMotion) return;
    const ready = progress >= zoomComplete + 0.02;
    setCardsReady((current) => (current === ready ? current : ready));
  });

  function enterRoom() {
    const journey = journeyRef.current;
    if (!journey) return;

    const scrollDistance = Math.max(
      0,
      journey.offsetHeight - window.innerHeight
    );
    window.scrollTo({
      top:
        window.scrollY +
        journey.getBoundingClientRect().top +
        scrollDistance * cardsComplete,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <>
      <section
        ref={journeyRef}
        id={journeyId}
        aria-label="Walk into the HALF SOUL design experience"
        style={reducedMotion ? undefined : { height: "270svh" }}
        className="relative scroll-mt-24 bg-[#262626]"
      >
        <div
          className={`${
            reducedMotion ? "relative" : "sticky top-28"
          } h-[calc(100svh-7rem)] overflow-hidden bg-[#262626]`}
        >
          <motion.div
            className="absolute inset-0"
            style={
              reducedMotion
                ? undefined
                : {
                    scale: roomScale,
                    transformOrigin: "50% 50%",
                  }
            }
          >
            <Image
              src={entranceImage}
              alt=""
              fill
              priority
              sizes="100vw"
              unoptimized
              className="object-cover object-center"
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            style={reducedMotion ? undefined : { opacity: sceneShadeOpacity }}
            className="pointer-events-none absolute inset-0 z-10"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#262626]/80 via-[#262626]/28 to-[#262626]/5" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#262626]/50 via-transparent to-[#262626]/10" />
          </motion.div>

          {!reducedMotion && (
            <motion.div
              style={{ opacity: introOpacity }}
            className="pointer-events-none absolute inset-0 z-20 flex items-start pt-8"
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
                      onClick={enterRoom}
                      className="group inline-flex items-center gap-3 rounded-full bg-[#D9C2AD] px-6 py-3.5 text-[10px] font-semibold tracking-[0.15em] uppercase text-[#262626] transition-colors hover:bg-[#F6F3EE] sm:text-xs"
                    >
                      Step inside
                      <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
                    </button>
                    <span className="text-[9px] tracking-[0.12em] uppercase text-[#F6F3EE]/60 sm:text-[10px]">
                      Scroll to enter the space
                    </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: scrollHintOpacity }}
            className="pointer-events-none absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center text-[#D9C2AD] sm:bottom-12"
          >
            {[0, 1, 2].map((step) => (
              <motion.span
                key={step}
                animate={{ y: [14, 0, -10], opacity: [0, 0.9, 0] }}
                transition={{
                  duration: 1.6,
                  delay: step * 0.18,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="-mb-3"
              >
                <ChevronUp className="h-7 w-7" />
              </motion.span>
            ))}
          </motion.div>
        )}

        <motion.div
          id={serviceListId}
          aria-hidden={!cardsReady}
          style={
            reducedMotion
              ? undefined
              : { opacity: cardsOpacity, y: cardsY }
          }
          className={`absolute inset-0 z-30 flex items-center justify-center px-3 py-4 sm:px-6 ${
            cardsReady ? "" : "pointer-events-none"
          }`}
        >
          {cardsReady && (
            <div className="max-h-full w-full max-w-7xl overflow-y-auto rounded-3xl border border-[#D9C2AD]/35 bg-[#262626]/70 p-4 shadow-[0_24px_100px_rgba(0,0,0,0.4)] backdrop-blur-lg sm:p-6">
              <div className="mb-4 flex items-end justify-between gap-4 sm:mb-5">
                {reducedMotion ? (
                  <div className="max-w-2xl">
                    <p className="mb-2 text-[9px] font-semibold tracking-[0.24em] uppercase text-[#D9C2AD] sm:text-[10px]">
                      Step inside HALF SOUL
                    </p>
                    <HeroHeading className="text-2xl font-medium leading-tight tracking-tight text-[#F6F3EE] sm:text-4xl">
                      A home, made{" "}
                      <span className="font-light italic text-[#D9C2AD]">
                        to feel like you.
                      </span>
                    </HeroHeading>
                  </div>
                ) : (
                  <div>
                    <p className="mb-1 text-[9px] font-semibold tracking-[0.24em] uppercase text-[#D9C2AD] sm:text-[10px]">
                      Inside the space
                    </p>
                    <h2 className="text-xl font-medium tracking-tight text-[#F6F3EE] sm:text-3xl">
                      Design, made for you.
                    </h2>
                  </div>
                )}
                <span className="shrink-0 rounded-full border border-[#D9C2AD]/35 bg-white/5 px-3 py-1.5 text-[8px] font-medium tracking-[0.16em] uppercase text-[#D9C2AD] sm:text-[10px]">
                  {String(services.length).padStart(2, "0")} services
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                {services.map((service, index) => (
                  <motion.div
                    key={service.id}
                    initial={
                      reducedMotion
                        ? false
                        : { opacity: 0, y: 18, scale: 0.96 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.45,
                      delay: reducedMotion ? 0 : index * 0.055,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={reducedMotion ? undefined : { y: -5 }}
                    className="h-full"
                  >
                    <Link
                      href={`/services/${service.slug}`}
                      className="group relative isolate flex h-full min-h-32 flex-col justify-end overflow-hidden rounded-2xl border border-white/25 bg-[#262626]/65 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-[border-color,box-shadow] duration-300 hover:border-[#D9C2AD]/80 hover:shadow-[0_18px_42px_rgba(0,0,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9C2AD] sm:min-h-40 sm:p-5"
                    >
                      <Image
                        src={service.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover opacity-65 transition-[opacity,transform] duration-700 group-hover:scale-105 group-hover:opacity-85"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#171411]/95 via-[#171411]/55 to-[#171411]/10"
                      />
                      <span className="relative mb-2 w-fit rounded-full border border-[#D9C2AD]/45 bg-[#262626]/45 px-2.5 py-1 text-[8px] font-semibold tracking-[0.18em] text-[#E8D0BA] backdrop-blur-sm sm:text-[9px]">
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(services.length).padStart(2, "0")}
                      </span>
                      <h3 className="relative pr-8 text-xs font-semibold leading-snug text-white sm:text-base lg:text-lg">
                        {service.title}
                      </h3>
                      <p className="relative mt-1.5 line-clamp-2 text-[10px] leading-relaxed text-white/85 sm:text-xs sm:leading-5">
                        {service.shortDescription}
                      </p>
                      <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-white/35 bg-[#262626]/45 text-white/85 backdrop-blur-sm transition-colors group-hover:border-[#D9C2AD] group-hover:bg-[#D9C2AD] group-hover:text-[#262626] sm:right-4 sm:top-4 sm:h-9 sm:w-9">
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[7%] top-[8%] bottom-[9%] z-10 border-x border-[#D9C2AD]/25"
        >
          <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9C2AD]/60 to-transparent" />
        </div>
        </div>
      </section>

      <section className="bg-[#F6F3EE] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#262626] p-7 text-[#F6F3EE] sm:p-10 lg:flex-row lg:items-center lg:p-12"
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
