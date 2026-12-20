"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Quote,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRAND_DESIGN_VALUES } from "@/lib/brand";
import ContactForm from "@/components/ContactForm";
import DesignValueCards from "@/components/DesignValueCards";
import {
  ProjectItem,
  ServiceItem,
  APPROACH_STEPS,
  SAMPLE_REVIEWS,
} from "@/lib/sample-data";

interface HomeClientProps {
  projects: ProjectItem[];
  services: ServiceItem[];
}

export default function HomeClient({
  projects,
  services,
}: HomeClientProps) {
  const [activeStudioValue, setActiveStudioValue] = useState(0);
  const [logoScrollDistance, setLogoScrollDistance] = useState(0);
  const [logoHorizontalDistance, setLogoHorizontalDistance] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const selectedStudioValue = BRAND_DESIGN_VALUES[activeStudioValue];
  const approachRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const philosophyRef = useRef<HTMLElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const heroLogoRef = useRef<HTMLDivElement>(null);
  const heroLogoLightRef = useRef<HTMLDivElement>(null);
  const heroLogoBrownRef = useRef<HTMLDivElement>(null);
  const heroLogoWrapperRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroHeadingRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const { scrollYProgress: heroLogoScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end -25%"],
  });
  const { scrollYProgress: aboutLogoScrollProgress } = useScroll({
    target: philosophyRef,
    offset: ["start 75%", "start 50%"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ["0%", "65%"]);
  const heroLogoY = useTransform(heroLogoScrollProgress, [0, 1], [0, logoScrollDistance]);
  const heroLogoX = useTransform(
    aboutLogoScrollProgress,
    [0, 1],
    [0, logoHorizontalDistance]
  );

  useEffect(() => {
    const updateLogoScrollDistance = () => {
      const mobile = window.innerWidth < 640;
      const logoWidth = heroLogoWrapperRef.current?.getBoundingClientRect().width ?? 0;
      setLogoScrollDistance(
        window.innerHeight * (mobile ? 0.18 : 0.03)
      );
      setLogoHorizontalDistance(
        mobile ? Math.max(0, window.innerWidth - logoWidth - 48) : 0
      );
    };

    updateLogoScrollDistance();
    window.addEventListener("resize", updateLogoScrollDistance);
    return () => window.removeEventListener("resize", updateLogoScrollDistance);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = heroRef.current;
    const heroImage = heroImageRef.current;
    const heroLogo = heroLogoRef.current;
    const heroContent = heroContentRef.current;
    const heroHeading = heroHeadingRef.current;
    let headingAlignment = 0;

    if (hero && heroLogo && heroContent && heroHeading && window.innerWidth >= 1024) {
      const logoBounds = heroLogo.getBoundingClientRect();
      const headingBounds = heroHeading.getBoundingClientRect();
      headingAlignment =
        logoBounds.top +
        logoBounds.height / 2 -
        (headingBounds.top + headingBounds.height / 2);
    }

    if (reduced) {
      if (heroContent) gsap.set(heroContent, { y: headingAlignment });
      return;
    }

    const context = gsap.context(() => {
      if (hero && heroImage && heroLogo && heroContent && heroHeading) {
        const heroBounds = hero.getBoundingClientRect();
        const logoBounds = heroLogo.getBoundingClientRect();
        const startX = heroBounds.left + heroBounds.width / 2 - (logoBounds.left + logoBounds.width / 2);
        const startY = heroBounds.top + heroBounds.height / 2 - (logoBounds.top + logoBounds.height / 2);
        const logoMoveStart = 0.88;
        const logoMoveDuration = 1.15;
        const contentRevealStart = 1.18;
        const headingRevealStart = 1.24;
        const desktopReveal = window.innerWidth >= 1024;
        const mobileLogoDip = desktopReveal ? 0 : 72;
        const logoProgress = (headingRevealStart - logoMoveStart) / logoMoveDuration;
        const easedLogoProgress =
          logoProgress < 0.5
            ? 4 * logoProgress ** 3
            : 1 - Math.pow(-2 * logoProgress + 2, 3) / 2;
        const logoXAtHeadingReveal = startX * (1 - easedLogoProgress);
        const logoYAtHeadingReveal = desktopReveal
          ? startY * (1 - easedLogoProgress)
          : startY + (mobileLogoDip - startY) * 0.42;
        const heroLetters = gsap.utils.toArray<HTMLElement>("[data-hero-letter]");
        const heroCopy = gsap.utils.toArray<HTMLElement>("[data-hero-copy]");

        gsap.set(heroImage, { clipPath: "circle(0% at 50% 50%)" });
        gsap.set(heroLogo, {
          x: startX,
          y: startY,
          scale: 0.72,
          rotation: -360,
          autoAlpha: 0,
          transformOrigin: "50% 50%",
        });
        gsap.set(heroContent, { autoAlpha: 0, x: 24, y: headingAlignment + 28 });
        gsap.set(heroHeading, {
          clipPath: "none",
          x: 0,
        });
        const logoCenterX =
          logoBounds.left + logoBounds.width / 2 + logoXAtHeadingReveal;
        const logoCenterY =
          logoBounds.top + logoBounds.height / 2 + logoYAtHeadingReveal;

        heroLetters.forEach((letter, index) => {
          const bounds = letter.getBoundingClientRect();
          gsap.set(letter, {
            x: desktopReveal
              ? logoCenterX - (bounds.left + bounds.width / 2)
              : index % 2 === 0
                ? -10
                : 10,
            y: desktopReveal
              ? logoCenterY - (bounds.top + bounds.height / 2)
              : 10,
            scale: desktopReveal ? 0.38 : 1,
            rotation: desktopReveal ? (index % 2 === 0 ? -3 : 3) : 0,
            autoAlpha: 0,
            transformOrigin: "50% 50%",
          });
        });
        gsap.set(heroCopy, { autoAlpha: 0, x: 20 });

        const intro = gsap.timeline({ delay: 0.12 })
          .to(
            heroLogo,
            { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.82, ease: "power3.out" },
            0
          )
          .to(
            heroImage,
            { clipPath: "circle(150% at 50% 50%)", duration: 1.5, ease: "power2.inOut" },
            0.4
          )
          .to(
            heroContent,
            { autoAlpha: 1, x: 0, y: headingAlignment, duration: 0.8, ease: "power2.out" },
            contentRevealStart
          );
        if (desktopReveal) {
          intro.to(
            heroLogo,
            { x: 0, y: 0, duration: logoMoveDuration, ease: "power3.inOut" },
            logoMoveStart
          );
          intro.to(
            heroLetters,
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              duration: 0.76,
              stagger: 0.055,
              ease: "power3.out",
            },
            headingRevealStart
          );
        } else {
          intro.to(
            heroLogo,
            {
              x: 0,
              duration: logoMoveDuration,
              ease: "power2.inOut",
            },
            logoMoveStart
          );
          intro.to(
            heroLogo,
            {
              keyframes: [
                {
                  y: startY + mobileLogoDip,
                  scale: 1.04,
                  rotation: 7,
                  duration: 0.38,
                  ease: "power2.out",
                },
                {
                  y: 0,
                  scale: 1,
                  rotation: 0,
                  duration: 0.77,
                  ease: "power2.inOut",
                },
              ],
            },
            logoMoveStart
          );
          intro.to(
            heroLetters,
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              duration: 0.36,
              stagger: 0.025,
              ease: "steps(4)",
            },
            headingRevealStart
          );
        }
        intro.to(
          heroCopy,
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power2.out",
          },
          desktopReveal ? 1.82 : 2.32
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 82%", once: true },
          }
        );
      });

      if (approachRef.current) {
        gsap.fromTo(
          approachRef.current.querySelectorAll("[data-approach-step]"),
          { y: 48, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.72,
            stagger: 0.22,
            ease: "power3.out",
            scrollTrigger: {
              trigger: approachRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    });

    return () => context.revert();
  }, []);

  useEffect(() => {
    const logo = heroLogoWrapperRef.current;
    const logoMark = heroLogoRef.current;
    const philosophy = philosophyRef.current;
    const lightLogo = heroLogoLightRef.current;
    const brownLogo = heroLogoBrownRef.current;
    if (!logo || !logoMark || !philosophy || !lightLogo || !brownLogo) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      gsap.set(lightLogo, { autoAlpha: 1 });
      gsap.set(brownLogo, { autoAlpha: 0 });
      gsap
        .timeline({
          scrollTrigger: {
            trigger: philosophy,
            start: "top 75%",
            end: "top top",
            scrub: true,
          },
        })
        .to(lightLogo, { autoAlpha: 0, ease: "none" }, 0)
        .to(brownLogo, { autoAlpha: 1, ease: "none" }, 0);

      media.add("(min-width: 1280px)", () => {
        gsap.fromTo(
          logo,
          { autoAlpha: 1 },
          {
            autoAlpha: 0,
            ease: "none",
            scrollTrigger: {
              trigger: philosophy,
              start: "top -14%",
              end: "top -39%",
              scrub: true,
            },
          }
        );
      });

      media.add("(max-width: 639px)", () => {
        gsap.set(logo, { autoAlpha: 1 });
        gsap.set(logoMark, { clipPath: "inset(0% 0% 0% 0%)" });
      });

      media.add("(min-width: 640px) and (max-width: 1279px)", () => {
        gsap.fromTo(
          logo,
          { autoAlpha: 1 },
          {
            autoAlpha: 0,
            ease: "none",
            scrollTrigger: {
              trigger: philosophy,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 0.25)}`,
              scrub: true,
            },
          }
        );
      });
    }, logo);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <>
    <main className="flex-1 overflow-hidden">
      {/* Cinematic hero */}
      <section id="home" ref={heroRef} className="relative h-[100svh] scroll-mt-24 overflow-hidden bg-[#262626]">
        <motion.div ref={heroImageRef} style={{ y: heroImageY }} className="absolute inset-[-7%] z-0">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=82"
            alt="Sunlit luxury living room interior"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#262626]/90 via-[#262626]/48 to-[#262626]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#262626] via-transparent to-[#262626]/20" />
        </motion.div>

        <motion.div
          style={{ y: heroTextY }}
          className="relative z-10 mx-auto flex h-full max-w-[1440px] items-end px-6 pb-[clamp(1.5rem,7svh,6rem)] sm:pb-[clamp(2rem,8svh,5rem)] lg:px-12 lg:pb-[clamp(2.5rem,10svh,6rem)]"
        >
          <div ref={heroContentRef} className="max-w-[760px]">
            <p
              data-hero-copy
              className="mb-[clamp(0.5rem,2svh,1.25rem)] text-[9px] font-semibold tracking-[0.18em] uppercase text-[#D9C2AD] drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] sm:text-[10px] sm:tracking-[0.34em]"
            >
              INTERIOR DESIGN STUDIO · KOCHI / BENGALURU
            </p>
            <div ref={heroHeadingRef} className="overflow-visible lg:overflow-hidden">
              <h1
                aria-label="HALF SOUL"
                className="text-[clamp(2.7rem,min(14vw,12svh),3.5rem)] font-medium leading-[0.9] tracking-[-0.075em] text-[#F6F3EE] drop-shadow-[0_3px_14px_rgba(0,0,0,0.55)] sm:text-[clamp(3.75rem,min(12vw,14svh),10rem)]"
              >
                {"HALF SOUL".split("").map((letter, index) =>
                  letter === " " ? (
                    <span key={index} aria-hidden="true">
                      &nbsp;
                    </span>
                  ) : (
                    <span
                      key={index}
                      aria-hidden="true"
                      data-hero-letter
                      className="inline-block"
                    >
                      {letter}
                    </span>
                  )
                )}
              </h1>
            </div>
            <p data-hero-copy className="mt-[clamp(0.5rem,2svh,1rem)] text-[10px] font-medium tracking-[0.25em] uppercase text-[#D9C2AD] drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] sm:text-[13px]">
              Interiors that feel like you
            </p>
            <p
              data-hero-copy
              className="mt-[clamp(0.75rem,2.5svh,1.25rem)] max-w-xl text-sm font-normal leading-7 tracking-[0.01em] text-[#F6F3EE]/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] sm:text-base sm:leading-7 lg:text-lg lg:leading-8"
            >
              Thoughtfully designed spaces. Timeless materials. A feeling that stays. We shape homes and workspaces around the way you live and work.
            </p>
            <p
              data-hero-copy
              className="mt-[clamp(0.5rem,2svh,1rem)] text-[9px] font-semibold tracking-[0.18em] uppercase text-[#F6F3EE]/65 sm:text-[10px]"
            >
              Residential · Commercial · Space Planning
            </p>
            <div
              data-hero-copy
              className="mt-[clamp(1rem,3svh,2rem)] flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            >
              <Link href="#projects" className="group inline-flex w-full items-center justify-between gap-3 rounded-full bg-[#D9C2AD] px-6 py-4 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#262626] transition-colors hover:bg-[#F6F3EE] sm:w-auto sm:px-7">
                Explore Projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="#contact" className="group inline-flex w-full items-center justify-between gap-3 rounded-full border border-[#D9C2AD]/70 bg-[#262626]/25 px-6 py-4 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F6F3EE] backdrop-blur-md transition-colors hover:bg-[#734E39] sm:w-auto sm:px-7">
                Start Your Project <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="absolute bottom-6 right-6 z-10 hidden items-center gap-3 text-[9px] font-medium tracking-[0.22em] uppercase text-[#F6F3EE]/70 sm:flex">
          <span className="h-px w-16 bg-[#D9C2AD]/60" />
          Scroll to enter
        </div>
      </section>

      {/* About HALF SOUL */}
      <div id="about" className="scroll-mt-24">
      <section
        ref={philosophyRef}
        aria-labelledby="philosophy-title"
        className="relative bg-[#F6F3EE] py-16 lg:min-h-[720px] lg:pb-20 lg:pt-28"
      >
        <div className="relative mx-auto grid max-w-[1680px] grid-cols-1 items-center gap-12 px-6 xl:grid-cols-12 xl:px-12">
          <div data-reveal className="relative xl:col-span-6">
            <div className="group relative mr-auto aspect-[5/4] w-full overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selectedStudioValue.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, scale: 0.98 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.45,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`absolute inset-0 ${
                    prefersReducedMotion
                      ? ""
                      : "transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  }`}
                >
                  <Image
                    src={selectedStudioValue.image}
                    alt={selectedStudioValue.imageAlt}
                    fill
                    sizes="(max-width: 1279px) 100vw, 46vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#262626]/65 via-transparent to-[#262626]/70" />
              <div
                aria-live="polite"
                className="pointer-events-none absolute left-5 top-5 z-10 max-w-[72%] text-[#F6F3EE] sm:left-7 sm:top-7"
              >
                <p className="text-[8px] font-semibold tracking-[0.22em] uppercase text-[#D9C2AD] sm:text-[9px]">
                  0{activeStudioValue + 1} / Design Philosophy
                </p>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selectedStudioValue.title}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, y: -8 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.3,
                    }}
                  >
                    <h3 className="mt-2 text-xl font-semibold leading-tight sm:text-3xl">
                      {selectedStudioValue.title}
                    </h3>
                    <p className="mt-2 max-w-[38ch] text-[10px] leading-relaxed text-[#F6F3EE]/90 sm:text-sm">
                      {selectedStudioValue.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div
                role="group"
                aria-label="Explore HALF SOUL design values"
                className="absolute bottom-5 right-5 z-20 flex items-center gap-2 sm:bottom-7 sm:right-7"
              >
                {BRAND_DESIGN_VALUES.map((value, index) => (
                  <button
                    key={value.title}
                    type="button"
                    aria-label={`Show ${value.title}`}
                    aria-pressed={activeStudioValue === index}
                    onClick={() => setActiveStudioValue(index)}
                    className={`grid h-8 w-8 place-items-center rounded-full border text-[9px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      activeStudioValue === index
                        ? "border-[#D9C2AD] bg-[#D9C2AD] text-[#262626]"
                        : "border-white/65 bg-[#262626]/25 text-[#F6F3EE] hover:border-[#D9C2AD] hover:text-[#D9C2AD]"
                    }`}
                  >
                    0{index + 1}
                  </button>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-10 -right-2 aspect-[4/5] w-[34%] overflow-hidden border-[10px] border-[#F6F3EE] sm:-right-4 xl:-right-8">
              <Image
                src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=84"
                alt="Soft-toned bedroom layered with natural timber and linen"
                fill
                sizes="34vw"
                className="object-cover"
              />
            </div>
          </div>
          <div data-reveal className="relative z-10 xl:col-span-6 xl:pl-10">
            <div className="home-about-copy">
              <div className="mb-6 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#734E39]" />
                <p className="text-[9px] font-semibold tracking-[0.22em] uppercase text-[#734E39] sm:text-[10px]">
                  About the studio <span className="ml-2 font-medium text-[#262626]/50">Kochi · Bengaluru</span>
                </p>
              </div>
              <h2
                id="philosophy-title"
                className="max-w-xl text-[clamp(1.5rem,7.5vw,2.25rem)] font-semibold leading-[0.94] tracking-[-0.06em] text-[#262626] sm:text-[clamp(2.5rem,3.8vw,4rem)] xl:text-[clamp(2.25rem,3.2vw,3.8rem)]"
              >
                <span className="block">The other half</span>
                <span className="mt-1 block font-light italic text-[#734E39]">of every home.</span>
              </h2>
              <p className="mt-7 max-w-md text-[15px] leading-[1.85] text-[#262626]/75 sm:text-base">
                HALF SOUL INTERIORS is a luxury interior design studio dedicated
                to crafting refined, timeless spaces for discerning clients. We
                stand at the intersection of aesthetic precision and emotional
                comfort.
              </p>
              <p className="mt-4 max-w-md text-[15px] leading-[1.85] text-[#262626]/75 sm:text-base">
                With a strong focus on minimalism, balance, and spatial harmony,
                we transform environments into sophisticated living experiences.
              </p>
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#734E39] px-6 py-3.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F6F3EE] transition-colors hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39]"
              >
                Explore our story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#D9C2AD]/50 bg-[#D9C2AD]/25 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="order-2 lg:col-span-6 lg:order-1">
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
          <div className="order-1 space-y-6 lg:col-span-6 lg:order-2">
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
      </section>

      <section className="bg-[#F6F3EE] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#734E39]">
              Design Values
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#262626] sm:text-4xl">
              Principles That Guide Every Line
            </h2>
          </div>
          <DesignValueCards />
        </div>
      </section>

      <section ref={approachRef} className="bg-[#262626] py-20 text-[#F6F3EE] lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div data-reveal className="mb-14 max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#BF9B7A]">
              Creative Process
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Five Disciplined Stages
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
            {APPROACH_STEPS.map((step) => (
              <article
                data-approach-step
                key={step.number}
                className="group space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D9C2AD]/45 hover:bg-white/[0.06] hover:shadow-[0_16px_40px_rgba(0,0,0,0.2)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="inline-block text-xs font-semibold tracking-[0.2em] text-[#D9C2AD] transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  {step.number}
                </span>
                <h3 className="text-lg font-medium transition-colors duration-300 group-hover:text-[#D9C2AD]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#D9D9D9]/75 transition-colors duration-300 group-hover:text-[#F6F3EE]/90">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      </div>

      {/* Services */}
      <section id="services" className="scroll-mt-24 bg-[#F6F3EE] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#734E39]">
              Our Services
            </p>
            <h2 className="text-4xl font-semibold tracking-tight text-[#262626] sm:text-5xl">
              Thoughtful Design, End to End.
            </h2>
            <p className="text-base leading-relaxed text-[#262626]/75">
              From initial spatial planning to bespoke joinery and lighting
              calibration, each service is tailored to bring balance and soul
              into your space.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#D9C2AD]/60 bg-white/70 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(115,78,57,0.1)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#D9D9D9]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between space-y-4 p-7">
                  <div className="space-y-2.5">
                    <h3 className="text-xl font-semibold text-[#262626] transition-colors group-hover:text-[#734E39]">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#262626]/75">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-2 text-xs font-semibold tracking-[0.15em] uppercase text-[#734E39]">
                    <span>View Service Details</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Project portfolio */}
      <section id="projects" className="scroll-mt-24 bg-[#262626] py-24 text-[#F6F3EE] lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div data-reveal className="mb-12 flex flex-col gap-8 border-b border-white/15 pb-10 md:flex-row md:items-end md:justify-between lg:mb-16">
            <div className="max-w-3xl">
              <p className="mb-4 text-[10px] font-semibold tracking-[0.28em] uppercase text-[#BF9B7A]">
                Portfolio · Selected Work
              </p>
              <h2 className="text-[clamp(2.8rem,5vw,5.5rem)] font-semibold leading-none tracking-[-0.05em]">
                SPACES SHAPED
                <br />
                <span className="font-light italic text-[#D9C2AD]">WITH SOUL.</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F6F3EE]/65 sm:text-base">
                A considered collection of homes and spaces, shaped by natural
                materials, thoughtful planning, and quiet warmth.
              </p>
            </div>
            <p className="shrink-0 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#D9C2AD]">
              {String(projects.length).padStart(2, "0")} projects
            </p>
            <Link
              href="/projects"
              className="group inline-flex w-fit items-center gap-4 rounded-full border border-[#D9C2AD]/50 px-5 py-3.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F6F3EE] transition-colors hover:border-[#D9C2AD] hover:bg-[#D9C2AD] hover:text-[#262626] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9C2AD]"
            >
              Explore all projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
            {projects.map((project, index) => (
              <motion.article
                data-reveal
                key={project.id}
                whileHover={prefersReducedMotion ? undefined : "hover"}
                className="group h-full"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="flex h-full flex-col rounded-sm focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#D9C2AD]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#3A332E]">
                    <motion.div
                      variants={{ hover: { scale: 1.045 } }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171615]/35 via-transparent to-[#171615]/10" />
                    <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#262626]/45 px-3 py-2 backdrop-blur-md sm:left-5 sm:top-5">
                      <span className="text-[9px] font-semibold tracking-[0.16em] text-[#D9C2AD]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span aria-hidden="true" className="h-px w-4 bg-white/40" />
                      <span className="text-[9px] font-semibold tracking-[0.14em] uppercase text-white">
                        {project.category}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-[#262626]/35 text-white transition-colors group-hover:border-[#D9C2AD] group-hover:bg-[#D9C2AD] group-hover:text-[#262626] sm:right-5 sm:top-5"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col border-b border-white/15 py-5 transition-colors group-hover:border-[#D9C2AD]/60">
                    <div className="flex items-center justify-between gap-3 text-[9px] font-semibold tracking-[0.14em] uppercase text-[#D9C2AD]">
                      <span className="truncate">{project.location}</span>
                      <span className="shrink-0">{project.year}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-medium tracking-tight text-[#F6F3EE] transition-colors group-hover:text-[#D9C2AD] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#F6F3EE]/65">
                      {project.shortDescription}
                    </p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Client reviews */}
      <section id="reviews" className="scroll-mt-24 bg-[#F6F3EE] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 max-w-3xl">
            <p className="mb-5 text-xs font-medium tracking-[0.28em] uppercase text-[#734E39]">
              Client voices · HALF SOUL
            </p>
            <h2 className="text-4xl font-semibold leading-[0.95] tracking-tight text-[#262626] sm:text-6xl">
              Stories worth <span className="font-light italic text-[#734E39]">sharing.</span>
            </h2>
          </div>

          <div
            role="note"
            className="mb-10 border border-[#734E39]/25 bg-[#D9C2AD]/20 px-5 py-5 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:px-7"
          >
            <p className="shrink-0 text-[10px] font-bold tracking-[0.16em] uppercase text-[#734E39]">
              Demo content · not actual client reviews
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#262626]/75 sm:mt-0 sm:text-right">
              These fictional examples are for preview only. Replace them with
              verified client feedback before publishing.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {SAMPLE_REVIEWS.map((review, index) => (
              <article
                key={review.type}
                aria-label="Fictional sample review"
                className="flex min-h-72 flex-col border border-[#734E39]/15 bg-white/70 p-6 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[9px] font-semibold tracking-[0.18em] uppercase text-[#734E39]">
                    Sample review · {String(index + 1).padStart(2, "0")}
                  </p>
                  <Quote aria-hidden="true" className="h-6 w-6 text-[#BF9B7A]" />
                </div>
                <blockquote className="mt-8 text-lg leading-relaxed tracking-tight text-[#262626] sm:text-xl">
                  “{review.quote}”
                </blockquote>
                <p className="mt-auto border-t border-[#734E39]/15 pt-6 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#734E39]">
                  {review.type} · placeholder
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-5 border-t border-[#734E39]/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg font-medium text-[#262626]">
              Have a project in mind?
            </p>
            <Link
              href="#contact"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#734E39] px-6 py-3.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F6F3EE] transition-colors hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39]"
            >
              Contact the studio
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 bg-[#F6F3EE] pb-24 pt-20 lg:pb-28 lg:pt-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-5">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#734E39]">
                  Start Your Project
                </p>
                <h2 className="text-4xl font-semibold tracking-tight text-[#262626] sm:text-5xl">
                  Let&apos;s Discuss Your Space.
                </h2>
                <p className="text-base leading-relaxed text-[#262626]/75">
                  Whether you are building a new residence, refining a penthouse,
                  or shaping a commercial atelier, we&apos;d love to hear your
                  story.
                </p>
              </div>

              <div className="space-y-5 border-t border-[#D9C2AD] pt-8 text-sm text-[#262626]/80">
                <div className="flex items-start gap-3">
                  <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#734E39]" />
                  <div>
                    <p className="font-semibold text-[#262626]">Studio</p>
                    <p>Kochi &amp; Bengaluru, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#734E39]" />
                  <div>
                    <p className="font-semibold text-[#262626]">Phone</p>
                    <a href="tel:+91473893464" className="transition-colors hover:text-[#734E39]">
                      +91 47389 3464
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#734E39]" />
                  <div>
                    <p className="font-semibold text-[#262626]">Email</p>
                    <a href="mailto:studio@halfsoul.com" className="transition-colors hover:text-[#734E39]">
                      studio@halfsoul.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
      <motion.div
        ref={heroLogoWrapperRef}
        style={{ x: heroLogoX, y: heroLogoY }}
        aria-hidden="true"
        className="home-hero-logo pointer-events-none fixed left-auto right-[clamp(24px,6vw,96px)] top-[35%] z-30 w-[clamp(5rem,min(40vw,30svh),10rem)] -translate-y-1/2 lg:top-1/2 lg:w-[clamp(5rem,min(21vw,28svh),18rem)]"
      >
        <div className="relative aspect-square w-full">
          <div
            ref={heroLogoRef}
            className="absolute inset-0 overflow-hidden rounded-full border-2 border-white/90 bg-[#D9C2AD] shadow-[0_18px_48px_rgba(0,0,0,0.38),0_4px_12px_rgba(0,0,0,0.2)]"
          >
            <div ref={heroLogoLightRef} className="absolute inset-0">
              <Image
                src="/brand/half soul circle logo.jpeg"
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 1280px) 220px, 280px"
                className="object-cover"
              />
            </div>
            <div
              ref={heroLogoBrownRef}
              className="absolute inset-0 opacity-0"
              style={{ transform: "translateY(-1.5%) scale(1.12)" }}
            >
              <Image
                src="/brand/logo-lockup-brown.png"
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 1280px) 220px, 280px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </motion.div>
      </>
  );
}
