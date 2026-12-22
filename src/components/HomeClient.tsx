"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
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
  ArrowLeft,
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
import ServicesExperience from "@/components/ServicesExperience";
import {
  ProjectItem,
  ServiceItem,
  APPROACH_STEPS,
} from "@/lib/sample-data";
import type { PublishedTestimonial } from "@/lib/testimonials";

interface HomeClientProps {
  projects: ProjectItem[];
  services: ServiceItem[];
  testimonials: PublishedTestimonial[];
  testimonialsUnavailable: boolean;
}

function centerTestimonialCard(
  track: HTMLDivElement | null,
  card: HTMLElement | null,
  behavior: ScrollBehavior
) {
  if (!track || !card) return;

  const trackBounds = track.getBoundingClientRect();
  const cardBounds = card.getBoundingClientRect();
  track.scrollTo({
    left:
      track.scrollLeft +
      cardBounds.left -
      trackBounds.left -
      (track.clientWidth - card.clientWidth) / 2,
    behavior,
  });
}

export default function HomeClient({
  projects,
  services,
  testimonials,
  testimonialsUnavailable,
}: HomeClientProps) {
  const [activeStudioValue, setActiveStudioValue] = useState(0);
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(
    Math.min(2, Math.floor(testimonials.length / 2))
  );
  const initialTestimonialIndexRef = useRef(activeTestimonialIndex);
  const [logoScrollDistance, setLogoScrollDistance] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const selectedStudioValue = BRAND_DESIGN_VALUES[activeStudioValue];
  const approachRef = useRef<HTMLDivElement>(null);
  const reviewsTrackRef = useRef<HTMLDivElement>(null);
  const testimonialCardRefs = useRef<Array<HTMLElement | null>>([]);
  const heroRef = useRef<HTMLElement>(null);
  const philosophyRef = useRef<HTMLElement>(null);
  const philosophyContentRef = useRef<HTMLElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const heroLogoRef = useRef<HTMLDivElement>(null);
  const heroLogoLightRef = useRef<HTMLDivElement>(null);
  const heroLogoBrownRef = useRef<HTMLDivElement>(null);
  const heroLogoWrapperRef = useRef<HTMLDivElement>(null);
  const heroLogoPositionRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroHeadingRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const { scrollYProgress: heroLogoScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end -25%"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ["0%", "65%"]);
  const heroLogoY = useTransform(heroLogoScrollProgress, [0, 1], [0, logoScrollDistance]);

  useLayoutEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const navigation = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming | undefined;
    if (navigation?.type === "reload") {
      const html = document.documentElement;
      const previousScrollBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      html.style.scrollBehavior = previousScrollBehavior;
    }

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useEffect(() => {
    const updateLogoScrollDistance = () => {
      const mobile = window.innerWidth < 640;
      setLogoScrollDistance(
        window.innerHeight * (mobile ? -0.12 : 0.03)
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
        const settledLogoCenterX = logoBounds.left + logoBounds.width / 2;
        const settledLogoCenterY = logoBounds.top + logoBounds.height / 2;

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
          const letterCenterX = bounds.left + bounds.width / 2;
          const letterCenterY = bounds.top + bounds.height / 2;
          gsap.set(letter, {
            x: desktopReveal
              ? logoCenterX - letterCenterX
              : settledLogoCenterX - letterCenterX,
            y: desktopReveal
              ? logoCenterY - letterCenterY
              : settledLogoCenterY - letterCenterY,
            scale: desktopReveal ? 0.38 : 0.72,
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
              keyframes: [
                {
                  autoAlpha: 1,
                  y: 8,
                  scale: 1.08,
                  duration: 0.26,
                  ease: "power2.in",
                },
                {
                  y: 0,
                  scale: 1,
                  duration: 0.12,
                  ease: "back.out(2)",
                },
                {
                  x: 0,
                  duration: 0.3,
                  ease: "power3.out",
                },
              ],
              stagger: { each: 0.065, from: "end" },
            },
            ">"
          );
        }
        intro.to(
          heroCopy,
          {
            autoAlpha: 1,
            x: 0,
            duration: desktopReveal ? 0.65 : 0.42,
            stagger: desktopReveal ? 0.12 : 0.07,
            ease: "power2.out",
          },
          desktopReveal ? 1.82 : ">"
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
    const logoPosition = heroLogoPositionRef.current;
    const about = philosophyRef.current;
    const philosophy = philosophyContentRef.current;
    const lightLogo = heroLogoLightRef.current;
    const brownLogo = heroLogoBrownRef.current;
    if (
      !logo ||
      !logoPosition ||
      !about ||
      !philosophy ||
      !lightLogo ||
      !brownLogo
    ) return;

    gsap.registerPlugin(ScrollTrigger);
    const mobile = window.matchMedia("(max-width: 639px)").matches;
    const context = gsap.context(() => {
      gsap.set(lightLogo, { autoAlpha: 1 });
      gsap.set(brownLogo, { autoAlpha: 0 });
      gsap
        .timeline({
          scrollTrigger: {
            trigger: about,
            start: "top 75%",
            end: "top top",
            scrub: true,
          },
        })
        .to(lightLogo, { autoAlpha: 0, ease: "none" }, 0)
        .to(brownLogo, { autoAlpha: 1, ease: "none" }, 0);

      if (mobile) {
        gsap.to(logoPosition, {
          x: () =>
            window.innerWidth - 24 - logo.getBoundingClientRect().right,
          ease: "none",
          scrollTrigger: {
            trigger: about,
            start: "top 75%",
            end: "top 55%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      }

      gsap.to(logo, {
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
          trigger: philosophy,
          start: mobile ? "top 50%" : "top 92%",
          end: mobile ? "top 30%" : "top 78%",
          scrub: true,
        },
      });
    }, logo);

    return () => context.revert();
  }, []);

  useEffect(() => {
    if (testimonials.length === 0) return;

    const frame = window.requestAnimationFrame(() => {
      centerTestimonialCard(
        reviewsTrackRef.current,
        testimonialCardRefs.current[
          Math.min(initialTestimonialIndexRef.current, testimonials.length - 1)
        ],
        "auto"
      );
    });

    return () => window.cancelAnimationFrame(frame);
  }, [testimonials.length]);

  function selectTestimonial(index: number) {
    const nextIndex = Math.max(0, Math.min(index, testimonials.length - 1));
    setActiveTestimonialIndex(nextIndex);
    centerTestimonialCard(
      reviewsTrackRef.current,
      testimonialCardRefs.current[nextIndex],
      prefersReducedMotion ? "auto" : "smooth"
    );
  }

  function updateActiveTestimonial(event: React.UIEvent<HTMLDivElement>) {
    const track = event.currentTarget;
    const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    testimonialCardRefs.current.forEach((card, index) => {
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      const distance = Math.abs(bounds.left + bounds.width / 2 - trackCenter);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    setActiveTestimonialIndex((current) =>
      current === nearestIndex ? current : nearestIndex
    );
  }

  return (
    <>
    <main className="flex-1 overflow-x-clip">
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
            <div className="home-about-copy text-right sm:text-left">
              <div className="mb-6 flex items-center justify-end gap-3 sm:justify-start">
                <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#734E39]" />
                <p className="text-[9px] font-semibold tracking-[0.22em] uppercase text-[#734E39] sm:text-[10px]">
                  About the studio <span className="ml-2 font-medium text-[#262626]/50">Thodupuzha, Kerala</span>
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

      <section
        ref={philosophyContentRef}
        className="border-y border-[#D9C2AD]/50 bg-[#D9C2AD]/25 py-20 lg:py-28"
      >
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

      <ServicesExperience
        services={services}
        journeyId="services"
        serviceListId="home-service-list"
        headingAs="h2"
        returnToHomeScroll
        preloadImage={false}
      />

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
      <section
        id="reviews"
        className="relative isolate scroll-mt-24 overflow-hidden bg-[#F6F3EE] py-20 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-48 -top-56 hidden h-[680px] w-[680px] rounded-full border-[90px] border-[#E8D2C2]/45 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[17%] top-10 hidden h-[360px] w-[250px] rounded-t-full border border-white/80 bg-gradient-to-b from-white/65 to-[#D9C2AD]/10 lg:block"
        />
        <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
            <div className="max-w-3xl">
              <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.28em] uppercase text-[#734E39]">
                <span className="h-px w-9 bg-[#BF9B7A]" />
                Client voices — HALF SOUL
              </p>
              <h2 className="text-[clamp(2.8rem,5.8vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.06em] text-[#543A2B]">
                Stories worth{" "}
                <span className="font-serif font-light italic text-[#A87957]">
                  sharing.
                </span>
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#262626]/75 sm:text-base">
                Real experiences from the people who trusted us with their
                spaces.
              </p>
            </div>
            <Link
              href="/reviews#share-review"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#734E39] px-6 py-3.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#F6F3EE] shadow-[0_12px_30px_rgba(115,78,57,0.2)] transition-[background-color,transform,box-shadow] hover:-translate-y-0.5 hover:bg-[#262626] hover:shadow-[0_16px_34px_rgba(38,38,38,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39]"
            >
              Share your story
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {testimonials.length > 0 ? (
            <>
              <div
                ref={reviewsTrackRef}
                role="region"
                aria-label="Client stories"
                aria-roledescription="carousel"
                tabIndex={0}
                onScroll={updateActiveTestimonial}
                className="flex snap-x snap-mandatory items-center gap-3 overflow-x-auto overflow-y-hidden py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                style={{
                  paddingInline: "max(1.5rem, calc(50% - 150px))",
                }}
              >
                {testimonials.map((review, index) => {
                  const isActive = index === activeTestimonialIndex;
                  const visual =
                    projects[index]?.coverImage ??
                    "/services/warm-modern-kitchen-half-soul-palette.png";

                  return (
                    <motion.article
                      key={review.id}
                      ref={(card) => {
                        testimonialCardRefs.current[index] = card;
                      }}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`Client story ${index + 1} of ${testimonials.length}`}
                      aria-current={isActive ? "true" : undefined}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 24 }
                      }
                      whileInView={
                        prefersReducedMotion
                          ? undefined
                          : {
                              opacity: 1,
                              y: isActive ? -8 : 0,
                              scale: isActive ? 1 : 0.96,
                            }
                      }
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.55,
                        delay: prefersReducedMotion ? 0 : index * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={
                        prefersReducedMotion ? undefined : { y: -12 }
                      }
                      className={`group relative flex min-h-[430px] w-[min(78vw,300px)] shrink-0 snap-center flex-col overflow-hidden rounded-[26px] border px-5 pb-5 pt-6 transition-[background-color,border-color,box-shadow] duration-500 sm:px-6 lg:w-[clamp(210px,17vw,250px)] ${
                        isActive
                          ? "border-white/55 bg-[#BF9B7A] text-white shadow-[0_28px_70px_rgba(115,78,57,0.28)]"
                          : "border-white/85 bg-gradient-to-br from-[#F0DCCB] to-[#E8D2C0] text-[#3B2A20] shadow-[0_18px_45px_rgba(84,58,43,0.1)]"
                      }`}
                    >
                      <div className="flex items-center gap-3 pr-7">
                        <div
                          aria-hidden="true"
                          className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border-4 text-xs font-semibold tracking-[0.08em] ${
                            isActive
                              ? "border-white/35 bg-white/15 text-white"
                              : "border-white/80 bg-[#734E39] text-white"
                          }`}
                        >
                          {review.author
                            .trim()
                            .split(/\s+/)
                            .slice(0, 2)
                            .map((part) => part[0] ?? "")
                            .join("")
                            .toUpperCase() || "HS"}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {review.author}
                          </p>
                          <p
                            className={`mt-0.5 truncate text-xs ${
                              isActive
                                ? "text-white/75"
                                : "text-[#734E39]/80"
                            }`}
                          >
                            {review.projectName ||
                              review.role ||
                              "HALF SOUL client"}
                          </p>
                        </div>
                      </div>

                      <Quote
                        aria-hidden="true"
                        className={`absolute right-5 top-6 h-8 w-8 ${
                          isActive
                            ? "text-white/70"
                            : "text-[#A87957]/80"
                        }`}
                      />

                      <blockquote className="mt-6 line-clamp-6 flex-1 text-[13px] leading-[1.65] tracking-[-0.01em] sm:text-sm">
                        “{review.quote}”
                      </blockquote>

                      <div className="relative mt-6 h-28 shrink-0 overflow-hidden rounded-2xl border border-white/45">
                        <Image
                          src={visual}
                          alt=""
                          fill
                          sizes="(max-width: 639px) 82vw, (max-width: 1279px) 45vw, 18vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#262626]/55 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 rounded-full border border-white/35 bg-[#262626]/35 px-3 py-1 text-[8px] font-semibold tracking-[0.16em] uppercase text-white backdrop-blur-sm">
                          HALF SOUL spaces
                        </span>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={() => selectTestimonial(activeTestimonialIndex - 1)}
                  disabled={activeTestimonialIndex === 0}
                  aria-label="Previous client story"
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#734E39]/55 text-[#734E39] transition-colors hover:bg-[#734E39] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div
                  role="group"
                  aria-label="Choose a client story"
                  className="flex items-center gap-2"
                >
                  {testimonials.map((review, index) => {
                    const isActive = index === activeTestimonialIndex;
                    return (
                      <button
                        key={review.id}
                        type="button"
                        onClick={() => selectTestimonial(index)}
                        aria-label={`Show story ${index + 1}`}
                        aria-current={isActive ? "true" : undefined}
                        className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39] ${
                          isActive
                            ? "w-8 bg-[#734E39]"
                            : "w-2.5 bg-[#BF9B7A]/55 hover:bg-[#734E39]/70"
                        }`}
                      />
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => selectTestimonial(activeTestimonialIndex + 1)}
                  disabled={
                    activeTestimonialIndex >= testimonials.length - 1
                  }
                  aria-label="Next client story"
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#734E39]/55 text-[#734E39] transition-colors hover:bg-[#734E39] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="rounded-3xl border border-[#734E39]/15 bg-white/70 px-6 py-10 text-center">
              {testimonialsUnavailable ? (
                <p role="status" className="text-sm text-[#262626]/75">
                  Client stories are temporarily unavailable. Please try again
                  later.
                </p>
              ) : (
                <>
                  <p className="text-lg font-medium text-[#262626]">
                    Be the first to share your experience.
                  </p>
                  <Link
                    href="/reviews#share-review"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#734E39] hover:text-[#262626]"
                  >
                    Write the first review
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </>
              )}
            </div>
          )}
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
                    <p>Thodupuzha, Kerala</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#734E39]" />
                  <div>
                    <p className="font-semibold text-[#262626]">Phone</p>
                    <a href="tel:+919114311411" className="transition-colors hover:text-[#734E39]">
                      +91 9114 311 411
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#734E39]" />
                  <div>
                    <p className="font-semibold text-[#262626]">Email</p>
                    <a href="mailto:halfsoul.interiors@gmail.com" className="transition-colors hover:text-[#734E39]">
                      halfsoul.interiors@gmail.com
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
        style={{ y: heroLogoY }}
        aria-hidden="true"
        className="home-hero-logo pointer-events-none fixed left-auto right-[clamp(24px,6vw,96px)] top-[35%] z-30 block w-[clamp(5rem,min(40vw,30svh),10rem)] -translate-y-1/2 lg:top-1/2 lg:w-[clamp(5rem,min(21vw,28svh),18rem)]"
      >
        <div ref={heroLogoPositionRef} className="relative aspect-square w-full">
          <div
            ref={heroLogoRef}
            className="absolute inset-0 overflow-hidden rounded-full border-2 border-white/90 bg-[#D9C2AD] shadow-[0_10px_28px_rgba(115,78,57,0.22)]"
          >
            <div ref={heroLogoLightRef} className="absolute inset-0">
              <Image
                src="/brand/half soul circle logo.jpeg"
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 1280px) 220px, 280px"
                className="object-cover scale-[1.05]"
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
