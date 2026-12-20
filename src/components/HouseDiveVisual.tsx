"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const HOUSE_SCENES = [
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
];

export default function HouseDiveVisual() {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const visual = visualRef.current;
    if (!visual || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const context = gsap.context(() => {
      const scenes = Array.from(
        visual.querySelectorAll<HTMLElement>("[data-house-scene]")
      );
      gsap.set(scenes.slice(1), { autoAlpha: 0, scale: 1.55 });

      const journey = gsap.timeline({
        scrollTrigger: {
          trigger: visual,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      scenes.slice(0, -1).forEach((scene, index) => {
        const transitionStart = index * 0.85;

        journey.to(
          scene,
          { autoAlpha: 0, scale: 1.65, duration: 1, ease: "none" },
          transitionStart
        );
        journey.fromTo(
          scenes[index + 1],
          { autoAlpha: 0, scale: 1.55 },
          { autoAlpha: 1, scale: 1, duration: 1, ease: "none" },
          transitionStart + 0.45
        );
      });
    }, visual);

    return () => context.revert();
  }, []);

  return (
    <div
      ref={visualRef}
      role="img"
      aria-label="A journey through warm, thoughtfully designed interiors"
      className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#D9C2AD]/30"
    >
      {HOUSE_SCENES.map((src, index) => (
        <div
          key={src}
          data-house-scene
          aria-hidden="true"
          className={`absolute inset-0 ${index === 0 ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={src}
            alt=""
            fill
            priority={index === 0}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      ))}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#262626]/20 via-transparent to-transparent"
      />
    </div>
  );
}
